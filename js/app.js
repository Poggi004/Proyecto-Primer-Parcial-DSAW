// Menú adaptable y preferencia visual.
const $ = id => document.getElementById(id);
const menu = $('menu'), nav = $('nav'), tema = $('tema');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
function setTheme(light){document.documentElement.classList.toggle('light',light);tema.setAttribute('aria-pressed',String(light));}
try{setTheme(localStorage.getItem('tema')==='light');}catch(e){}
tema.addEventListener('click',()=>{const light=!document.documentElement.classList.contains('light');setTheme(light);try{localStorage.setItem('tema',light?'light':'dark');}catch(e){}});
// Carrusel de consejos.
const slides=[['Protege tus accesos','Una contraseña diferente por cuenta reduce el impacto de una filtración.'],['Haz copias de seguridad','Conserva respaldos de tus archivos importantes.'],['Verifica antes de confiar','No compartas códigos de acceso ni credenciales por mensajes.']];
let index=0;
function render(){const h=document.createElement('h3'),p=document.createElement('p');h.textContent=slides[index][0];p.textContent=slides[index][1];$('slide').replaceChildren(h,p);$('contador').textContent=`${index+1} / ${slides.length}`;}
if($('slide')){render();$('prev').onclick=()=>{index=(index+slides.length-1)%slides.length;render();};$('next').onclick=()=>{index=(index+1)%slides.length;render();};}
// Pregunta interactiva.
document.querySelectorAll('[data-correct]').forEach(b=>b.addEventListener('click',()=>{$('resultado').textContent=b.dataset.correct==='true'?'¡Correcto! Verifica por un medio independiente.':'Inténtalo nuevamente. No compartas credenciales.';}));
// Validación de contacto sin servidor.
if($('contacto'))$('contacto').addEventListener('submit',e=>{e.preventDefault();const checks=[['nombre',$('nombre').value.trim().length>=2,'Ingresa al menos dos caracteres.'],['correo',$('correo').validity.valid && !!$('correo').value.trim(),'Ingresa un correo válido.'],['mensaje',$('mensaje').value.trim().length>=10,'Escribe al menos diez caracteres.']];let first=null;for(const [id,ok,msg] of checks){$(id).setAttribute('aria-invalid',String(!ok));$(id).setAttribute('aria-describedby','error-'+id);$('error-'+id).textContent=ok?'':msg;if(!ok&&!first)first=$(id);}if(first){$('estado').textContent='Revisa los campos indicados.';first.focus();}else{$('estado').textContent='Mensaje validado correctamente. No se ha enviado a un servidor.';e.target.reset();}});
