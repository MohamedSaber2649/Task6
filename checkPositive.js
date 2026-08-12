function checkPositive(n) {
    return new Promise((resolve, reject) => {
        if (n > 0) resolve(`${n} is positive Number`)
        reject(`${n} is not Positive Number`)
    })
}
checkPositive(3).then((result)=>{
    console.log(result)
})
checkPositive(-9).catch((result)=>{
    console.log(result)
})