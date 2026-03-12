
const loginForm = document.getElementById("loginForm");
const signinForm = document.getElementById("signinForm");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const regEmailInput = document.getElementById("regEmail");
const regPasswordInput = document.getElementById("regPassword");
const confPassInput = document.getElementById("regConfermaPassword");

showRegister.addEventListener("click", function (){
    loginForm.style.display = "none";
    signinForm.style.display = "block";
});

showLogin.addEventListener("click", function () {
    signinForm.style.display = "none";
    loginForm.style.display = "block";
});


function saveCredentials() {

    const emailValue = regEmailInput.value;
    const passwordValue = regPasswordInput.value;
    const confermaValue = confPassInput.value;

    if (confermaValue !== passwordValue) {
        alert("Le password non coincidono");
        return;
    }


    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({
        email: emailValue,
        password: passwordValue
    });

    localStorage.setItem("users", JSON.stringify(users));
    
    alert("Registrazione effettuata!");

    signinForm.style.display = "none";
    loginForm.style.display = "block";
}


const btnSignin = signinForm.querySelector(".btn-signin"); 
const btnLogin = loginForm.querySelector(".btn-login"); 


btnLogin.addEventListener("click", function(e){
    e.preventDefault();

    if (emailInput.value === "" || passwordInput.value === "") {
        alert("Inserisci tutti i campi!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const utentiTrovati = users.find(
        (utenti) => utenti.email == emailInput.value && utenti.password == passwordInput.value);
    console.log(utentiTrovati);
    if(utentiTrovati){
        changePage("ToDoList.html")
        console.log(window.location.href);
    }else{
        alert(
            "email or password are wrong"
        )
        
    };
    
});

function changePage(newPageRef) {
    window.location.href=newPageRef
}

btnSignin.addEventListener("click", function(){
    if (regEmailInput.value === "" || regPasswordInput.value === "") {
        alert("Inserisci tutti i campi!");
        return;
    }
    saveCredentials();
});