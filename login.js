import {render1 } from "./app.js";
import home from "./home.js"
const login=()=>{
    return (
        `<div class="form-container">
      <form id="loginForm">
        <h1>Login</h1>

        <div class="input-container">
          <i class="fa-solid fa-envelope"></i>
          <input type="email" name="email" placeholder="Enter Email" />
        </div>

        <div class="input-container">
          <i class="fa-solid fa-lock"></i>
          <input type="password" name="password" placeholder="Enter Password" />
        </div>

        <div class="button-container">
          <button class="btmn">Login</button>
        </div>
      </form>
    </div>`
    );
        
}
export let bindLogin=()=>{
        const body = document.body
        const form = document.querySelector('form')
        const btm = document.querySelector(".btmn")
        const playload={}
        function createStar(nos){
    for(let i=0; i<nos;i++){
      const div= document.createElement("div")
      div.setAttribute("class","star")
      div.style.left= `${Math.ceil(Math.random()*window.innerWidth)}px`
      div.style.top= `${Math.ceil(Math.random()*window.innerHeight)}px`
      div.style.animationDelay=`${Math.ceil(Math.random()*1000)}ms`
      body.append(div)
    }
}
createStar(500)
        function createTypingEffect(){
        const div = document.createElement("div")
        div.setAttribute("class","fallingEffect")
        div.innerText = "💕"
        div.style.left= `${Math.ceil(Math.random()*window.innerWidth)}px`
        div.style.top= `${Math.ceil(Math.random()*window.innerHeight)}px`
        body.append(div)
        setTimeout(()=>{
        div.remove()
        },2000)

    }

document.querySelectorAll("input").forEach(input=>{
  input.addEventListener("input",(e)=>{
    playload[e.target.name]=e.target.value
    createTypingEffect()
  })
  document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", (e) => {
    playload[e.target.name] = e.target.value;
    createTypingEffect();
  });
});

})
const handleSubmit=(e)=>{
  e.preventDefault()
  console.log(playload);
  if(!playload.email||!playload.password){
    alert("Enter the all fields and every thing is !Required")
    return;
  }
  (async()=>{
    btm.innerText = "Signinng in.........!"
    try{
      let res = await fetch("http://localhost:3000/users")
      if(res.status==200){
        let data = await res.json()
        let user = data.find((ele)=>ele.email===playload.email)
        if(!user){
          alert("Incorrect Email");
          return;
        }else{
          if(user.password===playload.password){
            alert("Login Sucessfull!!")
            render1("#/home")
          }else{
            alert("Password is incorrect Please check it!!!!")
          }
        }
      }
    }
    catch(error){
      console.log(error);
    }finally{
      btm.innerText = "Login"
    }
  })()
}
form.addEventListener("submit", handleSubmit)
        
}
export default login;