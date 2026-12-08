const number=[10,20,30,60,50,90]
for (let n of number){
    console.log(n);
}

console.log("==========================================================================")

const fruits=['apple','mango','banana','grapes','kivi']
for(let n of fruits){
    console.log(n);
}

console.log("==========================================================================")

const numbers =[5,10,15,20,25]

for(const n of numbers){

    if(n%2 == 0){

        console.log(n)
    }
}
console.log("==========================================================================")

let value=[10,20,30,40,40]

let sum=0

for(let v of value){

    sum=sum+v
}

console.log(sum)

console.log("==========================================================================")

let text='JavaScript'

for(let t of text){
    console.log(t)
}

console.log("==========================================================================")

let count=0
for(let ch of text){
    count++
}
console.log(count)

console.log("==========================================================================")

let students={
    name:'aaarti',
    city:'Pune',
    grade:'A'
}

for(let k in students){
    console.log(k)
}

console.log("==========================================================================")
let student={
    name:'aaarti',
    city:'Pune',
    grade:'A'
}

for(let k in student){
    console.log(k + " : "+student[k])
}

console.log("==========================================================================")

