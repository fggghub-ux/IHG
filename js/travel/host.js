import {
    r as React,
    a as DOM
} from './react.js';
const {
    createElement: h,
    useEffect,
    useState,
    useRef,
    useSyncExternalStore
} = React;
const toast = message => window.showToast?.(message);
export const toastHook = () => toast;
export const nameOf = c => c?.realName || c?.name || '同行者';
export const userName = u => u?.name || '我';
const icon = (d, size = 16) => h('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
}, h('path', {
    d
}));
export const Back = () => icon('M15 4 7 12l8 8');
export const ImageView = props => h('img', props);
const listeners = new Set(),
    tasks = new Map();
let snapshot, pending = Promise.resolve(),
    revision = 0;
const subscribe = fn => {
    listeners.add(fn);
    return () => listeners.delete(fn)
};
const notify = () => listeners.forEach(fn => fn());
const patch = change => {
    const delta = typeof change === 'function' ? change(snapshot) : change;
    snapshot = {
        ...snapshot,
        ...delta
    };
    notify();
    const value = snapshot.travel;
    pending = pending.then(() => window.appStorage.commitDomain('travel', () => value, {
            critical: true,
            reason: 'travel'
        }))
        .catch(error => {
            console.error(error);
            toast('旅行数据未能保存，请检查存储空间')
        });
};
export function useTravel() {
    return {
        state: useSyncExternalStore(subscribe, () => snapshot),
        patch
    };
}
export async function loadTravel() {
    await window.appStorage.ready;
    await pending;
    const friends = window.imData?.friends?.length ? window.imData.friends : await window.appStorage.loadFriends();
    const characters = friends.filter(c => ['char', 'friend'].includes(c.type) && !c.isOfficial).map(c => ({
        id: String(c.id),
        name: c.realName || c.name,
        realName: c.realName || c.name || '同行者',
        avatarAssetId: c.avatarAssetId,
        avatar: c.avatarUrl,
        boundBooks:c.boundBooks,language:c.language,relationship:c.relationship,type:c.type,avatarUrl:c.avatarUrl,
        signature: c.signature,
        persona: c.persona
    }));
    await Promise.all(characters.map(async c => {
        if (!c.avatar && c.avatarAssetId) c.avatar = await window.appStorage.getAssetUrl(c.avatarAssetId).catch(() => '');
    }));
    const self = window.getUserState?.() || window.userState || {};
    const travel = window.appStorage.readDomain('travel', {}) || {};
    let recovered = false;
    for (const trip of travel.trips || []) {
        for (const entries of Object.values(trip.scenes || {})) {
            for (const row of entries || []) {
                if (row.kind !== 'stamp' || !row.stamp?.name || row.undone) continue;
                trip.stamps ||= [];
                if (trip.stamps.some(mark=>mark.name === row.stamp.name)) continue;
                trip.stamps.push({...row.stamp});
                recovered = true;
            }
        }
    }
    snapshot = {
        characters,
        me: {
            name: self.name,
            avatar: self.avatarUrl || window.U2_DEFAULT_USER_AVATAR_URL || 'assets/default-user-avatar.jpg'
        },
        travel
    };
    if (recovered) patch({travel});
    else notify();
}
export function cancelTasks() {
    revision++;
    for (const [key,job] of tasks) if(!job.background){job.abort();tasks.delete(key)}
    notify();
}
export function useTask(key) {
    const busy = useSyncExternalStore(subscribe, () => tasks.has(key));
    return {
        busy,
        stop: () => tasks.get(key)?.abort(),
        async run(work) {
            if (tasks.has(key)) return {};
            const controller = new AbortController();
            tasks.set(key, controller);
            notify();
            try {
                return {
                    result: await work(controller.signal)
                }
            } catch (error) {
                return controller.signal.aborted ? {} : {
                    error
                }
            } finally {
                if (tasks.get(key) === controller) tasks.delete(key);
                notify()
            }
        }
    };
}
export function useDismiss(open, close) {
    const ref = useRef(close);
    ref.current = close;
    useEffect(() => {
        if (!open) return;
        const key = e => {
            if (e.key === 'Escape') {
                e.stopImmediatePropagation();
                ref.current()
            }
        };
        document.addEventListener('keydown', key, true);
        return () => document.removeEventListener('keydown', key, true);
    }, [open]);
}

