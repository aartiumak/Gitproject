
class user{


    constructor(username,password){

      this.username= username
      this.password=password
  }

    introduce(){

        console.log(`My name is $(this.username} `);
    }

    passwordCheck(){

        console.log(`My name is $(this.username} `);
    }


}

let user1= new user('Test','Test@123')

console.log(user1);

console.log("====================================================================================================")

class students{

    constructor(name,age){

        this.name=name
        this.age=age
    }

    displayInformation(){

        console.log("name is :--" ,this.name)
        console.log("Age is :--" ,this.age)
    }
}

let student = new students('peter', 60)
student.displayInformation()


console.log("====================================================================================================")

class Car {

constructor(brandName,model){

    this.brandName=brandName

     this.model=model

}

start(){

    console.log(`start car`)
}

stop(){

    console.log(`stop car`)
}
}

let car = new Car('Abc','xyz')
car.start()
car.stop()

console.log("====================================================================================================")

class Grade {

    constructor(name,marks){

        this.name=name
        this.marks=marks
   }

   Average(){

         if(this.marks >= 90){
            console.log('A GRADE')

         }
         else if
         (this.marks >= 70){

            console.log('B GRADE')
         } 
         else {

            console.log('C GRADE')
         }


   }
    
}
let grade=new Grade('Aarti',95)
grade.Average()

console.log("============================================================================================")

class Rectangle {

    constructor(length,breath){

        
        this.length=length
        this.breath= breath
   }

   Area(){

     return this.length*this.breath
   }
}

   let result= new Rectangle(10,20)
   console.log(result.Area())

 console.log("========================================================================================================")  
 
 class ATM {

     constructor(Amount,Withdraw){

        
        this.Amount=Amount
        this.Withdraw= Withdraw
   }

   Deposit(){

     return this.Amount-this.Withdraw
   }
}

   let result1= new ATM(10000,2000)
   console.log(result1.Deposit())

 console.log("========================================================================================================")       

 class Number {

     constructor(num){

        
        this.num=num
        this.even="even"
        this.odd="odd"
        
   }

   Check(){
     
    if(this.num %2 == 0){
     return this.even
   }
   else {

      return this.odd
}

   }
}

   let result2= new Number(10)

   console.log(result2.Check())






   
