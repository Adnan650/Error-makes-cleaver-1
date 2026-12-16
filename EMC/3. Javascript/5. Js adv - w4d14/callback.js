//Stack,  Web api=timer,   Queue   
// function first() {
//     console.log('first')
// }

// function second() {
//     first()
//     console.log('second')
// }

// function third(callback) {
//     callback()
//     console.log('third')
// }
// third(second)


// it use Web api  , Asynchronous, event loop
// console.log(1)

// // setTimeout(function,timer)

// setTimeout(function(){
//     console.log(2)
// },1000 *3)

// setTimeout(function() {
//     console.log(4)
// }, 1000 *1)

// setTimeout(function(){
//     console.log(5);
// })

// console.log(3)


//Changing to Synchronous
// Promise  new Promise(function(){})

function delay(){
    return new Promise(function(pass,fail){
        setTimeout(function(){
            console.log("paying")
            fail()
        },1000*5)
    })
}    

////////old way////////////
// console.log("Vijay paying 100")

// delay().then(function(){
//     console.log("vijay paid success")
// }).catch(function(){
//     console.log("vijay paid failed")
// })
////////////////////////

async function payment(){
    try{
        console.log("vijay paying 100")

        await delay()
        await delay()
        await delay()
        await delay()

        console.log("viyay paid success");
    }catch(err){
        console.log("viyay paid failure");
        await(delay()) //retry
    }
}

payment()

