//create a variable without using object

let person=new Object()
person.name ='Robin'
person.age=25
person.salary=10000



let n1='test'
let n2=25
let n3=true

let students = {

    name :'Testing',
    age:25,
    grade:'A',
    schoolName:'XYZ',
    standard:10

}

console.log(students.name);
console.log(students['grade']);
console.log("================================================================================================================")

console.log(students);
students.age=40
console.log(students);
console.log("===================================================================================================================")

delete students.standard
console.log(students)

console.log("================================================================================================================")


let details = {


    name:'Roy',

    role:'tutor',

    schoolDetails:{

        nameOfSchool:'ABC',
        city:'Hyd'

    },

    greeting:function(){

        console.log("Hello")
    }
}

   details.greeting();
   
   console.log(details.name);

console.log("================================================================================================================")


console.log(Object.keys(details))
console.log(Object.values(details))

console.log("================================================================================================================")

console.log(details.schoolDetails.nameOfSchool)