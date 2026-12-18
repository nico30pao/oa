// ✏️ AQUÍ EDITAS LOS REGALOS.
// Cada regalo: n (número), icono (dibujo), color, titulo, desc, url (enlace de compra) e img (foto opcional).
// Para poner una foto real: guárdala en assets/img/ y escribe img:"assets/img/mi-foto.jpg".
const CATEGORIAS = [
  { key:"camisetas", nombre:"Camisetas", emoji:"👕", color:"#c8102e", items:[
    { n:1, icono:"tee", color:"#1b1b1b", titulo:"Camiseta Eminem “Stan”", desc:"Pull&Bear · gráfica", url:"https://www.pullandbear.com/es/camiseta-eminem-grafico-stan-l03235516?cS=251&pelement=777547024", img:"" },
    { n:2, icono:"tee", color:"#2d2d2d", titulo:"Camiseta Eminem “Marshall Mathers”", desc:"Pull&Bear · gráfica", url:"https://www.pullandbear.com/es/camiseta-eminem-marshall-mathers-l03235517?cS=807&pelement=777547025", img:"" },
    { n:5, icono:"tee", color:"#7a5c3e", titulo:"Camiseta estampada gráfica", desc:"Pull&Bear", url:"https://www.pullandbear.com/es/camiseta-estampada-grafico-l07232557?cS=500&pelement=768631630", img:"" },
    { n:8, icono:"tee", color:"#e9e4da", titulo:"Camiseta STWD gráfica", desc:"Pull&Bear", url:"https://www.pullandbear.com/es/camiseta-stwd-grafico-l03235530?pelement=773993610&cS=800", img:"" },
    { n:12, icono:"tee", color:"#111", titulo:"Camiseta negra chula", desc:"Por elegir · sin enlace todavía", url:"", img:"" },
  ]},
  { key:"zapatillas", nombre:"Zapatillas", emoji:"👟", color:"#2e7d4f", items:[
    { n:3, icono:"shoe", color:"#8c8c8c", titulo:"Zapatillas deportivas STWD", desc:"Pull&Bear · primer color", url:"https://www.pullandbear.com/es/zapatillas-deportivas-cordones-stwd-l12204840?cS=040&pelement=773991584", img:"" },
    { n:4, icono:"shoe", color:"#f2f2f2", titulo:"Zapatillas deportivas STWD", desc:"Pull&Bear · segundo color", url:"https://www.pullandbear.com/es/zapatillas-deportivas-cordones-stwd-l12204840?cS=001&pelement=773991582", img:"" },
  ]},
  { key:"pantalones", nombre:"Pantalones y sudadera", emoji:"👖", color:"#1d5fa8", items:[
    { n:6, icono:"pants", color:"#3b4a63", titulo:"Pantalón baggy print", desc:"Bershka", url:"https://www.bershka.com/es/pantal%C3%B3n-baggy-print-c0p252968233.html?colorId=548", img:"" },
    { n:9, icono:"pants", color:"#6b7a4a", titulo:"Pantalón chino baggy estampado", desc:"Pull&Bear", url:"https://www.pullandbear.com/es/pantalon-chino-baggy-estampado-l07671534?cS=521&pelement=767974536", img:"" },
    { n:7, icono:"hoodie", color:"#2b2b3d", titulo:"Sudadera con capucha y estrellas", desc:"Bershka · cremallera", url:"https://www.bershka.com/es/sudadera-capucha-cremallera-estrellas-c0p235849451.html?colorId=812", img:"" },
  ]},
  { key:"portero-skate", nombre:"Portero y skate", emoji:"🧤", color:"#0b7a75", items:[
    { n:19, icono:"thermal", color:"#111111", titulo:"Térmica de portero (apretada)", desc:"Camiseta térmica de compresión, ajustada", url:"", img:"" },
    { n:20, icono:"skate", color:"#7a3fa0", titulo:"Skate", desc:"Tabla, ejes y ruedas · por elegir", url:"", img:"" },
  ]},
  { key:"accesorios", nombre:"Accesorios", emoji:"🐉", color:"#b8860b", items:[
    { n:10, icono:"ring", color:"#c9c9c9", titulo:"Pendientes de aro con dragón", desc:"Shein · 2 unidades, estilo vintage", url:"https://es.shein.com/2pcs-Vintage-Metal-Dragon-Hoop-Earrings-Suitable-For-Men-s-Daily-Wear-Create-A-Fashionable-Look-Ideal-Gift-For-Male-Friends-On-Christmas-New-Year-Valentine-s-Day-And-Festivals-p-95980959.html?mallCode=1", img:"" },
    { n:11, icono:"belt", color:"#4a2f1d", titulo:"Cinturones guays", desc:"Por elegir · sin enlace todavía", url:"", img:"" },
  ]},
  { key:"nieve", nombre:"Nieve", emoji:"🎿", color:"#5a3fa0", items:[
    { n:13, icono:"goggle", color:"#222", titulo:"Gafas de nieve Raven Edge Ventmax", desc:"XLMoto · magnéticas, espejo", url:"https://www.xlmoto.es/product/gafas-de-nieve-raven-edge-ventmax-magnetic-norrsken-espejo/PM-4902867?colour=blackout&lenscolour=black_smoke", img:"" },
    { n:14, icono:"mask", color:"#111", titulo:"Máscara de esquí Harper negra", desc:"Quiksilver · esquí y snowboard", url:"https://www.quiksilver.es/harper-mascara-para-esqui-snowboard-negro-para-hombre/EQYTG03214-KYP0.html", img:"" },
  ]},
  { key:"musica", nombre:"Música", emoji:"🎧", color:"#d6336c", items:[
    { n:15, icono:"vinyl", color:"#1a1a1a", titulo:"Vinilos", desc:"Por elegir · sin enlace todavía", url:"", img:"" },
    { n:16, icono:"deck", color:"#3a3a3a", titulo:"Tocadiscos", desc:"Por elegir · sin enlace todavía", url:"", img:"" },
    { n:22, icono:"vinyl", color:"#262626", titulo:"Vinilo de Hollow Knight", desc:"Banda sonora del juego", url:"", img:"" },
  ]},
  { key:"anime", nombre:"Anime y figuras", emoji:"⛩️", color:"#e08a00", items:[
    { n:17, icono:"play", color:"#f47521", titulo:"Suscripción a Crunchyroll", desc:"Anime en streaming · sin enlace todavía", url:"", img:"" },
    { n:21, icono:"figure", color:"#c0392b", titulo:"Figura", desc:"De anime o Pokémon · por elegir", url:"", img:"" },
    { n:23, icono:"funko", color:"#e74c3c", titulo:"Funkos chulos", desc:"Funko Pop · por elegir", url:"", img:"" },
  ]},
  { key:"pokemon", nombre:"Pokémon", emoji:"⚡", color:"#c98900", items:[
    { n:18, icono:"pbox", color:"#2a6fd6", titulo:"Delta Box de Pokémon", desc:"Cartas · Megaevolución Dominio Delta · sin enlace todavía", url:"", img:"" },
    { n:26, icono:"cards", color:"#e0a800", titulo:"Cartas Pokémon", desc:"Sobres o cartas sueltas · por elegir", url:"", img:"" },
    { n:27, icono:"pack", color:"#3b6fd6", titulo:"Cajas con sobres de Pokémon", desc:"Elite Trainer Box o caja de sobres · por elegir", url:"", img:"" },
  ]},
  { key:"arte", nombre:"Graffiti y tatuajes", emoji:"🎨", color:"#7b2cbf", items:[
    { n:24, icono:"spray", color:"#2e86de", titulo:"Material de graffiti", desc:"Sprays, rotuladores o blackbook · por elegir", url:"", img:"" },
    { n:25, icono:"tattoo", color:"#333333", titulo:"Tatuajes", desc:"Sesión o tarjeta regalo de estudio · por elegir", url:"", img:"" },
  ]},
];
