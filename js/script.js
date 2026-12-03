'use strict';
// ===== Данные: 36 тем СРС 1.2 =====
const MS = 'https://learn.microsoft.com/windows/', SUP = 'https://support.microsoft.com/windows',
  INTEL = 'https://www.intel.com/content/www/us/en/support.html', AMD = 'https://www.amd.com/en/support',
  SAM = 'https://semiconductor.samsung.com/consumer-storage/support/', UEFI = 'https://uefi.org/specifications',
  SYS = 'https://learn.microsoft.com/sysinternals/', JED = 'https://www.jedec.org/', NVME = 'https://nvmexpress.org/specifications/';
const topics = [
  ['Основные понятия аппаратного обеспечения. Устройства ПК', 'Аппаратное обеспечение (hardware) — все физические компоненты компьютера. Оно включает устройства ввода, вывода, обработки и хранения данных.', ['Hardware: физическая часть ПК', 'Периферия: внешние устройства', 'Шина: канал обмена данными'], INTEL],
  ['Классификация компьютеров и их компонентов', 'Компьютеры делят по назначению и мощности: суперкомпьютеры, серверы, ПК, ноутбуки, планшеты, встраиваемые системы. Компоненты делят на внутренние и внешние.', ['Сервер: ПК для сетевых задач', 'Ноутбук: мобильный ПК', 'Встраиваемая система: ПК внутри устройства'], INTEL],
  ['Архитектура ПК: принципы фон Неймана', 'Джон фон Нейман предложил схему: программа и данные лежат в одной памяти, а команды выполняются последовательно. Эта схема лежит в основе большинства современных компьютеров.', ['АЛУ: выполняет вычисления', 'УУ: управляет выполнением команд', 'Память: хранит программу и данные'], INTEL],
  ['Системный блок: состав и назначение устройств', 'Системный блок — корпус с основными узлами ПК. Внутри находятся материнская плата, процессор, память, накопители и блок питания.', ['Корпус: форм-факторы ATX, mATX, ITX', 'Слот расширения: PCIe для видеокарт и плат', 'Отсек: место для накопителей'], INTEL],
  ['Материнская плата: назначение, структура, интерфейсы', 'Материнская плата соединяет все компоненты ПК. На ней расположены сокет, слоты памяти, чипсет, разъёмы питания и интерфейсы подключения.', ['Сокет: гнездо процессора', 'Чипсет: набор логики платы', 'Интерфейсы: SATA, M.2, USB, PCIe'], AMD],
  ['Процессор: характеристики и роль в вычислениях', 'Процессор (CPU) выполняет команды программ. Его возможности определяют число ядер, тактовая частота, кэш и техпроцесс.', ['Ядро: независимый вычислитель', 'Частота: тактов в секунду, ГГц', 'Кэш: быстрая память внутри CPU'], INTEL],
  ['Оперативная память и накопители данных (HDD, SSD, NVMe)', 'ОЗУ хранит данные работающих программ и очищается при выключении. HDD, SSD и NVMe сохраняют данные постоянно и отличаются скоростью.', ['DDR5: современный тип ОЗУ', 'HDD: жёсткий диск с магнитными пластинами', 'NVMe: SSD на шине PCIe, самый быстрый'], NVME],
  ['Блок питания и периферийные устройства', 'Блок питания (БП) преобразует переменный ток сети в постоянные напряжения для компонентов. Периферия — это мониторы, клавиатуры, принтеры и другие внешние устройства.', ['Мощность БП: измеряется в ваттах', '80 Plus: сертификат эффективности', 'Периферия: ввод и вывод данных'], INTEL],
  ['Средства охлаждения и их обслуживание', 'Охлаждение отводит тепло от процессора и видеокарты. Пыль и высохшая термопаста ухудшают охлаждение, поэтому их нужно периодически убирать и менять.', ['Кулер: радиатор с вентилятором', 'Термопаста: улучшает передачу тепла', 'СЖО: система жидкостного охлаждения'], AMD],
  ['Жизненный цикл компьютера и его сопровождение', 'Жизненный цикл включает выбор, закупку, ввод в эксплуатацию, обслуживание, модернизацию и утилизацию. На каждом этапе ведётся учёт и документация.', ['Апгрейд: замена компонентов на лучшие', 'Инвентаризация: учёт оборудования', 'Утилизация: безопасный вывод из эксплуатации'], INTEL],
  ['Сборка и разборка системного блока', 'Сборку выполняют в порядке: процессор, охлаждение, память на плате, плата в корпус, накопители, БП, кабели. Работать нужно с антистатической защитой.', ['ESD: статическое электричество', 'Фронт-панель: кнопки и USB корпуса', 'Ключ разъёма: защита от неверной установки'], AMD],
  ['Аппаратное обеспечение ПК: основные устройства и обслуживание', 'Плановое обслуживание включает чистку от пыли, проверку кабелей и температур, замену термопасты. Оно продлевает срок службы оборудования.', ['ТО: техническое обслуживание', 'S.M.A.R.T.: самодиагностика накопителя', 'Профилактика: чистка и проверка по графику'], INTEL],
  ['Понятие программного обеспечения: системное и прикладное', 'ПО — это программы и данные для работы компьютера. Системное ПО управляет оборудованием, прикладное решает задачи пользователя.', ['ОС: основа системного ПО', 'Прикладное ПО: офис, браузеры, игры', 'Лицензия: условия использования ПО'], SUP],
  ['Функции и роль операционной системы', 'Операционная система управляет процессами, памятью, файлами и устройствами. Она же предоставляет пользователю интерфейс.', ['Ядро: центральная часть ОС', 'Процесс: запущенная программа', 'Файловая система: NTFS, FAT32, exFAT'], MS],
  ['Драйверы и служебные программы', 'Драйвер — программа, позволяющая ОС работать с устройством. Служебные программы (утилиты) помогают обслуживать систему.', ['Драйвер: связь ОС и устройства', 'Диспетчер устройств: управление драйверами', 'Откат драйвера: возврат старой версии'], SUP],
  ['Утилиты для диагностики компьютера', 'Диагностические утилиты проверяют состояние процессора, памяти, дисков и системы. Они помогают найти причину неисправности.', ['CPU-Z: сведения о железе', 'MemTest86: проверка ОЗУ', 'CrystalDiskInfo: состояние накопителя'], SYS],
  ['Средства мониторинга температуры и производительности', 'Мониторинг показывает нагрузку, частоты и температуры компонентов в реальном времени. Критический перегрев приводит к замедлению и сбоям.', ['Диспетчер задач: нагрузка ПК', 'HWMonitor: датчики температуры', 'Троттлинг: снижение частоты от перегрева'], SYS],
  ['Антивирусные программы и средства защиты', 'Антивирус обнаруживает и удаляет вредоносные программы. Дополнительно используют брандмауэр, обновления системы и осторожность в сети.', ['Microsoft Defender: встроенная защита', 'Брандмауэр: фильтр сетевого трафика', 'Фишинг: обман для кражи данных'], SUP],
  ['Архиваторы и менеджеры файлов', 'Архиваторы сжимают файлы и объединяют их в архивы. Менеджеры файлов упрощают копирование, перемещение и поиск.', ['ZIP, 7z, RAR: форматы архивов', 'Проводник: файловый менеджер Windows', 'Степень сжатия: компромисс размера и скорости'], SUP],
  ['Программы для резервного копирования', 'Резервное копирование создаёт копии данных на случай потери. Копии бывают полные, разностные и инкрементные.', ['Правило 3-2-1: 3 копии, 2 носителя, 1 вне офиса', 'История файлов: встроенный бэкап Windows', 'Образ системы: копия всего диска'], MS],
  ['Средства оптимизации работы операционной системы', 'Оптимизация ускоряет работу ПК: отключение лишней автозагрузки, обновление драйверов, очистка диска и дефрагментация HDD. Для SSD выполняется TRIM.', ['Дефрагментация: упорядочивание данных на HDD', 'TRIM: очистка блоков на SSD', 'План электропитания: баланс скорости и энергии'], SUP],
  ['Подготовка компьютера к установке операционной системы', 'Перед установкой проверяют минимальные требования, сохраняют данные и готовят драйверы. Также выбирают версию ОС и носитель.', ['Системные требования: минимум для ОС', 'Резервная копия: защита данных', 'Лицензионный ключ: активация Windows'], 'https://www.microsoft.com/windows/windows-11-specifications'],
  ['Установка Windows: этапы и особенности', 'Установка включает загрузку с носителя, выбор языка, разметку диска, копирование файлов и первичную настройку. Чистая установка удаляет старую систему.', ['Чистая установка: на отформатированный диск', 'Обновление: с сохранением данных', 'OOBE: первоначальная настройка'], SUP],
  ['Установка и настройка ОС', 'После установки обновляют систему, ставят драйверы и настраивают параметры. Также устанавливают нужные программы и защиту.', ['Windows Update: обновления', 'Параметры: центр настройки', 'Точка восстановления: страховка перед правками'], SUP],
  ['Настройка пользовательских учетных записей', 'Учётные записи разделяют права и данные пользователей. Администратор управляет системой, обычный пользователь работает с ограничениями.', ['Администратор: полные права', 'UAC: запрос на повышение прав', 'Пароль и PIN: защита входа'], MS],
  ['Управление автозагрузкой приложений', 'Автозагрузка запускает программы вместе с Windows. Лишние записи замедляют старт системы, их отключают в диспетчере задач.', ['Автозагрузка: запуск при входе в систему', 'Влияние на запуск: оценка нагрузки', 'msconfig: настройка запуска'], SYS],
  ['Очистка системы от временных файлов и мусора', 'Временные файлы, кэш и старые обновления занимают место на диске. Их удаляют средствами «Очистка диска» и «Контроль памяти».', ['%temp%: папка временных файлов', 'Контроль памяти: автоочистка', 'Корзина: хранилище удалённых файлов'], SUP],
  ['Восстановление системы после сбоев', 'Если Windows не запускается, помогают среда восстановления, точки восстановления и безопасный режим. Крайний вариант — сброс или переустановка.', ['WinRE: среда восстановления', 'Безопасный режим: загрузка с минимумом драйверов', 'Сброс ПК: возврат к заводскому состоянию'], SUP],
  ['Настройка сетевых параметров и подключения к интернету', 'Для выхода в интернет задают IP-адрес, маску, шлюз и DNS. Чаще всего адреса выдаёт роутер автоматически по DHCP.', ['IP-адрес: адрес ПК в сети', 'DHCP: автоматическая выдача адресов', 'DNS: перевод имён сайтов в IP'], MS],
  ['Создание загрузочных носителей и работа с BIOS/UEFI', 'Загрузочная флешка создаётся утилитой Media Creation Tool или Rufus. BIOS/UEFI позволяет выбрать порядок загрузки и настроить оборудование.', ['UEFI: современная замена BIOS', 'Secure Boot: защита загрузки', 'Boot Menu: выбор загрузочного устройства'], UEFI],
  ['Разделение и форматирование жесткого диска', 'Диск делят на разделы, на каждом создают файловую систему. Стиль разделов бывает MBR (старый) и GPT (современный).', ['Раздел: часть диска', 'GPT: стиль разделов для UEFI', 'Форматирование: создание файловой системы'], MS],
  ['Создание и восстановление точек восстановления системы', 'Точка восстановления хранит состояние системных файлов и реестра. С её помощью можно откатить систему после неудачной установки или настройки.', ['Защита системы: включение точек', 'rstrui: запуск восстановления', 'Откат: возврат к прежнему состоянию'], SUP],
  ['Контроль безопасности и резервное копирование данных', 'Безопасность обеспечивают обновления, антивирус, шифрование и права доступа. Резервные копии защищают данные от сбоев и вирусов-шифровальщиков.', ['BitLocker: шифрование диска', 'Права доступа: кто что может делать', 'Шифровальщик: вирус, блокирующий файлы'], MS],
  ['Работа с реестром и системными службами', 'Реестр хранит настройки Windows и программ. Службы — фоновые процессы, управляемые через services.msc. Неосторожные правки реестра опасны.', ['regedit: редактор реестра', 'Служба: фоновая программа', 'Экспорт ветки: копия перед изменением'], MS],
  ['Комплексное техническое обслуживание ПК', 'Комплексное ТО объединяет чистку, проверку железа, обновление ПО, проверку безопасности и резервное копирование. Его выполняют по регламенту.', ['Регламент: график работ', 'Чек-лист: список проверок', 'Журнал обслуживания: учёт работ'], INTEL],
  ['Контрольный урок по настройке ПО и работе с утилитами', 'Итоговое повторение: диагностика, настройка ОС, защита и восстановление. Проверьте себя вопросами ниже и ответами в схеме темы.', ['Диагностика: найти причину сбоя', 'Настройка: привести ОС в порядок', 'Восстановление: вернуть работу ПК'], MS],
];
const groups = [['Аппаратное обеспечение', 0, 12], ['Программное обеспечение и ОС', 12, 22], ['Установка и настройка ОС', 22, 30], ['Обслуживание, безопасность, диагностика', 30, 36]];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* хранилище недоступно */ } }
};
const groupOf = i => groups.find(([, a, b]) => i >= a && i < b)[0];

