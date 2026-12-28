// "Agenda tu cita": preguntas cortas antes del calendario de Google.
// Se activa en cualquier enlace con data-agenda. Si este archivo no carga, el enlace abre el calendario directamente.
(function () {
  var AGENDA_LINK = 'https://calendar.app.google/yNoJ4pDUQ7yZNKkE8';
  var AGENDA_VENTANA = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3H7MIFjVsFwIBZqo6KvTpEwxf8ANr9DpGpTNHF05LciuUUuDlLyBGd57D7KHmaXsgWzBkrRMot?gv=true';
  var COMUNIDAD = 'https://chat.whatsapp.com/E1O5ar9eFclEpqHE7tcX1H';
  var HOJA_URL = 'https://script.google.com/macros/s/AKfycbwVsb_S0zJgqTh1JYa85V4mBh2N6E90YPHu6g-HZP3gPFdKEgQDb9IwlbGRx8jSEZv2/exec';
  var VALOR = 'USD 500';   // desde cuánto empieza Reinicia tu imagen
  var ORIGEN = (document.currentScript && document.currentScript.getAttribute('data-origen')) || 'Web';

  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;

  var css = document.createElement('style');
  css.textContent =
    '.ag{width:min(540px,calc(100vw - 28px));max-width:none;max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);margin:auto;padding:0;border:0;border-radius:8px;background:#F7F4EF;color:#3D2C3A;overflow:hidden;font:400 16.5px/1.5 Jost,sans-serif}' +
    '.ag[open]{display:flex;flex-direction:column}' +
    '.ag.calendario{width:min(1000px,calc(100vw - 48px));height:min(760px,calc(100vh - 48px));background:#fff}' +
    '.ag::backdrop{background:rgba(61,44,58,.62)}' +
    '.ag *{box-sizing:border-box}' +
    '.ag-barra{flex:none;display:flex;align-items:center;justify-content:space-between;padding:8px 10px 8px 24px;background:#F7F4EF;border-bottom:1px solid rgba(61,44,58,.14);font-weight:500}' +
    '.ag-x{width:44px;height:44px;background:none;border:0;font-size:28px;line-height:1;color:#3D2C3A;cursor:pointer}' +
    '.ag-cuerpo{overflow:auto;padding:24px 24px 28px;overscroll-behavior:contain}' +
    '.ag.calendario .ag-cuerpo{flex:1;padding:0;overflow:hidden}' +
    '.ag iframe{display:block;width:100%;height:100%;border:0}' +
    '.ag h2{font:700 25px/1.2 Montserrat,sans-serif!important;letter-spacing:-.02em;margin:0 0 20px;color:#3D2C3A}' +
    '.ag p{margin:0 0 18px;color:#6B6461;font-size:16.5px}' +
    '.ag fieldset{border:0;margin:0 0 22px;padding:0;min-width:0}' +
    '.ag legend{padding:0;margin:0 0 10px;font-weight:500;color:#3D2C3A}' +
    '.ag label.ag-op{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;margin:0 0 8px;background:#fff;border:1px solid rgba(61,44,58,.2);border-radius:6px;cursor:pointer;color:#3D2C3A;font-size:16px;line-height:1.45}' +
    '.ag label.ag-op:has(input:checked){border-color:#3D2C3A;box-shadow:inset 0 0 0 1px #3D2C3A}' +
    '.ag input[type=radio],.ag input[type=checkbox]{flex:none;width:19px;height:19px;margin:2px 0 0;accent-color:#3D2C3A}' +
    '.ag label.ag-campo{display:block;margin:0 0 12px;font-size:14.5px;font-weight:500;color:#6B6461}' +
    '.ag .ag-campo input{display:block;width:100%;margin-top:5px;padding:12px 14px;font:400 17px Jost,sans-serif;color:#3D2C3A;background:#fff;border:1px solid rgba(61,44,58,.28);border-radius:4px}' +
    '.ag label.ag-acepto{display:flex;gap:10px;font-size:14px;line-height:1.45;color:#6B6461;cursor:pointer}' +
    '.ag .ag-quien{padding:12px 14px;background:#fff;border-radius:6px;font-size:15px;overflow-wrap:anywhere}' +
    '.ag .ag-enlace{background:none;border:0;padding:8px 0;font:400 15px Jost,sans-serif;color:#3D2C3A;text-decoration:underline;cursor:pointer}' +
    '.ag .ag-error{color:#9B2C3B;font-size:15px;margin:0 0 12px}.ag .ag-error:empty{display:none}' +
    '.ag .ag-btn{display:block;width:100%;padding:16px 20px;font:500 14px Jost,sans-serif;letter-spacing:.12em;text-transform:uppercase;text-align:center;text-decoration:none;border:0;border-radius:2px;background:#3D2C3A;color:#F7F4EF;cursor:pointer}' +
    '.ag .ag-btn:hover{background:#5A4256}' +
    '.ag .ag-wa{background:#12804A;color:#fff;letter-spacing:.03em;text-transform:none;font-size:16.5px}.ag .ag-wa:hover{background:#0D6338}' +
    '.ag :focus-visible{outline:2px solid #A98E5F;outline-offset:2px}.ag [hidden]{display:none!important}.ag h2:focus{outline:none}';
  document.head.appendChild(css);

  var d = document.createElement('dialog');
  d.className = 'ag';
  d.setAttribute('aria-labelledby', 'agTit');
  d.innerHTML = '<div class="ag-barra"><span id="agTit">Agenda tu cita con Tati</span><button class="ag-x" type="button" aria-label="Cerrar">×</button></div><div class="ag-cuerpo"></div>';
  document.body.appendChild(d);
  var cuerpo = d.querySelector('.ag-cuerpo');
  var vista = '', paso = false, conRegistro = false;
  try { paso = sessionStorage.getItem('tg-prefiltro') === '1'; } catch (x) {}

  function registro() {
    try { var r = JSON.parse(localStorage.getItem('tg-registro') || 'null'); return r && r.nombre && r.correo ? r : null; } catch (x) { return null; }
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // Va a la hoja de Tati. Si el envío falla, la persona igual puede agendar.
  function guardar(x) {
    try { fetch(HOJA_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(x) }).catch(function () {}); } catch (e) {}
  }
  function poner(cual, html) {
    vista = cual;
    d.classList.toggle('calendario', cual === 'calendario');
    cuerpo.innerHTML = html;
    cuerpo.scrollTop = 0;
    var h = cuerpo.querySelector('h2');
    if (h && d.open) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  function op(nombre, valor, texto) {
    return '<label class="ag-op"><input type="radio" name="' + nombre + '" value="' + valor + '"><span>' + (texto || valor) + '</span></label>';
  }

  function preguntas() {
    var r = registro();
    conRegistro = !!r;
    poner('preguntas', '<form novalidate><h2>Antes de elegir tu hora</h2>' +
      '<fieldset><legend>En esta cita conversamos sobre cómo te sientes hoy con tu imagen y te cuento cómo funciona Reinicia tu imagen, mi acompañamiento 1 a 1. ¿Te interesa?</legend>' +
        op('entiende', 'Sí, quiero la cita') + op('entiende', 'Por ahora no') + '</fieldset>' +
      '<div class="ag-resto">' +
      '<fieldset><legend>Reinicia tu imagen empieza desde ' + VALOR + '. ¿Es una inversión que puedes hacer?</legend>' +
        op('inversion', 'Sí, puedo hacerla ahora') + op('inversion', 'Podría, si puedo pagar por partes') + op('inversion', 'Por ahora no puedo') + '</fieldset>' +
      '<fieldset class="ag-asiste"><legend>Aparto esos 30 minutos solo para ti.</legend>' +
        '<label class="ag-op"><input type="checkbox" name="compromiso"><span>Me comprometo a asistir. Si algo cambia, cancelo o muevo la cita con tiempo.</span></label></fieldset>' +
      '<p class="ag-quien"' + (r ? '' : ' hidden') + '>' + (r ? 'Agendas como <b>' + esc(r.nombre) + '</b>, ' + esc(r.correo) + '.<br><button type="button" class="ag-enlace">Usar otros datos</button>' : '') + '</p>' +
      '<div class="ag-datos"' + (r ? ' hidden' : '') + '>' +
        '<label class="ag-campo">Nombre<input name="nombre" type="text" autocomplete="name"></label>' +
        '<label class="ag-campo">Correo electrónico<input name="correo" type="email" autocomplete="email"></label>' +
        '<label class="ag-campo">WhatsApp (opcional)<input name="telefono" type="tel" autocomplete="tel"></label>' +
        '<label class="ag-acepto"><input name="autoriza" type="checkbox"><span>Autorizo a Tati González a tratar mis datos para gestionar mi cita y contactarme sobre sus servicios, conforme a la Ley 1581 de 2012.</span></label>' +
      '</div></div>' +
      '<div class="ag-error" role="alert" style="margin-top:14px"></div>' +
      '<button class="ag-btn" type="submit" style="margin-top:18px">Continuar</button></form>');
    var f = cuerpo.querySelector('form'), q = function (s) { return f.querySelector(s); };
    var datos = q('.ag-datos'), quien = q('.ag-quien');
    function elegido(n) { var i = q('input[name=' + n + ']:checked'); return i ? i.value : ''; }
    function ajustar() {
      q('.ag-resto').hidden = elegido('entiende') === 'Por ahora no';
      q('.ag-asiste').hidden = elegido('inversion') === 'Por ahora no puedo';
    }
    f.addEventListener('change', function () { ajustar(); q('.ag-error').textContent = ''; });
    if (r) quien.querySelector('button').onclick = function () { r = null; quien.hidden = true; datos.hidden = false; f.nombre.focus(); };

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var entiende = elegido('entiende'), inversion = elegido('inversion'), falta = null;
      if (entiende === 'Por ahora no') { comunidad(); return; }   // no se piden ni se guardan datos
      var puede = inversion !== 'Por ahora no puedo';
      var n = f.nombre.value.trim(), c = f.correo.value.trim().toLowerCase(), t = f.telefono.value.trim();
      if (!entiende) falta = [f.entiende[0], 'Cuéntame si te interesa la cita.'];
      else if (!inversion) falta = [f.inversion[0], 'Elige una opción sobre la inversión.'];
      else if (puede && !f.compromiso.checked) falta = [f.compromiso, 'Confirma que vas a asistir.'];
      else if (!r) {
        if (n.length < 2) falta = [f.nombre, 'Escribe tu nombre.'];
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c)) falta = [f.correo, 'Revisa tu correo.'];
        else if (t && t.replace(/\D/g, '').length < 7) falta = [f.telefono, 'Revisa tu número de WhatsApp o déjalo vacío.'];
        else if (!f.autoriza.checked) falta = [f.autoriza, 'Marca la autorización para continuar.'];
      }
      q('.ag-error').textContent = falta ? falta[1] : '';
      if (falta) { falta[0].focus(); return; }
      var p = r || { nombre: n, correo: c, telefono: t };
      if (!r) try { localStorage.setItem('tg-registro', JSON.stringify(p)); } catch (x) {}
      guardar({ tipo: 'prefiltro', origen: ORIGEN, nombre: p.nombre, correo: p.correo, telefono: p.telefono || '',
        entiende: 'Sí', compromiso: puede ? 'Sí' : 'No aplica', inversion: inversion, paso: puede ? 'Calendario' : 'Comunidad de WhatsApp', autoriza: true });
      if (!puede) { comunidad(); return; }
      paso = true;
      try { sessionStorage.setItem('tg-prefiltro', '1'); } catch (x) {}
      calendario();
    });
  }

  function calendario() {
    // En computador el calendario se abre aquí mismo; en celular, en la página de Google
    if (window.matchMedia('(min-width: 861px) and (min-height: 600px)').matches) {
      poner('calendario', '<iframe title="Calendario para agendar tu cita con Tati" src="' + AGENDA_VENTANA + '"></iframe>');
    } else {
      poner('enlace', '<h2>Elige tu hora</h2><p>Se abre mi calendario con los espacios disponibles. La cita es virtual, por Google Meet, y dura 30 minutos.</p>' +
        '<a class="ag-btn" href="' + AGENDA_LINK + '" target="_blank" rel="noopener">Ver horarios</a>');
    }
  }

  function comunidad() {
    poner('comunidad', '<h2>Gracias por contarme</h2><p>Cuando sea tu momento, aquí voy a estar. Mientras tanto, te invito a mi comunidad de WhatsApp para seguir conversando sobre tu imagen.</p>' +
      '<a class="ag-btn ag-wa" href="' + COMUNIDAD + '" target="_blank" rel="noopener">Entrar a la comunidad</a>' +
      '<button type="button" class="ag-enlace" style="margin-top:14px">Cambiar mis respuestas</button>');
    cuerpo.querySelector('button').onclick = preguntas;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-agenda]');
    if (!a) return;
    e.preventDefault();
    if (paso) { if (vista !== 'calendario') calendario(); }
    else if (vista !== 'preguntas' || conRegistro !== !!registro()) preguntas();
    document.documentElement.style.overflow = 'hidden';
    d.showModal();
  });
  d.querySelector('.ag-x').onclick = function () { d.close(); };
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  d.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
})();
