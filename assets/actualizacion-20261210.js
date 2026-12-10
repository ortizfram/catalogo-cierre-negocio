/* Correcciones del inventario de la liquidación, 10 de diciembre de 2026. */
(() => {
  const all = window.CATALOG_DATA;
  const withdrawn = new Set([1,3,5,7,8,9,10,13,14,15,20,22,23,26,27,34,35,36,40,41,42,47,48,49,50,51,52,53,54,55,56,57,60,61,63,67,70,73,74,75,76,79,83,84,88,89,91,99,100,101,102,103,114,115,124,125,132,133]);
  const tools = new Set([127,129,130]);
  for (let i = all.length - 1; i >= 0; i--) {
    const p = all[i];
    if (withdrawn.has(p.id) || (/^Herramientas/.test(p.category) && !tools.has(p.id))) all.splice(i, 1);
  }
  const edit = (id, props) => Object.assign(all.find(p => p.id === id), props);
  const price = (n, note, label = 'Precio publicado', cardNote = '') =>
    ({price:n, priceLabel:label, priceNote:note, cardNote});
  const doc = n => 'assets/dic10/doc-' + String(n).padStart(2,'0') + '.webp';
  const photos = (...n) => ({images:n.map(doc), original_photo_numbers:[], photoOrigin:'documento', photoPending:false});
  const noPhoto = () => ({
    images:['data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560"><rect width="800" height="560" fill="#eeebe5"/><text x="400" y="285" fill="#536457" font-family="Arial" text-anchor="middle" font-size="26">Foto pendiente</text></svg>')],
    original_photo_numbers:[], photoOrigin:'documento', photoPending:true,
  });

  edit(2,{name:'Acolchados de percal de una plaza',category:'Decoración y textiles',
    description:'Acolchados de percal para cama de una plaza.',keywords:'acolchado percal individual ropa blanca',
    ...price(null,'Consultá el precio y la disponibilidad.','Consultar precio'),...noPhoto()});
  edit(4,{name:'Set de seis almohadones decorativos',category:'Decoración y textiles',
    description:'Set de seis almohadones de casa de decoración. No incluye cama ni respaldo.',keywords:'almohadones seis decoración dormitorio',
    ...price(59000,'$59.000 por el set de seis.','Precio por set'),...photos(20)});
  edit(6,{name:'Cuadro decorativo',category:'Arte y cuadros',description:'Cuadro en venta. Consultá por la foto y las medidas.',
    keywords:'cuadro decoración arte',...price(49000,'$49.000 por el cuadro.'),...noPhoto()});
  edit(12,{name:'Sillón de pie de cama / valijero',description:'Sillón tapizado para pie de cama, también se puede usar como valijero.',
    keywords:'sillón pie cama valijero banco',...price(30000,'$30.000 por unidad.','Precio por unidad')});
  edit(16,{name:'Mesa de luz industrial de dos estantes',description:'Mesa de luz de estilo industrial, con estructura metálica y dos estantes. Los veladores no están incluidos.',
    ...price(25000,'$25.000 cada una o dos por $30.000.','Precio por unidad','Dos por $30.000')});
  edit(17,{name:'Veladores',category:'Iluminación',description:'Veladores de mesa. Muebles no incluidos.',
    keywords:'lámpara velador dormitorio luz',...price(30000,'$30.000 cada uno o dos por $55.000.','Precio por unidad','Dos por $55.000')});
  edit(19,{...price(130000,'$130.000 por el placard.')});
  edit(21,{...price(12000,'$12.000 por la lámpara.')});
  edit(24,{...price(20000,'$20.000 por lámpara de sal.','Precio por unidad')});
  edit(28,{name:'Estufas eléctricas varias',description:'Estufas eléctricas de panel. Consultá modelos, potencia, estado y disponibilidad.',
    keywords:'estufa eléctrica calefactor convector panel',...price(40000,'$40.000 por estufa.','Precio por unidad'),
    ...photos(7),images:['assets/dic10/sin-fondo-7.webp',doc(7)]});
  const art = all.find(p => p.id === 29);
  edit(29,{name:'Composición abstracta de cinco cuadros',description:'Composición de cinco cuadros abstractos en tonos rojo, naranja, negro y blanco.',
    keywords:'cuadro composición cinco paneles arte abstracto',...price(150000,'$150.000 por los cinco cuadros.','Precio por los cinco'),
    ...photos(5),images:[doc(5),...art.images]});
  edit(31,{...price(40000,'$40.000 por el cuadro.')});
  edit(37,{name:'Les Iris, lámina de Van Gogh',description:'Lámina decorativa de Los lirios de Vincent van Gogh con marco negro.',
    keywords:'les iris lirios van gogh lámina cuadro',...price(25000,'$25.000 por la lámina.')});
  edit(39,{...price(90000,'$90.000 por el cuadro.')});
  [[43,'Montaña y viñedos'],[44,'Paisaje al atardecer'],[45,'Paisaje en tonos ocres']].forEach(([id,subject]) => edit(id,{
    name:'Serigrafía Colección Mendoza: '+subject,
    description:'Serigrafía de la Colección Mendoza. Ideal para ambientar un alojamiento en Mendoza.',
    keywords:'serigrafía colección mendoza arte cuadro airbnb',...price(30000,'$30.000 por serigrafía.','Precio por unidad'),
  }));
  edit(59,{...price(35000,'$35.000 por este espejo.','Precio por unidad')});
  edit(68,{stock:6,...price(30000,'$30.000 por mesa. Hay seis unidades.','Precio por unidad')});
  const armchairs = all.find(p => p.id === 69);
  edit(69,{...price(99000,'$99.000 por los dos sillones.','Precio por el par'),...photos(15),images:[doc(15),...armchairs.images]});
  edit(71,{...price(99000,'$99.000 por el secarropas. Consultá disponibilidad y estado.')});
  edit(72,{stock:12,description:'Piezas encastrables de goma EVA de 60 × 60 cm. Cuatro unidades cubren 1,20 × 1,20 m.',
    ...price(25000,'$25.000 el par de dos piezas. Hay doce piezas disponibles.','Precio por par')});
  const bike = all.find(p => p.id === 81);
  edit(81,{description:'Bicicleta Zion Strix GT 2.0 de cuadro rojo, rodado 29, frenos a disco, cuadro de aluminio y cambio Shimano. Mirá el cuadro, la transmisión y las ruedas en la galería.',
    images:[...bike.images.slice(1),bike.images[0]],original_photo_numbers:[...bike.original_photo_numbers.slice(1),bike.original_photo_numbers[0]]});
  edit(87,{name:'Escritorio grande y biblioteca Platinum',description:'Muebles de oficina en haya y negro: escritorio grande en perfecto estado y biblioteca. Se venden juntos.',
    ...price(120000,'$120.000 por ambos muebles.','Precio por el conjunto','Incluye ambos muebles')});
  edit(90,{stock:4,...price(35000,'$35.000 por unidad o $120.000 por las cuatro.','Precio por unidad','Las cuatro por $120.000'),
    images:['assets/documento/foto-60.webp'],original_photo_numbers:[60]});
  edit(104,{...price(25000,'$25.000 por el juego de una toalla y un toallón.','Precio por juego'),...photos(16,17)});
  edit(108,{name:'Kit de almohadones para decorar la cama',description:'Almohadones decorativos para la cama. Las fotos muestran distintas combinaciones; consultá cuál está disponible.',
    ...price(79000,'$79.000 por kit. No incluye cama ni ropa blanca.','Precio por kit'),...photos(19,21,23,18,20,22)});
  edit(111,{...price(90000,'$90.000 por el set de tres almohadones.','Precio por set'),...photos(28)});
  edit(113,{name:'Mesitas con rueditas para TV',description:'Dos mesitas bajas con rueditas, estante abierto y puertas. Una de madera clara y otra más oscura. No incluyen televisor.',
    keywords:'mesa tv mesita mueble rueditas televisión',stock:2,
    ...price(25000,'$25.000 cada una o $50.000 por ambas.','Precio por unidad','El par por $50.000'),
    ...photos(6),images:['assets/dic10/sin-fondo-6.webp',doc(6)]});
  all.push({
    id:135,code:'H-135',category:'Decoración y textiles',name:'Sábanas blancas y ropa de cama de hotelería',
    description:'Sábanas hoteleras blancas, acolchados, almohadas, cubre sommier y mantas de polar. Consultá por tamaño y disponibilidad. No incluye cama ni muebles.',
    keywords:'sabanas acolchados cama hoteleria king queen una plaza media cubresommier mantas polar ropa blanca',
    ...price(20000,'1½ plazas: sábanas $25.000 · acolchados $30.000\nQueen: sábanas $30.000 · acolchados $39.000\nKing: sábanas $39.000 · acolchados $49.000\nAlmohadas: $20.000\nCubre sommier o box: $20.000\nMantas de polar: de $20.000 a $35.000 según tamaño.','Ropa de cama desde','Ver precios por tamaño y tipo'),
    ...photos(8,9,10,11,12,13,14),
  });
})();