// ===== Схема (SVG) по теме =====
const schema = (i) => {
  const [title, , terms] = topics[i];
  const nodes = terms.map((t, k) => {
    const x = 20 + k * 115, label = t.split(':')[0];
    return `<line x1="180" y1="70" x2="${x + 50}" y2="140" stroke="#94a3b8" stroke-width="2"/><rect x="${x}" y="140" width="100" height="44" rx="10" fill="#7c3aed"/><text x="${x + 50}" y="167" text-anchor="middle" fill="#fff" font-size="11">${label.length > 14 ? label.slice(0, 13) + '…' : label}</text>`;
  }).join('');
  return `<svg class="schema-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Схема темы ${i + 1}"><rect width="360" height="200" fill="#eef2ff"/><rect x="80" y="20" width="200" height="50" rx="12" fill="#2563eb"/><text x="180" y="42" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Тема ${i + 1}</text><text x="180" y="58" text-anchor="middle" fill="#dbeafe" font-size="10">${title.length > 34 ? title.slice(0, 33) + '…' : title}</text>${nodes}</svg>`;
};

// ===== Мини-тест: угадать определение термина =====
const quiz = (i) => {
  const parts = topics[i][2].map(t => { const [a, ...b] = t.split(':'); return [a, b.join(':').trim()]; });
  const q = i % parts.length;
  const order = parts.map((_, k) => (k + i) % parts.length);
  return `<p>Что означает «${parts[q][0]}»?</p>` + order.map(k => `<button class="opt" data-ok="${k === q}">${parts[k][1]}</button>`).join('') + '<p class="qres" role="status"></p>';
};

