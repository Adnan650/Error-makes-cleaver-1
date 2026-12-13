// function greet(name, place) {
//     // console.log("hello, " + name + " " + place)
//     console.log(`hello, ${name} ${place}`)

//     return 0

//     console.log(`hello, ${name} ${place}`)
// }

// let returnVal = greet("vijay")
// console.log(returnVal)







// function fn1(){
//     console.log("im function 1");       //5
// }

// function fn2(fun){                       //2
//     console.log("im function 2");        //3
//     fun()                                //4
// }

// fn2(fn1)                                 // 1



// function fn1(){
//     console.log("im function 1");       //5
// }

// function fn2(callback){                  //2
//     console.log("im function 2");        //3
//     callback()                           //4
// }

// fn2(fn1)                                 // 1





// what is    console.log();    ??

// let vijay = {
//     speak: function () {
//         console.log("vijay is speaking")
//     }
// }

// vijay.speak()
// console.log(console)



// function counter() {
//     return function () {
//         console.log("inner function")
//     }
// }

// let count = counter()

// // console.log(count)
// count()




// // closures

// function counter() {
//     let count = 0;

//     return function () {
//         count = count + 1;
//         console.log(count);
//     }
// }

// let count = counter();
// // console.log(count)
// count();
// count();
// count();

// let count1 = counter();
// // console.log(count)
// count1();
// count();
// count1();



// Data type - Primitive and Non-primitive

let a = 1
let b = "string"
let c = true

console.log(typeof a)
console.log(typeof b)
console.log(typeof c)
console.log(typeof undefined)

console.log(typeof null) // => js error

//& Non-primitive

let arr = [1, 2]
let obj = { name: "vijay" }

console.log(typeof arr)
console.log(typeof obj)



