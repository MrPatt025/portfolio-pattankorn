// Polyfill ResizeObserver for React Three Fiber/Canvas in Jest
global.ResizeObserver = class {
    observe() { }
    unobserve() { }
    disconnect() { }
};
require('@testing-library/jest-dom');