// ===== Генерация меню и секций =====
const likes = store.get('likes', {});
$('#menu').innerHTML = groups.map(([name, a, b]) => `<div class="grp"><h3>${name}</h3><div class="chips">` + topics.slice(a, b).map((t, k) => `<a href="#tema-${a + k + 1}" data-i="${a + k}" data-t="${t[0].toLowerCase()}" title="${t[0]}">${a + k + 1}</a>`).join('') + '</div></div>').join('');
$('#topics').innerHTML = topics.map(([title, desc, terms, url], i) => `
<article class="topic" id="tema-${i + 1}" data-i="${i}">
  <aside class="rail">
    <div class="big" aria-hidden="true">${String(i + 1).padStart(2, '0')}</div>
    <span class="badge">${groupOf(i)}</span>
    <a class="src" href="${url}" target="_blank" rel="noopener">📚 Актуальный источник</a>
    <button class="like ${likes[i] ? 'on' : ''}" data-like="${i}" aria-pressed="${!!likes[i]}">♥ Нравится <span>${likes[i] ? 1 : 0}</span></button>
  </aside>
  <div class="body">
    <h2>${title}</h2>
    <div class="tabs" role="tablist" aria-label="Разделы темы ${i + 1}">
      <button class="tab" role="tab" aria-selected="true" data-p="0">📖 Описание</button>
      <button class="tab" role="tab" aria-selected="false" data-p="1">🔑 Понятия</button>
      <button class="tab" role="tab" aria-selected="false" data-p="2">🧩 Схема</button>
      <button class="tab" role="tab" aria-selected="false" data-p="3">✍️ Тест</button>
    </div>
    <div class="panel"><p class="desc">${desc}</p></div>
    <div class="panel" hidden>${terms.map((t, k) => { const [a, ...b] = t.split(':'); return `<div class="acc"><button class="acc-h" aria-expanded="false" aria-controls="a${i}-${k}">${a}</button><div class="acc-b" id="a${i}-${k}" role="region">${b.join(':').trim()}</div></div>`; }).join('')}</div>
    <div class="panel" hidden><figure>${schema(i).replace('<svg ', '<svg tabindex="0" ')}<figcaption>Рис. ${i + 1}. Схема ключевых понятий темы. Источник: собственная разработка.</figcaption></figure></div>
    <div class="panel quiz" hidden>${quiz(i)}</div>
  </div>
  <div class="pager">
    ${i > 0 ? `<button class="btn ghost" data-go="${i}">← Назад</button>` : '<span></span>'}
    <button class="btn ghost" data-done="${i}">✓ Отметить изученной</button>
    ${i < topics.length - 1 ? `<button class="btn" data-go="${i + 2}">Далее →</button>` : '<span></span>'}
  </div>
</article>`).join('');
$('#ftopic').innerHTML = '<option value="">Выберите тему</option>' + topics.map((t, i) => `<option value="${i + 1}">${i + 1}. ${t[0]}</option>`).join('');
$('#cnt').textContent = topics.length;

