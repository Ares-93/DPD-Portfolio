(() => {
 const root = document.querySelector('.portfolio-skills');
 const scroll = root?.querySelector('.portfolio-skills-scroll');
 const list = scroll?.querySelector('.portfolio-skills-list');
 if (!list || root.classList.contains('dpd-skills-ready')) return;
 const assets = new URL('./icons/', document.currentScript.src);
 const files = {'HTML':'html.png','CSS':'css.png','JavaScript':'javascript.png','Node.js':'nodejs.png','Next.js':'nextjs.png','React':'react.png','Tailwind CSS':'tailwind.png','Python':'python.png','MongoDB':'mongo.png','Figma':'figma.svg','Unity':'unity.svg'};
 for (const item of list.querySelectorAll('li')) {
   const file = files[item.textContent.trim()];
   if (!file) continue;
   const logo = document.createElement('img');
   logo.className = 'dpd-skill-icon';
   logo.alt = '';
   logo.width = 36; logo.height = 36;
   logo.src = new URL(file, assets).href;
   item.prepend(logo);
 }
 const copy = list.cloneNode(true);
 copy.removeAttribute('id');
 copy.classList.add('dpd-skill-copy');
 copy.setAttribute('aria-hidden','true');
 const track = document.createElement('div');
 track.className = 'dpd-skill-track';
 track.append(list,copy);
 scroll.append(track);
 root.classList.add('dpd-skills-ready');
})();