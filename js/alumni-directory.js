'use strict';
const search=document.querySelector('#search'),category=document.querySelector('#category');
function filterDirectory(){let total=0;document.querySelectorAll('#directory .profile-card').forEach(card=>{const show=card.dataset.search.toLowerCase().includes(search.value.trim().toLowerCase())&&(!category.value||card.dataset.category===category.value);card.hidden=!show;total+=Number(show);});document.querySelector('#result-count').textContent=total+' sample profile'+(total===1?'':'s');}
search.addEventListener('input',filterDirectory);category.addEventListener('change',filterDirectory);
