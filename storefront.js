const menu=document.querySelector(".store-menu");
if(menu){menu.addEventListener("click",()=>{const navs=document.querySelectorAll(".store-nav");const open=!navs[0].classList.contains("store-open");navs.forEach(n=>n.classList.toggle("store-open",open));menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});}
