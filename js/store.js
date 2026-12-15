/* ==========================================================================
   store.js — Capa de estado (localStorage) de Autobril
   ========================================================================== */

const Store = (() => {
  const K = {
    cart: 'autobril_cart',
    orders: 'autobril_orders',
    reviews: 'autobril_reviews',
    user: 'autobril_user',
    session: 'autobril_session',
    users: 'autobril_users',
    wishlist: 'autobril_wishlist',
    coupon: 'autobril_coupon',
    addresses: 'autobril_addresses',
    seeded: 'autobril_seeded'
  };

  const read = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      console.warn('Store.read error', key, e);
      return fallback;
    }
  };

  const write = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Store.write error', key, e);
      return false;
    }
  };

  const findProduct = (id) => (window.DATA?.PRODUCTOS || []).find(p => p.id === id);

  /* --------------------------------------------------------------- seed --- */
  function seed() {
    if (read(K.seeded, false)) return;
    // Reseñas iniciales
    write(K.reviews, window.DATA.RESENAS_INICIALES.map(r => ({ ...r })));
    // Usuarios demo
    const demoUser = {
      id: 'u001',
      nombre: 'Usuario Demo',
      email: 'demo@autobril.cl',
      telefono: '+56 9 8765 4321',
      rut: '12.345.678-5',
      password: 'demo1234',
      direcciones: [
        {
          id: 'a001',
          nombre: 'Casa',
          receptor: 'Usuario Demo',
          telefono: '+56 9 8765 4321',
          region: 'Región Metropolitana',
          comuna: 'Maipú',
          direccion: 'Av. Américo Vespucio Sur 1250',
          numero: '450',
          depto: '12',
          referencia: 'Portón negro, timbre 12',
          principal: true
        }
      ]
    };
    const users = read(K.users, []);
    if (!users.length) users.push(demoUser);
    write(K.users, users);
    // Pedido demo en el historial
    const p = findProduct('p003') || findProduct('p001');
    const q = findProduct('p009');
    const demoOrder = {
      id: 'AB-2026-0001',
      fecha: '2026-11-20T14:32:00.000Z',
      estado: 'Entregado',
      usuario: 'demo@autobril.cl',
      items: [
        { id: p.id, nombre: p.nombre, precio: p.precio, cantidad: 1, imagen: p.imagen },
        { id: q.id, nombre: q.nombre, precio: q.precio, cantidad: 2, imagen: q.imagen }
      ],
      envio: { tipo: 'Envío estándar', costo: 3990, plazo: '3 a 7 días hábiles', fechaEntrega: '2026-11-27' },
      pago: { medio: 'Tarjeta de crédito', detalle: 'Visa terminada en 4242' },
      direccion: {
        receptor: 'Usuario Demo', telefono: '+56 9 8765 4321',
        region: 'Región Metropolitana', comuna: 'Maipú',
        direccion: 'Av. Américo Vespucio Sur 1250', numero: '450', depto: '12',
        referencia: 'Portón negro, timbre 12'
      },
      subtotal: p.precio + q.precio * 2,
      descuento: 0,
      envioCosto: 3990,
      total: p.precio + q.precio * 2 + 3990,
      cupon: null
    };
    const orders = read(K.orders, []);
    if (!orders.length) orders.push(demoOrder);
    write(K.orders, orders);
    write(K.seeded, true);
  }

  /* ---------------------------------------------------------------- cart --- */
  function getCart() {
    const cart = read(K.cart, []);
    return cart
      .filter(i => findProduct(i.id))
      .map(i => {
        const p = findProduct(i.id);
        return { ...i, producto: p, subtotal: p.precio * i.cantidad };
      });
  }

  function getCartCount() {
    return read(K.cart, []).reduce((s, i) => s + (i.cantidad || 0), 0);
  }

  function addToCart(id, cantidad = 1) {
    const p = findProduct(id);
    if (!p) return { ok: false, msg: 'Producto no encontrado' };
    if (p.stock <= 0) return { ok: false, msg: 'Producto agotado' };

    const cart = read(K.cart, []);
    const item = cart.find(i => i.id === id);
    const nuevaCantidad = (item ? item.cantidad : 0) + cantidad;
    if (nuevaCantidad > p.stock) {
      return { ok: false, msg: `Solo quedan ${p.stock} unidades disponibles` };
    }
    if (item) item.cantidad = nuevaCantidad;
    else cart.push({ id, cantidad: Math.min(cantidad, p.stock) });
    write(K.cart, cart);
    notifyCartChange();
    return { ok: true, msg: `"${p.nombre}" agregado al carrito` };
  }

  function updateQty(id, cantidad) {
    const p = findProduct(id);
    if (!p) return { ok: false };
    const cart = read(K.cart, []);
    const item = cart.find(i => i.id === id);
    if (!item) return { ok: false };
    if (cantidad <= 0) return removeItem(id);
    if (cantidad > p.stock) {
      item.cantidad = p.stock;
      write(K.cart, cart);
      notifyCartChange();
      return { ok: false, msg: `Stock máximo: ${p.stock} unidades` };
    }
    item.cantidad = cantidad;
    write(K.cart, cart);
    notifyCartChange();
    return { ok: true };
  }

  function removeItem(id) {
    let cart = read(K.cart, []);
    cart = cart.filter(i => i.id !== id);
    write(K.cart, cart);
    notifyCartChange();
    return { ok: true };
  }

  function clearCart() {
    write(K.cart, []);
    notifyCartChange();
  }

  /* ------------------------------------------------------------- cupones --- */
  function getCoupon() {
    const code = read(K.coupon, null);
    if (!code) return null;
    const def = window.DATA.CUPONES[code];
    if (!def) return null;
    return { codigo: code, ...def };
  }

  function applyCoupon(code) {
    const key = String(code || '').trim().toUpperCase();
    const def = window.DATA.CUPONES[key];
    if (!def) return { ok: false, msg: 'Cupón inválido o vencido' };
    write(K.coupon, key);
    return { ok: true, msg: `Cupón ${key} aplicado`, cupon: { codigo: key, ...def } };
  }

  function removeCoupon() {
    localStorage.removeItem(K.coupon);
  }

  function calcTotals() {
    const items = getCart();
    const subtotal = items.reduce((s, i) => s + i.subtotal, 0);
    const cupon = getCoupon();
    let descuento = 0;
    let envio = subtotal >= 50000 ? 0 : 3990;
    if (cupon) {
      if (cupon.tipo === 'porcentaje') descuento = Math.round(subtotal * cupon.valor / 100);
      else if (cupon.tipo === 'fijo') descuento = Math.min(cupon.valor, subtotal);
      else if (cupon.tipo === 'envio') envio = 0;
    }
    const total = Math.max(0, subtotal - descuento) + envio;
    return { items, subtotal, descuento, envio, total, cupon, envioGratis: subtotal >= 50000 };
  }

  /* -------------------------------------------------------------- orders --- */
  function getOrders() {
    return read(K.orders, []).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  }

  function getOrder(id) {
    return read(K.orders, []).find(o => o.id === id);
  }

  function createOrder(data) {
    const orders = read(K.orders, []);
    const anio = new Date().getFullYear();
    const n = String(orders.length + 1).padStart(4, '0');
    const id = `AB-${anio}-${n}`;
    const order = {
      id,
      fecha: new Date().toISOString(),
      estado: 'Pagado',
      usuario: getUser()?.email || null,
      ...data
    };
    orders.push(order);
    write(K.orders, orders);
    clearCart();
    removeCoupon();
    return order;
  }

  function updateOrderStatus(id, estado) {
    const orders = read(K.orders, []);
    const o = orders.find(x => x.id === id);
    if (!o) return null;
    o.estado = estado;
    write(K.orders, orders);
    return o;
  }

  /* ------------------------------------------------------------- reviews --- */
  function getReviews(productoId) {
    const todas = read(K.reviews, []);
    return todas.filter(r => r.productoId === productoId)
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  }

  function getAllReviews() {
    return read(K.reviews, []);
  }

  function addReview(productoId, { autor, rating, titulo, texto }) {
    const reviews = read(K.reviews, []);
    const nueva = {
      id: 'r' + Date.now().toString(36),
      productoId,
      autor: autor || 'Usuario',
      rating: Number(rating),
      titulo: titulo || '',
      texto: texto || '',
      fecha: new Date().toISOString(),
      verificada: true,
      usuario: getUser()?.email || null
    };
    reviews.push(nueva);
    write(K.reviews, reviews);
    // Recalcular rating del producto en memoria
    const p = findProduct(productoId);
    if (p) {
      const rs = getReviews(productoId);
      p.numResenas = rs.length;
      p.rating = Math.round((rs.reduce((s, r) => s + r.rating, 0) / rs.length) * 10) / 10;
    }
    return nueva;
  }

  function getRatingStats(productoId) {
    const rs = getReviews(productoId);
    const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    rs.forEach(r => { dist[r.rating] = (dist[r.rating] || 0) + 1; });
    const total = rs.length;
    const promedio = total ? (rs.reduce((s, r) => s + r.rating, 0) / total) : 0;
    return { total, promedio: Math.round(promedio * 10) / 10, distribucion: dist };
  }

  /* ---------------------------------------------------------------- user --- */
  function getUsers() { return read(K.users, []); }

  function register({ nombre, email, password, telefono, rut }) {
    const users = read(K.users, []);
    const mail = String(email).trim().toLowerCase();
    if (users.some(u => u.email === mail)) {
      return { ok: false, msg: 'Ya existe una cuenta con ese correo' };
    }
    const nuevo = {
      id: 'u' + Date.now().toString(36),
      nombre: nombre.trim(),
      email: mail,
      password,
      telefono: telefono || '',
      rut: rut || '',
      direcciones: [],
      creado: new Date().toISOString()
    };
    users.push(nuevo);
    write(K.users, users);
    login({ email: mail, password });
    return { ok: true, msg: '¡Cuenta creada con éxito!', usuario: nuevo };
  }

  function login({ email, password }) {
    const users = read(K.users, []);
    const mail = String(email).trim().toLowerCase();
    const u = users.find(x => x.email === mail);
    if (!u) return { ok: false, msg: 'No existe una cuenta con ese correo' };
    if (u.password !== password) return { ok: false, msg: 'La contraseña es incorrecta' };
    write(K.session, { email: u.email, inicio: new Date().toISOString() });
    write(K.user, { id: u.id, nombre: u.nombre, email: u.email, telefono: u.telefono, rut: u.rut });
    return { ok: true, msg: `¡Bienvenido, ${u.nombre.split(' ')[0]}!`, usuario: u };
  }

  function logout() {
    localStorage.removeItem(K.session);
    localStorage.removeItem(K.user);
  }

  function isLoggedIn() { return !!read(K.session, null); }

  function getUser() { return read(K.user, null); }

  function updateUser(datos) {
    const session = read(K.session, null);
    if (!session) return { ok: false, msg: 'Debes iniciar sesión' };
    const users = read(K.users, []);
    const i = users.findIndex(u => u.email === session.email);
    if (i >= 0) {
      users[i] = { ...users[i], ...datos };
      write(K.users, users);
    }
    const u = { ...(getUser() || {}), ...datos };
    write(K.user, u);
    return { ok: true, msg: 'Perfil actualizado', usuario: u };
  }

  function changePassword(actual, nueva) {
    const session = read(K.session, null);
    if (!session) return { ok: false, msg: 'Debes iniciar sesión' };
    const users = read(K.users, []);
    const u = users.find(x => x.email === session.email);
    if (!u) return { ok: false, msg: 'Usuario no encontrado' };
    if (u.password !== actual) return { ok: false, msg: 'La contraseña actual no coincide' };
    u.password = nueva;
    write(K.users, users);
    return { ok: true, msg: 'Contraseña actualizada' };
  }

  function requestPasswordReset(email) {
    const users = read(K.users, []);
    const mail = String(email).trim().toLowerCase();
    const u = users.find(x => x.email === mail);
    if (!u) return { ok: false, msg: 'No encontramos una cuenta con ese correo' };
    return { ok: true, msg: `Enviamos un enlace de recuperación a ${mail}` };
  }

  /* ----------------------------------------------------------- addresses --- */
  function getAddresses() {
    const u = getUser();
    if (!u) return read(K.addresses, []);
    const users = read(K.users, []);
    const full = users.find(x => x.email === u.email);
    return full?.direcciones || [];
  }

  function saveAddress(dir) {
    const u = getUser();
    if (!u) return { ok: false, msg: 'Debes iniciar sesión' };
    const users = read(K.users, []);
    const i = users.findIndex(x => x.email === u.email);
    if (i < 0) return { ok: false };
    if (!users[i].direcciones) users[i].direcciones = [];
    dir.id = dir.id || 'a' + Date.now().toString(36);
    const idx = users[i].direcciones.findIndex(d => d.id === dir.id);
    if (idx >= 0) users[i].direcciones[idx] = dir;
    else users[i].direcciones.push(dir);
    write(K.users, users);
    return { ok: true, msg: 'Dirección guardada' };
  }

  function removeAddress(id) {
    const u = getUser();
    if (!u) return;
    const users = read(K.users, []);
    const i = users.findIndex(x => x.email === u.email);
    if (i < 0) return;
    users[i].direcciones = (users[i].direcciones || []).filter(d => d.id !== id);
    write(K.users, users);
  }

  /* ----------------------------------------------------------- wishlist --- */
  function getWishlist() { return read(K.wishlist, []); }
  function toggleWishlist(id) {
    let w = read(K.wishlist, []);
    if (w.includes(id)) { w = w.filter(x => x !== id); write(K.wishlist, w); return { added: false }; }
    w.push(id); write(K.wishlist, w); return { added: true };
  }
  function isInWishlist(id) { return read(K.wishlist, []).includes(id); }

  /* ------------------------------------------------------------- eventos --- */
  function notifyCartChange() {
    window.dispatchEvent(new CustomEvent('carrito:cambio'));
  }

  seed();

  return {
    getCart, getCartCount, addToCart, updateQty, removeItem, clearCart,
    getCoupon, applyCoupon, removeCoupon, calcTotals,
    getOrders, getOrder, createOrder, updateOrderStatus,
    getReviews, getAllReviews, addReview, getRatingStats,
    getUsers, register, login, logout, isLoggedIn, getUser, updateUser,
    changePassword, requestPasswordReset,
    getAddresses, saveAddress, removeAddress,
    getWishlist, toggleWishlist, isInWishlist
  };
})();

window.Store = Store;
