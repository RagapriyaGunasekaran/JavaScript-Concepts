/**
 * Why use or avoid var?
 * var is considered less safe than let or const due to its function scope and re-declaration ability.
 */

//Redeclaration and Re-assigning
var data; //declaration
data="info1"; //assigning
var data; //Redeclaration
data="info2"; //reassigning
console.log(data);

let a; //declaration
//let a;  //redeclaration-->not possible
a=12;  //assigning
a=13;  //reassigning-->possible

const PI=3.14;
//const PI=3.14; //redeclaration & reassigning is not possible


//Hoisting
console.log(name1)  //undefined
var name1="Raga Priya";
//console.log(name1);

let name2="Abi";
console.log(name2);

const PI1=3.14;

//Function scope and block scope
/**
 * Function Scope:
 * Syntax:
 * function function_name(){
 *          statement;
 * }
 * function_name();-->function call
 * 
 * Block Scope:
 * function function_name(){
 *      if(condition){
 *          statement ;--->block scope
 *      }
 * } 
 * function_name();-->function call
 */


//Hoisting with function
greet();
function greet(){
        console.log("Hello");
}

//Hoisting with Function Expression
//sayHello();-->it doesn't work ,it will throw an error (Type Error: sayHello is not a function)
var sayHello=function (){
    console.log("Function Expression");
}
sayHello();

//Real-Time Example
function processData(){
    if(true){
        console.log(data);  //undefined
        var data="Data Loaded";
        console.log(data);  //Data Loaded
    }
}
processData();

//Re-Declaration with function scope
function test(){
    var data1=25;
    var data1=35;  //Allowed
    console.log(data1);  //35

}
test();

//Re-declaration in different scope
let num1=10;
{
    let num1=20;
    console.log(num1);

}
console.log(num1);

//Reassigning in array using const
const arr=[1,2,3];
arr[0]=10;
console.log(arr); //[10,2,3]

//Reassigning properties in const objects
const obj={name:"Adam",age:23};
obj.age=10;
console.log(obj);

//Reassigning in loops
let sum=0;
for(i=0;i<=5;i++){
    sum+=i; //reassign sum in each iteration
}
console.log(sum); //15
