/* ==========================================================================
   ui.js — Capa de interfaz compartida (header, footer, helpers, toasts)
   ========================================================================== */

/* ------------------------------------------------------------- helpers --- */
const fmt = {
  /** Formatea un número como pesos chilenos: $24.990 */
  precio(n) {
    return '$' + new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 }).format(Math.round(n || 0));
  },
  /** Formatea sin el signo $ */
  numero(n) {
    return new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 }).format(Math.round(n || 0));
  },
  fecha(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('es-CL', { day: '2-digit', month: 'long', year: 'numeric' });
  },
  fechaCorta(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' });
  },
  fechaHora(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  },
  /** Descuento porcentual entre precio actual y anterior */
  descuento(p) {
    if (!p.precioAntes || p.precioAntes <= p.precio) return 0;
    return Math.round((1 - p.precio / p.precioAntes) * 100);
  },
  /** Escapa HTML para evitar inyección */
  esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  },
  /** Iniciales para avatares */
  iniciales(nombre) {
    return String(nombre || '?').trim().split(/\s+/).slice(0, 2)
      .map(p => p[0]).join('').toUpperCase();
  }
};

/* --------------------------------------------------------------- icons --- */
const ICONS = {
  cart: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/></svg>',
  user: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/></svg>',
  heart: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/></svg>',
  search: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',
  menu: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>',
  close: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18 18 6M6 6l12 12"/></svg>',
  chevronLeft: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>',
  chevronRight: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>',
  star: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 0 0 .95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.368 2.446a1 1 0 0 0-.364 1.118l1.286 3.958c.3.921-.755 1.688-1.539 1.118l-3.367-2.446a1 1 0 0 0-1.175 0l-3.368 2.446c-.783.57-1.838-.197-1.538-1.118l1.285-3.958a1 1 0 0 0-.363-1.118L1.063 9.385c-.783-.57-.38-1.81.587-1.81h4.164a1 1 0 0 0 .95-.69l1.286-3.958Z"/></svg>',
  starOutline: '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 0 0 .95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.368 2.446a1 1 0 0 0-.364 1.118l1.286 3.958c.3.921-.755 1.688-1.539 1.118l-3.367-2.446a1 1 0 0 0-1.175 0l-3.368 2.446c-.783.57-1.838-.197-1.538-1.118l1.285-3.958a1 1 0 0 0-.363-1.118L1.063 9.385c-.783-.57-.38-1.81.587-1.81h4.164a1 1 0 0 0 .95-.69l1.286-3.958Z"/></svg>',
  check: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="m4.5 12.75 6 6 9-13.5"/></svg>',
  checkCircle: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',
  truck: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"/></svg>',
  store: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0h16.5M12 12.75h.008v.008H12v-.008Z"/></svg>',
  phone: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"/></svg>',
  mail: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/></svg>',
  pin: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>',
  clock: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',
  print: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 7.5h-3a2.25 2.25 0 0 0-2.25 2.25m6 0a2.251 2.251 0 0 1-1.5 0m1.5 0a2.251 2.251 0 0 0 1.5 0"/></svg>',
  plus: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',
  minus: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 12h-15"/></svg>',
  trash: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>',
  shield: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286Z"/></svg>',
  sparkle: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"/></svg>',
  spray: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 0 2.25 2.25h1.5a2.25 2.25 0 0 0 2.25-2.25 3 3 0 0 0-5.78-1.128ZM15 8.25H9.75a3.75 3.75 0 0 0-3.75 3.75v.75M15 11.25h6.75m-3-3v6M3.75 21h9"/></svg>',
  grid: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"/></svg>',
  tape: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M9.876 3.598l-.825 2.75m.825-2.75a2.25 2.25 0 0 1 1.913 1.337l.85 2.833M9.876 3.598 8.1 5.548m1.776-1.95 5.776 1.925M6.1 8.1l11.35 3.785m-11.35-3.785a1.5 1.5 0 0 1 .947-1.165m11.35 3.785-1.85 5.53m0 0a1.5 1.5 0 0 1-.947-1.166m.947 1.166-5.776 1.925m5.776-1.925 1.85-5.53m0 0a1.5 1.5 0 0 0-.947-1.165m.947 1.165-5.776 1.925"/></svg>',
  tool: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.695 1.695L6.61 13.42"/></svg>',
  drop: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 3.443c2.015 2.834 5.392 6.44 5.392 10.395A5.392 5.392 0 0 1 12 19.23a5.392 5.392 0 0 1-5.392-5.392C6.608 9.883 9.985 6.277 12 3.443Z"/></svg>',
  facebook: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z"/></svg>',
  instagram: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38C1.35 2.68.93 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.66 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.72 2.13-1.38.66-.67 1.08-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.72-1.46-1.38-2.13C21.32 1.35 20.65.93 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z"/></svg>',
  whatsapp: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.825 9.825 0 0 1 2.894 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.465 3.488"/></svg>',
  filter: '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"/></svg>',
  info: '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"/></svg>',
  lock: '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"/></svg>',
  eye: '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.964-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',
  eyeOff: '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243"/></svg>',
  gift: '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"/></svg>',
  headset: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 18.75a6 6 0 0 0 3-5.25V6a3 3 0 1 0-6 0v7.5a6 6 0 0 0 3 5.25Zm-3-5.25a9 9 0 0 1-3 .513m3 0a9 9 0 0 0 3-.513m-3 0V21m0-3a9 9 0 0 1-3 .75m3-.75a9 9 0 0 0 3 .75"/></svg>',
  arrowRight: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg>'
};

