const statusXWorldFields = [
    'id', 'm', 't1', 'u1', 'i1', 'tm1', 'c1', 'tc1', 'tm_r', 'c_r', 't2',
    'u2', 'i2', 'tm2', 'c2', 'tc2', 'u3', 'i3', 'tm3', 'c3', 'tc3',
];
const statusXFields = [...statusXWorldFields, ...statusXWorldFields.map(field => 'n_' + field)];
const statusXSeparator = String.raw`(?:[|｜]{2}|[\r\n])\s*`;
const statusXAssignment = String.raw`[ \t]*[=＝:：][ \t]*`;
const statusXField = String.raw`[a-zA-Z][a-zA-Z0-9_]*` + statusXAssignment;
const statusXNextField = statusXSeparator + statusXField;
const statusXEnd = String.raw`[\]］】](?:\s*\x60{3})?\s*$`;
const statusXBoundary = '(?:' + statusXNextField + '|' + statusXEnd + ')';
const statusXScan = String.raw`(?:[\s\S]*?` + statusXSeparator + ')?';
const statusXValue = String.raw`(?:(?!` + statusXNextField + String.raw`)[\s\S])*`;
const statusXTextField = String.raw`(?:n_)?(?:m|c[1-3]|c_r|t[12]|tc[1-3])` + statusXAssignment;
const statusXPlaceholder = String.raw`(?:无|没有|无译文|无翻译|[Nn]\/?[Aa]|[Nn][Oo][Nn][Ee]|[Nn][Uu][Ll][Ll]|undefined|[-–—…])[。，.,!！?？\s]*`;

const statusXCaptures = statusXFields.map(field =>
    '(?=' + statusXScan + field + statusXAssignment +
    String.raw`(?<` + field + String.raw`>[\s\S]*?)\s*(?=` + statusXBoundary + '))'
).join('');
const statusXRegex = String.raw`^(?:\x60{3}[^\r\n]*\r?\n\s*)?[\[［【]\s*TW\s*[:：]\s*` +
    '(?!' + statusXScan + statusXField + statusXBoundary + ')' +
    '(?!' + statusXScan + statusXTextField + statusXPlaceholder + statusXBoundary + ')' +
    statusXCaptures + statusXField + statusXValue + '(?:' + statusXNextField + statusXValue +
    '){' + (statusXFields.length - 1) + '}' + statusXEnd;

window.imApp.statusXHistoryRegex = String.raw`^\[TW: ` + statusXFields
    .map(field => field + String.raw`=(?<` + field + String.raw`>(?:(?! \|\| )[^\r\n])*?)`)
    .join(String.raw` \|\| `) + String.raw`\]$`;

window.imApp.statusXNav = `
<svg class="tw-nav-icons" viewBox="0 0 640 92.8" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
    <path fill="currentColor" stroke="none" d="M51 49V31q0-3 3-5l10-7q2-1.5 5 0l10 7q3 2 3 5v18q0 3-3 3h-9v-8a3.6 3.6 0 0 0-7.2 0v8H54q-3 0-3-3"/>
    <circle cx="79" cy="17" r="4.5" fill="var(--app-blue)" stroke="none"/>
    <circle cx="190" cy="34" r="12.5"/><path d="m199 43 8 8"/>
    <path transform="translate(297.27 15.27) scale(1.72727)" stroke="none" fill="currentColor" fill-rule="evenodd" d="M23 1 17.7 9A7 7 0 0 1 8 18l-1.7 1.6A9 9 0 0 0 20 8.4ZM1 23l5.3-8A7 7 0 0 1 16 6l1.7-1.6A9 9 0 0 0 4 15.6ZM8.5 15.5 23 1l-6 9.5Z"/>
    <path d="M432 44c3-4 2-11 4-16a10 10 0 0 1 18 0c2 5 1 12 4 16zM440 45a5 5 0 0 0 10 0"/>
    <path d="M557 51l2-9a15 14.5 0 1 1 6 7z"/>
</svg>`.trim();

