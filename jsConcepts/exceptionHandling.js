try{
    console.log(x)
}
catch(error){

    console.log('Found an error')
    console.log(error.message)

}

finally{

    console.log('Finally block')
}

console.log("===========================================================================================")

let age=21
try{
    if(age>=18){
        throw "Not eligible"
    }

    console.log('Eligible ')
}
catch(error){

console.log(error)
}