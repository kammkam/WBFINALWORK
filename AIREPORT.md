
Запись №1. Скрипт для кнопок «Дз» и «Оплата» (страница «Расписание»)

Инструмент: Claude (Anthropic), claude.ai
Дата и время: 25.11.2026 20:00
Элемент проекта: кнопки статуса на странице schedule.html

Что я просила (словами): сделать кнопки «Дз» и «Оплата» из макета интерактивными: по нажатию кнопка должна менять цвет и текст («Дз отправлено» на зелёном фоне, «Дз не отправлено» на красном).(приложен скриншот состояний кнопок)

Ответ Claude:

В HTML у каждой кнопки заданы тексты состояний:

<button type="button" class="status_btn" data-base="Дз" data-ok="Дз отправлено" data-no="Дз не отправлено">Дз</button>

Скрипт:

<script>
  document.querySelectorAll('.status_btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var state = btn.dataset.state;
      if (!state) {
        btn.dataset.state = 'ok';
        btn.textContent = btn.dataset.ok;
      } else if (state === 'ok') {
        btn.dataset.state = 'no';
        btn.textContent = btn.dataset.no;
      } else {
        delete btn.dataset.state;
        btn.textContent = btn.dataset.base;
      }
    });
  });
</script>

Цвет задаётся в CSS по атрибуту data-state:

.status_btn[data-state="ok"] { background: #B5E0A0; }
.status_btn[data-state="no"] { background: #E8B0B0; }


Запись №2. Скрипт «Ученик добавлен» (страница «Новый ученик»)

Инструмент: Claude (Anthropic), claude.ai
Дата и время: 3.12.2026 20:00
Элемент проекта: форма на странице student.html

Что я просила (словами): после отправки формы надпись на кнопке «Добавить ученика» должна измениться и показать, что ученик добавлен.

Ответ Claude:

В HTML форме и кнопке добавлены id:

<form action="#" class="row g-4" id="studentForm">
...
<button type="submit" class="btn btn-add" id="addBtn">Добавить ученика</button>

Скрипт:

<script>
  var form = document.getElementById('studentForm');
  var btn = document.getElementById('addBtn');
  var timer;

  form.addEventListener('submit', function (e) {
    e.preventDefault();                       // страница не перезагружается
    btn.textContent = 'Ученик добавлен ✓';    // новая надпись
    btn.classList.add('btn-done');            // зелёный цвет
    form.reset();                             // очищаем поля

    clearTimeout(timer);
    timer = setTimeout(function () {          // через 3 секунды возвращаем как было
      btn.textContent = 'Добавить ученика';
      btn.classList.remove('btn-done');
    }, 3000);
  });
</script>

CSS для зелёного состояния:

.btn-done,
.btn-done:hover,
.btn-done:active { color: #4C9A2A; }
