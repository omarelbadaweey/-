// variables 
let login = document.getElementById('login');
let reguster = document.getElementById('reguster');
let account = document.getElementById('account');
let storedEmail = localStorage.getItem('email');
let storedUser = localStorage.getItem('username');
let storedPassword = localStorage.getItem('password');
// variables section programing courses
let front = document.getElementById('front');
let back = document.getElementById('back');
let mobileApp = document.getElementById('mobileApp');
let ui_ux = document.getElementById('ui_ux');
// variables section english courses
let English = document.getElementById('English');
let German = document.getElementById('German');
let French = document.getElementById('French');
let Spanish = document.getElementById('Spanish');
// variables slider 
let imgContent = document.getElementById('imgContent');
let imgContainer = document.getElementById('imgContainer');
imgSrc = [
  'img/Front.png',
  'img/back.webp',
  'img/ui&ux.webp',
  'img/English.jpg',
  'img/German.png',
  'img/French.jpg',
  'img/Spanish.webp',
  'img/mobile app.jpg',
  ];
let i = 0;
//  check if user is logged in
if (storedUser) {
  login.classList.add('hidden');
  reguster.style.display = 'none';
  account.textContent += storedUser;
  account.classList.remove('hidden');
}
//  front-end course details
front.addEventListener('click' , (e) => {
  e.preventDefault(); 
  if(storedEmail){
    window.location.href = 'front.html';
  }else{
    alert('الرجاء تسجيل الدخول لعرض التفاصيل');
  }
});
//  back-end course details
back.addEventListener('click' , (e) => {
  e.preventDefault(); 
  if(storedEmail){
    window.location.href = 'back.html';
  }else{
    alert('الرجاء تسجيل الدخول لعرض التفاصيل');
  }
});
//  mobileApp course details
mobileApp.addEventListener('click' , (e) => {
  e.preventDefault(); 
  if(storedEmail){
    window.location.href = 'mobile app.html';
  }else{
    alert('الرجاء تسجيل الدخول لعرض التفاصيل');
  }
});
//  ui_ux course details
ui_ux.addEventListener('click' , (e) => {
  e.preventDefault(); 
  if(storedEmail){
    window.location.href = 'ui&ux.html';
  }else{
    alert('الرجاء تسجيل الدخول لعرض التفاصيل');
  }
});
//  English course details
English.addEventListener('click' , (e) => {
  e.preventDefault(); 
  if(storedEmail){
    window.location.href = 'English.html';
  } else {
    alert('الرجاء تسجيل الدخول لعرض التفاصيل');
  }
});
//  German course details
German.addEventListener('click' , (e) => {
  e.preventDefault(); 
  if(storedEmail){
    window.location.href = 'German.html';
  } else {
    alert('الرجاء تسجيل الدخول لعرض التفاصيل');
  }
});
//  French course details
French.addEventListener('click' , (e) => {
  e.preventDefault(); 
  if(storedEmail){
    window.location.href = 'French.html';
  } else {
    alert('الرجاء تسجيل الدخول لعرض التفاصيل');
  }
});
//  Spanish course details
Spanish.addEventListener('click' , (e) => {
  e.preventDefault(); 
  if(storedEmail){
    window.location.href = 'Spanish.html';
  } else {
    alert('الرجاء تسجيل الدخول لعرض التفاصيل');
  }
});

function changeImage() {
  imgContent.src = imgSrc[i];
  i++;
  if (i >= imgSrc.length) {
    i = 0;
  }
}
setInterval( changeImage , 1000)