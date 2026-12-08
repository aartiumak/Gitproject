
let newtsValue : number = 21
console.log(newtsValue);

let tsName : string ='Robin'
tsName ='Roy'
console.log(tsName)

let floNumber:number =2.2
console.log(floNumber)

let newX : number =10
let newY:number=20.222
let z:number= newX * newY
console.log(z.toFixed(3));

console.log("=========================================================================================")

let age1: number=21
if(age1>=18){
    console.log('Adult')
}

console.log("=========================================================================================")

let tsMarks:number = 75
if(tsMarks >= 80){
    console.log('Pass')
}
else{
    console.log('Fail')
}
console.log("=========================================================================================")

//nested if
let tsAge : number =10
let citizen: boolean = true
if(tsAge >= 10){
    if(citizen){
        console.log("Eligible for Stay")
    }
}
console.log("=========================================================================================")

let weekDay: number=2

switch(weekDay){

    case 1:
        console.log('Monday');
        break

        case 2:
            console.log('Tuesday');
        break

        case 3:
            console.log('Wednesday');
        break

        default:
            console.log('Invalid Day');
        
        
        }

console.log("=========================================================================================")

let n : number=1
for(n=1;n<=5;n++){
 console.log(n)
}

console.log("=======================================================================================================")

for( let i : number =1;i<=5;i++ ){
    console.log(i)
}
console.log("=======================================================================================================")

for(let a:number=1;a<=5;a++){
    console.log(a)
}

console.log("=======================================================================================================")

let numbers :number = 5
for(let i2=1;i2<=numbers;i2++){
    console.log(`${i2}`)
}

console.log("=======================================================================================================")


let i3 :number =1
while(i3<=5){
    console.log(i3)
    i3++
}
console.log("=======================================================================================================")

let y1: number= 1

do{

    console.log(y1)
    y1++
}
while(y1<=3)

console.log("=======================================================================================================")

/* Data types in TS
number
let n:number=10
string
let m=string='Testing'
boolean
let bool:boolean=false
any:
let value:any
value=10
value='Test'
value=false  
void:
when function retuens nothing
function functionname(){

}    
function functionName():void{

}  

*/


let newArrays:any=[10,20,"test",60,50];

console.log(newArrays)

console.log("=======================================================================================================")

let newArrays1:Array<number>=[10,20,30,60,50];

console.log(newArrays1)

console.log("=======================================================================================================")

let newArrays2:number[]=[10,20,90,80,60,50];

console.log(newArrays2)

console.log("=======================================================================================================")

let arrNum :number[]=[1,2,3,4,5,6,7,8,9]

let sum: number=0;

for(let i:number=0;i<arrNum.length;i++){

    sum=sum+arrNum[i]
}

console.log("Sum of all the number are:-" +sum)
console.log("=======================================================================================================")


let nameNew:string="TypeScript"

console.log(nameNew.length)
console.log(nameNew.toUpperCase())
console.log(nameNew.toLowerCase())

console.log("=======================================================================================================")

interface Car{

    brand :string
    model:number
    year:number
    type:string
}

const car: Car ={

    brand :'TATA',
    model:2.5,
    year:2025,
    type:'Petrol'
}

console.log(car)

console.log("=======================================================================================================")
