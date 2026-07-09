const loadUser = ()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(resp => resp.json())
        .then(data => showUser(data))
}
const showUser = (users)=>{
    for (const user of users) {
        console.log(user)
    }
}