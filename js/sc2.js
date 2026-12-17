<script>
    var form = document.getElementById('studentForm');
    var btn = document.getElementById('addBtn');
    var timer;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      btn.textContent = 'Ученик добавлен ✓';
      btn.classList.add('btn-done');
      form.reset();

      clearTimeout(timer);
      timer = setTimeout(function () {
        btn.textContent = 'Добавить ученика';
        btn.classList.remove('btn-done');
      }, 3000);
    });
  </script>