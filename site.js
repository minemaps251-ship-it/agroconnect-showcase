const $ = selector => document.querySelector(selector);
const root = 'assets/screenshots/';
function showImage(link, path, title) {
  const img = link.querySelector('img');
  img.alt = title;
  img.src = link.href = root + path;
  link.classList.toggle('portrait', /mobile|quote/.test(path));
}
function select(group, index) {
  group.querySelectorAll('button').forEach((b,i) => b.setAttribute('aria-pressed',String(i===index)));
}
const original = $('#note').textContent;
$('#roles').querySelectorAll('button').forEach((b,i) => b.onclick = () => {
  select($('#roles'),i);
  $('#firm').textContent = i ? 'Колос 001' : 'Рассвет 061';
  $('#bar i').style.width = i ? '100%' : '80%';
  $('#rows').lastElementChild.style.display = i ? 'none' : '';
  $('#total').textContent = i ? '915 700 ₽' : '1 160 340 ₽';
  $('#note').textContent = i ? 'Фермер видит только свою партию. За 80 т по 11 440 ₽ получается 915 200 ₽. Вместе с доставкой в резерве 915 700 ₽.' : original;
  showImage($('#contract'),(i?'farmer':'buyer')+'/contract.jpg',i?'Позиция фермера':'Состав договора закупщика');
});
const groups = [
 ['Главная','public','home Главная страница','dairy Выбор молочной продукции','vegetables Овощеводство','role Регистрация компании','sign-in Единый вход'],
 ['Закупщик','buyer','dashboard Кабинет закупщика','catalog Поиск пшеницы','new-lot Создание лота','orders Закрытые торги','lot Закупка 100 тонн','offers Предложения фермеров','comparison Сравнение стратегий · отдельный лот на 20 т','contract Две позиции договора','reserve Резерв по договору','documents Документы','mobile Договор на телефоне','mobile-items Позиции на телефоне'],
 ['Фермер','farmer','dashboard Задачи фермера','capacity-list Мощности','invitations Прямые приглашения','lot Лот закупщика','quote НДС и стоимость доставки','scope Объём к поставке','contract Позиция фермера','mobile-stock Остаток на складе','mobile-offer Отклик на телефоне'],
 ['Администратор','admin','overview Обзор системы','sections Разделы администрации','catalog Эталонный каталог','health Состояние сервисов','mobile Диагностика на телефоне']
];
let group = 0, index = 0;
function render(step=0) {
  const [,folder,...slides] = groups[group];
  index = (index+step+slides.length)%slides.length;
  const [name,...words] = slides[index].split(' ');
  const title = words.join(' ');
  showImage($('#photo'),folder+'/'+name+(name==='comparison'?'.png':'.jpg'),title);
  $('#label').textContent = title;
  $('#count').textContent = (index+1)+' / '+slides.length;
  select($('#groups'),group);
}
groups.forEach(([title],i)=>{
  const button = document.createElement('button');
  button.textContent = title;
  button.onclick = ()=>{group=i;index=0;render()};
  $('#groups').append(button);
});
$('#prev').onclick = ()=>render(-1);
$('#next').onclick = ()=>render(1);
render();
const dialog = $('dialog');
document.querySelectorAll('.zoom').forEach(a=>a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  $('dialog img').src = $('dialog a').href = a.href;
  $('dialog img').alt = a.querySelector('img').alt;
  dialog.showModal();
});
