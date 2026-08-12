function validPassword(password) {
    return new Promise((resolve, reject) => {
        if (password.length < 8) reject(`${password} is Short`)
            resolve(`${password} is Valid`)
    })
}
validPassword("PAssword785").then((valid)=>{
    console.log(valid)
})
validPassword("pass4").catch((notValid)=>{
    console.log(notValid)
})