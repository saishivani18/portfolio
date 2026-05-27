// Small JS helpers for the portfolio
document.addEventListener('DOMContentLoaded',function(){
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;

  // Example: dynamically load projects (replace with your own data)
  const container = document.getElementById('projects-list');
  // Only populate dynamically if there is no static project content
  if(container && container.children.length === 0){
    const projects = [
      {title:'AI-Powered Mental Health Support Chatbot',desc:'Technologies: Python, NLP Concepts',link:'https://github.com/saishivani18'},
      {title:'AI-Powered Human Pose Estimation',desc:'Technologies: AI Concepts, Computer Vision',link:'https://github.com/saishivani18'}
    ];
    projects.forEach(p=>{
      const el = document.createElement('article');
      el.className = 'project-card';
      el.innerHTML = `<h4>${p.title}</h4><p>${p.desc}</p><p><a href="${p.link}" target="_blank" rel="noopener">View</a></p>`;
      container.appendChild(el);
    });
  }
  
  // Reveal sections with a small stagger
  const revealTargets = document.querySelectorAll('.section, .hero-text, .project-card');
  revealTargets.forEach((el, i) => {
    setTimeout(() => el.classList.add('reveal'), 80 * i);
  });
  
  // Theme toggle (dark/light) persisted in localStorage
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  function applyTheme(t){
    if(t === 'light'){
      root.style.setProperty('--bg-1','linear-gradient(180deg,#f6fbff,#e7f7ff)');
      root.style.setProperty('--muted','#5a6b7d');
      root.style.setProperty('--card','#ffffff');
      root.style.setProperty('--accent','#7c3aed');
      root.style.setProperty('--accent-2','#06b6d4');
      root.style.setProperty('--accent-gradient','linear-gradient(90deg,var(--accent),var(--accent-2))');
      document.body.style.color = '#072029';
      if(themeToggle) themeToggle.textContent = '🌙';
    } else {
      // dark
      root.style.setProperty('--bg-1','linear-gradient(180deg,#071026,#071a2a)');
      root.style.setProperty('--muted','#9fb0c8');
      root.style.setProperty('--card','rgba(255,255,255,0.03)');
      root.style.setProperty('--accent','#7c3aed');
      root.style.setProperty('--accent-2','#06b6d4');
      root.style.setProperty('--accent-gradient','linear-gradient(90deg,var(--accent),var(--accent-2))');
      document.body.style.color = '#eaf2fb';
      if(themeToggle) themeToggle.textContent = '🌓';
    }
  }
  
  // initialize theme
  const stored = localStorage.getItem('theme');
  applyTheme(stored === 'light' ? 'light' : 'dark');
  
  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const cur = localStorage.getItem('theme') === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', cur);
      applyTheme(cur);
    });
  }
});
