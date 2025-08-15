require('@testing-library/jest-dom');
require('jest-axe/extend-expect');
require('whatwg-fetch');
// Polyfill ResizeObserver for React Three Fiber/Canvas in Jest
global.ResizeObserver = class {
    observe() { }
    unobserve() { }
    disconnect() { }
};

// Polyfill IntersectionObserver for Framer Motion whileInView/viewport
if (typeof global.IntersectionObserver === 'undefined') {
    global.IntersectionObserver = class {
        constructor() { }
        observe() { }
        unobserve() { }
        disconnect() { }
    };
}

// Polyfill window.matchMedia for next-themes and responsive tests
if (!window.matchMedia) {
    window.matchMedia = function () {
        return {
            matches: false,
            addEventListener: () => { },
            removeEventListener: () => { },
            addListener: () => { },
            removeListener: () => { },
            dispatchEvent: () => false,
        };
    };
}
