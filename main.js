let toggle = document.getElementById('toggleDark');
let body = document.querySelector('body');
let heading = document.querySelector('h1');
let paragraph = document.querySelector('p');
let footer = document.querySelector('.footer');

toggle.addEventListener('click', function () {
  this.classList.toggle('fa-moon');
  this.classList.toggle('fa-sun');

  if (this.classList.contains('fa-sun')) {
    // Light Mode
    body.style.background = '#fff';
    body.style.color = '#000';
    heading.style.color = '#000';
    paragraph.style.color = '#000';
    footer.style.color = '#000';
    body.style.transition = '0.8s';
  } else {
    // Dark Mode
    body.style.background = '#000';
    body.style.color = '#fff';
    heading.style.color = '#fff';
    paragraph.style.color = '#fff';
    footer.style.color = '#fff';
    body.style.transition = '0.8s';
  }
});
let loader = document.querySelector('.loader');
window.onload=()=>{
    setTimeout(function(){
        loader.style.opacity='0';
        setTimeout(function(){
            loader.style.display = 'none';
        },500)
    },1500)
}

document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('.social-link');
    
    links.forEach((link, index) => {
        link.style.opacity = '0';
        link.style.transform = 'translateY(20px)';
        link.style.transition = `all 0.5s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
        }, 100);
    });
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const originalContent = this.innerHTML;
            
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>جار التحميل...</span>';
            this.style.pointerEvents = 'none'; 
            
            setTimeout(() => {
                this.innerHTML = originalContent;
                this.style.pointerEvents = 'auto';
                
                window.location.href = this.href;
            }, 1500);
        });
    });
    
    links.forEach(link => {
        link.addEventListener('mouseenter', function() {
            if(this.classList.contains('x')) {
                this.style.transform = 'rotate(-2deg) scale(1.05)';
            } else {
                this.style.transform = 'scale(1.05)';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});