/* ==========================================================================
   data.js — Catálogo mock de Autobril (Pintura Automotriz)
   Todos los datos son ficticios. Precios en CLP.
   ========================================================================== */

const IMG = {
  spray: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=700&q=80',
  can: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=700&q=80',
  bottle: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=700&q=80',
  tools: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80',
  garage: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=700&q=80',
  polish: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=700&q=80',
  sanding: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=700&q=80',
  detail: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80',
  car: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80',
  car2: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=700&q=80',
  car3: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80',
  car4: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=700&q=80',
  car5: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=700&q=80',
  paintJob: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=700&q=80',
  workshop: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=700&q=80',
  cleaner: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=700&q=80',
  wheel: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=700&q=80',
  lamp: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=700&q=80',
  parts: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?auto=format&fit=crop&w=700&q=80',
  buffer: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=700&q=80',
  coat: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=700&q=80',
  mixer: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=700&q=80',
  sandpaper: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=700&q=80',
  adhesive: 'https://images.unsplash.com/photo-1612825173281-9a193378527e?auto=format&fit=crop&w=700&q=80',
  towel: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=700&q=80',
  engine: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=700&q=80'
};

const PEX = {
  garage: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=700',
  paint: 'https://images.pexels.com/photos/4481250/pexels-photo-4481250.jpeg?auto=compress&cs=tinysrgb&w=700',
  car: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=700',
  mechanic: 'https://images.pexels.com/photos/4481731/pexels-photo-4481731.jpeg?auto=compress&cs=tinysrgb&w=700',
  tools: 'https://images.pexels.com/photos/3807686/pexels-photo-3807686.jpeg?auto=compress&cs=tinysrgb&w=700',
  polish: 'https://images.pexels.com/photos/4481305/pexels-photo-4481305.jpeg?auto=compress&cs=tinysrgb&w=700',
  sanding: 'https://images.pexels.com/photos/4481239/pexels-photo-4481239.jpeg?auto=compress&cs=tinysrgb&w=700',
  detail: 'https://images.pexels.com/photos/4481093/pexels-photo-4481093.jpeg?auto=compress&cs=tinysrgb&w=700',
  shop: 'https://images.pexels.com/photos/164636/pexels-photo-164636.jpeg?auto=compress&cs=tinysrgb&w=700'
};

const CATEGORIAS = [
  { id: 'pintura',      nombre: 'Pintura Automotriz',    slug: 'pintura-automotriz',    icon: 'spray',  desc: 'Esmaltes, base coat y efectos para restauracion.' },
  { id: 'barnices',    nombre: 'Barnices',              slug: 'barnices',              icon: 'shield', desc: 'Barnices 1K y 2K, barniz ceramico y masilla.' },
  { id: 'pulimentos',   nombre: 'Pulimentos',            slug: 'pulimentos',            icon: 'sparkle',desc: 'Compuestos, abrillantado y espumas de brillo.' },
  { id: 'lijas',        nombre: 'Lijas y Abrasivos',     slug: 'lijas-y-abrasivos',     icon: 'grid',   desc: 'Lijas en grano, fieltros y discos de lijado.' },
  { id: 'adhesivos',    nombre: 'Adhesivos y Sellos',    slug: 'adhesivos-y-sellos',    icon: 'tape',   desc: 'Adhesivos estructurales, siliconas y cintas.' },
  { id: 'herramientas', nombre: 'Herramientas',          slug: 'herramientas',          icon: 'tool',   desc: 'Pulidoras, pistolas, boquillas y accesorios.' },
  { id: 'limpieza',     nombre: 'Limpieza y Desengrase', slug: 'limpieza-y-desengrase', icon: 'drop',   desc: 'Desengrasantes, solventes y paños de microfibra.' },
  { id: 'proteccion',   nombre: 'Proteccion y Ceras',    slug: 'proteccion-y-ceras',    icon: 'shield', desc: 'Ceras, sellantes hidrofugos y tratamientos.' }
];

const MARCAS = ['ProRust', 'AutoBril', 'ColorMax', 'PrepPro', 'SecoTotal', 'NanoCoat', 'ToolMaster'];

/* --------------------------------------------------------------------------
   Productos
   -------------------------------------------------------------------------- */
