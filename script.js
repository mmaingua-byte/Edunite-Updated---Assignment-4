document.addEventListener("DOMContentLoaded", () => {
  const bookForm = document.getElementById("bookForm");
  if (bookForm) {
    bookForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Your booking request has been received! We'll email you shortly.");
      bookForm.reset();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for contacting us! We'll respond shortly.");
      contactForm.reset();
    });
  }
});


// --- Interactive components JS ---
// Carousel (index.html)
class SimpleCarousel{
  constructor(container){
    this.container = container;
    this.track = container.querySelector('.carousel-track');
    this.slides = Array.from(this.track.children);
    this.index = 0;
    this.update();
    container.querySelector('.prev')?.addEventListener('click', ()=> this.prev());
    container.querySelector('.next')?.addEventListener('click', ()=> this.next());
  }
  update(){
    this.track.style.transform = `translateX(-${this.index * 100}%)`;
  }
  prev(){ this.index = (this.index -1 + this.slides.length)%this.slides.length; this.update(); }
  next(){ this.index = (this.index +1)%this.slides.length; this.update(); }
}

// Tabs
function initTabs(root=document){
  Array.from((root.querySelectorAll? root.querySelectorAll('.tab-list'): []) ) .forEach(tabList=>{
    const buttons = Array.from(tabList.querySelectorAll('button'));
    const panels = Array.from(root.querySelectorAll('.tab-panel'));
    buttons.forEach((b,i)=> b.addEventListener('click', ()=>{
      buttons.forEach(x=> x.setAttribute('aria-selected','false'));
      b.setAttribute('aria-selected','true');
      panels.forEach(p=> p.hidden = true);
      const id = b.getAttribute('data-target');
      const panel = root.querySelector(`#${id}`);
      if(panel) panel.hidden = false;
    }));
  });
}

// Accordion
function initAccordion(root=document){
  Array.from(root.querySelectorAll('.accordion-header')).forEach(h=>{
    h.addEventListener('click', ()=>{
      const content = h.nextElementSibling;
      const open = content.classList.toggle('open');
      if(open){ content.style.maxHeight = content.scrollHeight + 'px'; }
      else { content.style.maxHeight = null; }
    });
  });
}

// Modal
function initModals(){
  document.querySelectorAll('[data-open-modal]').forEach(btn=>{
    const id = btn.getAttribute('data-open-modal');
    const modal = document.getElementById(id);
    btn.addEventListener('click', ()=> modal.classList.add('open'));
  });
  document.querySelectorAll('.modal-close').forEach(btn=> btn.addEventListener('click', ()=>{
    btn.closest('.modal-backdrop').classList.remove('open');
  }));
  document.querySelectorAll('.modal-backdrop').forEach(b=> b.addEventListener('click', (e)=>{
    if(e.target === b) b.classList.remove('open');
  }));
}

// init on DOMContentLoaded
window.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.carousel').forEach(c=> new SimpleCarousel(c));
  initTabs(document);
  initAccordion(document);
  initModals();
});

// booking small enhancement
document.addEventListener('click', function(e){ if(e.target && e.target.id==='confirmBook'){ const msg = document.getElementById('confirmMsg'); if(msg){ msg.textContent='Booking confirmed — check your email for details.'; msg.classList.add('fade-in'); setTimeout(()=> msg.classList.remove('fade-in'), 900); } } });
