import {test,expect} from '@playwright/test'

test.afterEach(async() => {
 console.log('After each')
})

test.beforeAll(async() => {
 console.log('before All')
})

test.beforeEach(async() => {
 console.log('Before each')
})

test.afterAll(async() => {
 console.log('after All')
})

test('test1' ,async()=>{
console.log('This is Test Case 1')
})

test('test2' ,async()=>{
console.log('This is Test Case 2')
})

test('test3' ,async()=>{
console.log('This is Test Case 3')
})