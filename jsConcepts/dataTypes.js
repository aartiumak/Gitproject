/*
the type of data a variable is storing
1.Number
2.STRING
3.boolean
4.NULL
5.Big int
6.Symbol
7.Object
8.Undefined
9.Array's
10.Function
*/

let x=10
let y=20
let number=50
console.log(x,y,number);

/*
string  data type-A-Z 
1.using single quote:''
2.using double quote:""
3.using template literals/backtick: ` `
*/


let personName="robin";
let newName='test';
let studentName= `Testing`
console.log(personName,newName,studentName);

//boolean---true or false format

let studentEnrolled=true
console.log(studentEnrolled)
console.log(typeof(studentEnrolled))

//Null datatype--

errorMessage ='Invalid details'
errorMessage = null
console.log(errorMessage)
console.log(typeof(errorMessage))

/* output-
10 20 50
robin test Testing
true
boolean
null
object */

//Undefined dattype--variable is declared but no value is assigned to it

let b
console.log(b)

//bigInt--Any value that falls outside the range of number value
//-2^53 to +2^53-1

let bigInteger=2341256789n
console.log(bigInteger)

//symbol--purpose make  value unique

let j=Symbol("rahul")
let k=Symbol("rahul")
console.log( j == k)

let myName ='Robin\'s'
console.log(myName)

//let myMine ="Robin "said"  something"
//console.log(myMine)

