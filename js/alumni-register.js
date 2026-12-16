'use strict';
const authForm=document.querySelector('.auth-form');
const dob=authForm.elements.namedItem('dob');if(dob)dob.max=new Date().toISOString().slice(0,10);
const photo=authForm.elements.namedItem('photo');
if(photo){
  const preview=document.createElement('img');preview.alt='Selected photo preview (not saved)';preview.hidden=true;preview.className='photo-preview';photo.after(preview);
  let previewUrl;
  photo.addEventListener('change',()=>{if(previewUrl)URL.revokeObjectURL(previewUrl);const file=photo.files[0];preview.hidden=true;photo.setCustomValidity('');if(!file)return;if(!file.type.startsWith('image/')||file.size>5*1024*1024){photo.setCustomValidity('Choose an image up to 5 MB.');return;}previewUrl=URL.createObjectURL(file);preview.src=previewUrl;preview.hidden=false;});
}
authForm.addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(authForm),role=authForm.dataset.role,mode=authForm.dataset.mode,email=String(data.get('email')).trim().toLowerCase();
  if(mode==='register'){
    const profile={role};for(const [key,value] of data){if(!['password','photo'].includes(key)&&typeof value==='string')profile[key]=value.trim();}
    const accounts=AC.read('accounts',{});accounts[role+':'+email]=profile;
    if(!AC.write('accounts',accounts)||!AC.write('profile',profile)){AC.status(authForm,'Local storage unavailable.');return;}
  }else{
    const accounts=AC.read('accounts',{});
    const name=email.split('@')[0].replace(/[._+-]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase())||'Member';
    const saved=accounts[role+':'+email]||{name,email,role};
    accounts[role+':'+email]=saved;
    if(!AC.write('accounts',accounts)||!AC.write('profile',saved)){AC.status(authForm,'Local storage unavailable.');return;}

  }
  if(!AC.write('session',{role,email})){AC.status(authForm,'Local storage unavailable.');return;}location.href=role+'-panel.html';
});
