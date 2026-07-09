// const handlerUser =()=>{
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json())
//     .then(data => {
//         console.log(data)
//     })
//     .catch(error =>console.log("error Found",error))
// }
const handlerUser =async ()=>{
    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        console.log(data);
    }
    catch{
console.log("get error");
    }

}