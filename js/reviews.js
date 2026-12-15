/* ==========================================================================
   reviews.js — Sistema de reseñas (render + formulario con estrellas)
   ========================================================================== */

/** Renderiza la lista de reseñas de un producto */
function renderReviews(containerId, productoId) {
  const cont = document.getElementById(containerId);
  if (!cont) return;

  const resenas = window.Store.getReviews(productoId);

  if (!resenas.length) {
    cont.innerHTML = `
      <div class="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
        <div class="w-14 h-14 mx-auto rounded-xl bg-white text-slate-300 flex items-center justify-center mb-3">${ICONS.starOutline}</div>
        <p class="font-semibold text-slate-700">Aún no hay opiniones sobre este producto</p>
        <p class="text-sm text-slate-500 mt-1">Sé el primero en contarnos cómo te fue.</p>
        <a href="resena.html?producto=${productoId}" class="btn-primary btn-sm mt-4">Escribir reseña</a>
      </div>`;
    return;
  }

  cont.innerHTML = resenas.map(r => `
    <article class="card card-pad">
      <div class="flex items-start gap-3">
        <div class="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">
          ${fmt.iniciales(r.autor)}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-semibold text-slate-800 text-sm">${fmt.esc(r.autor)}</span>
            ${r.verificada ? `<span class="badge-emerald !text-[10px] !px-2 !py-0.5">${ICONS.check.replace('w-5 h-5','w-3 h-3')} Compra verificada</span>` : ''}
          </div>
          <div class="mt-1 flex items-center gap-2">
            ${starsHTML(r.rating, 'w-3.5 h-3.5')}
            <span class="text-[11px] text-slate-400">${fmt.fecha(r.fecha)}</span>
          </div>
          ${r.titulo ? `<h4 class="mt-2.5 font-semibold text-slate-800 text-sm">${fmt.esc(r.titulo)}</h4>` : ''}
          <p class="mt-1.5 text-sm text-slate-600 leading-relaxed">${fmt.esc(r.texto)}</p>
        </div>
      </div>
    </article>`).join('');
}

/**
 * Inicializa un selector de estrellas interactivo.
 * @param {string} inputId  id del <input type="hidden">
 * @param {string} contId   id del contenedor de las estrellas
 */
function initStarPicker(inputId, contId, opts = {}) {
  const input = document.getElementById(inputId);
  const cont = document.getElementById(contId);
  if (!input || !cont) return;

  const valorInicial = parseInt(input.value) || 0;
  let valor = valorInicial;
  const readonly = !!opts.readonly;

  const labels = ['Malo', 'Regular', 'Bueno', 'Muy bueno', 'Excelente'];

  function pintar(hover = 0) {
    const n = hover || valor;
    cont.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
      const svg = i <= n ? ICONS.star : ICONS.starOutline;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `star-input ${i <= n ? 'active' : ''}`;
      btn.setAttribute('aria-label', `${i} ${i === 1 ? 'estrella' : 'estrellas'}`);
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(i === valor));
      btn.innerHTML = svg.replace('w-5 h-5', 'w-8 h-8');
      if (!readonly) {
        btn.addEventListener('mouseenter', () => pintar(i));
        btn.addEventListener('click', () => {
          valor = i;
          input.value = i;
          pintar();
          actualizarTexto();
        });
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            valor = Math.min(5, valor + 1);
            input.value = valor; pintar(); actualizarTexto();
            cont.children[valor - 1].focus();
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            valor = Math.max(1, valor - 1);
            input.value = valor; pintar(); actualizarTexto();
            cont.children[valor - 1].focus();
          }
        });
      } else {
        btn.disabled = true;
      }
      cont.appendChild(btn);
    }
  }

  function actualizarTexto() {
    const txt = document.getElementById(opts.textoId || 'texto-valoracion');
    if (txt) {
      txt.textContent = valor ? labels[valor - 1] : 'Selecciona una puntuación';
      txt.className = valor ? 'text-sm font-semibold text-amber-600' : 'text-sm text-slate-400';
    }
  }

  cont.addEventListener('mouseleave', () => pintar());
  pintar();
  actualizarTexto();
}

window.renderReviews = renderReviews;
window.initStarPicker = initStarPicker;
