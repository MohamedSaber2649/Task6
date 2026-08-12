async function getUser(id) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        const user = await response.json()
        console.log(user.name)
        return user
    } catch (err) {
        console.log("Falied to get user : ", err)
    }

}
getUser(1);
