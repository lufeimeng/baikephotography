"use strict";
const viewButtons = [...document.querySelectorAll('[data-view]')];
const viewPanel = document.querySelector('.view-panel');
const viewCopy = {
  photo:['关注「是什么形式的内容」','图片、写真与摄影作品。','先认识图片领域的资料对象，再查具体发布方和作品记录。'],
  ai:['关注「与怎样的制作方式有关」','AI 生成图像的相关资料。','结合 AI 分类了解另一种查阅角度，具体制作方式与归类以记录为准。']
};
viewButtons.forEach(button => button.addEventListener('click', () => {
  viewButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const copy = viewCopy[button.dataset.view];
  viewPanel.querySelector('span').textContent = copy[0];
  viewPanel.querySelector('h3').textContent = copy[1];
  viewPanel.querySelector('p').textContent = copy[2];
}));
const chapterLinks = [...document.querySelectorAll('.chapter-nav a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) chapterLinks.forEach(link => {
      const active = link.hash === `#${entry.target.id}`;
      link.classList.toggle('current', active);
      if (active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
    });
  }, {rootMargin:'-10% 0px -65% 0px',threshold:0});
  chapterLinks.forEach(link => { const section = document.getElementById(link.hash.slice(1)); if (section) observer.observe(section); });
}
