const kotak= document.querySelector('.wrap')
const button = document.querySelector('.tr')
const kodok= document.querySelector('.wrap')

kotak.addEventListener('mouseenter', function(){
   this.style.transform='translateY(-5px)'
   this.style.boxShadow='0px 23px 35px rgb(2,2,51)';
})

kotak.addEventListener('mouseleave', function(){
  this.style.transform='translateY(0)'
  this.style.boxShadow= '0px 18px 30px rgb(2,2,51)';
})

const body = document.body;
const dark = document.querySelector(".dark");

button.addEventListener('click',function(){
  body.classList.toggle('dark')
})

