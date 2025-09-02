// ====== Menu Responsivo ======
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navAnchors = document.querySelectorAll('.nav-links a');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('open');
});
navAnchors.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

// ====== Scroll Suave para os Menus ======
navAnchors.forEach(link => {
  link.addEventListener('click', function(e) {
    const hash = this.getAttribute('href');
    if(hash.startsWith('#')){
      e.preventDefault();
      document.querySelector(hash).scrollIntoView({behavior:'smooth'});
    }
  })
});

// ====== Menu ativo conforme scroll ======
const sections = document.querySelectorAll('[id^="inicio"],[id^="sobre"],[id^="habilidades"],[id^="projetos"],[id^="contato"]');
window.addEventListener('scroll', () => {
  let scroll = window.scrollY + 120;
  sections.forEach(section => {
    if(scroll >= section.offsetTop && scroll < section.offsetTop + section.offsetHeight) {
      navAnchors.forEach(link => link.classList.remove('active'));
      let active = document.querySelector('.nav-links a[href="#'+section.id+'"]');
      if(active) active.classList.add('active');
    }
  });
});

// ====== Scroll Reveal Suave ======
function revealSections() {
  const reveals = document.querySelectorAll('.section, .skills-grid .skill-card, .project-card, .contact-form');
  const trigger = window.innerHeight * 0.88;
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < trigger) {
      el.classList.add('active','reveal');
    }
  });
}
window.addEventListener('scroll', revealSections);
window.addEventListener('DOMContentLoaded', () => setTimeout(revealSections, 200));

// ====== Efeito hover interativo nos botões ======
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--x', (e.clientX-rect.left)+'px');
      btn.style.setProperty('--y', (e.clientY-rect.top)+'px');
    });
  });
});

// ====== Botão Voltar ao Topo ======
const btnTop = document.getElementById('to-top-btn');
if(btnTop) {
  window.addEventListener('scroll', () => {
    if(window.scrollY > 350) btnTop.classList.add('show');
    else btnTop.classList.remove('show');
  });
  btnTop.addEventListener('click', () => {
    window.scrollTo({top:0, behavior:'smooth'});
  });
}

// ====== Efeito typing real ======
document.addEventListener('DOMContentLoaded', () => {
  const typing = document.querySelector('.typing-effect');
  if (!typing) return;
  const texto = typing.textContent;
  typing.textContent = '';
  let i = 0;
  let intv = setInterval(() => {
    typing.textContent = texto.slice(0, i);
    i++;
    if (i > texto.length) { clearInterval(intv); typing.textContent = texto; }
  }, 48);
  typing.setAttribute('aria-label', texto);
});

// ====== Feedback visual do formulário de contato ======
const contactForm = document.querySelector('.contact-form');
const feedback = document.getElementById('contact-feedback');
if(contactForm && feedback) {
  contactForm.addEventListener('submit', function(e) {
    // Aceitamos redirect do Formspree mas mostramos feedback suave
    setTimeout(() => {
      feedback.textContent = 'Mensagem enviada com sucesso! Retornarei em breve.';
      feedback.classList.add('active');
      feedback.style.display = 'block';
      contactForm.reset();
      setTimeout(() => {
        feedback.classList.remove('active');
        feedback.style.display = 'none';
      }, 4200);
    }, 350);
  });
}

// ====== Acessibilidade extra para navegação por teclado ======
document.addEventListener('keyup', function(e){
  if(e.key === 'Tab') document.body.classList.add('user-is-tabbing');
});