const PRODUCTOS = [
  {
    id: 'p001', nombre: 'Esmalte Automotriz Acrilico 2K Negro Brillante', marca: 'ProRust', categoria: 'pintura',
    precio: 24990, precioAntes: 31990, rating: 4.8, numResenas: 47, stock: 34, sku: 'PR-NEG-2K-400',
    descripcion: 'Esmalte acrilico de dos componentes con curado termico en horno. Ideal para restauraciones profesionales de parachoques, tapas y piezas de plastico en general. Mezcla 100:50 con activador, rinde hasta 6 m2 por litro en dos manos.',
    caracteristicas: ['Base 2K de alto solidos', 'Curado a 60 grados durante 30 min', 'Rinde 6 m2 por litro en dos manos', 'Resistente a rayones y solventes', 'Envase de 400 ml con activador de 200 ml'],
    imagen: IMG.spray, imagenes: [IMG.spray, IMG.paintJob, IMG.can, IMG.detail],
    badge: 'Oferta', destacado: true, esNuevo: false
  },
  {
    id: 'p002', nombre: 'Base Coat Gris Cemento HS 2K 1 Litro', marca: 'ProRust', categoria: 'pintura',
    precio: 38900, precioAntes: null, rating: 4.6, numResenas: 22, stock: 18, sku: 'PR-BC-GRS-1L',
    descripcion: 'Base de alta abrasion para la capa de color sobre acero y epoxi. Rampas suaves y excelente poder de nivelado. Se aplica en dos manos con flash de 10 minutos y horneado a 60 grados.',
    caracteristicas: ['Alta abrasion tipo HS', 'Nivelado superior', 'Compatible con barnices del sistema', 'Envase de 1 litro'],
    imagen: IMG.can, imagenes: [IMG.can, IMG.spray, IMG.paintJob, PEX.paint],
    badge: null, destacado: true, esNuevo: false
  },
  {
    id: 'p003', nombre: 'Barniz 2K Clearcoat Brillante 1 Litro', marca: 'ColorMax', categoria: 'barnices',
    precio: 42900, precioAntes: 49900, rating: 4.9, numResenas: 63, stock: 25, sku: 'CM-CL-2K-1L',
    descripcion: 'Barniz poliuretano de dos componentes con filtro UV integrado. Brillo profundo y resistencia superior al rayado. Curado en horno de 60 grados por 30 minutos o al aire en 72 horas.',
    caracteristicas: ['Poliuretano 2K con filtro UV', 'Nivel de brillo 95 mas', 'Curado termico o ambiental', 'Resistente a productos de limpieza'],
    imagen: IMG.bottle, imagenes: [IMG.bottle, IMG.paintJob, PEX.polish, IMG.detail],
    badge: 'Top', destacado: true, esNuevo: false
  },
  {
    id: 'p004', nombre: 'Barniz Ceramico Nano 50ml', marca: 'NanoCoat', categoria: 'barnices',
    precio: 34900, precioAntes: 39900, rating: 4.7, numResenas: 88, stock: 12, sku: 'NC-NANO-50',
    descripcion: 'Coating ceramico de silice con dureza 9H. Hidrofobico extremo, efecto de perla de agua y proteccion contra excremento de aves. Rinde hasta 80 m2 con una unica aplicacion.',
    caracteristicas: ['Dureza 9H', 'Efecto hidrofobico extremo', 'Angulo de contacto sobre 110 grados', 'Rinde hasta 80 m2', 'Curado de 24 horas sin lluvia'],
    imagen: IMG.coat, imagenes: [IMG.coat, IMG.detail, PEX.detail, IMG.car4],
    badge: 'Oferta', destacado: true, esNuevo: false
  },
  {
    id: 'p005', nombre: 'Compuesto de Pulido Arabesado 1 Litro', marca: 'AutoBril', categoria: 'pulimentos',
    precio: 18900, precioAntes: 22900, rating: 4.5, numResenas: 39, stock: 41, sku: 'AB-CP-1L',
    descripcion: 'Compuesto de pulido de corte con particulas abrasivas controladas. Remueve defectos, hologramas y marcas de swirl en un solo paso. Seguro en pinturas antiguas y nuevas.',
    caracteristicas: ['Corte agresivo medio', 'Sin siliconas', 'Apto para pulido rotacional y orbital', 'Envase de 1 litro'],
    imagen: IMG.polish, imagenes: [IMG.polish, PEX.polish, IMG.buffer, IMG.detail],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p006', nombre: 'Abrillantado Liquido Premium 1 Litro', marca: 'AutoBril', categoria: 'pulimentos',
    precio: 15900, precioAntes: null, rating: 4.4, numResenas: 27, stock: 0, sku: 'AB-ABR-1L',
    descripcion: 'Compuesto de finish de un solo paso que elimina hologramas y deja un brillo profundo y reflectante. Ideal como segundo paso despues del corte.',
    caracteristicas: ['Acabado espejo', 'Elimina hologramas', 'Removedor de residuos de pulido', 'Envase de 1 litro'],
    imagen: IMG.buffer, imagenes: [IMG.buffer, IMG.polish, PEX.polish, IMG.car3],
    badge: 'Agotado', destacado: false, esNuevo: false
  },
  {
    id: 'p007', nombre: 'Shampoo Automotriz Neutro pH 1 Litro', marca: 'SecoTotal', categoria: 'limpieza',
    precio: 12900, precioAntes: 14900, rating: 4.6, numResenas: 71, stock: 55, sku: 'ST-SHAM-1L',
    descripcion: 'Shampoo de pH neutro con tensoactivos suaves. Limpia a fondo sin quitar el brillo del encerado ni remover los sellantes aplicados.',
    caracteristicas: ['pH 7 neutro', 'Espuma densa', 'No remueve encerados', 'Apto para lavado de autos y tunings', 'Envase de 1 litro'],
    imagen: IMG.cleaner, imagenes: [IMG.cleaner, PEX.clean, IMG.detail, IMG.car2],
    badge: 'Oferta', destacado: false, esNuevo: false
  },
  {
    id: 'p008', nombre: 'Desengrasante Motor Brake Cleaner 750ml', marca: 'SecoTotal', categoria: 'limpieza',
    precio: 9900, precioAntes: null, rating: 4.3, numResenas: 18, stock: 62, sku: 'ST-DES-750',
    descripcion: 'Desengrasante multiusos de evaporacion rapida para motores,DUCTOS, rines y herramientas. No deja residuos ni manchas.',
    caracteristicas: ['Evaporacion rapida', 'Desengrase motor y chasis', 'Envase de 750 ml con gatillo'],
    imagen: PEX.clean, imagenes: [PEX.clean, IMG.cleaner, IMG.engine, IMG.garage],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p009', nombre: 'Lija en Grano 400 Hoja 230x280mm', marca: 'PrepPro', categoria: 'lijas',
    precio: 890, precioAntes: null, rating: 4.8, numResenas: 112, stock: 240, sku: 'PP-LJ-400',
    descripcion: 'Lija de carburo de silicio para rectificado de masilla y preparacion de superficie. Grano uniforme y alta resistencia al desgarro. Paquete de 10 hojas.',
    caracteristicas: ['Carburo de silicio', 'Grano uniforme', 'Paquete de 10 hojas', 'Resistente al desgarro'],
    imagen: IMG.sanding, imagenes: [IMG.sanding, PEX.sanding, IMG.sandpaper, IMG.workshop],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p010', nombre: 'Disco de Lijado 125mm Grano 120 (x10)', marca: 'PrepPro', categoria: 'lijas',
    precio: 10900, precioAntes: 13900, rating: 4.5, numResenas: 34, stock: 76, sku: 'PP-DL-120',
    descripcion: 'Discos de lija con sistema de extraccion de polvo de 8 mm. Ideal para pulidoras roto-orbitales de 125 mm en trabajos de masilla y pintura.',
    caracteristicas: ['Diametro 125 mm', 'Extraccion de polvo 8 mm', 'Grano 120', 'Paquete de 10 unidades'],
    imagen: PEX.sanding, imagenes: [PEX.sanding, IMG.sanding, IMG.sandpaper, IMG.detail],
    badge: 'Oferta', destacado: false, esNuevo: false
  },
  {
    id: 'p011', nombre: 'Adhesivo Estructural Panoramico 300ml', marca: 'PrepPro', categoria: 'adhesivos',
    precio: 17900, precioAntes: null, rating: 4.6, numResenas: 29, stock: 38, sku: 'PP-ADH-300',
    descripcion: 'Adhesivo de poliuretano de dos componentes para unin de parachoques, molduras y piezas de plastico ASA. Curado rapido y adhesion extrema sobre plasticos y metales.',
    caracteristicas: ['Poliuretano 2 componentes', 'Adhesion estructural', 'Aplicacion con pistola', 'Envase de 300 ml con activador'],
    imagen: IMG.adhesive, imagenes: [IMG.adhesive, IMG.parts, IMG.detail, IMG.garage],
    badge: null, destacado: true, esNuevo: false
  },
  {
    id: 'p012', nombre: 'Silicona Neutra para Sellos 300ml', marca: 'PrepPro', categoria: 'adhesivos',
    precio: 11900, precioAntes: 13900, rating: 4.2, numResenas: 16, stock: 95, sku: 'PP-SIL-300',
    descripcion: 'Silicona neutra curada por humedad, ideal para sellar juntas de parabrisas, espejos y componentes de cuerpo. No corroe ni mancha.',
    caracteristicas: ['Curado por humedad', 'Antimoho', 'No mancha', 'Envase de 300 ml'],
    imagen: IMG.towel, imagenes: [IMG.towel, IMG.adhesive, IMG.parts, IMG.detail],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p013', nombre: 'Pulidora Roto-Orbital 900W con Maleta', marca: 'ToolMaster', categoria: 'herramientas',
    precio: 159900, precioAntes: 199900, rating: 4.9, numResenas: 41, stock: 7, sku: 'TM-PL-900',
    descripcion: 'Pulidora roto-orbital de 900 W con control de velocidad variable, 6 modos y sistema de aspiracion. Incluye maleta, 2 platos de 15 cm, boquillas y kit de panos.',
    caracteristicas: ['Potencia 900 W', '6 modos de oscilacion', 'Velocidad variable de 2000 a 6500 OPM', 'Aspiracion de polvo', 'Maleta incluida'],
    imagen: IMG.buffer, imagenes: [IMG.buffer, IMG.garage, PEX.tools, IMG.polish],
    badge: 'Top', destacado: true, esNuevo: false
  },
  {
    id: 'p014', nombre: 'Pistola de Pintura HVLP 1.3mm Mini', marca: 'ToolMaster', categoria: 'herramientas',
    precio: 64900, precioAntes: null, rating: 4.4, numResenas: 23, stock: 21, sku: 'TM-PS-HVLP',
    descripcion: 'Pistola HVLP mini de 350 ml con boquilla de 1.3 mm. Perfecta para trabajos de detalle, retoques y spray de precision.',
    caracteristicas: ['Tanque de 350 ml', 'Boquilla de 1.3 mm', 'Ajuste de caudal y atomizacion', 'Incluye kit de limpieza'],
    imagen: IMG.spray, imagenes: [IMG.spray, IMG.mixer, PEX.tools, IMG.garage],
    badge: null, destacado: false, esNuevo: true
  },
  {
    id: 'p015', nombre: 'Boquilla para Pistola HVLP 1.3mm (Pack 3)', marca: 'ToolMaster', categoria: 'herramientas',
    precio: 14900, precioAntes: 18900, rating: 4.1, numResenas: 11, stock: 88, sku: 'TM-BQ-13',
    descripcion: 'Repuesto original de boquilla de 1.3 mm para pistolas HVLP. Acabado niquelado con precision de atomizacion calibrada de fabrica.',
    caracteristicas: ['Boquilla de 1.3 mm', 'Acabado niquelado', 'Pack de 3 unidades', 'Calibracion de fabrica'],
    imagen: IMG.parts, imagenes: [IMG.parts, IMG.spray, PEX.tools, IMG.mixer],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p016', nombre: 'Cera CarnauBa Premium 500ml', marca: 'NanoCoat', categoria: 'proteccion',
    precio: 21900, precioAntes: 25900, rating: 4.7, numResenas: 58, stock: 31, sku: 'NC-CER-500',
    descripcion: 'Cera de carnauba pura con tinte suave y proteccion de larga duracion. Brillo calido y profundidad que dura hasta 4 meses con lavado regular.',
    caracteristicas: ['Carnauba 100% natural', 'Proteccion hasta 4 meses', 'Facil retiro', 'Envase de 500 ml'],
    imagen: IMG.coat, imagenes: [IMG.coat, IMG.car5, PEX.detail, IMG.detail],
    badge: 'Oferta', destacado: true, esNuevo: false
  },
  {
    id: 'p017', nombre: 'Protector Hidrofugo de Llantas 500ml', marca: 'NanoCoat', categoria: 'proteccion',
    precio: 18900, precioAntes: null, rating: 4.5, numResenas: 32, stock: 44, sku: 'NC-HID-500',
    descripcion: 'Sellante hidrofugo especifico para llantas de aleacion. Protege contra la corrosion del agua salada y mantiene el brillo negro de fabrica.',
    caracteristicas: ['Repele agua y salitre', 'Anti-corrosion', 'No amarillea', 'Envase de 500 ml'],
    imagen: IMG.wheel, imagenes: [IMG.wheel, IMG.car2, PEX.detail, IMG.coat],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p018', nombre: 'Pano de Microfibra 40x40cm (Pack 5)', marca: 'AutoBril', categoria: 'limpieza',
    precio: 9900, precioAntes: 12900, rating: 4.6, numResenas: 91, stock: 120, sku: 'AB-PAN-5',
    descripcion: 'Pano de microfibra de 340 g/m2 con bordes cosidos. No deja pelusa ni rayas. Lavable a maquina hasta 500 veces.',
    caracteristicas: ['340 g por m2', 'Bordes cosidos', 'Sin rayas ni pelusa', 'Pack de 5 panos'],
    imagen: IMG.towel, imagenes: [IMG.towel, IMG.detail, PEX.clean, IMG.car5],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p019', nombre: 'Guante de Lijado Talco 6 Piezas', marca: 'PrepPro', categoria: 'lijas',
    precio: 6900, precioAntes: null, rating: 4.0, numResenas: 9, stock: 66, sku: 'PP-GV-6',
    descripcion: 'Guantes de lijado con polvo de granulometria media y ajuste elasticado. Ideales para lijado manual de masilla y parachoques.',
    caracteristicas: ['Grano medio', 'Ajuste elasticado', '6 pares', 'Respirable'],
    imagen: PEX.sanding, imagenes: [PEX.sanding, IMG.sandpaper, IMG.sanding, IMG.workshop],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p020', nombre: 'Esmalte en Spray Color Personalizado 400ml', marca: 'ColorMax', categoria: 'pintura',
    precio: 12900, precioAntes: 15900, rating: 4.3, numResenas: 67, stock: 88, sku: 'CM-SP-400',
    descripcion: 'Esmalte en spray de secado rapido para retoques de pintura, plastico y parachoques. Tonos a eleccion del cliente, listo en 48 horas.',
    caracteristicas: ['Secado en 15 minutos', 'Tono a eleccion', 'Nitrocelulosico de alta cobertura', 'Envase de 400 ml'],
    imagen: IMG.spray, imagenes: [IMG.spray, IMG.paintJob, PEX.paint, IMG.can],
    badge: 'Oferta', destacado: false, esNuevo: false
  },
  {
    id: 'p021', nombre: 'Masilla Polyester 1.2kg + Endurecedor', marca: 'PrepPro', categoria: 'barnices',
    precio: 19900, precioAntes: 23900, rating: 4.5, numResenas: 44, stock: 52, sku: 'PP-MAS-12',
    descripcion: 'Masilla de poliester de dos componentes para rellenar imperfecciones de chapa. Facil de lijar y con contraccion minima.',
    caracteristicas: ['Poliester 2 componentes', 'Contraccion minima', 'Facil de lijar', '1.2 kg con endurecedor de 100 g'],
    imagen: IMG.mixer, imagenes: [IMG.mixer, IMG.sanding, PEX.paint, IMG.workshop],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p022', nombre: 'Sellante Bituminoso Antirruido 1 Litro', marca: 'SecoTotal', categoria: 'proteccion',
    precio: 14900, precioAntes: null, rating: 4.2, numResenas: 21, stock: 47, sku: 'ST-BIT-1L',
    descripcion: 'Antirruido bituminoso en spray para bajos de chasis, guardabarros y cavidades. Seca rapido y no se agrieta.',
    caracteristicas: ['Aplicacion en spray', 'Secado rapido', 'Anticorrosivo', 'Envase de 1 litro'],
    imagen: IMG.engine, imagenes: [IMG.engine, IMG.garage, IMG.workshop, PEX.garage],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p023', nombre: 'Esponja de Pulido Amarilla 150mm (x3)', marca: 'AutoBril', categoria: 'pulimentos',
    precio: 7900, precioAntes: 9900, rating: 4.4, numResenas: 25, stock: 73, sku: 'AB-ESP-3',
    descripcion: 'Esponja de poliuretano para pulido de acabado. Alta densidad, no retiene particulas y mantiene la forma.',
    caracteristicas: ['Poliuretano de alta densidad', 'Diametro 150 mm', 'No retiene particulas', 'Pack de 3 unidades'],
    imagen: PEX.polish, imagenes: [PEX.polish, IMG.polish, IMG.buffer, IMG.detail],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p024', nombre: 'Pulidora Rotacional 900W 15cm', marca: 'ToolMaster', categoria: 'herramientas',
    precio: 139900, precioAntes: 169900, rating: 4.6, numResenas: 19, stock: 9, sku: 'TM-PR-900',
    descripcion: 'Pulidora rotacional de 900 W con velocidad variable de 600 a 3200 RPM, ideal para correcciones mas agresivas con disco de 15 cm.',
    caracteristicas: ['Potencia 900 W', '600 a 3200 RPM', 'Disco de 15 cm', 'CABLE de 5 metros'],
    imagen: IMG.buffer, imagenes: [IMG.buffer, PEX.tools, IMG.garage, IMG.polish],
    badge: 'Nuevo', destacado: false, esNuevo: true
  },
  {
    id: 'p025', nombre: 'Bandeja de Pintura Plastica 30 Litros', marca: 'ToolMaster', categoria: 'herramientas',
    precio: 12900, precioAntes: null, rating: 4.1, numResenas: 13, stock: 58, sku: 'TM-BD-30',
    descripcion: 'Bandeja de mezclado de 30 litros con particion para separar pintura y thinner. Rodillos y malla de apoyo incluidas.',
    caracteristicas: ['Capacidad de 30 litros', 'Malla de apoyo', 'Particion para thinner', 'Plastico resistente a solventes'],
    imagen: IMG.parts, imagenes: [IMG.parts, IMG.mixer, PEX.tools, IMG.workshop],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p026', nombre: 'Kit de Filtros para Pistola de Pintura (5 piezas)', marca: 'ToolMaster', categoria: 'herramientas',
    precio: 17900, precioAntes: 21900, rating: 4.0, numResenas: 8, stock: 42, sku: 'TM-KF-5',
    descripcion: 'Kit de 5 filtros de repuesto para pistolas HVLP con tapa de filtro de aire. Piezas originales de alta calidad.',
    caracteristicas: ['5 piezas de repuesto', 'Tapa de filtro de aire incluida', 'Filtros originales', 'Sellado profesional'],
    imagen: IMG.parts, imagenes: [IMG.parts, IMG.spray, IMG.mixer, PEX.tools],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p027', nombre: 'Lavado de Motor Desengrasante Concentrado 5L', marca: 'SecoTotal', categoria: 'limpieza',
    precio: 26900, precioAntes: 31900, rating: 4.5, numResenas: 17, stock: 29, sku: 'ST-LM-5L',
    descripcion: 'Concentrado para lavado de motor con espuma activa. Elimina grasa, aceite y hollin sin danar plasticos ni cables.',
    caracteristicas: ['Concentrado en dilucion 1 a 10', 'Espuma activa', 'No dana plasticos', 'Envase de 5 litros'],
    imagen: PEX.garage, imagenes: [PEX.garage, IMG.engine, IMG.cleaner, IMG.garage],
    badge: null, destacado: false, esNuevo: false
  },
  {
    id: 'p028', nombre: 'Cinta de Enmascarar 48mm x 55m', marca: 'PrepPro', categoria: 'adhesivos',
    precio: 5900, precioAntes: 6900, rating: 4.3, numResenas: 26, stock: 110, sku: 'PP-CT-48',
    descripcion: 'Cinta de enmascarar de alta adherencia para bordes de pintura, superficies delicadas y zonas de riesgo. No deja residuo.',
    caracteristicas: ['48 mm por 55 metros', 'Alta adherencia', 'Sin residuo', 'Resistente a la humedad'],
    imagen: IMG.towel, imagenes: [IMG.towel, IMG.detail, IMG.adhesive, IMG.workshop],
    badge: 'Oferta', destacado: false, esNuevo: false
  }
];