/* -------------------------------------------------------------- toasts --- */
function toast(mensaje, tipo = 'ok', duracion = 3200) {
  let cont = document.getElementById('toast-container');
  if (!cont) {
    cont = document.createElement('div');
    cont.id = 'toast-container';
    cont.className = 'fixed bottom-4 right-4 z-[100] flex flex-col gap-2 items-end pointer-events-none';
    document.body.appendChild(cont);
  }
  const t = document.createElement('div');
  const estilos = {
    ok: 'bg-emerald-600 text-white',
    error: 'bg-red-600 text-white',
    info: 'bg-slate-800 text-white',
    warn: 'bg-amber-500 text-slate-900'
  };
  t.className = `pointer-events-auto flex items-center gap-2 px-4 py-3 rounded-xl shadow-2xl text-sm font-medium transform translate-y-2 opacity-0 transition-all duration-300 ${estilos[tipo] || estilos.ok}`;
  t.innerHTML = `<span class="shrink-0">${tipo === 'ok' ? ICONS.check : tipo === 'error' ? ICONS.close : ICONS.info}</span><span>${fmt.esc(mensaje)}</span>`;
  cont.appendChild(t);
  requestAnimationFrame(() => {
    t.classList.remove('translate-y-2', 'opacity-0');
    t.classList.add('translate-y-0', 'opacity-100');
  });
  setTimeout(() => {
    t.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => t.remove(), 320);
  }, duracion);
}

