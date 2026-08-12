function randomDelay(min, max) {
    return new Promise((resolve) => {
        let random = Math.floor(Math.random() * ((max * 1000) - (min * 1000) + 1)) + (min * 1000)
        setTimeout(() => {
            resolve(`Waited ${random}ms`)
        },random)
    })
}
randomDelay(5,10).then((wait)=>{
    console.log(wait)
})