/* --------------------------------------------------------------------------
   Resenas iniciales (mock)
   -------------------------------------------------------------------------- */
const RESENAS_INICIALES = [
  { id: 'r001', productoId: 'p001', autor: 'Camila R.', rating: 5, fecha: '2026-11-14', verificada: true, titulo: 'Excelente cobertura', texto: 'Loaplique sobre un parachoques reparado y el color quedo perfecto, sin parches. Cubrio con dos manos y el acabado es de fabrica.' },
  { id: 'r002', productoId: 'p001', autor: 'Jorge M.', rating: 4, fecha: '2026-10-28', verificada: true, titulo: 'Muy bueno', texto: 'Cumple con lo prometido. El curado en horno fue rapido. Solo ojo con la mezcla, hay que ser preciso con la proporcion.' },
  { id: 'r003', productoId: 'p003', autor: 'Sebastian A.', rating: 5, fecha: '2026-12-02', verificada: true, titulo: 'Brillo de fabrica', texto: 'Es el mejor barniz que he usado en taller. El brillo es profundo y no se ha marcado nada en 3 meses de lavado constante.' },
  { id: 'r004', productoId: 'p003', autor: 'Valentina P.', rating: 4, fecha: '2026-11-05', verificada: false, titulo: 'Muy buen terminacion', texto: 'Muy parejo y durable. Tardo un poco mas de lo que dice el curado al aire, pero el resultado es excelente.' },
  { id: 'r005', productoId: 'p004', autor: 'Matias G.', rating: 5, fecha: '2026-12-09', verificada: true, titulo: 'Hidrofobico increíble', texto: 'El efecto de agua es espectacular, las gotas resbalan y se retiran con un pano. Muy buena relacion precio-calidad.' },
  { id: 'r006', productoId: 'p004', autor: 'Andrea L.', rating: 4, fecha: '2026-11-20', verificada: true, titulo: 'Duro un poco menos', texto: 'Muy bueno, aunque en zona costera necesita mas mantenimiento. El brillo se mantiene muy bien.' },
  { id: 'r007', productoId: 'p007', autor: 'Felipe O.', rating: 5, fecha: '2026-11-30', verificada: true, titulo: 'No quita el brillo', texto: 'Uso mucho encerado y el shampoo no se lo come. Espuma abundante y olor agradable.' },
  { id: 'r008', productoId: 'p013', autor: 'Rodrigo S.', rating: 5, fecha: '2026-10-12', verificada: true, titulo: 'Profesional de verdad', texto: 'La rotacion es muy pareja y la aspiracion funciona perfecto. Valio la pena la inversion, se nota la calidad.' },
  { id: 'r009', productoId: 'p013', autor: 'Constanza V.', rating: 4, fecha: '2026-09-30', verificada: true, titulo: 'Cumple', texto: 'Muy buen equipo. El cable podria ser mas largo, pero el rendimiento de la maquina es impecable.' },
  { id: 'r010', productoId: 'p009', autor: 'Ignacio F.', rating: 5, fecha: '2026-11-11', verificada: false, titulo: 'Consistente', texto: 'Lijado uniforme, no se desgarra en los bordes. Compro todas las semanas en el local.' },
  { id: 'r011', productoId: 'p005', autor: 'Paulina N.', rating: 4, fecha: '2026-10-19', verificada: true, titulo: 'Corte efectivo', texto: 'Saca los swirl marks en una pasada. Hay que trabajar con paciencia para no repasar de mas.' },
  { id: 'r012', productoId: 'p016', autor: 'Diego H.', rating: 5, fecha: '2026-12-01', verificada: true, titulo: 'Carnauba de verdad', texto: 'Se nota la diferencia con las ceras sinteticas. Brillo calido y muy facil de aplicar.' }
];

