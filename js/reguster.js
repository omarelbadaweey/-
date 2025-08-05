//  variables 
let username = document.getElementById('username');
let email = document.getElementById('email');
let password = document.getElementById('password');
let regusterBtn = document.getElementById('regusterBtn');
// validate form reguster 
regusterBtn.addEventListener('click' , (e) =>{
    e.preventDefault();
    if (username.value === '' || email.value === '' || password.value === '') {
        alert('الرجاء ملء جميع الحقول');
    } else if(password.value.length < 6) {
        alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
    } else {
        localStorage.setItem('username', username.value);
        localStorage.setItem('email', email.value);
        localStorage.setItem('password', password.value);
        window.location.href = 'login.html';
    }
});
// 
iconPassword.addEventListener("click" , () =>{
    iconPassword.classList.toggle("fa-eye-slash");
    iconPassword.classList.toggle("fa-eye");
    // if المختصره 
    iconPassword.classList.contains("fa-eye")? password.type =  "text" : password.type = "password";
})