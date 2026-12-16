(() => {
    let root, timer, host, token = 0;
    function close() {
        token++;
        host?.cancelTasks();
        const view = document.getElementById('travel-view');
        if (view.contains(document.activeElement)) document.activeElement.blur();
        view.classList.remove('active');
        view.inert = true;
        view.setAttribute('aria-hidden', 'true');
        clearTimeout(timer);
        timer = setTimeout(() => {root?.unmount(); root = null}, 340);
    }
    async function open(launch){
        const id = ++token;
        const view = document.getElementById('travel-view');
        clearTimeout(timer);
        root?.unmount();
        root = null;
        const shell = document.createElement('div');
        shell.className='tv';
        shell.innerHTML='<div class="tv-top"><button class="tv-round" aria-label="返回">‹</button></div><div class="tv-scroll"><div class="tv-k">TRAVEL</div><div class="tv-h">旅行</div><div class="tv-empty"><span class="tv-spin"></span></div></div>';
        shell.querySelector('button').onclick=close;
        view.replaceChildren(shell);
        view.inert = false;
        view.setAttribute('aria-hidden','false');
        view.classList.add('active');
        try {
            const [react, app, adapter] = await Promise.all([
                import('./travel/react.js'), import('./travel/index.js?v=3'), import('./travel/host.js?v=3')
            ]);
            if(id !== token)return;
            host = adapter;
            if (!window.appStorage && document.readyState === 'loading')
                await new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}));
            if(id !== token)return;
            await host.loadTravel();
            if(id !== token)return;
            root = react.c.createRoot(view);
            root.render(react.r.createElement(app.default, {launch,onBack:close,onOpenChat:chat}));
        } catch (error) {
            if(id !== token)return;
            close();
            console.error(error);
            window.showToast?.('旅行加载失败，请重试');
        }
    }
    const lookup=id=>window.imData.friends.find(f=>String(f.id)===String(id));
    async function chat(id){
        const friend=lookup(id);
        if(!friend)return;
        close();
        const view=document.getElementById('imessage-view');
        view.style.display='flex';
        view.classList.add('active');
        document.getElementById('nav-chats-btn')?.click();
        await window.imApp.openChatTab(friend);
    }
    function pending(f){
        const trips=window.appStorage.readDomain('travel',{})?.trips||[];
        return f.messages?.findLast(m=>m.type==='travel_invite' && m.inviteStatus==='pending'
            && trips.some(t=>t.id===m.tripId&&t.charId===String(f.id)&&t.invite?.status==='pending'));
    }
    function prompt(friend){
        const m=pending(friend);
        if(m?.role==='user')return 'User 有一张待回复的旅行邀请 '+m.content+'。根据人设决定接受或婉拒，在正常回复外追加一张 {"type":"travel_reply","tripId":'+JSON.stringify(m.tripId)+',"accept":true,"message":"你的答复"}，婉拒用 false。';
        if(m)return '';
        return '决定主动邀 User 一起旅行时，在正常回复外追加 {"type":"travel_invite","destination":"目的地","days":3,"message":"邀请语"}。仅讨论时不发。每轮与线下邀请合计最多一张。';
    }
    const locks=new Set();
    async function send(friend,trip,role,note,status='pending',previous=null,runId){
        const id=String(friend.id);
        if(locks.has(id))throw Error('正在处理邀请');
        locks.add(id);
        try{
            const tripId=trip.id;
            const label=status==='pending'?'旅行邀请':status==='accepted'?'接受旅行邀请':'婉拒旅行邀请';
            const card={id:window.imChat.createMessageId('travel'),role,type:previous?'travel_reply':'travel_invite',
                tripId,destination:trip.dest.name,days:trip.days,startDate:trip.timeMode==='real'?trip.startDate:'',
                note:String(note||''),timestamp:Date.now(),apiRunId:runId,inviteStatus:status,
                content:'['+label+'] '+trip.dest.name+' · '+trip.days+' 天 '+(trip.timeMode==='real'?trip.startDate:'虚拟时间')+' '+(note||'')};
            let added=false;
            const saved=await window.imApp.commitFriendChange(friend.id,f=>{
                f.messages ||= [];
                const prev=pending(f);
                if(previous){
                    if(prev?.id!==previous.id||prev.role===role)return;
                    prev.inviteStatus=status;
                }else if(prev) return;
                else for(const old of f.messages){
                    if(old.type==='travel_invite'&&old.inviteStatus==='pending')old.inviteStatus='superseded';
                }
                f.messages.push(card);
                added=true;
            },{silent:true});
            if(!added)throw Error('请先处理聊天中的旅行邀请');
            if(!saved)throw Error('旅行邀请保存失败');
            return card;
        }finally{locks.delete(id)}
    }
    async function receive(friend,action,runId){
        const m=pending(friend);
        const adapter=await import('./travel/host.js?v=3');
        if(action.kind==='travel_reply'){
            if(m?.role!=='user'||action.tripId!==m.tripId||typeof action.accept!=='boolean')return;
            return respond(friend,m,action.accept,action.message,runId);
        }
        if(m||!action.destination?.trim?.())return;
        const model=await import('./travel/model.js?v=3');
        const trip=model.ln({charId:String(friend.id),dest:{name:action.destination.trim()},days:Math.round(+action.days)||3});
        trip.invite={from:'char',status:'pending',note:action.message};
        trip.status='invited';
        const card=await send(friend,trip,'assistant',action.message,'pending',null,runId);
        await adapter.storeInvite(trip);
        return card;
    }
    async function respond(friend,m,accept,note,runId){
        const adapter=await import('./travel/host.js?v=3');
        const trip=await adapter.invitedTrip(m.tripId,friend.id);
        if(!trip||trip.invite?.status!=='pending')throw Error('此邀请已失效');
        const status=accept?'accepted':'rejected';
        const card=await send(friend,trip,m.role==='user'?'assistant':'user',note,status,m,runId);
        await adapter.storeInvite({...trip,status:accept?'planning':'draft',invite:{...trip.invite,status}});
        return card;
    }
    function render(m,friend,container,time){
        const row=document.createElement('div');
        row.className='chat-row '+(m.role==='user'?'user-row':'ai-row');
        row.dataset.messageId=m.id;
        row.dataset.timestamp=time;
        const card=document.createElement('div');
        card.className='travel-invite';
        const footer=document.createElement('div');
        footer.className='travel-ticket-foot';
        const add=(tag,value,click,parent=card)=>{
            const el=document.createElement(tag);
            el.textContent=value;
            if(click)el.onclick=event=>{event.stopPropagation();click().catch(error=>window.showToast(error.message))};
            (tag==='button'?footer:parent).append(el);
        };
        add('small','TRAVEL',null,footer);
        if(m.type==='travel_reply' && m.inviteStatus==='rejected')add('small','已婉拒',null,footer);
        add('strong',m.destination);
        add('small',(m.startDate||'虚拟时间')+'  ·  '+m.days+' 天');
        if(m.note)add('p',m.note);
        if(m.inviteStatus==='superseded')add('small','邀请已失效');
        else if(m.inviteStatus==='pending'&&m.role==='assistant'){
            for(const ok of [true,false])add('button',ok?'接受':'婉拒',async()=>{
                await respond(lookup(friend.id),m,ok);
                window.imChat.rerenderChatContainer(lookup(friend.id),container,{scroll:true});
            });
        }else if(m.inviteStatus!=='rejected'){
            add('button',m.inviteStatus==='accepted'?'查看旅行 ›':'等待回应 ›',()=>open({charId:String(friend.id),tripId:m.tripId}));
        }
        card.append(footer);
        row.append(card);
        container.append(row);
    }
    window.travelApp={open,close,render,prompt,receive,invite:t=>send(lookup(t.charId),t,'user',t.invite.note)};
})();
