const services=[
 ['Очистка деревянных срубов','Снимаем старые покрытия и загрязнения, проявляя естественную фактуру древесины.','Дерево','https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80'],
 ['Очистка кирпичной кладки','Удаляем нагар, копоть и остатки отделки с кирпичной поверхности.','Кирпич','https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=800&q=80'],
 ['Очистка бетона','Подготавливаем бетон и железобетон к ремонту, отделке или окраске.','Бетон','https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=800&q=80'],
 ['Удаление ржавчины и краски','Очищаем металл от коррозии, окалины и старого лакокрасочного слоя.','Металл','https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80'],
 ['Очистка натурального камня','Возвращаем каменным поверхностям аккуратный вид с учётом их особенностей.','Камень','https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=800&q=80'],
 ['Очистка фасадов зданий','Убираем въевшиеся загрязнения и следы атмосферного воздействия.','Фасады','https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=800&q=80'],
 ['Диски и металлические детали','Очищаем детали перед покраской, восстановлением или дальнейшей обработкой.','Металл','https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80'],
 ['Подготовка к покраске','Создаём чистую поверхность для надёжного сцепления нового покрытия.','Подготовка','https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80']
];
const projects=[
 ['Сруб из дерева','Дерево','https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80'],
 ['Кирпичная кладка','Кирпич','https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=900&q=80'],
 ['Металлическая деталь','Металл','https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80'],
 ['Бетонная поверхность','Бетон','https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=80'],
 ['Натуральный камень','Камень','https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80'],
 ['Очистка металла','Металл','https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=80']
];
const serviceGrid=document.querySelector('#serviceGrid');
serviceGrid.innerHTML=services.map((s,i)=>`<article class="service-card" data-service="${i}"><img loading="lazy" src="${s[3]}" alt="${s[0]}"><span class="card-number">0${i+1}</span><span class="card-arrow">↗</span><div class="card-text"><h3>${s[0]}</h3><p>${s[1]}</p></div></article>`).join('');
const projectGrid=document.querySelector('#projectGrid');
function renderProjects(filter='Все'){projectGrid.innerHTML=projects.filter(p=>filter==='Все'||p[1]===filter).map(p=>`<article class="project"><img loading="lazy" src="${p[2]}" alt="Визуальный пример обработки: ${p[0]}"><span class="beforeafter">ДО / ПОСЛЕ</span><div class="project-caption"><span>Визуальный пример · ${p[1]}</span><b>${p[0]}</b></div></article>`).join('')}
renderProjects();
document.querySelectorAll('.filters button').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filters .active')?.classList.remove('active');button.classList.add('active');renderProjects(button.dataset.filter)}));
const modal=document.querySelector('#serviceModal');
function showService(index){const s=services[index];modal.querySelector('img').src=s[3];modal.querySelector('img').alt=s[0];modal.querySelector('.modal-copy').innerHTML=`<div class="eyebrow">УСЛУГА · ${s[2].toUpperCase()}</div><h2>${s[0]}</h2><p>${s[1]} Перед началом работ оцениваем материал, состояние и доступ к поверхности, затем подбираем подходящий режим обработки.</p><p>Пескоструйный метод помогает убрать старую краску, коррозию и загрязнения, а также подготовить основу к дальнейшей отделке.</p><div class="price">Цена рассчитывается индивидуально</div><a class="btn" href="#calculator">Заказать услугу <b>↗</b></a>`;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
serviceGrid.addEventListener('click',e=>{const card=e.target.closest('.service-card');if(card)showService(Number(card.dataset.service))});
modal.querySelector('.modal-close').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
const serviceSelect=document.querySelector('select[name="service"]');services.forEach(s=>serviceSelect.add(new Option(s[0],s[0])));
document.querySelector('.upload input').addEventListener('change',e=>{document.querySelector('.file-name').textContent=e.target.files[0]?.name||'Файл не выбран'});
document.querySelector('#calcForm').addEventListener('submit',e=>{e.preventDefault();document.querySelector('.form-note').textContent='Оставьте заявку, и мы рассчитаем стоимость вашей работы индивидуально. Позвоните нам или напишите в удобный мессенджер — контакты ниже.';document.querySelector('#contacts').scrollIntoView({behavior:'smooth'})});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.section-head,.service-card,.work-copy,.project,.benefits article,.steps article,.review-note,.calc-content').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