// ===== Тема оформления =====
const applyTheme = t => { document.documentElement.dataset.theme = t; $('#themeBtn').textContent = t === 'dark' ? '☀️' : '🌙'; store.set('theme', t); };
applyTheme(store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#themeBtn').addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

// ===== Счётчик посещений, дата =====
const v = store.get('visits', 0) + 1; store.set('visits', v); $('#visits').textContent = v;
$('#year').textContent = new Date().getFullYear();
$('#upd').textContent = new Date(document.lastModified).toLocaleDateString('ru-RU');

// ===== Табы, аккордеон, лайки, модальное окно (делегирование) =====
const modal = $('#modal');
const openModal = html => { $('#modalBody').innerHTML = html; modal.hidden = false; $('#close').focus(); };
const closeModal = () => { modal.hidden = true; };
document.addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (tab) {
    const art = tab.closest('.topic'), p = $$('.panel', art);
    $$('.tab', art).forEach(t => t.setAttribute('aria-selected', t === tab));
    p.forEach((el, k) => { el.hidden = k !== +tab.dataset.p; });
  }
  const acc = e.target.closest('.acc-h');
  if (acc) {
    const open = acc.getAttribute('aria-expanded') === 'true';
    acc.setAttribute('aria-expanded', !open); acc.nextElementSibling.classList.toggle('open', !open);
  }
  const like = e.target.closest('.like');
  if (like) {
    const i = like.dataset.like; likes[i] = !likes[i]; store.set('likes', likes);
    like.classList.toggle('on', !!likes[i]); like.setAttribute('aria-pressed', !!likes[i]); $('span', like).textContent = likes[i] ? 1 : 0;
  }
  const svg = e.target.closest('.panel svg');
  if (svg) openModal(svg.outerHTML);
  if (e.target === modal || e.target.closest('#close')) closeModal();
  if (e.target.closest('#menu a')) $('#sidebar').classList.remove('open');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); $('#sidebar').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); } });

