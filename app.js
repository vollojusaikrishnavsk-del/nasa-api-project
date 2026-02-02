// import login from "./login.js"
// import register, { bindRegister } from "./register.js";
// const anchors = document.querySelectorAll('a')
// const root = document.querySelector('#root')


// let obj ={
//     "/login":[login,],
//     "/register":[register,bindRegister]
// }
// anchors.forEach((a)=>{
//     a.addEventListener('click',(e)=>{
//         e.preventDefault()
//         // console.log(e.target.pathname);
//         history.pushState(null,"",`${e.target.pathname}`)
//         // console.log(location.pathname);
//         let path = location.pathname
//         root.innerHTML = obj[path][0]()
//         if(obj[path][1]) {
//           obj[path][1]()
//         }
//     })
// })
// window.addEventListener('popstate',()=>{
//     let path = location.pathname
//     if(path=="/index.html"){
//         root.innerHTML = ""
//     }else{
//         root.innerHTML=obj[path][0]()
//     }if(obj[path][1]){
//       obj[path][1]()
//     }
// })
import home, { bindHome } from "./home.js";
import login, { bindLogin } from "./login.js";
import register, { bindRegister } from "./register.js";

const root = document.querySelector("#root");

export function render1(path=window.location.pathname){
  // console.log(path);
  
  history.pushState(null,"",`${path}`)
  root.innerHTML = routes[path]?.[0]() || "";

  if (routes[path]?.[1]) {
    routes[path][1]();
  }
}

const routes = {
  "#/login": [login,bindLogin],
  "#/register": [register, bindRegister],
  "#/home" : [home,bindHome]
};

function render() {
  const path = location.hash;
  if (path===""){
    return ;
  }


  root.innerHTML = routes[path]?.[0]() || "";

  if (routes[path]?.[1]) {
    routes[path][1]();
  }
}

window.addEventListener("hashchange", render);
window.addEventListener("load", render);


