console.log("Hello World");
let x = 3.141592652;
console.log(x); // 3.141592652
let y;
console.log(y); // undefined
const z = 2.5;
console.log(z);
//z = 5.0; // ERROR переприсваивать нельзя!!!
x = "Hello";
console.log(x);
console.log(typeof (x)); //string
console.log(typeof (z)); //number
console.log(typeof (y)); // undefined
y = x;
console.log(y, typeof (y)); //Hello string
console.log("y =", y); // y = Hello
console.log(`y=${y}`); // y=Hello

let res = 7 / 3;
console.log(res); //2.33333
res = 7 % 5;
console.log(res); //2

res = 7 + "UP";
console.log(res); //7UP

x = null;
console.log(x, typeof (x)); //null 'object' Артефакт

x = undefined;
console.log(x, typeof (x)); //undefined 'undefined'

res = null - 5;
console.log(res); //-5

res = true + 5;
console.log(res); //6

res = false * 5;
console.log(res); //0

res = "Hello" + 5;
console.log(res); //Hello5

res = "Hello" * 5;
console.log(res); //NaN

res = "6" - 5;
console.log(res); //1

res = 5 / null
console.log(res); //Infinity

res = -5 / null
console.log(res); //-Infinity

res = 5 / undefined
console.log(res); //NaN

res = 5 / 0
console.log(res); //Infinity

res = 0 / 0
console.log(res); //NaN

res = null / null
console.log(res); //NaN

res = "" / 0
console.log(res); //NaN