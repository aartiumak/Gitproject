

for(let x=1; x<=5;x++){

    for(let y=1; y<=3;y++){

        console.log(x,y)
   }
}

console.log("==========================================================================================")

for(let i=1;i<=5;i++){

    let pattern = ""

    for(let j=1; j<=i; j++){

        pattern=pattern +"* "
    }

    console.log(pattern)
}
  console.log("==========================================================================================")

for(let i=5;i>=1;i--){

    let pattern = ""

    for(let j=1; j<=i; j++){

        pattern=pattern +"* "// pattern +="* "
    }

    console.log(pattern)
}

console.log("==========================================================================================")

for(let i=1;i<=5;i++){

    let pattern = ""

    for(let j=1; j<=5; j++){

        pattern=pattern +"* "
    }

    console.log(pattern)
}
console.log("==========================================================================================")

const n=5

for(let i=1;i<=n;i++){

    let pattern = ""

    for(let j=1; j<=n; j++){

        pattern= pattern + j +" "
    }

    console.log(pattern)
}
console.log("==========================================================================================")


