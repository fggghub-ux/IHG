(() => {
    'use strict';

    const frame = /^\s*\uFEFF?(?:`{3}[^\r\n]*\r?\n\s*)?[\[［【]\s*GX\s*[:：]\s*/i;
    const regex = String.raw`(?:^|[|｜]{2}|\r?\n)\s*(?<key>id|m|t[12]|(?:u|i|tm|c|tc)[1-3]|tm_r|c_r)[^\S\r\n]*[=＝:：]`;

    function parse(thought) {
        if (!frame.test(thought)) return null;
        const content = thought.replace(frame, '').replace(/[\]］】](?:\s*`{3})?\s*$/, '');
        const fields = [...content.matchAll(new RegExp(regex, 'g'))];
        const values = {};
        fields.forEach((match, index) => {
            const key = match.groups.key;
            const start = match.index + match[0].length;
            const value = content.slice(start, fields[index + 1]?.index).trim();
            if (!values[key] && value) values[key] = value;
        });
        return values;
    }

    window.imApp.groupStatusXTemplate = Object.freeze({
        prompt: `群聊 X 心声
推贴：根据当前对话，写成发言者此刻发送到 X 的推贴，是该发言者自然、真实的内心想法或想分享的日常。英文正文限制在 20–40 个单词。正文中若提到 User 或 Char 时，需使用对方的 name。
Generate in English, Also provide Chinese translations.
从当前群成员名单中选最多三位不同成员，排除发帖者和 User。每位评论者按自己的 Profile，用符合自身性格和说话方式的语气，表达对这条推贴的看法，并填写对应的群成员 ID。符合条件的人数不足三位时，按实际人数生成。
在发帖者自己的 thought 字符串内写一条英文推贴和对应的简体中文译文。以 [GX: 开头，以 ] 结尾，字段按样例顺序写在同一行，用 || 分隔。id 是发帖者的 X 用户名。每位评论者的 u 字段填写名单中的成员 ID，i 字段填写该成员的 X 用户名，c 与 tc 分别填写英文评论和简体中文译文。时间使用相对时间（e.g.: Just now, 5m ago, 1h ago）。
有评论时，发帖者以第一人称直接回复第一位评论者，英文写入 c_r，简体中文译文写入 t2。按人数从第一组开始依次填写，省略无评论者的整组字段。无人可评论时，只填写 id、m、t1。
[GX: id=发帖者用户名 || m=英文推贴 || t1=中文译文 || u1=成员ID || i1=成员X用户名 || tm1=评论时间 || c1=英文评论 || tc1=中文评论 || tm_r=回复时间 || c_r=英文回复 || t2=中文回复 || u2=成员ID || i2=成员X用户名 || tm2=评论时间 || c2=英文评论 || tc2=中文评论 || u3=成员ID || i3=成员X用户名 || tm3=评论时间 || c3=英文评论 || tc3=中文评论]`,
        regex,
        parse,
        html: `
<div class="im-group-status-x">
    <div class="tw-global-header">
        <button type="button" class="tw-card-button tw-back" aria-label="Close status"><svg viewBox="0 0 24 24" class="tw-icon" aria-hidden="true"><path d="M7.414 13l5.043 5.04-1.414 1.42L3.586 12l7.457-7.46 1.414 1.42L7.414 11H21v2H7.414z"/></svg></button>
        <span class="tw-title">Post</span>
        <span class="tw-header-more" aria-hidden="true"><svg viewBox="0 0 24 24" class="tw-icon"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></span>
    </div>

    <div class="tw-view-container">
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
            <div class="tw-comment-row" data-group-comment="1">
                <div class="tw-col-left"><img src="{{commentAvatar1}}" class="tw-avatar-sub" alt=""><div class="tw-thread-line" hidden></div></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name">{{commentName1}}</span> <span class="tw-handle">@{{i1}} · {{tm1}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{c1}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{tc1}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 3</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 31</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 68</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
            <div class="tw-comment-row tw-role-char" data-group-comment="reply">
                <div class="tw-col-left"><img src="{{xAvatar}}" class="tw-avatar-sub tw-char-avatar-btn" role="button" tabindex="0" aria-label="Edit Profile ID" alt=""></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name tw-profile-name">{{xSurfaceName}}</span> <span class="tw-handle"><span class="tw-profile-handle">{{xSurfaceHandle}}</span> · {{tm_r}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{c_r}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{t2}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 6</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg> 1</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 76</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 94</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
            <div class="tw-comment-row tw-border-top" data-group-comment="2">
                <div class="tw-col-left"><img src="{{commentAvatar2}}" class="tw-avatar-sub" alt=""></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name">{{commentName2}}</span> <span class="tw-handle">@{{i2}} · {{tm2}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{c2}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{tc2}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 13</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 88</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 120</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
                </div>
            </div>
            <div class="tw-comment-row tw-border-top" data-group-comment="3">
                <div class="tw-col-left"><img src="{{commentAvatar3}}" class="tw-avatar-sub" alt=""></div>
                <div class="tw-col-right">
                    <div class="tw-cmt-head-wrap"><div class="tw-cmt-head"><span class="tw-name">{{commentName3}}</span> <span class="tw-handle">@{{i3}} · {{tm3}}</span></div><div class="tw-cmt-head-icons"><svg viewBox="0 0 24 24"><path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm14 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-7 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></div></div>
                    <div class="tw-content"><div class="tw-cmt-text">{{c3}}</div><div class="tw-trans-overlay"><span class="tw-trans-text">{{tc3}}</span></div></div>
                    <div class="tw-cmt-actions"><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-reply"/></svg> 2</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-rt"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-like"/></svg> 72</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-view"/></svg> 89</span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-bookmark"/></svg></span><span><svg viewBox="0 0 24 24"><use href="#{{xIconId}}-share"/></svg></span></div>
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
        <div class="tw-nav-img"></div>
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
})();
