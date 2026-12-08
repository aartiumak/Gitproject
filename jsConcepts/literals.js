const name = "Robin"
const message = `Hello, ${name}!`
console.log(message)

const age = 25
const text = `I am ${age} years old. `
console.log(text)

let s1= "aa"
let s2=`Aarti ${s1} Umak`
console.log(s2)

const price = 100
const tax = 18                                               
const total= `Total amount is ${price + tax} `;
console.log(total)

const note = `Line one Line two Line three`;
console.log(note)

function tag (strings, value) 
{return strings [0] 
    +value.toUpperCase(); } 
const result = tag `Hello ${"world"}`
console.log(result)

let personName = "Robin"
let rage = 21
let job = 'QA'
let company = 'XYZ'


console.log("My name is "+ personName +"  and age is "+rage+ " working in "+company+"  my job is "+job)


console.log(`My name is ${personName} and age is ${rage} working in ${company}
company and title of job is ${job}`)

console.log(`My name is ${personName} `)


let a= `Aarti`
let b=  `Umak ${a}`
console.log(b)


