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
var factorial = function (value) {
    var answer = 1;
    for (var i = value; i > 0; i--) {
        answer = answer * i;
    }
    return answer;
};
console.log(factorial(4));