window.imApp.statusXTemplate = Object.freeze({
    enabled: true,
    prompt: `【推特(X) 双世界状态栏渲染指令】
在 <profile_panel> 的 JSON 中，thought 必须是一个字符串，内容从 [TW: 开始，到 ] 结束。下面的字段名、顺序及“ || ”分隔符保持原样，只替换每个等号右边的示例值。
Generate in English, Also provide Chinese translations. For both worlds, write the main post, all three comments, and the Char reply in English. Include a complete Simplified Chinese translation for each in t1, tc1, tc2, tc3, and t2 respectively (with n_ prefixes for the inner world).

【内容生成规则（极度重要）】
1. 严禁出现日期：所有的时间(tm/n_tm)严禁写具体的年月日！只能用相对时间（e.g.: Just now, 5m ago, 1h ago）
2. 严禁偷懒写“无”：必须完整生成所有正文(m/n_m)和3条除user以外的网友评论(c/n_c)，它们必须是有意义的实质内容，绝不允许在评论区填“无”！每个英文原文与中文译文字段均须填写，不能留空、用“无”占位或略过。注意，评论区是线上，不是线下互动。网友ID要符合社媒习惯，并非真名。
3. 表世界(前半)：这是你的私人日记，记录关于User的细节或隐秘情绪，风格为白描或文艺抒情。网友评论可幽默吐槽可文艺共鸣。正文中提到 User 时，英文使用 she/her、you，中文译文使用“她”、“你”，也可以直接省略代词。
4. 里世界(后半带n_)：极度私密暗网，成人论坛，但要符合正常逻辑常识。必须围绕User进行直白露骨的情色幻想、身体描写、XP(性癖)交流。里区网友下流，整体为交流探讨性爱的氛围。
5. 评论串中的身份：c1 是网友 u1 对原帖 m 的留言，c_r 是发帖者 Char 以第一人称在评论串里直接回应 u1 的 c1。n_c1 是里世界网友 n_u1 对原帖 n_m 的留言，n_c_r 是同一世界的发帖者 Char 以第一人称直接回应 n_u1 的 n_c1。两条回复都承接对应网友的具体问题或观点，保留 Char 对自己原帖和经历的作者视角。

格式模板（thought 一行内填齐全部 42 个字段，字段值不得包含换行或另一个字段标记）：
[TW: id=表ID || m=表正文 || t1=表正文中文 || u1=表网1昵称 || i1=表网1ID || tm1=表时间1 || c1=表网1评论 || tc1=表网1评中 || tm_r=表回复时间 || c_r=表回复 || t2=表回中 || u2=表网2昵称 || i2=表网2ID || tm2=表时间2 || c2=表网2评论 || tc2=表网2评中 || u3=表网3昵称 || i3=表网3ID || tm3=表时间3 || c3=表网3评论 || tc3=表网3评中 || n_id=里ID || n_m=里色情正文 || n_t1=里正文中文 || n_u1=里网1昵称 || n_i1=里网1ID || n_tm1=里时间1 || n_c1=里狂野评论 || n_tc1=里网1评中 || n_tm_r=里回复时间 || n_c_r=里下流回复 || n_t2=里回中 || n_u2=里网2昵称 || n_i2=里网2ID || n_tm2=里时间2 || n_c2=里网2评论 || n_tc2=里网2评中 || n_u3=里网3昵称 || n_i3=里网3ID || n_tm3=里时间3 || n_c3=里网3评论 || n_tc3=里网3评中]`,
    regex: statusXRegex,
    html: `
<div class="im-status-x tw-mockup">
    <div class="tw-global-header">
        <button type="button" class="tw-card-button tw-back" aria-label="Close status"><svg viewBox="0 0 24 24" class="tw-icon" aria-hidden="true"><path d="M7.414 13l5.043 5.04-1.414 1.42L3.586 12l7.457-7.46 1.414 1.42L7.414 11H21v2H7.414z"/></svg></button>
        <span class="tw-title">Post</span>
        <button type="button" class="tw-card-button tw-world-toggle" aria-label="Switch world" aria-pressed="false"><svg viewBox="0 0 24 24" class="tw-icon" aria-hidden="true"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></button>
    </div>

    <div class="tw-view-container" data-tw-world="surface" data-tw-generated-handle="{{xSurfaceGeneratedHandle}}">
        <div class="tw-fixed-top">
            <div class="tw-user-row">
                <img src="{{xAvatar}}" class="tw-avatar-main tw-char-avatar-btn" alt="" role="button" tabindex="0" aria-label="Edit Profile ID">
                <div class="tw-user-info">
                    <div class="tw-name tw-profile-name">{{xSurfaceName}}</div>
                    <div class="tw-handle tw-profile-handle">{{xSurfaceHandle}}</div>
                </div>
                <button type="button" class="tw-follow-btn" aria-pressed="false">Follow</button>
            </div>

            <div class="tw-content tw-main-post">
                <div class="tw-content-text">{{m}}</div>
                <div class="tw-trans-overlay"><span class="tw-trans-text">{{t1}}</span></div>
            </div>

            <div class="tw-stats-row">{{xPostedAt}} · <span class="tw-bold">342</span> Views</div>

            <div class="tw-action-bar">
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 45</div>
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg> 12</div>
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 192</div>
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg> 33</div>
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></div>
            </div>

            <div class="tw-sub-header">
                <span>Relevant <svg class="tw-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="M6 9l6 6 6-6"/></svg></span>
                <span class="tw-quotes">View quotes <svg class="tw-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="M9 6l6 6-6 6"/></svg></span>
            </div>
        </div>

        <div class="tw-scroll-area">
            <div class="tw-comment-row">
                <div class="tw-col-left"><img src="https://img.baibai.cv/f/GAEwUo/IMG_1036.jpeg" class="tw-avatar-sub" alt=""><div class="tw-thread-line"></div></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name">{{u1}}</span> <span class="tw-handle">@{{i1}} · {{tm1}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{c1}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{tc1}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 3</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 31</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 68</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
            <div class="tw-comment-row tw-role-char">
                <div class="tw-col-left"><img src="{{xAvatar}}" class="tw-avatar-sub tw-char-avatar-btn" role="button" tabindex="0" aria-label="Edit Profile ID" alt=""></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name tw-profile-name">{{xSurfaceName}}</span> <span class="tw-handle"><span class="tw-profile-handle">{{xSurfaceHandle}}</span> · {{tm_r}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{c_r}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{t2}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 6</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg> 1</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 76</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 94</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
            <div class="tw-comment-row tw-border-top">
                <div class="tw-col-left"><img src="https://img.baibai.cv/f/KDwVCO/IMG_1050.jpeg" class="tw-avatar-sub" alt=""></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name">{{u2}}</span> <span class="tw-handle">@{{i2}} · {{tm2}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{c2}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{tc2}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 13</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 88</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 120</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
            <div class="tw-comment-row tw-border-top">
                <div class="tw-col-left"><img src="https://img.baibai.cv/f/q3BLcG/IMG_1049.jpeg" class="tw-avatar-sub" alt=""></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name">{{u3}}</span> <span class="tw-handle">@{{i3}} · {{tm3}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{c3}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{tc3}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 2</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 72</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 89</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
        </div>
    </div>

    <div class="tw-view-container" data-tw-world="inner" hidden>
        <div class="tw-fixed-top">
            <div class="tw-user-row">
                <img src="https://img.baibai.cv/f/ED1xFX/IMG_1047.jpeg" class="tw-avatar-main tw-char-avatar-btn" alt="" role="button" tabindex="0" aria-label="Edit Profile ID">
                <div class="tw-user-info">
                    <div class="tw-name tw-profile-name">{{xInnerName}}</div>
                    <div class="tw-handle"><span class="tw-profile-handle">{{xInnerHandle}}</span></div>
                </div>
                <button type="button" class="tw-follow-btn" aria-pressed="false">Follow</button>
            </div>

            <div class="tw-content tw-main-post">
                <div class="tw-content-text">{{n_m}}</div>
                <div class="tw-trans-overlay"><span class="tw-trans-text">{{n_t1}}</span></div>
            </div>

            <div class="tw-stats-row">{{xPostedAt}} · <span class="tw-bold">666</span> Views</div>

            <div class="tw-action-bar">
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 89</div>
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg> 34</div>
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 404</div>
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg> 99</div>
                <div class="tw-action-item"><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></div>
            </div>

            <div class="tw-sub-header">
                <span>Relevant <svg class="tw-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="M6 9l6 6 6-6"/></svg></span>
                <span class="tw-quotes">View quotes <svg class="tw-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="M9 6l6 6-6 6"/></svg></span>
            </div>
        </div>

        <div class="tw-scroll-area">
            <div class="tw-comment-row">
                <div class="tw-col-left"><img src="${window.U2_DEFAULT_USER_AVATAR_URL}" class="tw-avatar-sub" alt=""><div class="tw-thread-line"></div></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name">{{n_u1}}</span> <span class="tw-handle">@{{n_i1}} · {{n_tm1}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{n_c1}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{n_tc1}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 12</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 69</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 134</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
            <div class="tw-comment-row tw-role-char">
                <div class="tw-col-left"><img src="https://img.baibai.cv/f/ED1xFX/IMG_1047.jpeg" class="tw-avatar-sub tw-char-avatar-btn" role="button" tabindex="0" aria-label="Edit Profile ID" alt=""></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name tw-profile-name">{{xInnerName}}</span> <span class="tw-handle"><span class="tw-profile-handle">{{xInnerHandle}}</span> · {{n_tm_r}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{n_c_r}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{n_t2}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 21</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg> 3</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 142</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 201</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
            <div class="tw-comment-row tw-border-top">
                <div class="tw-col-left"><img src="${window.U2_DEFAULT_USER_AVATAR_URL}" class="tw-avatar-sub" alt=""></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name">{{n_u2}}</span> <span class="tw-handle">@{{n_i2}} · {{n_tm2}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{n_c2}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{n_tc2}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 18</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 104</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 180</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
            <div class="tw-comment-row tw-border-top">
                <div class="tw-col-left"><img src="${window.U2_DEFAULT_USER_AVATAR_URL}" class="tw-avatar-sub" alt=""></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name">{{n_u3}}</span> <span class="tw-handle">@{{n_i3}} · {{n_tm3}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{n_c3}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{n_tc3}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 7</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 92</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 156</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
        </div>
    </div>

    <div class="tw-bottom-section">
        <div class="tw-input-area">
            <div class="tw-input-wrapper">
                <input type="text" class="tw-reply-input" placeholder="Post your reply" readonly>
            </div>
        </div>
        ${window.imApp.statusXNav}
    </div>

    <div class="tw-user-modal" hidden>
        <form class="tw-action-box" tabindex="-1" role="dialog" aria-modal="true" aria-label="Edit Profile ID">
            <h4>Edit Profile ID</h4>
            <input type="text" name="name" placeholder="Name" aria-label="Name">
            <input type="text" name="handle" placeholder="@name" aria-label="@name">
            <div style="display:flex; justify-content: space-between; margin-top:16px;">
                <button type="button" class="tw-btn tw-user-cancel">cancel</button>
                <button type="submit" class="tw-btn tw-user-save">save</button>
            </div>
        </form>
    </div>

    <svg style="display:none;" aria-hidden="true">
        <symbol id="{{xIconId}}-reply"><path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.13-6.129-6.13H9.756z"/></symbol>
        <symbol id="{{xIconId}}-rt"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></symbol>
        <symbol id="{{xIconId}}-like"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></symbol>
        <symbol id="{{xIconId}}-view"><path d="M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z"/></symbol>
        <symbol id="{{xIconId}}-bookmark"><path d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5zM6.5 4c-.276 0-.5.22-.5.5v14.56l6-4.29 6 4.29V4.5c0-.28-.224-.5-.5-.5h-11z"/></symbol>
        <symbol id="{{xIconId}}-share"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></symbol>
    </svg>
</div>
`.trim(),
});
