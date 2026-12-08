/*  
declaration keyword--let ,const,var
conditional kw- if,if else,switch
looping kw--for loop, while,do while
functional kw--fuction,class,object,constructor,this etc
 special kw- break and continue
 exception kw- try ,catch,finally,throw   

 */

 //let a = 15

 var x = 10

 var x = 15

 console.log(x);

 let y = 10
 //let y = 15 --Identifier 'y' has already been declared
 console.log(y);
 console.log('====================================================================================');
 var a=5  //this is at global level
 {
    var a=9 //this is at local level
    console.log(a);
 }

 console.log(a);

  console.log('====================================================================================');

 let b=5  //this is at global level
 {
    let b=9 //this is at local level
    console.log(b);
 }

 console.log(b);
console.log('====================================================================================');

 //const -fixed value

  const name= 'Robin'
  // const  name= 'Robin'
  console.log(name);
console.log('====================================================================================');

  const pi =3.14
  {
  let  pi=3.16
  console.log(pi)
}

console.log(pi)
console.log('====================================================================================');

let c= 100
c=200
console.log(c)

const d=100
//d=150
console.log(d)






