const menuButton=document.querySelector('.menu');
const navLinks=document.querySelector('.links');
if(menuButton&&navLinks){menuButton.addEventListener('click',()=>navLinks.classList.toggle('open'));}
document.querySelectorAll('.links a').forEach(link=>link.addEventListener('click',()=>navLinks?.classList.remove('open')));