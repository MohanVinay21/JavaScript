 let js = 'cool';
console.log(2007+25+5);
// this is a single line comment
/* this is a 
      multi line 
          comment */
// data types
let num = 20; // this is number data type
let str = "javascript"; // this is string data type 
let bool = true; // this is boolean data type 
let week; //this is undefined data type
console.log(num);
console.log(str);
console.log(bool);
console.log(typeof(num));
console.log(typeof(str));
console.log(typeof(bool));
console.log(typeof(week));

//----------------------------
// operator precedence
//----------------------------

let now = 2026;
const age1 = now - 2007;
const age2 = now - 2010;
console.log(now - 2007 > now - 2010);
let x, y;
x = y = 25 - 5 - 10;//x=y=10
console.log(x, y);
const avg = (age1 + age2) / 2
console.log(age1, age2, avg);

//----------------------------
// strings and template literals
//----------------------------

const name1 = "mohan";
const job = "developer";
const dob = 2007;
const year = 2036;

const mohan = "I'm" + name1 + ", a " + (year - dob) + " years old " + job + "!";
console.log(mohan);
//this kind task is complicated, so we can use template literals to make it easier

const mohannew = `I'm ${name1}, a ${year - dob} years old ${job}!`;
console.log(mohannew);
console.log(`we can backtick instead of using the quotes`);
console.log("to create \n\
new line in quotes \n\
we use backslash \n\
which is complicated");
console.log(`to create
new line in backticks
is much easier`);

//----------------------------
// type conversion
//----------------------------

const typeconv = "2007";
console.log(typeconv + 18); // this will concatenate the string and nummber cause it is a string
// the Number() function will convert the string to nuber

console.log(Number(typeconv) +18); // this will add the number to the string
// the String() fuction is used to conver the number to string
console.log(String(23));

//type coercion
console.log("I am " + 23 + " years old"); // this will concatenate the string and number 
// the type coercion means when we are using more than one data type in an opetation,
//the javascript will convert the data type to the one that is needed to complete the operation
console.log("23"- "10" - 3); // this will subtract the string and number
console.log("23" + "10" + 3); // this will concatenate
// if we use other operators like *, /, %, >, they will perfrom the mathematical operations only

//----------------------------
// thruthy and falsy values
//----------------------------

console.log(Boolean(0)); // false
console.log(Boolean(undefined)); //false
console.log(Boolean("")); //false
console.log(Boolean(null)); //false
console.log(Boolean(" ")); //true
console.log(Boolean("mohan")); //true
console.log(Boolean({})); //true
console.log(Boolean('0')) //true
// In this we get false only when the value is 0, undefined, null, or empty string. All other values are true.

//----------------------------
// equality operator
//----------------------------

// == is called loose equality operator and === is called strict equality operator
if (18 === 18)
{
    console.log("you are adult");
    if(18 === "18")
    {
        console.log("you are adult"); // this will not be printed cause this will compare the data type also
    }
}
if(18 == 18)
{
    console.log("adult");
    if(18 == "18")
    {
        console.log("adult"); // this will be printed cause here type corercion is used to convert string to number
    }
}