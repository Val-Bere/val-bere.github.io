/* Visor de PDF: abre los PDF en una vista previa dentro de la página,
   con botones para descargar, abrir en otra pestaña y cerrar. */
(function () {
  var dlg = document.createElement('dialog');
  dlg.className = 'visor';
  dlg.innerHTML =
    '<div class="visor-bar">' +
      '<span class="pdf-icon" aria-hidden="true">PDF</span>' +
      '<b class="visor-title"></b>' +
      '<div class="visor-actions">' +
        '<a class="btn visor-dl" download>Descargar</a>' +
        '<a class="btn ghost visor-tab" target="_blank" rel="noopener">Abrir en pestaña</a>' +
        '<button class="visor-close" type="button" aria-label="Cerrar vista previa">✕</button>' +
      '</div>' +
    '</div>' +
    '<iframe class="visor-frame" title="Vista previa del documento"></iframe>';
  document.body.appendChild(dlg);

  var frame = dlg.querySelector('.visor-frame');
  var title = dlg.querySelector('.visor-title');

  function abrir(href, nombre) {
    title.textContent = nombre;
    dlg.querySelector('.visor-dl').href = href;
    dlg.querySelector('.visor-tab').href = href;
    frame.src = href;
    dlg.showModal();
    document.documentElement.classList.add('visor-on');
  }
  function cerrar() { dlg.close(); }

  dlg.addEventListener('close', function () {
    frame.src = 'about:blank';
    document.documentElement.classList.remove('visor-on');
  });
  dlg.querySelector('.visor-close').addEventListener('click', cerrar);
  // Clic fuera del recuadro también cierra
  dlg.addEventListener('click', function (e) { if (e.target === dlg) cerrar(); });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href$=".pdf"]');
    if (!a || a.hasAttribute('download') || a.closest('.visor')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // Cmd/Ctrl+clic sigue abriendo pestaña
    e.preventDefault();
    var t = a.querySelector('b, h3');
    if (!t) { var card = a.closest('.pdf-card'); t = card && card.querySelector('h3'); }
    abrir(a.getAttribute('href'), t ? t.textContent.trim() : 'Documento');
  });
})();
