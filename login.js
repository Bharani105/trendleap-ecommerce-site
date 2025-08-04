let form = document.getElementById('login-form');
let loginEmail = document.getElementById('email');
let pass = document.getElementById('pass');

let emailError = document.getElementById('emailError');
let passwordError = document.getElementById('passError');
form.addEventListener('submit',(e)=>{
    e.preventDefault();

    let isValid = true;

    emailError.innerText="";
    passwordError.innerText= "";
    const emailValue = loginEmail.value.trim();
    if (!emailValue) {
        emailError.innerText="email is required";
        isValid = false;
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        emailError.innerText = "Enter matching email id";
        isValid = false;
    }

    if(isValid){
        let storeData = JSON.parse(localStorage.getItem("signupData"))
        if(!storeData){
            alert("User data not found,signup Form");
            return;
        }
        if (loginEmail.value===storeData.Email && pass.value===storeData.password) {
            alert("Login Successful");
            window.location.href="home.html"
            return;
        }
        else{
            alert("Invalid Credential")
        }
    }
}) 
