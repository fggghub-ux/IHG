(() => {
    let root, timer, host, token = 0;
    let modules;
    function loadModules() {
        return modules ||= Promise.all([
            import('./travel/react.js'), import('./travel/index.js?v=20261226-avatar1'), import('./travel/host.js?v=20261226-avatar1')
        ]).catch(error => { modules = null; throw error; });
    }
    loadModules().catch(() => {});
    const storageLoaded = new Promise(resolve => {
        if (window.appStorage || document.readyState !== 'loading') return resolve();
        const finish = event => {
            if (event.type === 'load' && event.target.id !== 'app-storage-loader') return;
            document.removeEventListener('load', finish, true);
            document.removeEventListener('DOMContentLoaded', finish);
            resolve();
        };
        document.addEventListener('load', finish, true);
        document.addEventListener('DOMContentLoaded', finish);
    });
    function close() {
        token++;
        host?.cancelTasks();
        const view = document.getElementById('travel-view');
        if (!view) return;
        if (view.contains(document.activeElement)) document.activeElement.blur();
        view.classList.remove('active');
        view.inert = true;
        view.setAttribute('aria-hidden', 'true');
        clearTimeout(timer);
        timer = setTimeout(() => {root?.unmount(); root = null}, 340);
    }
    async function open(launch){
        const id = ++token;
        clearTimeout(timer);
        root?.unmount();
        root = null;
        try {
            const [react, app, adapter] = await loadModules();
            if(id !== token)return;
            host = adapter;
            if (!window.appStorage) await storageLoaded;
            if(id !== token)return;
            await host.loadTravel();
            if(id !== token)return;
            const view = document.getElementById('travel-view');
            root = react.c.createRoot(view);
            react.a.flushSync(() => root.render(react.r.createElement(app.default, {launch,onBack:close,onOpenChat:chat})));
            view.inert = false;
            view.setAttribute('aria-hidden','false');
            view.classList.add('active');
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
    function readTicket(message, friend) {
        if (message.tripId && message.destination && message.days && message.startDate != null && message.note != null) return message;
        const match = /^\[(?:旅行邀请|接受旅行邀请|婉拒旅行邀请)\]\s*(.+?)\s*·\s*(\d+)\s*天\s*(虚拟时间|\d{4}-\d{2}-\d{2})\s*([\s\S]*)$/.exec(message.content || '');
        const destination = message.destination || match?.[1];
        const days = Number(message.days || match?.[2]);
        const date = message.startDate ?? (match?.[3] === '虚拟时间' ? '' : match?.[3]);
        const note = message.note ?? match?.[4];
        const isInvite = message.type === 'travel_invite';
        const fromChar = isInvite === (message.role === 'assistant');
        const trips = window.appStorage?.readDomain('travel', {})?.trips || [];
        const compatible = trips.filter(t => {
            if (String(t.charId) !== String(friend.id)) return false;
            if (message.tripId) return t.id === message.tripId;
            if (!t.invite || t.invite.from !== (fromChar ? 'char' : 'me')) return false;
            if (message.inviteStatus && t.invite.status !== message.inviteStatus) return false;
            if (date != null && date !== (t.timeMode === 'real' ? t.startDate : '')) return false;
            if (days && t.days !== days) return false;
            return true;
        });
        const candidates = compatible.filter(t => message.tripId || (destination &&
            (t.dest?.name === destination || t.dest?.en === destination)));
        let trip = candidates.length === 1 ? candidates[0] : null;
        if (!trip && isInvite && note && destination && date != null && days) {
            const byNote = compatible.filter(t => t.invite?.note === note);
            if (byNote.length === 1) trip = byNote[0];
        }
        if (!trip && !message.tripId && !isInvite && match) {
            const messages = friend.messages || [];
            const index = messages.findIndex(row => row.id === message.id);
            const invite = index > 0 && messages.slice(0,index).findLast(row => row.type === 'travel_invite');
            if (invite && invite.role !== message.role && invite.inviteStatus === message.inviteStatus) {
                const ticket = readTicket(invite,friend);
                if (ticket.destination === destination && ticket.startDate === date && ticket.days === days)
                    trip = compatible.find(t => t.id === ticket.tripId);
            }
        }
        return {...message, tripId:message.tripId || trip?.id, destination:destination || trip?.dest?.name,
            days:days || trip?.days, startDate:date ?? (trip && (trip.timeMode === 'real' ? trip.startDate : '')),
            note:note ?? (isInvite ? trip?.invite?.note : '')};
    }
    function pending(f){
        const trips=window.appStorage.readDomain('travel',{})?.trips||[];
        return f.messages?.findLast(m=>{
            if (m.type !== 'travel_invite' || m.inviteStatus !== 'pending') return false;
            const ticket = readTicket(m,f);
            if (!trips.some(t=>t.id===ticket.tripId && String(t.charId)===String(f.id) && t.invite?.status==='pending')) return false;
            Object.assign(m,ticket);
            return true;
        });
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
        const adapter=await import('./travel/host.js?v=20261226-avatar1');
        if(action.kind==='travel_reply'){
            if(m?.role!=='user'||action.tripId!==m.tripId||typeof action.accept!=='boolean')return;
            return respond(friend,m,action.accept,action.message,runId);
        }
        if(m||!action.destination?.trim?.())return;
        const model=await import('./travel/model.js?v=6');
        const trip=model.ln({charId:String(friend.id),dest:{name:action.destination.trim()},days:Math.round(+action.days)||3});
        trip.invite={from:'char',status:'pending',note:action.message};
        trip.status='invited';
        const card=await send(friend,trip,'assistant',action.message,'pending',null,runId);
        await adapter.storeInvite(trip);
        return card;
    }
    async function respond(friend,m,accept,note,runId){
        const adapter=await import('./travel/host.js?v=20261226-avatar1');
        const trip=await adapter.invitedTrip(m.tripId,friend.id);
        if(!trip||trip.invite?.status!=='pending')throw Error('此邀请已失效');
        const status=accept?'accepted':'rejected';
        const card=await send(friend,trip,m.role==='user'?'assistant':'user',note,status,m,runId);
        await adapter.storeInvite({...trip,status:accept?'planning':'draft',invite:{...trip.invite,status}});
        return card;
    }
    function render(message,friend,container,time){
        const m=readTicket(message,friend);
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
            if(click)el.onclick=event=>{event.stopPropagation();if(Date.now() < window.imData?.suppressCardClickUntil)return;click().catch(error=>window.showToast(error.message))};
            (tag==='button'?footer:parent).append(el);
        };
        add('small','TRAVEL',null,footer);
        if(m.type==='travel_reply' && m.inviteStatus==='rejected')add('small','已婉拒',null,footer);
        if(m.destination)add('strong',m.destination);
        const date = m.startDate === '' ? '虚拟时间' : m.startDate;
        const details = [date, m.days > 0 && (m.days+' 天')].filter(Boolean).join('  ·  ');
        if(details)add('small',details);
        if(m.note)add('p',m.note);
        if(m.inviteStatus==='superseded')add('small','邀请已失效');
        else if(m.inviteStatus==='pending'&&m.role==='assistant'){
            for(const ok of [true,false])add('button',ok?'接受':'婉拒',async()=>{
                await respond(lookup(friend.id),m,ok);
                window.imChat.rerenderChatContainer(lookup(friend.id),container,{scroll:true});
            });
        }else if(m.inviteStatus!=='rejected'){
            add('button',m.inviteStatus==='accepted'?'查看旅行 ›':'等待回应 ›',()=>open({charId:String(friend.id),tripId:readTicket(message,friend).tripId}));
        }
        card.append(footer);
        row.append(card);
        container.append(row);
    }
    window.travelApp={open,close,render,prompt,receive,invite:t=>send(lookup(t.charId),t,'user',t.invite.note)};
})();