/* ------------------------------------------------------- header/footer --- */
function headerHTML(active = '') {
  const cats = window.DATA.CATEGORIAS;
  const user = window.Store.getUser();
  return `
<!-- Barra superior -->
<div class="bg-slate-900 text-slate-200 text-xs">
  <div class="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between">
    <div class="flex items-center gap-6">
      <span class="flex items-center gap-1.5"><span class="text-emerald-400">${ICONS.truck}</span> Envío gratis en compras sobre $50.000</span>
      <span class="hidden md:flex items-center gap-1.5">${ICONS.phone} +56 2 2789 4410</span>
    </div>
    <div class="hidden sm:flex items-center gap-4">
      <a href="contacto.html" class="hover:text-emerald-400 transition">Contacto</a>
      <a href="nosotros.html" class="hover:text-emerald-400 transition">Nosotros</a>
      <span class="text-slate-600">|</span>
      <span class="flex items-center gap-1.5 text-slate-300">${ICONS.pin} Santiago, Chile</span>
    </div>
  </div>
</div>

<!-- Header principal -->
<header class="sticky top-0 z-50 bg-white shadow-sm">
  <div class="max-w-7xl mx-auto px-4">
    <div class="h-16 lg:h-20 flex items-center gap-4 lg:gap-8">
      <!-- Logo -->
      <a href="index.html" class="flex items-center gap-2.5 shrink-0 group">
        <span class="w-10 h-10 lg:w-11 lg:h-11 bg-slate-900 rounded-xl flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
          ${ICONS.spray}
        </span>
        <span class="leading-none">
          <span class="block font-display font-bold text-xl lg:text-2xl tracking-tight text-slate-900">AUTOBRIL</span>
          <span class="block text-[10px] lg:text-[11px] font-semibold tracking-[0.18em] text-emerald-600 uppercase">Pintura Automotriz</span>
        </span>
      </a>

      <!-- Buscador -->
      <form id="buscador-header" class="hidden lg:flex flex-1 max-w-2xl" role="search">
        <div class="relative w-full">
          <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">${ICONS.search}</span>
          <input type="search" id="input-busqueda" name="q" placeholder="Buscar productos, marcas o categorías..."
                 class="w-full pl-11 pr-24 h-11 bg-slate-100 rounded-xl border border-transparent focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 transition text-sm outline-none" />
          <button type="submit" class="absolute right-1.5 top-1.5 h-8 px-4 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-wide hover:bg-emerald-600 transition">Buscar</button>
        </div>
      </form>

      <!-- Acciones -->
      <div class="flex items-center gap-1 lg:gap-2 ml-auto">
        <button id="btn-buscar-movil" class="lg:hidden p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 transition" aria-label="Buscar">
          ${ICONS.search}
        </button>

        <a href="${user ? 'perfil.html' : 'login.html'}" class="hidden sm:flex items-center gap-2 p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 transition" aria-label="Mi cuenta">
          ${ICONS.user}
          <span class="hidden xl:block text-sm font-medium max-w-[110px] truncate">${user ? fmt.esc(user.nombre.split(' ')[0]) : 'Ingresar'}</span>
        </a>

        <a href="carrito.html" class="relative p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 transition" aria-label="Carrito de compras">
          ${ICONS.cart}
          <span id="badge-carrito" class="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 bg-emerald-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">0</span>
        </a>

        <button id="btn-menu-movil" class="lg:hidden p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 transition" aria-label="Abrir menú" aria-expanded="false">
          ${ICONS.menu}
        </button>
      </div>
    </div>
  </div>

  <!-- Navegación desktop -->
  <nav class="hidden lg:block border-t border-slate-100">
    <div class="max-w-7xl mx-auto px-4">
      <ul class="flex items-center gap-1 h-12 text-sm font-medium text-slate-700">
        <li>
          <a href="index.html" class="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-emerald-600 transition ${active === 'inicio' ? 'text-emerald-600 bg-emerald-50' : ''}">Inicio</a>
        </li>
        <li class="relative group">
          <button class="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-emerald-600 transition flex items-center gap-1 ${active === 'productos' ? 'text-emerald-600 bg-emerald-50' : ''}">
            Productos
            <svg class="w-3.5 h-3.5 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>
          </button>
          <div class="absolute left-0 top-full pt-2 w-[620px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div class="bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 grid grid-cols-2 gap-1">
              ${cats.map(c => `
                <a href="productos.html?categoria=${c.id}" class="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition group/cat">
                  <span class="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover/cat:bg-emerald-600 group-hover/cat:text-white transition">${ICONS[c.icon] || ICONS.grid}</span>
                  <span class="min-w-0">
                    <span class="block text-sm font-semibold text-slate-800 truncate">${c.nombre}</span>
                    <span class="block text-xs text-slate-400 truncate">${c.desc}</span>
                  </span>
                </a>`).join('')}
              <a href="productos.html" class="col-span-2 mt-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-emerald-600 transition">
                Ver catálogo completo ${ICONS.arrowRight}
              </a>
            </div>
          </div>
        </li>
        <li><a href="nosotros.html" class="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-emerald-600 transition ${active === 'nosotros' ? 'text-emerald-600 bg-emerald-50' : ''}">Nosotros</a></li>
        <li><a href="contacto.html" class="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-emerald-600 transition ${active === 'contacto' ? 'text-emerald-600 bg-emerald-50' : ''}">Contacto</a></li>
        <li><a href="productos.html?oferta=1" class="px-3 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition text-red-600 font-semibold">Ofertas</a></li>
        <li class="ml-auto">
          <a href="productos.html?categoria=herramientas" class="px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-emerald-600 transition text-xs font-bold uppercase tracking-wide">Herramientas</a>
        </li>
      </ul>
    </div>
  </nav>

  <!-- Menú móvil -->
  <div id="menu-movil" class="hidden lg:hidden border-t border-slate-100 bg-white">
    <div class="max-w-7xl mx-auto px-4 py-4">
      <form id="buscador-movil" class="relative mb-4">
        <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">${ICONS.search}</span>
        <input type="search" name="q" placeholder="Buscar productos..." class="w-full pl-11 pr-4 h-11 bg-slate-100 rounded-xl text-sm outline-none focus:ring-4 focus:ring-emerald-500/10" />
      </form>
      <nav class="space-y-1">
        <a href="index.html" class="block px-3 py-2.5 rounded-lg hover:bg-slate-50 font-medium">Inicio</a>
        <a href="productos.html" class="block px-3 py-2.5 rounded-lg hover:bg-slate-50 font-medium">Todos los productos</a>
        <details class="group">
          <summary class="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-50 font-medium cursor-pointer">Categorías
            <svg class="w-4 h-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>
          </summary>
          <div class="pl-3 space-y-0.5 pb-2">
            ${cats.map(c => `<a href="productos.html?categoria=${c.id}" class="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50">${c.nombre}</a>`).join('')}
          </div>
        </details>
        <a href="nosotros.html" class="block px-3 py-2.5 rounded-lg hover:bg-slate-50 font-medium">Nosotros</a>
        <a href="contacto.html" class="block px-3 py-2.5 rounded-lg hover:bg-slate-50 font-medium">Contacto</a>
        <a href="productos.html?oferta=1" class="block px-3 py-2.5 rounded-lg hover:bg-red-50 font-medium text-red-600">Ofertas</a>
        <div class="pt-3 mt-2 border-t border-slate-100 flex gap-2">
          <a href="${user ? 'perfil.html' : 'login.html'}" class="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-sm hover:bg-slate-50 transition">${ICONS.user} ${user ? 'Mi perfil' : 'Ingresar'}</a>
          <a href="registro.html" class="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-emerald-600 transition">Crear cuenta</a>
        </div>
      </nav>
    </div>
  </div>
</header>`;
}

