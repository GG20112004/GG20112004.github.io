// Click a screenshot to open it full size. Click outside, press Esc or × to close.
(function () {
  var box = document.getElementById('lightbox');
  var big = box.querySelector('img');

  document.querySelectorAll('.gallery img').forEach(function (img) {
    img.tabIndex = 0;
    function open() {
      big.src = img.src;
      big.alt = img.alt;
      box.showModal();
    }
    img.addEventListener('click', open);
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  box.addEventListener('click', function (e) {
    if (e.target !== big) box.close();
  });
  box.addEventListener('close', function () { big.removeAttribute('src'); });
})();
