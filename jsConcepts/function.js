


function greeting(){

    console.log("All the best")
}
greeting()

console.log("==========================================================================")

let steps=10000
let workOutTime=60

if(steps>=8000){
    console.log("All the best")
    //greeting()
}
 if(workOutTime>=30){
  console.log("All the best")
 // greeting()
  

 }

 console.log("==========================================================================")

 function add(a,b){

   let result = a+b
   console.log(result)

   return result  // if we want to access the value outside 

 }

 let output= add(15,11)
 console.log(output)

 console.log("==========================================================================")

  function square(a){
    return a*a
  }
  let finalsq= square(20)
  console.log(finalsq)

  console.log("==========================================================================")

  function even(a){

    if(a % 2 == 0){

    console.log("even")
 }
 else
 {
  console.log("odd")
  
 }
}

 let out= even(15)
 

 console.log("==========================================================================")

 function number(a){

    if(a > 0){

    console.log("positive")
 }
 else if(a = 0){
 
  console.log("zero")
  
 }
 else {
  console.log("negative")

 }
}

 let output1= number(-1)
 console.log("==========================================================================")

 function largest(a,b,c){

  if(a>b &&  a>c){
    console.log("a is greater")
  }
  else if(b>a && b>c){
 
  console.log("b is greater")
  
 }
 else {
  console.log("c is greater")


 }
}
let output2= largest(10,20,30)

console.log("==========================================================================")

function percentage (a,b){
    
  return a/b*100

}

let output3 =percentage(500,600)
console.log(output3)

console.log("==========================================================================")

function factorial(n){

 let num = 1

   for(let i=5;i>=1;i--){

    num *= i
   
}
return num
}

console.log(factorial(5))

console.log("==========================================================================")

function Prime(b){

  for(let i=2;i< b;i++){

   if( b % i ==0){

    return false
   }
        return true

    }
  }
console.log(Prime(4))
console.log(Prime(5) )

console.log("==========================================================================")

const person= function(){
  console.log("welcome")
}
person()
console.log("==========================================================================")

let addition =function(x,y){
  return x+y
}

console.log(addition(8,9)) 

const finalValue =addition(10,10)
console.log(finalValue)

console.log("==========================================================================")

//Arrow function 

const multiple =(i,j) =>{

  return i*j
}
console.log(multiple(9,10))

console.log("==========================================================================")

const hello= () =>{
  console.log("this is tetsing class")
}
hello()
console.log("==========================================================================")

const adds =(m,n)=>{
  let k=m+n
  return k
  console.log(k)
}
console.log(adds(2,3))

console.log("==========================================================================")

function sumofTen(){

  let sum=0

  for(let i=1;i<=10;i++){


    sum +=i
  }
  return sum
}

console.log(sumofTen())

console.log("==========================================================================")

function palindromeNo(num){

   let original =num
   let rev =0

   while(num>0){

    let digit =num%10

    rev=(rev*10)+digit

    num= Math.floor(num/10)

   }

   return original == rev
}

console.log(palindromeNo(121))

console.log("==========================================================================")

function add(a,b){

     return a+b
}

console.log(add(5,6))

