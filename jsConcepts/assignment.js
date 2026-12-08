
 let  s1="Aarti"
  let s2 =" "

  for(let i=s1.length-1;i>=0;i--){

      s2 = s2+s1[i]
  }
 console.log("rev the String:-- " +s2)


 console.log("======================================================================================")


 function StringRev(s3){

          return s3.split("").reverse().join("").split(" ").reverse().join(" ")
 }
 
   
 let string = StringRev("Pranali Tayade")                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
 console.log(string)

 console.log("======================================================================================")

 function palindrome(s4){

          let rev =  s4.split("").reverse().join("")

          if( s4 == rev){
            return true
          }
           return false

 }

 let string1 = palindrome("nitin")
 console.log(string1)

 console.log("======================================================================================")

   function vowels(s){

  const  s5 ="AEIOUaeiou"

   let count = 0

  for(const char of s){

     if (s5.includes(char)){

      count++
     }
  }
    return count
}

  
const s= "arti Umak"
console.log(vowels(s))

console.log("======================================================================================")

