(() => {
    const avatar = shape => 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">' + shape + '</svg>'
    );
    window.U2_DEFAULT_USER_AVATAR_URL = avatar(
        '<path fill="#bebebe" d="M0 0h256v256H0z"/>' +
        '<g fill="#f0f0f0"><circle cx="128" cy="105" r="47"/>' +
        '<path d="M24 256C39 201 76 167 128 167S217 201 232 256Z"/></g>'
    );
    window.U2_DEFAULT_CHAR_AVATAR_URL = avatar(
        '<linearGradient id="bg" x2="0" y2="1"><stop stop-color="#a4adbf"/>' +
        '<stop offset=".5" stop-color="#969eac"/><stop offset="1" stop-color="#868a98"/></linearGradient>' +
        '<path fill="url(#bg)" d="M0 0h256v256H0z"/>' +
        '<g fill="white"><ellipse cx="128.5" cy="101.5" rx="44" ry="48"/>' +
        '<path d="M48.5 205.5C64 185 95 171 128.5 171S193 185 208.5 205.5Q176 239.5 128.5 239.5T48.5 205.5Z"/></g>'
    );

    // Resolve saved defaults only in avatar fields, leaving uploaded images and external URLs alone.
    window.resolveSavedAvatar = value => {
        if (typeof value !== 'string' || value.length > 2048) return value;
        const match = /^(?:\.\/|\/)?assets\/(imessage\/)?default-(user|char)-avatar\.jpg(?:[?#].*)?$/.exec(
            value.startsWith(location.origin + '/') ? value.slice(location.origin.length) : value
        );
        if (!match || Boolean(match[1]) !== (match[2] === 'char')) return value;
        return match[1] ? window.U2_DEFAULT_CHAR_AVATAR_URL : window.U2_DEFAULT_USER_AVATAR_URL;
    };
})();
