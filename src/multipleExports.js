(function iife() {
    console.log('iife')
})();

export function fn1() {
    console.log('fn1')
}

export function fn2() {
    console.log('fn2')
}

(async function DynamicFn() {
    console.log('DynamicFn')
    if (Math.random() >= 0.5) {
        const dynamicImport = await import('./barrelFiles');
        console.log(dynamicImport);
    }
})();

export function fn3() {
    console.log('fn3')
}
