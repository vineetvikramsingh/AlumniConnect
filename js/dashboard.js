'use strict';
const profile=AC.read('profile',null),session=AC.read('session',null);
if(profile&&session&&['student','alumni'].includes(session.role)){location.replace(session.role+'-panel.html');}
function renderActivity(){const container=document.querySelector('#activity');const items=AC.read('activity',[]);container.replaceChildren();if(!items.length)container.textContent='No saved activity yet.';else items.forEach(item=>AC.append(container,'p',item.type+' — '+item.name));}
renderActivity();
function renderChat(){const container=document.querySelector('#chat-log');container.replaceChildren();AC.read('chat',[]).forEach(msg=>AC.append(container,'p','You: '+msg));}
renderChat();document.querySelector('#chat-form').addEventListener('submit',e=>{e.preventDefault();const input=e.currentTarget.querySelector('input'),value=input.value.trim();if(!value)return;const history=AC.read('chat',[]);history.push(value);if(AC.write('chat',history.slice(-30))){input.value='';renderChat();}else AC.toast('Local storage unavailable.');});
document.querySelector('[data-session]').addEventListener('click',()=>AC.dialog('Sample online class','Practice introducing yourself in 30 seconds: your name, your academic background, an interest and a thoughtful question. This is a preview, not a live class.'));
document.querySelector('#logout').addEventListener('click',()=>{if(confirm('Sign out and clear your current session?')){['profile','session'].forEach(AC.remove);location.href='../index.html';}});
