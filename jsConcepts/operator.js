//Arithmetic Operators

let a =10
let b =5

console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)
console.log(a%b)
console.log(a**b)//100000

console.log("==========================================================================================")

//Assignment Operators
let x=5;
x += 2; 
x*= 3; 
x -= 1; 
console.log(x);

console.log("==========================================================================================")

//Comparison Operators
console.log (5 == "5"); 
console.log (5 === "5"); 
console.log (10 > 3); 
console.log (4 <= 4);

console.log("==========================================================================================")

//Logical Operators
let age = 20;
let hasID = true;
console.log (age >= 18 && hasID); 
console.log (age < 18 || hasID); 
console.log (!hasID); 

console.log("==========================================================================================")
//String and Miscellaneous Operators:

let firstName = "Robin";
let lastName = "Roy";
console.log(firstName + " " + lastName); 

console.log (typeof 123); 

let nage = 18;
let result = nage >= 18 ? "Adult" : "Minor";
console.log(result);

console.log("==========================================================================================")

let price = 100;
let discount = 20;
let finalPrice = price - discount;
let isAffordable = finalPrice <= 100 && finalPrice > 0;
let label = isAffordable ? "Affordable" : "Costly";//ternary operator
console.log(finalPrice);
console.log(isAffordable);
console.log(label);

console.log("==========================================================================================")


let y=40
let z=20

let greaterno= y>z

let check = greaterno? "greater":"smaller"

console.log(check)

console.log("==========================================================================================")

