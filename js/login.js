// variables
let email = document.getElementById('email');
let password = document.getElementById('password');
let loginBtn = document.getElementById('loginBtn');
let storedEmail = localStorage.getItem('email');
let storedPassword = localStorage.getItem('password');
let iconPassword = document.getElementById('iconPassword');
// validate form login 

loginBtn.addEventListener('click' , (e) =>{
    e.preventDefault();
    if (email.value === '' || password.value === '') {
        alert('الرجاء ملء جميع الحقول');
    } else{
        if (email.value === storedEmail && password.value === storedPassword) {
            // alert('تم تسجيل الدخول بنجاح');
            window.location.href = 'index.html'; // Redirect to the main page after successful login
        } else if (email.value !== storedEmail || password.value !== storedPassword) {
            alert('البريد الإلكتروني غير مسجل');
        }
    }
})
iconPassword.addEventListener("click" , () =>{
    iconPassword.classList.toggle("fa-eye-slash");
    iconPassword.classList.toggle("fa-eye");
    // if المختصره 
    iconPassword.classList.contains("fa-eye")? password.type =  "text" : password.type = "password";
})