/* --------------------------------------------------------------------------
   Banners del hero
   -------------------------------------------------------------------------- */
const BANNERS = [
  {
    titulo: 'Pintura Automotriz<br>de Nivel Profesional',
    subtitulo: 'Esmaltes 2K, barnices y pulimentos de las mejores marcas. Retiro en tienda en 24 horas.',
    cta: 'Ver catalogo', href: 'productos.html', imagen: IMG.paintJob, color: '#0B2447'
  },
  {
    titulo: 'Hasta <span class="text-emerald-400">35% OFF</span><br>en toda la linea',
    subtitulo: 'Promociones vigentes durante todo el mes. Cupon AUTOBRIL15 adicional en tu primera compra.',
    cta: 'Ver ofertas', href: 'productos.html?oferta=1', imagen: IMG.car4, color: '#12233F'
  },
  {
    titulo: 'Ceramicos 9H<br>Proteccion que dura',
    subtitulo: 'Coatings de silice que repelen agua, polvo y excremento. Aplica en taller o en tu casa.',
    cta: 'Conocer ceramicos', href: 'productos.html?categoria=proteccion', imagen: IMG.coat, color: '#0B2447'
  }
];

/* --------------------------------------------------------------------------
   Equipo
   -------------------------------------------------------------------------- */
