/**
 * Desglose de funciones de cada visor para su presentación: un clip limpio
 * de la grabación real por función (cortado con clips_web.py en
 * ~/sinergia-render) y una explicación breve.
 */
export interface FuncionVisor {
  titulo: string;
  texto: string;
  video: string;
  poster: string;
}

export const FUNCIONES_VISOR: Record<string, FuncionVisor[]> = {
  "workshop": [
    {
      "titulo": "Modelo BIM completo",
      "texto": "El edificio se carga desde IFC con sus propiedades BIM y se organiza por disciplina, listo para revisarse en grupo.",
      "video": "/projects/visores/workshop/f_01.3eb27aec.mp4",
      "poster": "/projects/visores/workshop/f_01.3eb27aec.jpg"
    },
    {
      "titulo": "Capas por piso",
      "texto": "Cada nivel se enciende o apaga desde el panel de capas, lo que permite aislar un piso y revisarlo sin interferencias.",
      "video": "/projects/visores/workshop/f_02.d5ad02cf.mp4",
      "poster": "/projects/visores/workshop/f_02.d5ad02cf.jpg"
    },
    {
      "titulo": "Redes eléctrica y de seguridad",
      "texto": "Las redes técnicas se muestran como capas propias para revisar su trazado y sus cruces con la estructura.",
      "video": "/projects/visores/workshop/f_03.61ac1e49.mp4",
      "poster": "/projects/visores/workshop/f_03.61ac1e49.jpg"
    },
    {
      "titulo": "Sección horizontal",
      "texto": "Un plano de corte recorre el edificio en altura y deja ver el interior de cada nivel.",
      "video": "/projects/visores/workshop/f_04.dbedd947.mp4",
      "poster": "/projects/visores/workshop/f_04.dbedd947.jpg"
    },
    {
      "titulo": "Maqueta sobre la mesa",
      "texto": "El modelo se reduce a escala de maqueta para discutirlo entre varias personas alrededor de una mesa virtual.",
      "video": "/projects/visores/workshop/f_05.e58b9ce3.mp4",
      "poster": "/projects/visores/workshop/f_05.e58b9ce3.jpg"
    },
    {
      "titulo": "Recorrido con personaje",
      "texto": "Un personaje de obra con física permite caminar el edificio a escala 1:1, como en una visita de campo.",
      "video": "/projects/visores/workshop/f_06.9dbf668b.mp4",
      "poster": "/projects/visores/workshop/f_06.9dbf668b.jpg"
    }
  ],
  "plan-parcial-wanchaq": [
    {
      "titulo": "Misión «Barrio seguro y verde»",
      "texto": "Cada misión plantea un objetivo de planeamiento con metas medibles sobre el sector real de la Av. de la Cultura.",
      "video": "/projects/visores/plan-parcial-wanchaq/f_01.318e1fcd.mp4",
      "poster": "/projects/visores/plan-parcial-wanchaq/f_01.318e1fcd.jpg"
    },
    {
      "titulo": "Metas del plan",
      "texto": "Las metas se expresan en indicadores verificables y el puntaje depende de cuánto se acerca el plan a cada una.",
      "video": "/projects/visores/plan-parcial-wanchaq/f_02.1b3145e3.mp4",
      "poster": "/projects/visores/plan-parcial-wanchaq/f_02.1b3145e3.jpg"
    },
    {
      "titulo": "Riesgo sísmico",
      "texto": "La capa de riesgo sísmico condiciona dónde y cómo intervenir, con datos de estudios locales.",
      "video": "/projects/visores/plan-parcial-wanchaq/f_03.4f6fa8d6.mp4",
      "poster": "/projects/visores/plan-parcial-wanchaq/f_03.4f6fa8d6.jpg"
    },
    {
      "titulo": "Proyectos por lote",
      "texto": "Las intervenciones se asignan lote a lote dentro de la normativa del PDU de Cusco.",
      "video": "/projects/visores/plan-parcial-wanchaq/f_04.6927c7d8.mp4",
      "poster": "/projects/visores/plan-parcial-wanchaq/f_04.6927c7d8.jpg"
    },
    {
      "titulo": "Obra mes a mes",
      "texto": "El tiempo del plan avanza por meses; en cualquier momento se puede comparar con la ciudad sin intervenir.",
      "video": "/projects/visores/plan-parcial-wanchaq/f_05.b9fee3f9.mp4",
      "poster": "/projects/visores/plan-parcial-wanchaq/f_05.b9fee3f9.jpg"
    },
    {
      "titulo": "Resultados",
      "texto": "Al cerrar la misión se reportan los indicadores alcanzados, el costo y el puntaje frente a las metas.",
      "video": "/projects/visores/plan-parcial-wanchaq/f_06.6216698e.mp4",
      "poster": "/projects/visores/plan-parcial-wanchaq/f_06.6216698e.jpg"
    }
  ],
  "bogota-3d": [
    {
      "titulo": "La ciudad completa",
      "texto": "La zona urbana de Bogotá se carga en el navegador a partir de las construcciones del Catastro, sobre el terreno real.",
      "video": "/projects/visores/bogota-3d/f_01.5f04f0d0.mp4",
      "poster": "/projects/visores/bogota-3d/f_01.5f04f0d0.jpg"
    },
    {
      "titulo": "Edificios por número de pisos",
      "texto": "Cada construcción se colorea según su número de pisos, lo que hace legible la densidad de la ciudad.",
      "video": "/projects/visores/bogota-3d/f_02.5d912639.mp4",
      "poster": "/projects/visores/bogota-3d/f_02.5d912639.jpg"
    },
    {
      "titulo": "Acueducto por sectores",
      "texto": "La red de la EAAB se muestra por sectores, con la red matriz, la red menor y sus tanques.",
      "video": "/projects/visores/bogota-3d/f_03.6a689d39.mp4",
      "poster": "/projects/visores/bogota-3d/f_03.6a689d39.jpg"
    },
    {
      "titulo": "Hora del día",
      "texto": "El ciclo de sol y luna corresponde a la hora real de Bogotá y define la luz y las sombras de la escena.",
      "video": "/projects/visores/bogota-3d/f_04.333c1948.mp4",
      "poster": "/projects/visores/bogota-3d/f_04.333c1948.jpg"
    },
    {
      "titulo": "Lluvia y niebla",
      "texto": "El clima se toma de un servicio meteorológico abierto y se representa con lluvia y niebla en la escena.",
      "video": "/projects/visores/bogota-3d/f_05.bb8fba41.mp4",
      "poster": "/projects/visores/bogota-3d/f_05.bb8fba41.jpg"
    },
    {
      "titulo": "Tráfico y aviones",
      "texto": "Los buses circulan sobre sus rutas y los aviones aparecen en vivo a partir de datos de vuelo abiertos.",
      "video": "/projects/visores/bogota-3d/f_06.b29b9268.mp4",
      "poster": "/projects/visores/bogota-3d/f_06.b29b9268.jpg"
    }
  ],
  "modelos-lidar": [
    {
      "titulo": "La casa antes y después del ensayo",
      "texto": "Los dos levantamientos de la casa de la mesa vibratoria se recorren en el mismo visor para compararlos.",
      "video": "/projects/visores/modelos-lidar/f_01.3d2812db.mp4",
      "poster": "/projects/visores/modelos-lidar/f_01.3d2812db.jpg"
    },
    {
      "titulo": "Relieve y malla",
      "texto": "Cada modelo se puede ver con su color real, como malla o con relieve, según lo que se quiera inspeccionar.",
      "video": "/projects/visores/modelos-lidar/f_02.314224bc.mp4",
      "poster": "/projects/visores/modelos-lidar/f_02.314224bc.jpg"
    },
    {
      "titulo": "Corte del techo",
      "texto": "Un corte retira la cubierta para revisar el interior del espacio levantado.",
      "video": "/projects/visores/modelos-lidar/f_03.027170dc.mp4",
      "poster": "/projects/visores/modelos-lidar/f_03.027170dc.jpg"
    },
    {
      "titulo": "Laboratorio GeoIngenIA",
      "texto": "El laboratorio se recorre a escala real con detalle según la distancia a la cámara.",
      "video": "/projects/visores/modelos-lidar/f_04.308c0c61.mp4",
      "poster": "/projects/visores/modelos-lidar/f_04.308c0c61.jpg"
    },
    {
      "titulo": "Edificio Mario Laserna",
      "texto": "El levantamiento del edificio se divide en cuadrículas que se cargan solo donde se está mirando.",
      "video": "/projects/visores/modelos-lidar/f_05.40765075.mp4",
      "poster": "/projects/visores/modelos-lidar/f_05.40765075.jpg"
    }
  ],
  "geodata-rio-sinu": [
    {
      "titulo": "La cuenca en 3D",
      "texto": "Las 58 subcuencas del río Sinú se representan sobre el relieve, desde la cordillera hasta la llanura.",
      "video": "/projects/visores/geodata-rio-sinu/f_01.753844f7.mp4",
      "poster": "/projects/visores/geodata-rio-sinu/f_01.753844f7.jpg"
    },
    {
      "titulo": "Inundación y sequía por años",
      "texto": "Las áreas inundadas y secas se muestran año a año desde 1984, junto con el índice ONI de El Niño y La Niña.",
      "video": "/projects/visores/geodata-rio-sinu/f_02.2e292370.mp4",
      "poster": "/projects/visores/geodata-rio-sinu/f_02.2e292370.jpg"
    },
    {
      "titulo": "Índice de vegetación (NDVI)",
      "texto": "Los índices espectrales de vegetación y agua permiten seguir el estado de la cuenca en el tiempo.",
      "video": "/projects/visores/geodata-rio-sinu/f_03.f7128e64.mp4",
      "poster": "/projects/visores/geodata-rio-sinu/f_03.f7128e64.jpg"
    },
    {
      "titulo": "Estaciones del IDEAM",
      "texto": "Las estaciones hidrometeorológicas se ubican sobre el mapa con sus series disponibles.",
      "video": "/projects/visores/geodata-rio-sinu/f_04.960bef60.mp4",
      "poster": "/projects/visores/geodata-rio-sinu/f_04.960bef60.jpg"
    }
  ],
  "visor-via-sumapaz": [
    {
      "titulo": "Imagen Sentinel-2",
      "texto": "La franja del corredor se observa con imágenes Sentinel-2 por mes, año o semana.",
      "video": "/projects/visores/visor-via-sumapaz/f_01.b11ff666.mp4",
      "poster": "/projects/visores/visor-via-sumapaz/f_01.b11ff666.jpg"
    },
    {
      "titulo": "Índice de vegetación (NDVI)",
      "texto": "El índice de vegetación resalta laderas desnudas y cambios de cobertura a lo largo de la vía.",
      "video": "/projects/visores/visor-via-sumapaz/f_02.b6929c9b.mp4",
      "poster": "/projects/visores/visor-via-sumapaz/f_02.b6929c9b.jpg"
    },
    {
      "titulo": "Relieve 3D con el túnel",
      "texto": "El relieve se muestra en 3D con una exageración moderada y el trazado del túnel.",
      "video": "/projects/visores/visor-via-sumapaz/f_03.1d3c8a51.mp4",
      "poster": "/projects/visores/visor-via-sumapaz/f_03.1d3c8a51.jpg"
    },
    {
      "titulo": "Agua, laderas y geología",
      "texto": "La red de drenaje, los cruces de agua con la vía, las cicatrices en laderas y la geología se superponen como capas de cribado.",
      "video": "/projects/visores/visor-via-sumapaz/f_04.9bf3abf6.mp4",
      "poster": "/projects/visores/visor-via-sumapaz/f_04.9bf3abf6.jpg"
    }
  ],
  "trafico-emisiones": [
    {
      "titulo": "Video anotado y conteo",
      "texto": "Cada vehículo se detecta y se sigue en el video de la cámara; el conteo por tipo crece a medida que cruzan la línea.",
      "video": "/projects/visores/trafico-emisiones/f_01.c4647f88.mp4",
      "poster": "/projects/visores/trafico-emisiones/f_01.c4647f88.jpg"
    },
    {
      "titulo": "Doble validación A/B",
      "texto": "Dos juegos de líneas de conteo independientes se comparan entre sí; el conteo combinado elimina duplicados.",
      "video": "/projects/visores/trafico-emisiones/f_02.f49eeb03.mp4",
      "poster": "/projects/visores/trafico-emisiones/f_02.f49eeb03.jpg"
    },
    {
      "titulo": "Flota y emisiones por vehículo",
      "texto": "Cada vehículo recibe una ficha con tipo, combustible y norma de emisión, con la que se estiman las emisiones del tramo.",
      "video": "/projects/visores/trafico-emisiones/f_03.6065ecd0.mp4",
      "poster": "/projects/visores/trafico-emisiones/f_03.6065ecd0.jpg"
    },
    {
      "titulo": "Comparación de detectores",
      "texto": "Distintos modelos de detección se evalúan sobre el mismo video para elegir el más confiable.",
      "video": "/projects/visores/trafico-emisiones/f_04.d6655fe0.mp4",
      "poster": "/projects/visores/trafico-emisiones/f_04.d6655fe0.jpg"
    },
    {
      "titulo": "Revisión humana de casos borde",
      "texto": "Los casos dudosos, como motos eléctricas o patinetas, pasan por la revisión de una persona antes de contarse.",
      "video": "/projects/visores/trafico-emisiones/f_05.10d1db1d.mp4",
      "poster": "/projects/visores/trafico-emisiones/f_05.10d1db1d.jpg"
    }
  ],
  "mapa-sistema-bogota": [
    {
      "titulo": "Análisis de rutas por corredor",
      "texto": "Las 579 rutas del SITP se analizan frente a cada corredor: solapamiento, IPK, flota y macrozonas.",
      "video": "/projects/visores/mapa-sistema-bogota/f_01.278e2f95.mp4",
      "poster": "/projects/visores/mapa-sistema-bogota/f_01.278e2f95.jpg"
    },
    {
      "titulo": "El sistema en tiempo real",
      "texto": "Los buses se muestran según el horario publicado y la posición que reportan.",
      "video": "/projects/visores/mapa-sistema-bogota/f_02.e8c33190.mp4",
      "poster": "/projects/visores/mapa-sistema-bogota/f_02.e8c33190.jpg"
    },
    {
      "titulo": "Demanda y origen–destino",
      "texto": "La demanda se lee con las validaciones y con los viajes de la Encuesta de Movilidad 2023.",
      "video": "/projects/visores/mapa-sistema-bogota/f_03.653c3dc5.mp4",
      "poster": "/projects/visores/mapa-sistema-bogota/f_03.653c3dc5.jpg"
    },
    {
      "titulo": "Rutas afectadas por el Metro",
      "texto": "Se identifican las rutas que se superponen con la Línea 1 del Metro y se plantea una propuesta para cada una.",
      "video": "/projects/visores/mapa-sistema-bogota/f_04.bb15060f.mp4",
      "poster": "/projects/visores/mapa-sistema-bogota/f_04.bb15060f.jpg"
    },
    {
      "titulo": "Mapa del sistema completo",
      "texto": "TransMilenio, SITP, Metro y TransMiCable en un solo mapa, con datos abiertos verificados.",
      "video": "/projects/visores/mapa-sistema-bogota/f_05.a80d5b30.mp4",
      "poster": "/projects/visores/mapa-sistema-bogota/f_05.a80d5b30.jpg"
    }
  ],
  "via-sumapaz": [
    {
      "titulo": "Mapa del corredor",
      "texto": "El corredor Bogotá–Girardot se observa con imágenes Sentinel-2 y capas de agua a lo largo de la vía.",
      "video": "/projects/visores/via-sumapaz/f_01.fe853be2.mp4",
      "poster": "/projects/visores/via-sumapaz/f_01.fe853be2.jpg"
    },
    {
      "titulo": "Lectura del proyecto",
      "texto": "El informe se lee de corrido; cada afirmación lleva su etiqueta: verificado, calculado, propuesta o dicho por la concesión.",
      "video": "/projects/visores/via-sumapaz/f_02.112455d2.mp4",
      "poster": "/projects/visores/via-sumapaz/f_02.112455d2.jpg"
    },
    {
      "titulo": "Línea del tiempo",
      "texto": "Tráfico en peajes, lluvia y eventos se ordenan año a año para relacionarlos.",
      "video": "/projects/visores/via-sumapaz/f_03.e52f495c.mp4",
      "poster": "/projects/visores/via-sumapaz/f_03.e52f495c.jpg"
    },
    {
      "titulo": "Geología del macizo",
      "texto": "Rocas, fallas y movimientos en masa del macizo que atraviesa la vía, con fuentes del Servicio Geológico Colombiano.",
      "video": "/projects/visores/via-sumapaz/f_04.c5d9fe05.mp4",
      "poster": "/projects/visores/via-sumapaz/f_04.c5d9fe05.jpg"
    },
    {
      "titulo": "Plan de operación y mantenimiento",
      "texto": "Seis frentes de mejora para la operación y el mantenimiento del corredor.",
      "video": "/projects/visores/via-sumapaz/f_05.90a36a40.mp4",
      "poster": "/projects/visores/via-sumapaz/f_05.90a36a40.jpg"
    }
  ],
  "infraestructura-visible": [
    {
      "titulo": "Infraestructura y desarrollo de Colombia",
      "texto": "La plataforma reúne datos de infraestructura y desarrollo de los 33 departamentos en un solo lugar.",
      "video": "/projects/visores/infraestructura-visible/f_01.008dacfc.mp4",
      "poster": "/projects/visores/infraestructura-visible/f_01.008dacfc.jpg"
    },
    {
      "titulo": "Pobreza multidimensional por departamento",
      "texto": "El índice de pobreza multidimensional se muestra por departamento, con su clasificación.",
      "video": "/projects/visores/infraestructura-visible/f_02.b3e92ab4.mp4",
      "poster": "/projects/visores/infraestructura-visible/f_02.b3e92ab4.jpg"
    },
    {
      "titulo": "Densidad vial y competitividad",
      "texto": "Las capas se alternan para comparar la infraestructura vial con la competitividad de cada departamento.",
      "video": "/projects/visores/infraestructura-visible/f_03.7c9f417d.mp4",
      "poster": "/projects/visores/infraestructura-visible/f_03.7c9f417d.jpg"
    },
    {
      "titulo": "Puntos de interés",
      "texto": "Más de 50.000 puntos de interés, como colegios, hospitales y bibliotecas, se agrupan sobre el mapa.",
      "video": "/projects/visores/infraestructura-visible/f_04.46dff096.mp4",
      "poster": "/projects/visores/infraestructura-visible/f_04.46dff096.jpg"
    },
    {
      "titulo": "Especiales y biblioteca",
      "texto": "Análisis especiales y la biblioteca de entregables del proyecto original complementan los mapas.",
      "video": "/projects/visores/infraestructura-visible/f_05.5c0bdcad.mp4",
      "poster": "/projects/visores/infraestructura-visible/f_05.5c0bdcad.jpg"
    }
  ],
  "plan-parcial-teusaquillo": [
    {
      "titulo": "El corredor de la Av. Caracas",
      "texto": "El modelo urbano cubre el corredor de la Av. Caracas entre las calles 26 y 45, con la Línea 1 del Metro, sobre el terreno y el Catastro de Bogotá.",
      "video": "/projects/visores/plan-parcial-teusaquillo/f_01.0ac533f4.mp4",
      "poster": "/projects/visores/plan-parcial-teusaquillo/f_01.0ac533f4.jpg"
    },
    {
      "titulo": "Capas del mapa",
      "texto": "Las capas de tránsito, ambiente y servicios se superponen al modelo, cada una con su propio canal visual.",
      "video": "/projects/visores/plan-parcial-teusaquillo/f_02.a156ee18.mp4",
      "poster": "/projects/visores/plan-parcial-teusaquillo/f_02.a156ee18.jpg"
    },
    {
      "titulo": "Misiones del plan",
      "texto": "Cada misión fija metas medibles, como un barrio más seguro y verde o la renovación solar del corredor.",
      "video": "/projects/visores/plan-parcial-teusaquillo/f_03.485f101b.mp4",
      "poster": "/projects/visores/plan-parcial-teusaquillo/f_03.485f101b.jpg"
    },
    {
      "titulo": "Intervenir por lote",
      "texto": "Las intervenciones se asignan por lote o por manzana dentro de la normativa del POT de Bogotá.",
      "video": "/projects/visores/plan-parcial-teusaquillo/f_04.4af05452.mp4",
      "poster": "/projects/visores/plan-parcial-teusaquillo/f_04.4af05452.jpg"
    },
    {
      "titulo": "El plan en el tiempo",
      "texto": "El plan avanza por meses y cada indicador se compara con la situación actual.",
      "video": "/projects/visores/plan-parcial-teusaquillo/f_05.ea568af2.mp4",
      "poster": "/projects/visores/plan-parcial-teusaquillo/f_05.ea568af2.jpg"
    },
    {
      "titulo": "Indicadores y finanzas",
      "texto": "Los índices de población, vivienda, verde, aire, agua y emisiones se actualizan con cada decisión, junto con el presupuesto.",
      "video": "/projects/visores/plan-parcial-teusaquillo/f_06.df470d91.mp4",
      "poster": "/projects/visores/plan-parcial-teusaquillo/f_06.df470d91.jpg"
    }
  ]
};
