// variables
// let const  var
// use only let const

const username = "anuraj ";
console.log(username);
console.log(typeof username);

let studentName = "Anuraj";
let email = "gautam@company.com";

email = "gautam@4.com"; // it all ow but
// let email ="gautamanutraj" // it not allow but  var allow this

console.log(email);
//  username="gautam"; // this is not allow because constant does not allow two time

// data types

/*
  String =""
  Number = 112235876
  Null = not 0
  Undefined
  object 
  array
  symbol
  boolean= true and false

  */

// String

const newString = new String("  Anuraj   "); // new object

console.log(typeof newString);
const studentInfo = "Anuraj";
const studentInfo1 = "gautam";

console.log(studentInfo.length);
console.log(studentInfo);
console.log(typeof studentInfo);
console.log(newString.toLowerCase());
console.log(newString.toUpperCase());
console.log(newString.trim()); // ,space hatauxa
console.log(newString.trimEnd()); // ,space hatauxa  only end bata
console.log(newString.trimStart()); // ,space hatauxa  only start bata
console.log(newString.charAt(5));
console.log(newString.indexOf("r"));
console.log(newString.includes("r")); // true ara false xa ki nai check garxa
console.log(newString.includes("G")); // true ara false xa ki nai check garxa

console.log(studentInfo.concat(" ", studentInfo1));

const url = "https://localhost20%.com";
console.log(url.replace("20%", "-"));

const fullname = "Anuraj - Gautam";
console.log(fullname.replace("Anuraj ", "Sumitra "));
console.log(fullname.split("-"));

// Array

const newArr = [1, 2, 3, 4];
newArr.push(5); // add number in end
console.log(newArr);
newArr.pop(); // remove from ends
console.log(newArr);
newArr.unshift(0); // add number start
console.log(newArr);
newArr.shift(); // remove from start
console.log(newArr);
const Name = ["gautam"];
console.log(newArr.indexOf(3));
console.log(newArr.join()); // convert into string

// const number = [1, 2, 3, 4];
// const newNumber =number.splice(1,2)
const number = [1, 2, 3, 4];
const newNumber = number.slice(1, 2);
console.log(number);
console.log(newNumber);

// console.log(number);

// console.log(number.splice(1, 3));

const marvelHeros = ["ironman", "Thor", "Spiderman"];
const dcheros = ["superman", "batman"];

const allheros = [...marvelHeros, ...dcheros]; // join like concat
console.log(allheros);
console.log(marvelHeros.concat(dcheros)); // join

// object

const userInfo = {
  name: "Anuraj",
  email: "gautamanuraj.com",
  isLoggedIn: true,
};
console.log(userInfo["email"]);

const obj1 = { a: 1, b: 2 };
const obj2 = { a: 4, b: 3 };
const obj3 = { ...obj1, ...obj2 };
console.log(obj3);

// object de-structute
const course = {
  coursename: "react ",
  price: 4000,
};

console.log(Object.keys(course));
console.log(Object.values(course));
console.log(Object.entries(course));
console.log(course.price);
const { price: p } = course;
console.log(p);

console.log(course.hasOwnProperty(course));

// function

function addNumber(num1, num2) {
  return num1 + num2;
}
const result = addNumber( 2,2);

console.log(result);

function cartPrice(...price){  // ... helps join all  200 3000
  return price;

}
console.log(cartPrice(200, 300 ,400))