const EQUIPO = [
  { nombre: 'Andres Villalobos', cargo: 'Fundador & CEO', imagen: PEX.mechanic, bio: 'Mas de 18 anos en el rubro de la pintura automotriz. Fundo Autobril en el taller de su padre en Maipu.' },
  { nombre: 'Marcela Fuentes', cargo: 'Directora Comercial', imagen: IMG.workshop, bio: 'Encargada de que cada cliente reciba exactamente lo que necesita. 12 anos en ventas tecnicas del sector.' },
  { nombre: 'Cristian Perez', cargo: 'Jefe de Taller', imagen: PEX.tools, bio: 'Especialista en reparacion de chaperia y color. Certificado por los principales proveedores de barnices.' },
  { nombre: 'Daniela Munoz', cargo: 'Lider de E-commerce', imagen: PEX.detail, bio: 'Disena la experiencia online y responde cada mensaje de los clientes en menos de 2 horas habiles.' },
  { nombre: 'Sebastian Rojas', cargo: 'Asesor Tecnico', imagen: IMG.engine, bio: 'Resuelve dudas de aplicacion, mezcla y compatibilidades de producto. 15 anos de experiencia en spray.' },
  { nombre: 'Fernanda Lagos', cargo: 'Logistica', imagen: PEX.shop, bio: 'Coordina despachos a todo Chile y la preparacion de pedidos para retiro en tienda.' }
];

