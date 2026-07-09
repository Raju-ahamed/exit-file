const clickoption =()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(resp => resp.json())
        .then(data => {
            displayUser(data);
})

}

const displayUser = (userD) => {
const userAll = document.getElementById('userId');
for (const user of userD) {
    const li = document.createElement("li");
    li.innerText = user.name;
    userAll.appendChild(li);
    
}
}
