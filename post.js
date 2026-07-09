const allPost =()=>{
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res => res.json())
    .then(data =>{
        showdetails(data);
    })
}
const showdetails =(users)=>{
    const allData = document.getElementById('displayPost');
    for (const user of users) {
        const div = document.createElement("div");
        div.classList.add("card");
        div.innerHTML = `
        <h1>UsserId =${user.id} </h1>
<h3> Name =${user.title}</h3>
<p>Body = ${user.body}</p>
<button> Show more </button>
        `;
        allData.appendChild(div);
    }
}