async function getPostAndAuthor(postId) {
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        const data = await res.json()
        const resUser = await fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`)
        const data2 = await resUser.json()
        console.log(`"${data.title}" by ${data2.name}`)
    }
    catch (err) {
        console.log("Error : ", err)
    }
}
getPostAndAuthor(1)