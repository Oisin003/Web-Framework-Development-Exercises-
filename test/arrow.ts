//Function Declaration

// function factorial(value: number){
// 	let answer: number = 1;
// 	for(let i=value;i>0;i--)
// 	{
// 		answer=answer*i;
// 	}
// 	return answer;
// }

// console.log(factorial(4));
/////////////////////////////////////////

//Function Expression

// const factorial = function (value: number) {
//     let answer: number = 1;
//     for (let i = value; i > 0; i--) {
//         answer = answer * i;
//     }
//     return answer;
// }

// console.log(factorial(4));
//////////////////////////////////////////////////

//Arrow Function

// let factorial = (value: number) => {
//      let answer: number = 1;
//     for (let i = value; i > 0; i--) {
//         answer = answer * i;
//     }
//     return answer;
// }
// console.log(factorial(4));
/////////////////////////////////////////////////////

//Arrow Function

let addNum = (a: number, b: number) =>
{
    return a + b;
}

let maxVal = (a:number[]) => {
    return Math.max(...a);
}


console.log(addNum(1, 2));
console.log(maxVal([1, 2, 3, 4, 5, 6]));