/* --------------------------------------------------------------------------
   Noticias / blog (mock)
   -------------------------------------------------------------------------- */
const NOTICIAS = [
  { titulo: 'Como preparar la superficie antes de aplicar barniz', fecha: '2026-12-02', categoria: 'Tutorial', imagen: IMG.workshop, resumen: 'La diferencia entre un trabajo de 3.000 y uno de 30.000 pesos esta en la preparacion. Te mostramos el proceso completo paso a paso.' },
  { titulo: 'Ceramico contra cera tradicional: cual te conviene', fecha: '2026-11-18', categoria: 'Comparativa', imagen: IMG.coat, resumen: 'Comparamos durability, brillo, costo y mantenimiento entre las dos opciones mas populares del mercado.' },
  { titulo: 'Errores comunes al pintar parachoques', fecha: '2026-10-25', categoria: 'Consejos', imagen: IMG.paintJob, resumen: 'Flexibilidad, temperatura y flash time: los tres factores que definen si el trabajo dura meses o semanas.' },
  { titulo: 'Trabajando con efecto Candy y vinilo', fecha: '2026-10-04', categoria: 'Tecnicas', imagen: IMG.spray, resumen: 'Como preparar el metal, cuantas capas y que orden de colores entrega el acabado mas profundo y parejo.' }
];

