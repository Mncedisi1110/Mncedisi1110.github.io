addEventListener("click",register);
 function register(){
    alert("Redirect To Registation Form");
    setTimeout(function register(){
     
     window.location.href = "RegistrationForm.html";
    },1000)
}

const form = document.getElementById('form')
const name = document.getElementById('name')
const lastname = document.getElementById('lastname')
const email = document.getElementById('email')
const password = document.getElementById('password')


form.addEventListener('submit', e => {
e.preventDefault();

checkInputs();
});

function checkInputs(){
 const nameValue = name.value.trim()
 const lastnameValue = lastname.value.trim()
 const emailValue = email.value.trim()
 const passwordValue = password.value.trim()

if(nameValue === ''){
    setErrorfor(name,'Inset name space blank');
}else{
    setSuccessfor(name);
}

if(lastnameValue === ''){
    setErrorfor(lastname, 'Insert Lastname');
}else{
    setErrorfor(lastname);
}

if(emailValue === ''){
    setErrorfor(email, 'Insert email.')
}else if(isEmail(emailValue)){
  setErrorfor(email, 'Insert Valid Email');
}else{
    setSuccessfor(email);

}

if(passwordValue === ''){
    setErrorfor(password, 'Insert password');
}
else if (passwordValue.length < 8){
    setErrorfor(password, 'Enter password with required length');
}else{
    setSuccessfor(password);
}
}
function setErrorfor(input,message){
    const formControl = input.parentElement;
    const small = formControl.QuerySelector('small');

    small.innerText = message;

    formControl.className = 'form-control error'
}
function setSuccessfor(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success'
}
function isEmail(email){
return !/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(emailInput.value);
}

