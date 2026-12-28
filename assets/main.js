
const toggle=document.querySelector('.menu-toggle');
if(toggle) toggle.addEventListener('click',()=>document.querySelector('.navlinks').classList.toggle('open'));
const search=document.querySelector('#productSearch');
if(search) search.addEventListener('input',()=>{const q=search.value.toLowerCase();document.querySelectorAll('[data-product]').forEach(card=>card.style.display=card.innerText.toLowerCase().includes(q)?'':'none')});
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{const f=btn.dataset.filter;document.querySelectorAll('[data-product]').forEach(card=>card.style.display=(f==='all'||card.dataset-category===f)?'':'none')}));
