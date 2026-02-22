// Hamburger Menu
document.getElementById('hamburger').addEventListener('click',function(){
document.getElementById('navLinks').classList.toggle('active');
});

// Tutup menu saat klik link
document.querySelectorAll('.nav-links a').forEach(function(link){
link.addEventListener('click',function(){
document.getElementById('navLinks').classList.remove('active');
});
});

// Scroll to Top Button
var stt=document.getElementById('scrollTop');
window.addEventListener('scroll',function(){
if(window.scrollY>400){stt.classList.add('show')}else{stt.classList.remove('show')}
});
stt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

// Fade In Animation on Scroll
var fades=document.querySelectorAll('.fade');
var observer=new IntersectionObserver(function(entries){
entries.forEach(function(entry){
if(entry.isIntersecting){entry.target.classList.add('v')}
});
},{threshold:0.1});
fades.forEach(function(el){observer.observe(el)});

// Order via WhatsApp
function order(paket){
var pesan='Halo MamaCatering, saya ingin pesan: '+paket+'. Mohon info lebih lanjut.';
var url='https://wa.me/6281234567890?text='+encodeURIComponent(pesan);
window.open(url,'_blank');
}