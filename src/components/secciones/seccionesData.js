import roscaImg from "../../assets/Fondo1.jpg";
import panArrozImg from "../../assets/Fondo2.jpg";
import horneadoImg from "../../assets/Fondo3.jpg";
import panCanastaImg from "../../assets/pan2.jpg";
import panBowlImg from "../../assets/pan1.jpg";
import panTablaImg from "../../assets/pam.jpg";

/**
 * Contenido ampliable de las 7 páginas dedicadas del Bento Grid.
 * Puedes editar o agregar párrafos, tarjetas e hitos directamente aquí.
 */
export const SECCIONES_BENTO = {
  historia: {
    slug: "historia",
    ruta: "/historia",
    eyebrow: "Desde 1990 · Legado Familiar",
    titulo: "Nuestra Historia",
    subtitulo:
      "Más de tres décadas honrando el oficio panadero artesanal, el calor del horno familiar y la hospitalidad de nuestra tierra.",
    imagenHero: roscaImg,
    cita: "“Amasar no es solo mezclar harina y fuego; es conservar viva la memoria de quienes se sientan alrededor de la mesa.”",
    metricas: [
      { valor: "1990", etiqueta: "Año de fundación" },
      { valor: "+35", etiqueta: "Años de tradición" },
      { valor: "100%", etiqueta: "Elaboración artesanal" },
    ],
    bloques: [
      {
        titulo: "El origen de un sueño familiar",
        parrafos: [
          "ROZVI nació en 1990 alrededor de un pequeño horno familiar con una convicción sencilla: ofrecer un pan honesto, fragante y recién horneado que reuniera a las familias cada mañana.",
          "En aquellos primeros años cada tanda se amasaba a mano desde la madrugada, cuidando la humedad exacta de la masa y el punto dorado de la corteza que pronto se volvió sello de la casa.",
        ],
      },
      {
        titulo: "Tradición que evoluciona sin perder su alma",
        parrafos: [
          "Con el paso de los años incorporamos mejores procesos de control de calidad y horneado uniforme, pero mantuvimos intactos los tiempos naturales de reposo y las recetas heredadas.",
          "Hoy ROZVI combina la calidez de una panadería de barrio con la capacidad de llevar frescura diaria a hogares, tiendas y aliados en toda la región.",
        ],
      },
    ],
    tarjetasTitulo: "Pilares que nos definen",
    tarjetas: [
      {
        etiqueta: "Oficio",
        titulo: "Maestría panadera",
        descripcion:
          "Respetamos los tiempos de fermentación, amasado y horneado sin atajos industriales.",
      },
      {
        etiqueta: "Raíces",
        titulo: "Identidad regional",
        descripcion:
          "Celebramos los sabores tradicionales del Meta y los Llanos Orientales en cada receta.",
      },
      {
        etiqueta: "Compromiso",
        titulo: "Frescura diaria",
        descripcion:
          "Horneamos todos los días para garantizar textura crujiente y aroma recién salido del horno.",
      },
    ],
    ctaPrimario: { texto: "Explorar catálogo", ruta: "/productos" },
    ctaSecundario: { texto: "Ver nuestro recorrido", ruta: "/recorrido" },
  },

  recorrido: {
    slug: "recorrido",
    ruta: "/recorrido",
    eyebrow: "Línea de Tiempo · Evolución ROZVI",
    titulo: "Nuestro Recorrido",
    subtitulo:
      "Un camino construido horneada tras horneada: desde nuestro primer taller familiar hasta nuestra presencia regional actual.",
    imagenHero: panTablaImg,
    cita: "“Cada etapa de nuestro crecimiento ha tenido una sola brújula: nunca sacrificar la calidad artesanal por la prisa.”",
    metricas: [
      { valor: "4", etiqueta: "Etapas clave de crecimiento" },
      { valor: "Diario", etiqueta: "Ritmo de horneado fresco" },
      { valor: "< 2h", etiqueta: "Entrega local ágil" },
    ],
    lineaTiempo: [
      {
        anio: "1990",
        titulo: "El primer horno familiar",
        descripcion:
          "Iniciamos operaciones como una panadería artesanal de puertas abiertas, atendiendo a los primeros vecinos con recetas tradicionales hechas en casa.",
      },
      {
        anio: "2002",
        titulo: "Consolidación de recetas insignia",
        descripcion:
          "Estandarizamos nuestras fórmulas de pan de arroz y amasijos tradicionales para conservar el mismo sabor y crocancia en cada lote.",
      },
      {
        anio: "2014",
        titulo: "Ampliación de planta y red de aliados",
        descripcion:
          "Modernizamos nuestra área de horneado e iniciamos el abastecimiento directo a cafés, mercados locales y puntos aliados.",
      },
      {
        anio: "Actualidad",
        titulo: "Canal digital y distribución regional",
        descripcion:
          "Integramos pedidos en línea, atención personalizada y despachos rápidos para llevar la experiencia ROZVI directo a tu puerta.",
      },
    ],
    bloques: [
      {
        titulo: "Mirando hacia el futuro",
        parrafos: [
          "Seguimos ampliando nuestra capacidad productiva y abriendo nuevos canales de atención para que cada vez más personas descubran el verdadero pan de arroz artesanal.",
          "Esta página está pensada como una bitácora viva donde seguiremos sumando nuevos hitos, aperturas y lanzamientos.",
        ],
      },
    ],
    ctaPrimario: { texto: "Conocer nuestras tiendas", ruta: "/tiendas" },
    ctaSecundario: { texto: "Hacer un pedido", ruta: "/productos" },
  },

  tiendas: {
    slug: "tiendas",
    ruta: "/tiendas",
    eyebrow: "Puntos de Venta · Atención Directa",
    titulo: "Nuestras Tiendas",
    subtitulo:
      "Espacios pensados para recibirte con aroma a pan recién salido del horno, atención cercana y toda nuestra línea fresca del día.",
    imagenHero: panCanastaImg,
    cita: "“Entrar a una tienda ROZVI es sentir el aroma cálido de la primera horneada de la mañana.”",
    metricas: [
      { valor: "6:00 AM", etiqueta: "Primera horneada del día" },
      { valor: "7 días", etiqueta: "Atención de lunes a domingo" },
      { valor: "Directo", etiqueta: "De nuestro horno a vitrina" },
    ],
    mapaEmbed: {
      titulo: "Encuéntranos en Villavicencio",
      direccion: "Centro Comercial Arboletes · Carrera 12 #21-06, Villavicencio, Meta",
      url: "https://maps.google.com/maps?q=Carrera+12+21-06+Villavicencio+Meta+Colombia&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    tarjetasTitulo: "Sedes y horarios de atención",
    tarjetas: [
      {
        etiqueta: "Sede Principal · Villavicencio",
        titulo: "Centro Comercial Arboletes",
        descripcion:
          "Carrera 12 #21-06, Villavicencio. Toda nuestra variedad de panes artesanales, roscas de arroz y pedidos especiales.",
      },
      {
        etiqueta: "Horario Entre Semana",
        titulo: "Lunes a Viernes · 6:00 AM – 10:00 PM",
        descripcion:
          "Horneadas continuas durante la mañana y la tarde para acompañar tus desayunos, onces y cenas.",
      },
      {
        etiqueta: "Fines de Semana",
        titulo: "Sábados 6 AM – 12 AM · Domingos 7 AM – 9 PM",
        descripcion:
          "Atención extendida para compartir en familia o llevar detalles frescos de nuestra tierra.",
      },
    ],
    bloques: [
      {
        titulo: "Experiencia en punto de venta y pedidos a domicilio",
        parrafos: [
          "En nuestras tiendas puedes adquirir tanto porciones individuales recién horneadas como presentaciones familiares y encargos para eventos.",
          "Si prefieres recibir en casa u oficina, también puedes realizar tu compra desde nuestro catálogo web con entrega ágil.",
        ],
      },
    ],
    ctaPrimario: { texto: "Pedir en línea ahora", ruta: "/productos" },
    ctaSecundario: { texto: "Escribirnos por contacto", ruta: "/contacto" },
  },

  distribuidores: {
    slug: "distribuidores",
    ruta: "/distribuidores",
    eyebrow: "Canal Institucional & B2B · Aliados ROZVI",
    titulo: "Red de Distribuidores",
    subtitulo:
      "Lleva el sabor artesanal de ROZVI a tu café, hotel, mercado gourmet o tienda especializada con respaldo y entregas puntuales.",
    imagenHero: roscaImg,
    cita: "“Crecemos junto a negocios que valoran la excelencia artesanal y desean sorprender a sus clientes con productos auténticos.”",
    metricas: [
      { valor: "B2B", etiqueta: "Precios preferenciales por volumen" },
      { valor: "Puntual", etiqueta: "Rutas programadas de abastecimiento" },
      { valor: "Soporte", etiqueta: "Acompañamiento comercial directo" },
    ],
    tarjetasTitulo: "¿Cómo convertirte en distribuidor aliado?",
    tarjetas: [
      {
        etiqueta: "Paso 01",
        titulo: "Cuéntanos sobre tu negocio",
        descripcion:
          "Escríbenos indicando tu ubicación, tipo de establecimiento y volumen estimado semanal.",
      },
      {
        etiqueta: "Paso 02",
        titulo: "Degustación y propuesta comercial",
        descripcion:
          "Coordinamos muestras de producto y definimos las presentaciones ideales para tu vitrina o menú.",
      },
      {
        etiqueta: "Paso 03",
        titulo: "Primera entrega programada",
        descripcion:
          "Activamos tu frecuencia de despacho para garantizar rotación fresca y constante.",
      },
    ],
    bloques: [
      {
        titulo: "¿Para quién está pensado nuestro programa de aliados?",
        parrafos: [
          "Trabajamos con cafeterías de especialidad, hoteles, mercados saludables, tiendas de productos regionales y servicios de catering que buscan diferenciarse con panadería artesanal.",
          "Ofrecemos empaques adecuados para conservación óptima, consistencia en cada lote y flexibilidad en pedidos recurrentes.",
        ],
      },
    ],
    ctaPrimario: { texto: "Solicitar alianza comercial", ruta: "/contacto" },
    ctaSecundario: { texto: "Ver catálogo de productos", ruta: "/productos" },
  },

  "historia-pan-de-arroz": {
    slug: "historia-pan-de-arroz",
    ruta: "/historia-pan-de-arroz",
    eyebrow: "Patrimonio Gastronómico · Llanos Orientales",
    titulo: "Historia del pan de arroz",
    subtitulo:
      "El amasijo emblemático del Meta y la Orinoquía colombiana: una joya culinaria nacida de la unión entre el grano de arroz y la cuajada fresca.",
    imagenHero: panArrozImg,
    cita: "“Crujiente por fuera, suave en su corazón y perfumado por el horno: el pan de arroz es la memoria viva del Llano.”",
    metricas: [
      { valor: "Orinoquía", etiqueta: "Cuna cultural y gastronómica" },
      { valor: "Sin trigo", etiqueta: "Elaborado a base de arroz y cuajada" },
      { valor: "Artesanal", etiqueta: "Técnica tradicional preservada" },
    ],
    bloques: [
      {
        titulo: "Un legado nacido en los hatos y molinos llaneros",
        parrafos: [
          "El pan de arroz surgió hace generaciones en las cocinas tradicionales del departamento del Meta, donde las familias campesinas aprovecharon dos tesoros abundantes de la región: el arroz cultivado en las vegas del piedemonte y la cuajada fresca obtenida del ordeño matutino.",
          "A diferencia de la panadería europea basada en trigo, esta receta desarrolló una identidad propia: al moler el arroz remojado junto con la cuajada y hornearlo a alta temperatura, nació una rosca dorada, ligera y naturalmente libre de gluten de trigo.",
        ],
      },
      {
        titulo: "De las cocinas de antaño al reconocimiento patrimonial",
        parrafos: [
          "Con el tiempo, el pan de arroz pasó de ser el bastimento infaltable de los viajeros y vaqueros llaneros a convertirse en patrimonio cultural e insignia culinaria reconocida en todo el país.",
          "En ROZVI honramos esa herencia respetando la proporción exacta entre grano y lácteo fresco para lograr esa corteza crocante y ese aroma inconfundible que enamora desde el primer bocado.",
        ],
      },
    ],
    tarjetasTitulo: "Claves de su carácter único",
    tarjetas: [
      {
        etiqueta: "Textura",
        titulo: "Doble contraste",
        descripcion:
          "Corteza fina y dorada al calor intenso con una miga alveolada y delicada en su interior.",
      },
      {
        etiqueta: "Maridaje",
        titulo: "Compañero ideal",
        descripcion:
          "Perfecto junto a un café recién filtrado, chocolate caliente o bebidas refrescantes a cualquier hora.",
      },
      {
        etiqueta: "Autenticidad",
        titulo: "Sello de origen",
        descripcion:
          "Fiel a las técnicas tradicionales de molienda, formado y horneado de nuestra región.",
      },
    ],
    ctaPrimario: { texto: "Pedir pan de arroz fresco", ruta: "/productos" },
    ctaSecundario: { texto: "Conocer sus ingredientes", ruta: "/ingredientes" },
  },

  ingredientes: {
    slug: "ingredientes",
    ruta: "/ingredientes",
    eyebrow: "Pureza & Calidad · Etiqueta Limpia",
    titulo: "Nuestros Ingredientes",
    subtitulo:
      "Seleccionamos únicamente materias primas nobles y 100% naturales, sin conservantes artificiales ni saborizantes sintéticos.",
    imagenHero: panBowlImg,
    cita: "“El secreto de un gran pan comienza mucho antes del horno: está en la pureza absoluta de cada ingrediente.”",
    metricas: [
      { valor: "100%", etiqueta: "Ingredientes naturales" },
      { valor: "0%", etiqueta: "Conservantes artificiales" },
      { valor: "Fresco", etiqueta: "Recepción diaria de lácteos" },
    ],
    tarjetasTitulo: "Materias primas esenciales",
    tarjetas: [
      {
        etiqueta: "Base Principal",
        titulo: "Arroz seleccionado de primera",
        descripcion:
          "Granos enteros cuidadosamente lavados, hidratados y molidos en su punto óptimo de humedad para lograr una estructura ligera.",
      },
      {
        etiqueta: "Corazón Lácteo",
        titulo: "Cuajada fresca campesina",
        descripcion:
          "Aporta la suavidad, el perfil lácteo auténtico y el dorado natural característico durante el horneado.",
      },
      {
        etiqueta: "Aroma & Sabor",
        titulo: "Mantequilla pura y sal mineral",
        descripcion:
          "Realzan las notas tostadas de la masa sin opacar el sabor limpio del grano y el queso fresco.",
      },
    ],
    bloques: [
      {
        titulo: "Nuestro estándar de selección",
        parrafos: [
          "Cada lote de insumos pasa por una revisión sensorial de frescura, humedad y aroma antes de entrar a nuestra mesa de amasado.",
          "Al trabajar con pocos ingredientes pero de máxima pureza, garantizamos un alimento noble, digestivo y lleno de sabor real.",
        ],
      },
    ],
    ctaPrimario: {
      texto: "Ver la historia de los ingredientes",
      ruta: "/historia-ingredientes",
    },
    ctaSecundario: { texto: "Ir al catálogo", ruta: "/productos" },
  },

  "historia-ingredientes": {
    slug: "historia-ingredientes",
    ruta: "/historia-ingredientes",
    eyebrow: "Del Campo a tu Mesa · Trazabilidad Local",
    titulo: "Historia de los ingredientes",
    subtitulo:
      "Detrás de cada pieza horneada hay suelos fértiles, aguas de cordillera y manos campesinas que cultivan con respeto por la tierra.",
    imagenHero: horneadoImg,
    cita: "“Honrar nuestros ingredientes es honrar a las familias productoras que cuidan el campo cada madrugada.”",
    metricas: [
      { valor: "Local", etiqueta: "Proveedores regionales aliados" },
      { valor: "Piedemonte", etiqueta: "Tierras arroceras fértiles" },
      { valor: "Directo", etiqueta: "Comercio justo y cercano" },
    ],
    bloques: [
      {
        titulo: "El arroz de las vegas del piedemonte",
        parrafos: [
          "Las llanuras bañadas por los ríos que descienden de la cordillera Oriental poseen condiciones únicas de sol, agua limpia y minerales que dan vida a uno de los mejores arroces de Colombia.",
          "Durante décadas, la cultura arrocera ha marcado el pulso agrícola de nuestra región, entregando granos de almidón equilibrado ideales para la molienda panadera tradicional.",
        ],
      },
      {
        titulo: "La cuajada fresca de hatos tradicionales",
        parrafos: [
          "El otro gran protagonista proviene de fincas ganaderas locales donde el ordeño temprano y el cuajado artesanal conservan la riqueza natural de la leche fresca.",
          "Trabajar de la mano con productores cercanos reduce tiempos de transporte, asegura frescura superior y fortalece la economía rural que nos rodea.",
        ],
      },
    ],
    tarjetasTitulo: "El viaje de cada ingrediente",
    tarjetas: [
      {
        etiqueta: "01 · Origen",
        titulo: "Cosecha y ordeño responsable",
        descripcion:
          "Materias primas recolectadas en fincas y molinos de tradición regional.",
      },
      {
        etiqueta: "02 · Preparación",
        titulo: "Molienda y mezcla fresca",
        descripcion:
          "Procesamos los insumos frescos en planta respetando las proporciones ancestrales.",
      },
      {
        etiqueta: "03 · Mesa",
        titulo: "Horneado del día",
        descripcion:
          "Transformamos la nobleza del campo en pan crujiente listo para compartir.",
      },
    ],
    ctaPrimario: { texto: "Probar nuestros productos", ruta: "/productos" },
    ctaSecundario: { texto: "Conocer nuestra historia", ruta: "/historia" },
  },
};

export const LISTA_SECCIONES_BENTO = Object.values(SECCIONES_BENTO);