function footerHTML() {
  const cats = window.DATA.CATEGORIAS.slice(0, 6);
  return `
<!-- Newsletter -->
<section class="bg-slate-900 text-white">
  <div class="max-w-7xl mx-auto px-4 py-12 lg:py-16">
    <div class="grid lg:grid-cols-2 gap-8 items-center gap-10">
      <div>
        <h2 class="font-display text-2xl lg:text-3xl font-bold tracking-tight">Recibe <span class="text-emerald-400">15% OFF</span> en tu primera compra</h2>
        <p class="mt-2 text-slate-400 text-sm lg:text-base">Suscríbete y recibe ofertas exclusivas, nuevos productos y tutoriales de técnica directamente en tu correo.</p>
      </div>
      <form id="form-newsletter" class="flex flex-col sm:flex-row gap-3">
        <input type="email" name="email" required placeholder="tu@correo.cl"
               class="flex-1 h-12 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition" />
        <button type="submit" class="h-12 px-7 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-sm uppercase tracking-wide transition transform hover:scale-[1.02]">Suscribirme</button>
      </form>
    </div>
  </div>
</section>

<!-- Footer -->
<footer class="bg-slate-950 text-slate-400">
  <div class="max-w-7xl mx-auto px-4 py-12 lg:py-16">
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
      <!-- Marca -->
      <div>
        <div class="flex items-center gap-2.5 mb-4">
          <span class="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-emerald-400">${ICONS.spray}</span>
          <span>
            <span class="block font-display font-bold text-lg text-white leading-none">AUTOBRIL</span>
            <span class="block text-[10px] font-semibold tracking-[0.18em] text-emerald-600 uppercase">Pintura Automotriz</span>
          </span>
        </div>
        <p class="text-sm leading-relaxed">Más de 15 años somos especialistas en pintura, barnices y acabado
          automotor. Nacimos de un taller real y usamos los productos que realmente etiquetamos en nuestra banca.</p>
        <div class="flex gap-2 mt-5">
          <a href="#" class="w-9 h-9 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition" aria-label="Facebook">${ICONS.facebook}</a>
          <a href="#" class="w-9 h-9 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition" aria-label="Instagram">${ICONS.instagram}</a>
          <a href="#" class="w-9 h-9 rounded-lg bg-slate-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition" aria-label="WhatsApp">${ICONS.whatsapp}</a>
        </div>
      </div>

      <!-- Enlaces -->
      <div>
        <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Tienda</h3>
        <ul class="space-y-2.5 text-sm">
          ${cats.map(c => `<li><a href="productos.html?categoria=${c.id}" class="hover:text-emerald-400 transition">${c.nombre}</a></li>`).join('')}
          <li><a href="productos.html?oferta=1" class="hover:text-emerald-400 transition text-red-400">Ofertas</a></li>
          <li><a href="productos.html?novedad=1" class="hover:text-emerald-400 transition">Novedades</a></li>
        </ul>
      </div>

      <!-- Empresa -->
      <div>
        <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Autobril</h3>
        <ul class="space-y-2.5 text-sm">
          <li><a href="nosotros.html" class="hover:text-emerald-400 transition">Nosotros</a></li>
          <li><a href="contacto.html" class="hover:text-emerald-400 transition">Contacto</a></li>
          <li><a href="perfil.html" class="hover:text-emerald-400 transition">Mi perfil</a></li>
          <li><a href="perfil.html#pedidos" class="hover:text-emerald-400 transition">Historial de pedidos</a></li>
          <li><a href="politicas.html" class="hover:text-emerald-400 transition">Privacidad</a></li>
          <li><a href="politicas.html#terminos" class="hover:text-emerald-400 transition">Términos y condiciones</a></li>
        </ul>
      </div>

      <!-- Contacto -->
      <div>
        <h3 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Contacto</h3>
        <ul class="space-y-3 text-sm">
          <li class="flex items-start gap-2.5"><span class="text-emerald-500 mt-0.5 shrink-0">${ICONS.phone}</span><span>+56 2 2789 4410<br><span class="text-xs text-slate-500">Lun a Vie 9:00 - 19:00</span></span></li>
          <li class="flex items-start gap-2.5"><span class="text-emerald-500 mt-0.5 shrink-0">${ICONS.mail}</span><span>contacto@autobril.cl<br><span class="text-xs text-slate-500">Respondemos en menos de 2h hábiles</span></span></li>
          <li class="flex items-start gap-2.5"><span class="text-emerald-500 mt-0.5 shrink-0">${ICONS.pin}</span><span>Av. Américo Vespucio Sur 1250<br>Maipú, Santiago</span></li>
        </ul>
        <div class="mt-5">
          <h4 class="text-white font-bold text-xs uppercase tracking-wider mb-2.5">Medios de pago</h4>
          <div class="flex flex-wrap gap-1.5">
            ${['VISA', 'MC', 'AMEX', 'WEBPAY', 'TRANSF', 'EFECTIVO'].map(p => `<span class="px-2 py-1 bg-slate-900 rounded text-[10px] font-bold tracking-wide text-slate-300">${p}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
      <p>© ${new Date().getFullYear()} Autobril Ltda. Todos los derechos reservados.</p>
      <p class="text-slate-600">Sitio demostrativo con datos ficticios. RUT 76.543.210-9</p>
    </div>
  </div>
</footer>

<!-- Botón WhatsApp flotante -->
<a href="https://wa.me/56987654321" target="_blank" rel="noopener"
   class="fixed bottom-5 right-5 z-40 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center transition hover:scale-110"
   aria-label="Contactar por WhatsApp">
  ${ICONS.whatsapp}
</a>`;
}

/* ------------------------------------------------------------- helpers --- */
function imgOnError(img) {
  img.onerror = function () {
    this.onerror = null;
    this.src = 'assets/img/placeholder.svg';
  };
}

/** Genera el markup de una tarjeta de producto */
function productCardHTML(p, opciones = {}) {
  const desc = fmt.descuento(p);
  const badgeColor = p.badge === 'Oferta' ? 'bg-red-500' : p.badge === 'Nuevo' ? 'bg-emerald-500' : p.badge === 'Top' ? 'bg-amber-400 text-slate-900' : p.badge === 'Agotado' ? 'bg-slate-500' : '';
  const agotado = p.stock <= 0;
  return `
  <article class="product-card group relative bg-white rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
    ${p.badge && badgeColor ? `<span class="absolute top-3 left-3 z-10 ${badgeColor} text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">${p.badge}</span>` : ''}
    ${desc ? `<span class="absolute top-3 right-3 z-10 bg-white text-red-600 text-[10px] font-bold px-2 py-1 rounded-full shadow-sm border border-red-100">-${desc}%</span>` : ''}

    <a href="producto.html?id=${p.id}" class="block aspect-square bg-slate-50 overflow-hidden relative">
      <img src="${p.imagen}" alt="${fmt.esc(p.nombre)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.onerror=null;this.src='assets/img/placeholder.svg'" />
      ${agotado ? '<div class="absolute inset-0 bg-white/70 backdrop-blur-[1px] flex items-center justify-center"><span class="px-4 py-2 bg-slate-900 text-white text-xs font-bold uppercase tracking-wider rounded-lg">Agotado</span></div>' : ''}
    </a>

    <div class="p-3.5 lg:p-4 flex flex-col flex-1">
      <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-600">${p.marca}</span>
      <h3 class="mt-1 text-sm font-semibold text-slate-800 leading-snug line-clamp-2 min-h-[2.5rem]">
        <a href="producto.html?id=${p.id}" class="hover:text-emerald-600 transition">${fmt.esc(p.nombre)}</a>
      </h3>

      <div class="mt-1.5 flex items-center gap-1.5">
        <span class="flex text-amber-400">${starsHTML(p.rating, 'w-3.5 h-3.5')}</span>
        <span class="text-[11px] text-slate-400">(${p.numResenas})</span>
      </div>

      <div class="mt-auto pt-3 flex items-end justify-between gap-2">
        <div>
          ${p.precioAntes ? `<span class="block text-[11px] text-slate-400 line-through">${fmt.precio(p.precioAntes)}</span>` : ''}
          <span class="block font-display text-lg font-bold text-slate-900">${fmt.precio(p.precio)}</span>
        </div>
        ${opciones.sinBoton ? '' : `
        <button class="agregar-carrito w-10 h-10 shrink-0 rounded-xl bg-slate-900 text-white hover:bg-emerald-600 flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                data-id="${p.id}" aria-label="Agregar ${fmt.esc(p.nombre)} al carrito" ${agotado ? 'disabled' : ''}>
          ${ICONS.cart}
        </button>`}
      </div>
    </div>
  </article>`;
}

/** Genera HTML de estrellas (rating numérico → iconos) */
function starsHTML(rating, sizeClass = 'w-5 h-5', showNumber = false) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.35;
  let html = '<span class="inline-flex text-amber-400">';
  for (let i = 1; i <= 5; i++) {
    if (i <= full) html += ICONS.star.replace('w-5 h-5', sizeClass);
    else if (i === full + 1 && half) html += ICONS.star.replace('w-5 h-5', sizeClass).replace('fill="currentColor"', 'fill="currentColor" opacity="0.5"');
    else html += ICONS.starOutline.replace('w-5 h-5', sizeClass);
  }
  html += '</span>';
  if (showNumber) html += `<span class="ml-1.5 text-sm font-semibold text-slate-700">${rating.toFixed(1)}</span>`;
  return html;
}

/** Botón "agregar al carrito" con feedback visual */
function bindAddToCartButtons(root = document) {
  root.querySelectorAll('.agregar-carrito').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const res = window.Store.addToCart(btn.dataset.id, 1);
      toast(res.msg, res.ok ? 'ok' : 'error');
      if (res.ok) {
        btn.innerHTML = ICONS.check;
        btn.classList.add('bg-emerald-600', 'scale-110');
        setTimeout(() => {
          btn.innerHTML = ICONS.cart;
          btn.classList.remove('bg-emerald-600', 'scale-110');
        }, 1200);
      }
    });
  });
}

/** Actualiza el badge del carrito */
function updateCartBadge() {
  const badge = document.getElementById('badge-carrito');
  if (!badge) return;
  const n = window.Store.getCartCount();
  badge.textContent = n > 99 ? '99+' : n;
  badge.classList.toggle('scale-150', false);
  if (n > 0) {
    badge.classList.add('bg-emerald-500');
    badge.classList.remove('bg-slate-300');
  } else {
    badge.classList.add('bg-slate-300');
    badge.classList.remove('bg-emerald-500');
  }
}

/** Inyecta header y footer, y engancha los listeners globales */
function mountChrome(active) {
  const h = document.getElementById('app-header');
  const f = document.getElementById('app-footer');
  if (h) h.innerHTML = headerHTML(active);
  if (f) f.innerHTML = footerHTML();

  // Menú móvil
  const btnMenu = document.getElementById('btn-menu-movil');
  const menu = document.getElementById('menu-movil');
  if (btnMenu && menu) {
    btnMenu.addEventListener('click', () => {
      const abierto = !menu.classList.contains('hidden');
      menu.classList.toggle('hidden');
      btnMenu.setAttribute('aria-expanded', String(!abierto));
      btnMenu.innerHTML = abierto ? ICONS.menu : ICONS.close;
    });
  }

  // Búsqueda móvil
  const btnBuscar = document.getElementById('btn-buscar-movil');
  if (btnBuscar && menu) {
    btnBuscar.addEventListener('click', () => {
      menu.classList.remove('hidden');
      const input = menu.querySelector('input[name="q"]');
      if (input) input.focus();
    });
  }

  // Buscadores
  const enviarBusqueda = (q) => {
    q = (q || '').trim();
    if (q) window.location.href = 'productos.html?q=' + encodeURIComponent(q);
    else window.location.href = 'productos.html';
  };
  const bf = document.getElementById('buscador-header');
  if (bf) bf.addEventListener('submit', (e) => {
    e.preventDefault();
    enviarBusqueda(new FormData(bf).get('q'));
  });
  const bm = document.getElementById('buscador-movil');
  if (bm) bm.addEventListener('submit', (e) => {
    e.preventDefault();
    enviarBusqueda(new FormData(bm).get('q'));
  });

  // Newsletter
  const fn = document.getElementById('form-newsletter');
  if (fn) fn.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = new FormData(fn).get('email');
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) {
      toast('Ingresa un correo electrónico válido', 'error');
      return;
    }
    toast('¡Listo! Revisa tu correo para confirmar tu suscripción', 'ok');
    fn.reset();
  });

  // Badge del carrito
  updateCartBadge();
  window.addEventListener('carrito:cambio', updateCartBadge);

  // Click en enlaces de cuenta dentro del menú móvil
  const u = window.Store.getUser();
  if (u) {
    const cuentaM = menu?.querySelector('a[href="perfil.html"]');
    if (cuentaM) cuentaM.innerHTML = `${ICONS.user} Mi perfil`;
  }
}

/* ------------------------------------------------------------ scroll --- */
function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach(cont => {
    const track = cont.querySelector('[data-carousel-track]');
    const prev = cont.querySelector('[data-carousel-prev]');
    const next = cont.querySelector('[data-carousel-next]');
    if (!track) return;
    const mover = (dir) => {
      const card = track.querySelector(':scope > *');
      if (!card) return;
      const step = card.getBoundingClientRect().width + 16;
      track.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
    };
    prev?.addEventListener('click', () => mover(-1));
    next?.addEventListener('click', () => mover(1));
  });
}

/* ------------------------------------------------------------- helpers --- */
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function debounce(fn, ms = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

/** Validación de RUT chileno */
function validarRut(rut) {
  if (!rut) return false;
  let r = String(rut).replace(/[^0-9kK]/g, '');
  if (r.length < 2) return false;
  const factor = r.slice(-1).toUpperCase();
  const cuerpo = r.slice(0, -1);
  let suma = 0;
  let mult = 2;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * mult;
    mult = mult === 9 ? 2 : mult + 1;
  }
  const resto = 11 - (suma % 11);
  const esperado = resto === 10 ? 'K' : resto === 11 ? '0' : String(resto);
  return factor === esperado;
}

/** Validación Luhn para tarjetas */
function validarTarjeta(num) {
  const n = String(num).replace(/\D/g, '');
  if (n.length < 13 || n.length > 19) return false;
  let suma = 0, alterna = false;
  for (let i = n.length - 1; i >= 0; i--) {
    let d = Number(n[i]);
    if (alterna) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    suma += d;
    alterna = !alterna;
  }
  return suma % 10 === 0;
}

/** Formatea el número de tarjeta en bloques de 4 */
function formatearTarjeta(valor) {
  return valor.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim();
}

/** Formatea la fecha de vencimiento MM/AA */
function formatearVencimiento(valor) {
  const d = valor.replace(/\D/g, '').slice(0, 4);
  if (d.length <= 2) return d;
  return d.slice(0, 2) + '/' + d.slice(2);
}

window.fmt = fmt;
window.ICONS = ICONS;
window.toast = toast;
window.productCardHTML = productCardHTML;
window.starsHTML = starsHTML;
window.bindAddToCartButtons = bindAddToCartButtons;
window.updateCartBadge = updateCartBadge;
window.mountChrome = mountChrome;
window.initCarousels = initCarousels;
window.getParam = getParam;
window.debounce = debounce;
window.validarRut = validarRut;
window.validarTarjeta = validarTarjeta;
window.formatearTarjeta = formatearTarjeta;
window.formatearVencimiento = formatearVencimiento;
window.imgOnError = imgOnError;
