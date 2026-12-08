

let array = [10,20,'Testing', 'Playwright',90,120]
console.log(array)

array[1] =150
console.log(array)

console.log("============================================================================================")

console.log(array[2])
console.log(array[10])

console.log(array.length)

console.log("============================================================================================")

array.push("learning")//add value end of array
array.push("study")

console.log(array)

console.log("============================================================================================")

array.pop() //remove last value from array
console.log(array)

console.log("============================================================================================")

array.unshift("Start") //add value start of array
console.log(array)

console.log("============================================================================================")

array.shift() // remove value start of array
console.log(array)

console.log("============================================================================================")

let num= ['Testing',30,60,'Robin','true', 900,50,'New']
num.splice(1,4)
console.log(num)