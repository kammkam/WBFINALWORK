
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
