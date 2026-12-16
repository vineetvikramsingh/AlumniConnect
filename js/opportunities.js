'use strict';
const board=document.querySelector('.job-list');
for(const item of AC.read('opportunities',[])){
 const article=document.createElement('article');article.className='job panel';article.dataset.search=[item.title,item.company,item.location].join(' ');article.dataset.type=item.type;
 const icon=document.createElement('img');icon.src='../assets/icons/briefcase.svg';icon.alt='';icon.width=32;icon.height=32;article.append(icon);
 const details=document.createElement('div');const tag=AC.append(details,'span',item.type+' · Local board');tag.className='tag';AC.append(details,'h3',item.title);AC.append(details,'p',item.company+' · '+item.location);article.append(details);
 const button=AC.append(article,'button','Save opportunity');button.className='btn outline save-job';button.dataset.name=item.title;board.prepend(article);
}AC.bindActions();
const jobSearch=document.querySelector('#job-search'),jobType=document.querySelector('#job-type');
function filterJobs(){let total=0;document.querySelectorAll('.job').forEach(job=>{const show=job.dataset.search.toLowerCase().includes(jobSearch.value.trim().toLowerCase())&&(!jobType.value||job.dataset.type===jobType.value);job.hidden=!show;total+=Number(show);});document.querySelector('#job-count').textContent=total+' listing'+(total===1?'':'s');}
jobSearch.addEventListener('input',filterJobs);jobType.addEventListener('change',filterJobs);filterJobs();