function overlay(content) {
    const el = document.querySelector('#travel-view .tv');
    return el ? DOM.createPortal(content, el) : null;
}
const backdrop = (onClose) => e => {
    e.stopPropagation();
    if (e.target === e.currentTarget) onClose()
};
export function Picker({
    open,
    onClose,
    chars,
    current,
    trips,
    onPick
}) {
    const closeRef = useRef(null);
    useDismiss(open, onClose);
    useEffect(() => {
        if (open) closeRef.current?.focus({
            preventScroll: true
        })
    }, [open]);
    if (!open) return null;
    const marks = new Set(trips.filter(t => ['draft', 'invited', 'planning', 'ready', 'ongoing'].includes(t.status)).map(t => t.charId));
    return h('div', {
            className: 'tr-overlay',
            onClick: backdrop(onClose)
        },
        h('section', {
                className: 'tr-picker-panel',
                role: 'dialog',
                'aria-modal': true
            },
            h('header', null, h('h2', null, '选择同行'), h('button', {
                className: 'tr-circle',
                ref: closeRef,
                onClick: onClose,
                'aria-label': '关闭'
            }, icon('M6 6l12 12M6 18 18 6'))),
            h('h3', null, 'CHAR'),
            chars.map(c => h('button', {
                    key: c.id,
                    className: 'tr-conversation-option',
                    onClick: () => onPick(c.id)
                },
                h('span', {
                    className: 'tr-avatar' + (marks.has(c.id) ? ' marked' : '')
                }, c.avatar ? h('img', {
                    src: c.avatar
                }) : nameOf(c).slice(0, 1)),
                h('span', null, nameOf(c)), c.id === current.id && icon('M3 12l6 6L21 6')))
        ));
}
export function ShopSheet({
    open,
    onClose,
    title,
    children
}) {
    const [mounted, set] = useState(false);
    const [active, show] = useState(false);
    useDismiss(open, onClose);
    useEffect(() => {
        if (!open) {
            show(false);
            const id = setTimeout(() => set(false), 360);
            return () => clearTimeout(id)
        }
        set(true);
        let id = requestAnimationFrame(() => {
            id = requestAnimationFrame(() => show(true))
        });
        return () => cancelAnimationFrame(id);
    }, [open]);
    if (!mounted) return null;
    return overlay(h('div', {
            className: 'bottom-sheet-overlay tr-sheet' + (active ? ' active' : ''),
            onClick: backdrop(onClose)
        },
        h('section', {
                className: 'bottom-sheet',
                role: 'dialog',
                'aria-modal': true
            },
            h('div', {
                className: 'sheet-handle'
            }), h('div', {
                className: 'sheet-title'
            }, title),
            h('div', {
                className: 'detail-sheet-content'
            }, children))));
}
export function Books() {
    const {
        state
    } = useTravel(), ids = state.travel.boundWorldBookIds || [];
    const count = (window.getVisibleWorldBookMountIds?.(ids) || ids).length;
    return h('button', {
        className: 'tr-books',
        onClick: () => window.renderWorldBookSelector([...ids], selected => {
            patch(s => ({
                travel: {
                    ...s.travel,
                    boundWorldBookIds: selected
                }
            }))
        })
    }, 'World books', h('span', null, count ? count + ' 本' : 'Not mounted', ' ›'));
}
export function Actions({
    actions = [],
    ...props
}) {
    return h(ShopSheet, props, h('div', {
        className: 'tr-actions'
    }, actions.map(action =>
        h('button', {
            key: action.label,
            className: action.destructive ? 'danger' : '',
            onClick: () => {
                props.onClose();
                action.onClick?.();
            }
        }, action.label))));
}
export function Confirm({
    open,
    onClose,
    title,
    message,
    confirm,
    cancelLabel = '取消',
    children
}) {
    useDismiss(open, onClose);
    if (!open) return null;
    return overlay(h('div', {
            className: 'tr-overlay tr-modal',
            onClick: backdrop(onClose)
        },
        h('section', {
                role: 'dialog',
                'aria-modal': true
            }, h('h2', null, title), message && h('p', null, message), children,
            h('div', null, h('button', {
                    onClick: onClose
                }, cancelLabel),
                h('button', {
                    onClick: () => {
                        onClose();
                        confirm.onClick()
                    }
                }, confirm.label)))));
}
export function Rename({
    open,
    onClose,
    value,
    title,
    maxLength,
    placeholder,
    onSave,
    confirmLabel
}) {
    const [text, set] = useState(value);
    useEffect(() => {
        if (open) set(value)
    }, [open, value]);
    return h(Confirm, {
            open,
            onClose,
            title,
            confirm: {
                label: confirmLabel,
                onClick: () => onSave(text.trim())
            }
        },
        h('input', {
            autoFocus: true,
            maxLength,
            placeholder,
            value: text,
            onChange: e => set(e.target.value)
        }));
}
import {writeDiary} from './generate.js?v=3';
import {picturePrompt,lV as preferences} from './model.js?v=3';
export function DiarySwitch({name,trip}) {
    const {state}=useTravel(),job=useTask('diary-'+trip.id);
    const [open,set]=useState(false);
    useEffect(()=>{
        if(trip.diaryId && window.diaryApp?.hasTravelDiary){
            let live=true;
            window.diaryApp.hasTravelDiary(trip.diaryId).then(found=>{
                if(live&&!found)changeTrip(trip.id,row=>row.diaryId===trip.diaryId?{diaryId:null}:{});
            });
            return ()=>{live=false};
        }
    },[trip.id,trip.diaryId]);
    const save=()=>job.run(async signal=>{
        const diaryId=await writeDiary(state,trip,signal);
        changeTrip(trip.id,()=>({diaryId}));
        toast('日记已保存至 Diary');
    }).then(res=>{if(res.error)toast(res.error.message)});
    return h('div', {
            className: 'tv-card tr-diary'
        }, job.busy?'正在写日记…':'写篇日记',
        h('button', {
            className: 'tv-sw'+(trip.diaryId?' on':''),disabled:!!trip.diaryId||job.busy,
            role: 'switch',
            'aria-checked': !!trip.diaryId,
            'aria-label': '写篇日记',
            onClick: () => set(true)
        }),
        h(Confirm, {
            open,
            onClose: () => set(false),
            title: '写篇日记',
            message: '要让' + name + '写一篇关于这次旅行的日记吗？',
            cancelLabel: '暂不',
            confirm: {
                label: '确定',
                onClick: save
            }
        }));
}
function changeTrip(id,edit){
    patch(s=>({travel:{...s.travel,trips:s.travel.trips.map(t=>t.id===id?{...t,...edit(t)}:t)}}));
}
export async function picture(prompt,signal){
    if(!window.u2ImageGeneration?.generate)throw Error("请先在系统设置中配置生图服务");
    const generated=await window.u2ImageGeneration.generate(prompt,{traceSource:'Travel',includeCharAppearance:false,includeUserAppearance:false});
    signal?.throwIfAborted();
    if(!generated?.imageUrl)throw Error('未得到图片');
    return generated.imageUrl;
}
let images=Promise.resolve();
function queue(key,work){
    if(tasks.has(key))return;
    const controller=new AbortController();
    controller.background=true;
    tasks.set(key,controller);notify();
    images=images.then(()=>{controller.signal.throwIfAborted();return work(controller.signal)})
        .catch(error=>{if(!controller.signal.aborted)toast(error.message)})
        .finally(()=>{if(tasks.get(key)===controller)tasks.delete(key);notify()});
}
export function issuePictures(t){
    const prefs=preferences(snapshot);
    if(!prefs.imageAuto)return;
    const stay=t.stays.find(x=>x.id===t.stayId);
    if(!t.cover?.img)queue('cover-'+t.id,async signal=>{
        const img=await picture(picturePrompt(t.dest.name+'最有代表性的风景，旅行封面',prefs),signal);
        changeTrip(t.id,row=>row.cover?.img?{}:{cover:{...row.cover,img}});
    });
    if(stay&&!stay.img)queue('hotel-'+t.id,async signal=>{
        const img=await picture(picturePrompt([stay.name,stay.room,stay.desc,'住宿房间'].filter(Boolean).join('，'),prefs),signal);
        changeTrip(t.id,row=>({stays:row.stays.map(x=>x.id===stay.id&&!x.img?{...x,img}:x)}));
    });
}
export function takePhoto(key,desc,char,photo,apply){
    queue(key,async signal=>{
        const url=await picture(desc,signal);
        if(!snapshot.travel.trips.some(t=>t.charId===char.id&&t.photos?.some(p=>p.id===photo.id)))return;
        apply(url);
        const friend=window.imData?.friends?.find(f=>String(f.id)===char.id)||window.imApp?.getFriendById?.(char.id);
        if(!friend)return;
        const assetId=url.startsWith('data:')?await window.appStorage.saveAssetFromDataUrl('travel_'+photo.id,url):'';
        const item={id:photo.id,url,assetId,description:photo.desc,addedAt:photo.at};
        const album=[item,...(friend.galleryAlbumImages||[]).filter(x=>x.id!==photo.id)].slice(0,100);
        const saved=await window.imApp.commitFriendMetaPatch(friend.id,{galleryAlbumImages:window.galleryData.serializeAlbumPhotos(friend.id,album)});
        if(!saved)throw Error('照片已存入本次相册，图库保存失败');
        friend.galleryAlbumImages=album;
    });
}
export function Photo({src,desc,genKey,className,imgClassName,onRegen,onDescChange,caption}){
    const task=useTask(genKey),[open,set]=useState(false),[editing,edit]=useState(false);
    return h(React.Fragment,null,h('button',{className:'tr-photo tv-ph dimg '+className,onClick:()=>set(true),'aria-label':'查看照片'},
        src&&h('img',{className:imgClassName,src,alt:desc}),task.busy&&h('span',{className:'tv-spin'}),caption&&h('small',null,caption)),
        open&&overlay(h('div',{className:'tr-overlay tr-preview',onClick:backdrop(()=>set(false))},
        h('section',null,src&&h('img',{src,alt:desc}),h('p',null,desc),
        h('button',{disabled:task.busy,onClick:onRegen},task.busy?'生成中…':'重新生成'),
        h('button',{disabled:task.busy,onClick:()=>{set(false);edit(true)}},'编辑描述'),
        h('button',{onClick:()=>set(false)},'关闭')))),
        h(Rename,{open:editing,onClose:()=>edit(false),value:desc,title:'画面描述',maxLength:160,onSave:value=>value&&onDescChange(value),confirmLabel:'生成'}));
}
export function upload(save) {
    const input = document.createElement('input'),
        start = revision;
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async () => {
        const file = input.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        try {
            const image = new Image();
            image.src = url;
            await image.decode();
            const canvas = document.createElement('canvas'),
                scale = Math.min(1, 1600 / Math.max(image.width, image.height));
            canvas.width = image.width * scale;
            canvas.height = image.height * scale;
            canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
            if (start === revision) save(canvas.toDataURL('image/jpeg', .88));
        } catch {
            toast('图片读取失败')
        } finally {
            URL.revokeObjectURL(url)
        }
    };
    input.click();
}
export async function invitedTrip(id,charId){
    await pending;
    return window.appStorage.readDomain('travel',{})?.trips?.find(t=>t.id===id&&t.charId===String(charId));
}
export async function storeInvite(trip){
    if(!snapshot)await loadTravel();
    patch(s=>{
        const trips=s.travel.trips||[];
        const exists=trips.some(t=>t.id===trip.id);
        return {travel:{...s.travel,trips:exists?trips.map(t=>t.id===trip.id?{...t,invite:trip.invite,status:t.status==='invited'?trip.status:t.status}:t):[trip,...trips]}};
    });
    await pending;
}
