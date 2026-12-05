// public/cybervault-inject.js
console.log("CyberVault Injection Active");

// Example: Auto-click every 100ms on the left mouse button
setInterval(() => {
    const event = new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: true
    });
    document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2).dispatchEvent(event);
}, 100);