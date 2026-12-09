/**
 * Documentación de cada proyecto: propósito, filosofía de diseño, funciones,
 * datos, tecnología y material audiovisual. Redactada a partir de la
 * documentación de cada repositorio y de los textos de cada visor
 * (diciembre de 2026). Los colores respetan la identidad propia del visor
 * cuando la tiene; en otro caso se eligió un tono que no choque con los demás.
 */

export interface Documentacion {
  color: string;
  proposito: string;
  publico: string;
  filosofia: { titulo: string; texto: string }[];
  funciones: string[];
  datos: string[];
  tecnologia: string[];
  video?: { src: string; poster: string; descripcion: string };
  url?: string;
}

export const DOCUMENTACION: Record<string, Documentacion> = {
  "infraestructura-visible": {
    color: "#9C3D5A",
    proposito:
      "Recupera y abre la plataforma del profesor Mauricio Sánchez-Silva y el grupo GeoSI: datos de infraestructura y desarrollo de Colombia, libres y centralizados, para cruzar indicadores departamento por departamento.",
    publico: "Ciudadanía, entidades públicas y academia.",
    filosofia: [
      { titulo: "Hacer visible la relación", texto: "El objetivo no es acumular capas sino cruzar infraestructura con indicadores de desarrollo para que la relación se lea en el mapa." },
      { titulo: "Datos abiertos", texto: "El conjunto de datos se recupera y se publica completo, con su biblioteca de entregables." },
    ],
    funciones: [
      "Seis capas departamentales: pobreza multidimensional, densidad vial, competitividad, Saber 11, hacinamiento carcelario y centros de innovación",
      "Más de 50.000 puntos de interés agrupados",
      "Secciones Explora, Especiales, Biblioteca y Noticias",
    ],
    datos: ["33 departamentos", "356 entregables del proyecto original", "Índice Departamental de Competitividad"],
    tecnologia: ["Next.js", "Leaflet", "Python y GeoPandas", "GeoJSON"],
    url: "/infraestructura-visible",
  },
  "mesa-vibratoria": {
    color: "#D9643F",
    proposito:
      "Transmisión remota, gemelo digital y levantamiento LiDAR de una vivienda de mampostería ensayada por el CIMOC en la mesa vibratoria del Laboratorio CIAM.",
    publico: "Investigadores en ingeniería estructural, docentes y entidades interesadas en monitoreo.",
    filosofia: [
      { titulo: "Medir, transmitir, reconstruir", texto: "La instrumentación se lleva a la web para seguir el ensayo a distancia y reconstruir la respuesta de la estructura." },
      { titulo: "Replicable", texto: "El procedimiento es independiente del espécimen y se puede aplicar a puentes, edificios y patrimonio." },
    ],
    funciones: ["Recorrido por la instrumentación", "Gemelo digital con capas y filtros", "Comparación LiDAR antes y después"],
    datos: ["33 instrumentos en el modelo (17 acelerómetros y 16 LVDT)", "Registro Armenia 150"],
    tecnologia: ["LabVIEW", "Flask", "Three.js", "LiDAR"],
  },
  "geodata-rio-sinu": {
    color: "#0FA58A",
    proposito:
      "Portal geográfico de la cuenca del río Sinú (Córdoba): hidrología, territorio y relieve en 3D, con inundaciones y sequías desde 1984.",
    publico: "Investigadores, autoridad ambiental y comunidades de la cuenca.",
    filosofia: [
      { titulo: "Transparencia sobre las limitaciones", texto: "El panel «Fuentes y método» explica qué es cada insumo y su error; por ejemplo, que el relieve es un modelo de superficie y que los mapas de 1864 tienen error de kilómetros." },
      { titulo: "Servicios abiertos", texto: "Se construye sobre servicios abiertos y gratuitos y con lenguaje llano." },
    ],
    funciones: [
      "58 subcuencas sobre el relieve en 3D",
      "Inundación y sequía 1984–2026 con el índice ONI (El Niño / La Niña)",
      "Índices NDVI, NDWI y MNDWI",
      "175 estaciones del IDEAM",
      "Camellones zenúes y mapas históricos de 1864 y 1963",
      "Perfil del terreno entre dos puntos",
    ],
    datos: ["Cuenca de 14.069 km²", "ALOS PALSAR", "Landsat Collection 2", "IDEAM, GloFAS y XM"],
    tecnologia: ["MapLibre", "Motor visor3d del laboratorio"],
    url: "https://casa-vibratoria-m4g8.vercel.app/Cuencas/Rio%20Sinu/Relieve3D.html",
    video: { src: "/projects/visores/geodata-rio-sinu.b3609628.mp4", poster: "/projects/visores/geodata-rio-sinu-poster.8ad2fb49.jpg", descripcion: "Cuenca en 3D, inundación y sequía por años, NDVI y estaciones del IDEAM." },
  },
  ciamar: {
    color: "#9B6FE0",
    proposito: "Catálogo web de modelos 3D de ingeniería civil con realidad aumentada en el celular, sin instalar aplicaciones.",
    publico: "Estudiantes, visitantes y divulgación.",
    filosofia: [
      { titulo: "Sin instalación", texto: "La realidad aumentada se abre desde el navegador; del escritorio al celular se pasa con un código QR." },
    ],
    funciones: ["Catálogo por categorías", "Visor orbital con ficha técnica", "Realidad aumentada en Android e iOS", "Código QR para abrir el modelo en el celular"],
    datos: ["Modelos GLB del catálogo"],
    tecnologia: ["Vite", "model-viewer", "Three.js"],
  },
  workshop: {
    color: "#FF4F9A",
    proposito:
      "Revisión colaborativa de modelos BIM en realidad virtual: observaciones, mediciones, vistas y voz entre quienes están en la sala, desde las gafas o el computador.",
    publico: "Equipos de diseño y obra, y estudiantes que revisan modelos de Revit, Navisworks o IFC.",
    filosofia: [
      { titulo: "Replanteo", texto: "Su identidad propia: llevar el plano al terreno. De ahí el rosado de la cinta y la estaca." },
      { titulo: "Pensado para las gafas", texto: "Se optimiza para correr en Meta Quest con pocas llamadas de dibujo, sin perder el uso en escritorio." },
    ],
    funciones: [
      "Modelos IFC con propiedades BIM, además de FBX, GLB y OBJ, federados por disciplina",
      "Vista inmersiva a escala 1:1 y maqueta sobre la mesa",
      "Observaciones 3D sincronizadas en vivo y exportables",
      "Mediciones con ajuste a vértices y aristas",
      "Salas con avatares y voz espacial",
      "Capas por categoría IFC, vistas guardadas y plano de sección",
      "Recorrido con personaje de obra",
    ],
    datos: ["Modelos que sube cada equipo", "Modelo de muestra del edificio RGD"],
    tecnologia: ["Three.js", "web-ifc", "WebXR", "WebRTC", "Node.js"],
    video: { src: "/projects/visores/workshop.2cfa0c53.mp4", poster: "/projects/visores/workshop-poster.d078bebf.jpg", descripcion: "Edificio RGD: capas por piso, redes eléctrica y de seguridad, sección horizontal, maqueta y recorrido." },
    url: "https://sinergiaworkshop.cuadreb.com/",
  },
  "plan-parcial-wanchaq": {
    color: "#1F6FB2",
    proposito:
      "Simulador urbano 3D de un plan parcial sobre la Av. de la Cultura en Wanchaq, Cusco: normativa, intervenciones por lote, tránsito, riesgo y finanzas del plan.",
    publico: "Estudiantes y docentes, con salas de clase, panel del docente y clasificación.",
    filosofia: [
      { titulo: "Datos reales con fuente", texto: "Cada cifra cita su fuente y las estimadas se marcan como tales." },
      { titulo: "Aprender por misiones", texto: "Cada misión fija metas y puntaje; el tiempo del plan avanza por meses y siempre se puede comparar con la ciudad sin plan." },
      { titulo: "El mapa primero", texto: "Una estación de planeamiento donde los paneles no tapan el mapa, también en el celular en horizontal." },
    ],
    funciones: [
      "Tres misiones: Eje Av. de la Cultura, Barrio seguro y verde, y Densificación solar",
      "Zonificación del PDU de Cusco",
      "Redes de servicios, tránsito, aire, emisiones y riesgo sísmico",
      "Capa de falencias del sector",
      "Panel del docente con exportación de resultados",
    ],
    datos: ["OpenStreetMap", "SRTM", "CAMS y ERA5", "Estudios de la UNSAAC"],
    tecnologia: ["Three.js", "Python", "SQLite"],
    video: { src: "/projects/visores/plan-parcial-wanchaq.c8853b56.mp4", poster: "/projects/visores/plan-parcial-wanchaq-poster.90e39ded.jpg", descripcion: "Misión «Barrio seguro y verde»: metas, riesgo sísmico, proyectos, obra mes a mes y resultados." },
    url: "https://sinergiawanchaq.cuadreb.com/",
  },
  "plan-parcial-teusaquillo": {
    color: "#8DA524",
    proposito:
      "El simulador de plan parcial aplicado en Bogotá: el corredor de la Av. Caracas entre las calles 26 y 45, con la Línea 1 del Metro.",
    publico: "Estudiantes y docentes.",
    filosofia: [
      { titulo: "Misma metodología, otra ciudad", texto: "Reutiliza las misiones, el tiempo del plan y la comparación con la ciudad actual, con normativa y datos de Bogotá." },
    ],
    funciones: ["Misiones como «Teusaquillo seguro y verde» y la renovación solar", "Zonificación del POT de Bogotá (Decreto 555 de 2021)", "Bienes de interés cultural y arbolado", "Calidad del aire de la red de monitoreo"],
    datos: ["Catastro UAECD", "Malla vial IDU / IDECA", "IDPC", "Censo de arbolado del JBB", "RMCAB"],
    tecnologia: ["Three.js", "Python", "SQLite"],
    url: "https://sinergiawanchaq.cuadreb.com/bogota/",
  },
  "modelos-lidar": {
    color: "#3DB4F0",
    proposito: "Visores 3D de los levantamientos LiDAR del laboratorio: Laboratorio GeoIngenIA, mesa vibratoria antes y después, Colivri y el edificio Mario Laserna.",
    publico: "Laboratorio, docentes y visitantes.",
    filosofia: [
      { titulo: "Liviano primero, detalle donde se mira", texto: "El nivel de detalle depende del aparato y de la distancia: alta calidad cerca de la cámara y pocas cuadrículas en el celular." },
      { titulo: "Ayuda en lenguaje llano", texto: "Instrucciones directas para cada gesto: un dedo gira, dos dedos acercan." },
    ],
    funciones: [
      "Modos orbitar y recorrer",
      "Color real o malla, con relieve",
      "Corte del techo",
      "Cuadrículas con detalle por distancia",
      "Nubes de puntos y gaussian splats en el celular",
      "Carga de un modelo propio",
    ],
    datos: ["2,1 millones de puntos del laboratorio y el campus", "Mallas de 60 mil a 2 millones de triángulos"],
    tecnologia: ["Three.js (KTX2, Meshopt)", "PlayCanvas"],
    video: { src: "/projects/visores/modelos-lidar.63d1feae.mp4", poster: "/projects/visores/modelos-lidar-poster.392df40f.jpg", descripcion: "Casa antes y después del ensayo, relieve y malla, corte del techo, laboratorio GeoIngenIA y edificio Mario Laserna." },
    url: "https://sinergialidar.cuadreb.com/",
  },
  "via-sumapaz": {
    color: "#4338CA",
    proposito: "Estudio independiente del corredor Bogotá–Girardot (ruta 40): documentos, relieve, lluvia, imágenes, geología y línea del tiempo.",
    publico: "Academia, la concesionaria y entidades del sector.",
    filosofia: [
      { titulo: "Cada dato con fuente", texto: "Lo que no se tiene se deja como «sin dato» y cada afirmación lleva su etiqueta: Verificado, Calculado, Propuesta o Dicho por la concesión." },
      { titulo: "Lo que no sabemos", texto: "Una sección dedicada a los vacíos de información, tan visible como los hallazgos." },
    ],
    funciones: ["Informe para leer de corrido", "Plan de operación y mantenimiento en seis frentes", "Línea del tiempo con peajes, lluvia y eventos", "Geología del macizo", "Visor de trabajo con hechos citados"],
    datos: ["Corredor de unos 102 km por sentido y túnel de 4.000 m", "Relación entre lluvia de 3 días y deslizamientos", "Sectores críticos de seguridad vial de la ANSV", "ANI, IDB Invest, IPAT"],
    tecnologia: ["HTML estático", "MapLibre"],
    url: "https://sinergiasumapaz.cuadreb.com/",
  },
  "visor-via-sumapaz": {
    color: "#15994A",
    proposito: "Mapa del macizo que cruza la ruta 40: imágenes Sentinel-2, geología, red de drenaje, cuencas, cicatrices en laderas y lluvia.",
    publico: "Equipos técnicos y la concesión.",
    filosofia: [
      { titulo: "Un cribado, no un diseño", texto: "Advierte sus límites: la red de drenaje sale de un terreno de 30 m, las cicatrices son detección automática y los caudales son órdenes de magnitud." },
      { titulo: "Cómo leer el mapa", texto: "Un panel explica cada capa antes de interpretarla." },
    ],
    funciones: ["Sentinel-2 por mes, año o semana: color, NDVI o relieve", "Relieve 3D con el túnel", "Red de drenaje, cuencas y cruces de agua con la vía", "Cicatrices en laderas, geología y fallas", "Línea de tiempo de lluvia y cicatrices nuevas"],
    datos: ["Sentinel-2 a 10 m y 40 m", "Atlas Geológico de Colombia 2023", "SIMMA"],
    tecnologia: ["MapLibre GL"],
    video: { src: "/projects/visores/visor-via-sumapaz.a242b557.mp4", poster: "/projects/visores/visor-via-sumapaz-poster.91a14afa.jpg", descripcion: "Imagen Sentinel-2, NDVI, relieve 3D con el túnel y capas de agua, laderas y geología." },
    url: "https://sinergiaconcesion.cuadreb.com/",
  },
  "mapa-sistema-bogota": {
    color: "#0B7285",
    proposito:
      "Visor exploratorio del transporte público de Bogotá (TransMilenio, SITP, Metro y TransMiCable) y del ordenamiento territorial, con análisis por corredor y por ruta. Investigación independiente del laboratorio.",
    publico: "Equipos técnicos e investigadores en transporte.",
    filosofia: [
      { titulo: "Solo datos verificados", texto: "Lo que es supuesto se declara como supuesto y nunca se usan datos personales; se habla de «validaciones», no de «pasajeros»." },
      { titulo: "Auditable", texto: "Sitio completamente estático para revisarlo archivo por archivo; la procedencia de cada capa está documentada." },
      { titulo: "Revisión humana", texto: "Los cálculos se hacen con guiones fijos verificados en Python y revisados por una persona." },
    ],
    funciones: [
      "Cinco corredores: Av. 68, Metro L1, Av. Ciudad de Cali, Calle 13 y NQS Sur–Soacha",
      "Análisis de las 579 rutas del SITP: solapamiento, IPK, flota y macrozonas",
      "Buses según el horario publicado (GTFS) y el GPS real de un día",
      "Validaciones TuLlave y origen–destino de la Encuesta de Movilidad 2023",
      "Rutas afectadas por el Metro y propuesta por ruta",
    ],
    datos: ["GTFS y GPS del SITP", "Validaciones TuLlave", "Encuesta de Movilidad 2023", "Datos abiertos de Bogotá"],
    tecnologia: ["MapLibre", "HTML y JavaScript sin compilación", "DuckDB"],
    url: "https://sinergiabogota.cuadreb.com/",
  },
  "bogota-3d": {
    color: "#E8A93A",
    proposito:
      "Gemelo digital navegable de la zona urbana de Bogotá: edificios del Catastro, terreno, árboles, tráfico, transporte y red de acueducto, con la hora y el clima reales.",
    publico: "Público general, divulgación y presentaciones.",
    filosofia: [
      { titulo: "Lo estimado se dice", texto: "Las alturas se declaran como estimadas (pisos × 3 m) y el sentido del agua en el acueducto como inferido por pendiente, no como telemetría." },
      { titulo: "Interfaz mínima", texto: "Panel oscuro que se oculta para dejar la ciudad a pantalla completa; la calidad se ajusta sola al equipo." },
    ],
    funciones: [
      "Edificios coloreados por número de pisos",
      "Árboles del censo del Jardín Botánico",
      "Buses y cables sobre sus rutas; aviones en vivo",
      "Acueducto de la EAAB: red matriz, red menor, tanques y sectores",
      "Ciclo de sol y luna, clima real, niebla y lluvia",
      "Vuelos de cámara con grabación de video",
    ],
    datos: ["1,77 millones de construcciones del Catastro (UAECD)", "Modelo de terreno de Bogotá", "OpenStreetMap", "EAAB y Jardín Botánico", "Open-Meteo y OpenSky"],
    tecnologia: ["Three.js con shaders propios", "Teselas binarias", "Web Workers"],
    video: { src: "/projects/visores/bogota-3d.9cd7f1b6.mp4", poster: "/projects/visores/bogota-3d-poster.b56dd5a2.jpg", descripcion: "Ciudad completa, estilo por pisos, acueducto por sectores, hora del día, lluvia y niebla, tráfico y aviones." },
    url: "https://sinergiabogota3d.cuadreb.com/",
  },
  "trafico-emisiones": {
    color: "#5B6472",
    proposito:
      "Análisis del video de una cámara fija en Bogotá: conteo por tipo de vehículo, velocidad, flota y emisiones del tramo en series de 10 s, para cruzarlas con mediciones de calidad del aire.",
    publico: "Investigadores en calidad del aire y transporte.",
    filosofia: [
      { titulo: "Las decisiones humanas mandan sobre la IA", texto: "Los casos dudosos pasan por revisión humana; por ejemplo, solo se cuentan como eléctricas las motos confirmadas por una persona." },
      { titulo: "Doble validación", texto: "Dos juegos de líneas de conteo independientes (A y B) se comparan entre sí." },
      { titulo: "Privacidad y prudencia", texto: "El sistema no lee placas y las emisiones se declaran como probablemente subestimadas." },
    ],
    funciones: [
      "Video anotado y time-lapse con conteo acumulado",
      "Conteo combinado A/B sin duplicados",
      "Ficha por vehículo: tipo, combustible y norma de emisión",
      "Cinemática VSP y modos de operación",
      "Revisión de casos borde y de detecciones",
    ],
    datos: ["Medición del 8 de septiembre de 2023, 07:40–10:00", "6.533 vehículos en el tramo", "Factores de emisión EMEP/EEA 2023 (COPERT 5.8)"],
    tecnologia: ["YOLO con seguimiento BoT-SORT", "OpenCV", "pandas"],
    url: "https://sinergiavialab.cuadreb.com/",
  },
};
