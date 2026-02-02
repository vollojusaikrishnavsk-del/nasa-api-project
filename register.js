const register=()=>{
    return ( 
        `<div class="form-container">
        <form action="">
            <div class="input-container">
                <h1>Register</h1>
            </div>
            <div class="input-container">
                <i class="fa-solid fa-file-signature"></i>
                <input type="text" name="name" placeholder="Enter a Name">
            </div>
            <div class="input-container">
                <i class="fa-solid fa-message"></i>
                <input type="text" name="email" placeholder="Enter a Email">
            </div>
            <div class="input-container">
                <i class="fa-solid fa-lock"></i>
                <input type="password" id="password" name="password" placeholder="Enter a Password">
                <i class="fa-solid fa-eye toggle-eye" data-target="password"></i>
            </div>
            <div class="input-container">
                <i class="fa-solid fa-lock"></i>
                <input type="password" id="confirm_password" name="confirm_password" placeholder="Confirm Password">
                <i class="fa-solid fa-eye toggle-eye" data-target="confirm_password"></i>
            </div>
            <div class="button-container">
                <button class="btmn"> Register</button>
            </div>
            </form>
    </div>`

    );
}
export let bindRegister=()=>{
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

    const passwordInput = document.querySelector('input[name="password"]');
    const confirmInput = document.querySelector('input[name="confirm_password"]');


    if (passwordInput && confirmInput) {
      const password = passwordInput.value;
      const confirmPassword = confirmInput.value;

      if (confirmPassword.length > 0) {
        if (password !== confirmPassword) {
          confirmInput.parentElement.style.border = "2px solid red";
        } else{
          confirmInput.parentElement.style.border = "2px solid #000";
        }
      } else {
        confirmInput.parentElement.style.border = "2px solid #000";
      }
    }
  });
});

})
document.addEventListener("click", (e) => {
  if (!e.target.classList.contains("toggle-eye")) return;

  const input = document.getElementById(e.target.dataset.target);
  if (!input) return;

  input.type = input.type === "password" ? "text" : "password";
});
const handleSubmit=(e)=>{
  e.preventDefault()
  console.log(playload);
  if(!playload.name||!playload.email||!playload.password||!playload.confirm_password){
    alert("Enter the all fields and every thing is !Required")
    return;
  }
  if(playload.password!=playload.confirm_password){
    alert("Both Password and Confirm Password are not same")
    return;
  }
  (async()=>{
    btm.innerText = "Registering......."
    try{
      let res = await fetch("http://localhost:3000/users",{
        method:"POST",
        body: JSON.stringify(playload),
        headers:{
          "Content-Type":"application/json"
        }
      })
      if(res.status=="201"){
        btm.innerText="Registered"
        alert("Registered Successfully")
      }else{
        alert("something went wrong")
      }
    }
    catch{
      btm.innerText = "Not Registered"
      console.log("ERROR!");
      console.log(error);
    }
  })()
  console.log("Form Submitted Successfully", playload);
  alert("Registration Successful 🎉");
}
form.addEventListener("submit", handleSubmit)
        
}

export default register;