
function add(a: number, b: number) {
    return a + b;
}

function max(a: number[]): number { 

    return Math.max(...a);
}

console.log(add(1, 2));
console.log(max([1, 2, 3, 4, 5, 6]));