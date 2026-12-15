(()=>{
  const header=document.querySelector('.topbar'),nav=header.querySelector('nav');
  const contact=nav.querySelector('.nav-contact'),services=nav.querySelector('.service-link');
  const media=matchMedia('(max-width:900px)');
  const links=document.createElement('div');
  links.className='header-links';links.id='header-links';
  const button=document.createElement('button');
  button.type='button';button.className='header-menu-button';
  button.setAttribute('aria-controls',links.id);
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="menu-bars" d="M3 5h18M3 12h18M3 19h18"/><path class="menu-cross" d="M5 5l14 14M5 19L19 5"/></svg><span>Меню</span>';
  function show(open){
    button.setAttribute('aria-expanded',String(open));
    links.hidden=!open;
  }
  function arrange(){
    show(false);
    if(media.matches){
      links.append(...nav.querySelectorAll('a:not(.nav-contact)'));
      nav.append(button,links);
    }else if(links.isConnected){
      nav.append(...links.children);
      nav.insertBefore(contact,services);
      button.remove();links.remove();
    }
  }
  button.addEventListener('click',()=>show(links.hidden));
  header.addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(!link || links.hidden)return;
    show(false);
    const destination=document.getElementById(link.hash.slice(1));
    if(destination){
      destination.setAttribute('tabindex','-1');
      destination.focus({preventScroll:true});
      destination.addEventListener('blur',()=>destination.removeAttribute('tabindex'),{once:true});
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!links.hidden){show(false);button.focus()}
  });
  for(const event of ['pointerdown','focusin'])document.addEventListener(event,e=>{
    if(!links.hidden&&!header.contains(e.target))show(false);
  });
  media.addEventListener('change',arrange);
  arrange();
})();