/* --------------------------------------------------------------------------
   Tiendas
   -------------------------------------------------------------------------- */
const TIENDAS = [
  { nombre: 'Autobril Maipu', direccion: 'Av. Americo Vespucio Sur 1250, Maipu, Santiago', telefono: '+56 2 2789 4410', horario: 'Lun a Vie 09:00 a 19:00 - Sab 10:00 a 14:00', coords: '-33.0451, -71.6123' },
  { nombre: 'Autobril Quilicura', direccion: 'Av. Manuel Antonio Matta 1420, Quilicura, Santiago', telefono: '+56 2 2512 8830', horario: 'Lun a Vie 09:00 a 18:30 - Sab 10:00 a 14:00', coords: '-33.3667, -70.7083' },
  { nombre: 'Autobril Concepcion', direccion: 'Av. Independencia 2200, Concepcion', telefono: '+56 41 222 6655', horario: 'Lun a Vie 09:00 a 18:00 - Sab 10:00 a 13:00', coords: '-36.8200, -73.0440' }
];

const FAQ = [
  { p: 'Puedo retirar mi pedido en tienda?', r: 'Si. Todos los pedidos marcados como Listo para retiro se pueden recoger en cualquiera de nuestras tiendas sin costo adicional. Recibiras un aviso por email y WhatsApp apenas el pedido este disponible.' },
  { p: 'Cuanto demora el envio a regiones?', r: 'El envio estandar demora entre 3 y 7 dias habiles. El express llega en 24 a 48 horas en Santiago y 2 a 3 dias en regiones. El retiro en tienda es el mas rapido: normalmente 24 horas habiles despues de confirmar el pago.' },
  { p: 'Que medios de pago aceptan?', r: 'Aceptamos tarjetas de credito y debito (Visa, Mastercard y American Express), transferencia bancaria, WebPay y pago en efectivo al retirar en tienda. Todos los pagos con tarjeta se procesan en un entorno seguro.' },
  { p: 'Los productos son originales?', r: 'Si. Trabajamos directamente con los distribuidores autorizados en Chile de ProRust, ColorMax, AutoBril, PrepPro, NanoCoat, SecoTotal y ToolMaster. Cada producto incluye su factura y numero de lote.' },
  { p: 'Puedo devolver un producto?', r: 'Tienes 10 dias corridos desde la recepcion para devolver productos sin uso y con su empaque original, conforme a la Ley 19.196 de Proteccion al Consumidor. Los productos de mezcla personalizada no admiten devolucion.' },
  { p: 'Ofrecen asesoria tecnica?', r: 'Si. Nuestro equipo de asesoria tecnica esta disponible de lunes a viernes de 9:00 a 19:00 por WhatsApp y email. Si compras un monto superior a 50.000 pesos, el asesor te acompana durante todo el proceso de aplicacion.' }
];

