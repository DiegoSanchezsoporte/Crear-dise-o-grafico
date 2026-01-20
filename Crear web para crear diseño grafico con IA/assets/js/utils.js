const Utils = {
    generateId: () => Math.random().toString(36).substr(2, 9),
    
    qs: (selector) => document.querySelector(selector),
    
    qsa: (selector) => document.querySelectorAll(selector),
    
    listen: (el, event, handler) => {
        const element = typeof el === 'string' ? Utils.qs(el) : el;
        if (element) element.addEventListener(event, handler);
    },
    
    hide: (el) => {
        const element = typeof el === 'string' ? Utils.qs(el) : el;
        if (element) element.classList.add('hidden');
    },
    
    show: (el) => {
        const element = typeof el === 'string' ? Utils.qs(el) : el;
        if (element) element.classList.remove('hidden');
    },
    
    debounce: (func, wait) => {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    },

    dataURLtoBlob: (dataurl) => {
        let arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1],
            bstr = atob(arr[1]), n = bstr.length, u8arr = new Uint8Array(n);
        while(n--){
            u8arr[n] = bstr.charCodeAt(n);
        }
        return new Blob([u8arr], {type:mime});
    }
};