// ===== Гамбургер =====
$('#burger').addEventListener('click', () => { const o = $('#sidebar').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); });

// ===== Поиск по темам =====
$('#search').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase(); let n = 0;
  $$('#menu a').forEach(a => { const ok = a.dataset.t.includes(q); a.classList.toggle('dim', !ok); n += ok; });
  $('#empty').hidden = n > 0;
});

// ===== Изученные темы =====
const done = new Set(store.get('done', []));
const updStat = () => {
  store.set('done', [...done]);
  $('#statTxt').textContent = `Изучено: ${done.size} из ${topics.length}`;
  $('#statBar').style.width = Math.round(done.size / topics.length * 100) + '%';
  links.forEach(l => l.classList.toggle('done', done.has(+l.dataset.i)));
  $$('[data-done]').forEach(btn => { const d = done.has(+btn.dataset.done); btn.classList.toggle('ok-btn', d); btn.textContent = d ? '✓ Изучено' : '✓ Отметить изученной'; });
};
const links = $$('#menu a');

// ===== Главная: карточки разделов =====
$('#home').innerHTML = groups.map(([name, a, b]) => `<a class="gcard" href="#tema-${a + 1}"><b>${name}</b><span>Темы ${a + 1}–${b}</span></a>`).join('');

// ===== Роутер: одна тема на экране (вкладки), разделы сайта =====
let first = true;
const route = () => {
  const h = location.hash || '#home', m = h.match(/^#tema-(\d+)$/);
  let view = ['#media', '#news', '#feedback'].includes(h) ? h.slice(1) : 'home', n = 0;
  if (m && +m[1] >= 1 && +m[1] <= topics.length) { view = 'topics'; n = +m[1]; }
  $$('.view').forEach(v => { v.hidden = v.dataset.view !== view; });
  $$('.views a').forEach(a => { const on = a.dataset.v === view; a.classList.toggle('active', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  $$('.topic').forEach(t => { t.hidden = +t.dataset.i + 1 !== n; });
  links.forEach(l => { const on = +l.dataset.i + 1 === n; l.classList.toggle('active', on); on ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'); if (on) l.scrollIntoView({ block: 'nearest' }); });
  document.title = n ? `${n}. ${topics[n - 1][0]} — Обслуживание и настройка ПК` : 'Обслуживание и настройка ПК — электронный учебник';
  if (!first) $('#main').scrollIntoView({ behavior: 'smooth' });
  first = false; $('#sidebar').classList.remove('open');
};
addEventListener('hashchange', route);
const curTopic = () => { const m = location.hash.match(/^#tema-(\d+)$/); return m ? +m[1] : 0; };
document.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || !curTopic()) return;
  const n = curTopic() + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0);
  if (n !== curTopic() && n >= 1 && n <= topics.length) location.hash = '#tema-' + n;
});
document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]'); if (go) location.hash = '#tema-' + go.dataset.go;
  const dn = e.target.closest('[data-done]'); if (dn) { const i = +dn.dataset.done; done.has(i) ? done.delete(i) : done.add(i); updStat(); }
  const opt = e.target.closest('.opt');
  if (opt) {
    const box = opt.closest('.quiz'), ok = opt.dataset.ok === 'true';
    $$('.opt', box).forEach(o => { o.classList.remove('wrong'); if (o.dataset.ok === 'true' && ok) o.classList.add('right'); });
    opt.classList.add(ok ? 'right' : 'wrong');
    $('.qres', box).textContent = ok ? '✅ Верно! Тема отмечена как изученная.' : '❌ Неверно, попробуйте ещё раз.';
    if (ok) { done.add(+opt.closest('.topic').dataset.i); updStat(); }
  }
});
updStat(); route();

// ===== Прогресс чтения и кнопка «Наверх» =====
const onScroll = () => {
  const h = document.documentElement, p = Math.round(h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) || 0;
  $('#progress').style.width = p + '%'; $('#progress').setAttribute('aria-valuenow', p); $('#toTop').hidden = h.scrollTop < 500;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
$('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Карусель схем =====
const slides = [2, 4, 29, 6, 10]; let cur = 0;
const showSlide = () => { const i = slides[cur]; $('#slide').innerHTML = `<div class="schema" style="margin:auto;cursor:default">${schema(i)}</div><p class="muted">Тема ${i + 1}: ${topics[i][0]} (${cur + 1}/${slides.length})</p>`; };
$('#prev').addEventListener('click', () => { cur = (cur - 1 + slides.length) % slides.length; showSlide(); });
$('#next').addEventListener('click', () => { cur = (cur + 1) % slides.length; showSlide(); });
showSlide();

// ===== Валидация формы =====
const rules = {
  name: v => v.trim().length < 2 ? 'Введите имя (минимум 2 символа)' : '',
  email: v => !v.trim() ? 'Введите email' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Неверный формат email' : '',
  topic: v => v ? '' : 'Выберите тему',
  msg: v => v.trim().length < 10 ? 'Сообщение не короче 10 символов' : ''
};
const form = $('#form');
const check = el => { const msg = rules[el.name](el.value), f = el.closest('.field'); $('.err', f).textContent = msg; f.classList.toggle('bad', !!msg); return !msg; };
form.addEventListener('submit', e => {
  e.preventDefault();
  const ok = [...form.elements].filter(el => el.name).map(check).every(Boolean);
  $('#ok').hidden = !ok; if (ok) form.reset();
});
form.addEventListener('input', e => { if (e.target.name) check(e.target); });