const CUPONES = {
  PROSTICK10: { tipo: 'porcentaje', valor: 10, desc: '10% de descuento general' },
  AUTOBRIL15: { tipo: 'porcentaje', valor: 15, desc: '15% de descuento general' },
  ENVIOGRATIS: { tipo: 'envio', valor: 0, desc: 'Envio gratis' },
  BIENVENIDO: { tipo: 'fijo', valor: 5000, desc: '5000 pesos de descuento en tu primera compra' }
};

const REGIONES = ['Region Metropolitana', 'Region de Valparaiso', 'Region del Biobio', 'Region de La Araucania', 'Region del Maule', 'Region de Antofagasta', 'Region de Tarapaca', "Region de O'Higgins", 'Region de Los Lagos', 'Region de Arica y Parinacota', 'Region de Coquimbo', 'Region de Aysen del General Carlos Ibanez del Campo', 'Region de Magallanes y de la Antarctica Chilena'];

const COMUNAS_RM = ['Maipu', 'Quilicura', 'Las Condes', 'Providencia', 'Santiago', 'Puente Alto', 'La Florida', 'Vina del Mar', 'Valparaiso', 'Concon', 'Renca', 'Huechuraba', 'Lampa', 'Buin'];

window.DATA = { IMG, PEX, CATEGORIAS, MARCAS, PRODUCTOS, RESENAS_INICIALES, BANNERS, EQUIPO, NOTICIAS, TIENDAS, FAQ, CUPONES, REGIONES, COMUNAS_RM };
