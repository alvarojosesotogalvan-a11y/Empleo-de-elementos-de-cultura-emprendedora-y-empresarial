import {
  LuisitoChapter,
  PedagogicalUnit,
  ProgramMeta,
  StudyMaterial,
  WeeklySession,
} from '../types/curriculum';

export const PROGRAM_META: ProgramMeta = {
  programa: 'Técnico Laboral en Servicios y Operaciones Microfinancieras',
  nivel: 'Técnico Laboral · SENA',
  competenciaCodigo: '240201529',
  competenciaNombre:
    'Empleo de elementos de cultura emprendedora y empresarial de acuerdo con los contextos productivos, social y personal',
  duracionTotalHoras: 48,
  guiaReferencia: 'Guía de Aprendizaje 5 (Base adaptable a documentos oficiales)',
  nombreEmprendimiento: 'MicroImpulso Barrio — Asesoría y Organización Microfinanciera Comunitaria',
  estadoSincronizacion: 'Estructura base SENA lista para cargar tu Planeación Pedagógica y Guía 5',
};

export const LUISITO_CHAPTERS: LuisitoChapter[] = [
  {
    rapId: 'RAP-01',
    numero: '01',
    tituloCorto: 'Perfil Emprendedor',
    tituloHistoria: 'Del sueño de conseguir un empleo a descubrir su vocación creadora',
    subtituloEscena: 'Semana 1 · Autoconocimiento, liderazgo personal y mentalidad emprendedora',
    imagenUrl: '/src/assets/images/luisito_rap1_origen_1795781403076.jpg',
    imagenAlt: 'Luisito estudiando sus cuadernos de microfinanzas y definiendo sus metas en el escritorio de su casa',
    pieDeFoto: 'Luisito en su cuarto revisando sus apuntes de crédito y ahorro mientras replantea su proyecto de vida.',
    contextoHistoria:
      'Luisito tiene 20 años y vive con su madre en un barrio popular donde casi todos los vecinos sobreviven con pequeños negocios informales. Al matricularse en el SENA en Servicios y Operaciones Microfinancieras, su única meta era graduarse rápido para conseguir un puesto como asesor comercial en una microfinanciera y ayudar con los gastos de la casa.',
    dilemaClave:
      'Mientras estudia análisis de crédito, educación financiera y manejo del riesgo, se da cuenta de que en su propio barrio decenas de tenderos y costureras pagan intereses del 20% mensual al "gota a gota" porque nadie les enseña a llevar cuentas ni a presentarse ante una entidad formal. Luisito se pregunta: ¿solo puedo trabajar para un banco, o puedo usar este conocimiento para emprender mi propio servicio?',
    puntoDeGiroSena:
      'Con el RAP 01 (Cultura Emprendedora), Luisito realiza su diagnóstico personal (DOFA) y descubre que su historia en el barrio no es una debilidad sino su mayor fortaleza: entiende el lenguaje de los microempresarios y ahora domina las herramientas técnicas de las microfinanzas.',
    aplicacionesVidaReal: {
      personal: {
        dimension: 'personal',
        titulo: 'Proyecto de vida con propósito y autogestión',
        subtitulo: 'De esperar oportunidades a diseñarlas',
        situacionReal:
          'Al egresar del SENA, muchos jóvenes sienten frustración si no consiguen empleo en el primer mes y abandonan su área técnica.',
        comoLoUsaLuisito:
          'Luisito aplica su matriz DOFA personal y su plan de metas trimestrales para disciplinar sus horarios, fortalecer su comunicación asertiva y mantener un fondo personal de ahorro semilla.',
        beneficioConcreto:
          'Transforma la escasez inicial en resiliencia y toma decisiones financieras propias con criterio técnico.',
      },
      profesional: {
        dimension: 'profesional',
        titulo: 'Mentalidad intraemprendedora o independiente',
        subtitulo: 'Diferenciación real en el sector microfinanciero',
        situacionReal:
          'El sector microfinanciero busca técnicos que no solo llenen formularios, sino que resuelvan problemas reales de inclusión.',
        comoLoUsaLuisito:
          'Ya sea lanzando su consultorio barrial o liderando cartera en una cooperativa, Luisito usa su perfil emprendedor para proponer soluciones creativas y generar confianza inmediata en sus clientes.',
        beneficioConcreto:
          'Construye una marca personal confiable como técnico microfinanciero antes incluso de terminar su etapa productiva.',
      },
      social: {
        dimension: 'social',
        titulo: 'Referente positivo en su familia y comunidad',
        subtitulo: 'Romper el ciclo de la desinformación financiera',
        situacionReal:
          'En su entorno abundan la desconfianza hacia las finanzas formales y el sobreendeudamiento informal.',
        comoLoUsaLuisito:
          'Empieza ayudando a su mamá y a dos vecinos a separar el dinero del hogar del dinero del negocio, demostrando liderazgo servicial y ética ciudadana.',
        beneficioConcreto:
          'Genera credibilidad comunitaria que se convierte en la base natural de sus primeros aliados y usuarios.',
      },
    },
    materialesClaveIds: ['MAT-01', 'MAT-02'],
    preguntaReflexion:
      '¿Qué habilidad técnica que estás aprendiendo hoy en microfinanzas podría resolver un problema real en tu propio barrio o municipio?',
  },
  {
    rapId: 'RAP-02',
    numero: '02',
    tituloCorto: 'Idea de Negocio',
    tituloHistoria: 'Escuchar a los tenderos del barrio para caracterizar una oportunidad real',
    subtituloEscena: 'Semana 2 · Identificación de necesidades del entorno y propuesta de valor',
    imagenUrl: '/src/assets/images/luisito_rap2_tienda_1795781428416.jpg',
    imagenAlt: 'Luisito conversando con Doña Marta en su tienda de barrio mientras revisan juntos el cuaderno de cuentas',
    pieDeFoto: 'Luisito entrevistando a Doña Marta sobre sus cuentas diarias y dificultades para acceder a microcrédito formal.',
    contextoHistoria:
      'Luisito decide no inventar un negocio desde un escritorio. Camina diez cuadras de su barrio y entrevista a 15 microempresarios: Doña Marta (tienda de abarrotes), Don Carlos (panadería familiar) y la señora Rosa (taller de confecciones). Todos trabajan más de 12 horas diarias, pero no saben cuánto ganan exactamente ni tienen soportes para solicitar un microcrédito con tasa justa.',
    dilemaClave:
      'Las entidades microfinancieras sí tienen líneas de crédito accesibles, pero rechazan a muchos vecinos porque mezclan los gastos familiares con las ventas del negocio y carecen de registros básicos. Ahí existe una brecha enorme entre la banca microfinanciera y el microempresario de barrio.',
    puntoDeGiroSena:
      'Aplicando el RAP 02, Luisito caracteriza formalmente su idea de negocio: "MicroImpulso Barrio", un servicio cercano y económico de organización financiera básica, acompañamiento para perfilamiento crediticio y educación práctica contra el gota a gota.',
    aplicacionesVidaReal: {
      personal: {
        dimension: 'personal',
        titulo: 'Observación crítica de la realidad cotidiana',
        subtitulo: 'Ver oportunidades donde otros solo ven problemas',
        situacionReal:
          'En la vida diaria solemos normalizar las carencias del entorno sin analizar sus causas económicas.',
        comoLoUsaLuisito:
          'Aprende a escuchar activamente, hacer preguntas clave sin juzgar y documentar hallazgos reales antes de invertir un solo peso.',
        beneficioConcreto:
          'Evita arriesgar sus ahorros en corazonadas sin clientes y valida primero que exista una necesidad dispuesta a pagar.',
      },
      profesional: {
        dimension: 'profesional',
        titulo: 'Segmentación y propuesta de valor microfinanciera',
        subtitulo: 'Diseño de servicios a la medida del microempresario',
        situacionReal:
          'Muchos emprendimientos fracasan porque ofrecen servicios genéricos que el cliente popular no entiende ni valora.',
        comoLoUsaLuisito:
          'Define tres paquetes claros: Diagnóstico Express de Caja, Ordenamiento de Inventario y Flujo de Caja, y Preparación de Carpeta para Microcrédito Formal.',
        beneficioConcreto:
          'Traduce el conocimiento técnico del SENA (estados básicos, capacidad de pago, garantías) en un producto entendible y vendible.',
      },
      social: {
        dimension: 'social',
        titulo: 'Puente de inclusión financiera comunitaria',
        subtitulo: 'Alternativa digna frente al crédito informal abusivo',
        situacionReal:
          'El préstamo gota a gota descapitaliza los negocios de barrio y genera inseguridad en las familias.',
        comoLoUsaLuisito:
          'Al ayudar a los tenderos a demostrar sus ingresos reales, les abre la puerta a créditos formales con intereses hasta cinco veces menores.',
        beneficioConcreto:
          'Protege el patrimonio familiar del barrio y fortalece la permanencia de las microempresas locales.',
      },
    },
    materialesClaveIds: ['MAT-02', 'MAT-03'],
    preguntaReflexion:
      '¿Cuál es la necesidad más urgente de los microempresarios de tu entorno que aún nadie está atendiendo con cercanía y lenguaje claro?',
  },
  {
    rapId: 'RAP-03',
    numero: '03',
    tituloCorto: 'Plan de Negocio',
    tituloHistoria: 'Pasar de la buena intención a números sólidos en el Plan de Negocio',
    subtituloEscena: 'Semana 3 · Modelo Canvas, operación, costos y punto de equilibrio',
    imagenUrl: '/src/assets/images/luisito_rap3_negocio_1795781428670.jpg',
    imagenAlt: 'Luisito estructurando su lienzo de modelo de negocio y haciendo cálculos financieros con calculadora y cuaderno',
    pieDeFoto: 'Luisito estructurando su Modelo Canvas y proyectando el punto de equilibrio de MicroImpulso Barrio.',
    contextoHistoria:
      'Tener una gran idea no paga el arriendo ni el transporte. En la tercera fase, Luisito se sienta en el centro de formación con su calculadora, su cuaderno de flujo de caja y el lienzo del plan de negocio para responder preguntas concretas: ¿cuánto cobrar sin asustar al tendero?, ¿cuántos clientes necesita al mes para cubrir sus costos y ganar más que un salario mínimo?, ¿cómo formalizarse progresivamente?',
    dilemaClave:
      'Si cobra muy barato no podrá sostenerse y tendrá que cerrar al segundo mes; si cobra como una firma consultora tradicional, ningún microempresario del barrio podrá pagarle. Necesita una estructura liviana, escalable y rentable.',
    puntoDeGiroSena:
      'Con el RAP 03, Luisito estructura su Plan de Negocio completo: opera inicialmente de manera itinerante (visitas directas a locales + seguimiento por WhatsApp), mantiene costos fijos mínimos ($680.000 COP/mes), define una suscripción mensual accesible ($85.000 COP/cliente) y demuestra que con solo 10 clientes alcanza su punto de equilibrio, mientras que con 24 clientes supera ampliamente el ingreso de un empleo inicial.',
    aplicacionesVidaReal: {
      personal: {
        dimension: 'personal',
        titulo: 'Disciplina presupuestal y toma de decisiones con datos',
        subtitulo: 'Separar metas emocionales de viabilidad numérica',
        situacionReal:
          'El 60% de los nuevos negocios informales mezclan el bolsillo personal con la caja del negocio y quiebran por falta de liquidez.',
        comoLoUsaLuisito:
          'Se asigna un salario base dentro de los costos fijos, reserva un 10% para imprevistos y proyecta su flujo de caja mes a mes.',
        beneficioConcreto:
          'Logra estabilidad financiera personal y tranquilidad para su familia sin endeudarse a ciegas.',
      },
      profesional: {
        dimension: 'profesional',
        titulo: 'Dominio integral del modelo empresarial y financiero',
        subtitulo: 'Aplicación directa de competencias microfinancieras',
        situacionReal:
          'Un técnico en operaciones microfinancieras necesita saber evaluar la viabilidad de un negocio de principio a fin.',
        comoLoUsaLuisito:
          'Aplica el cálculo de margen de contribución, punto de equilibrio, flujo de caja proyectado y alianzas clave (cooperativas, corresponsales y cámaras de comercio).',
        beneficioConcreto:
          'Construye un plan presentable ante Fondo Emprender del SENA, bancos de segundo piso o aliados locales.',
      },
      social: {
        dimension: 'social',
        titulo: 'Modelo accesible que democratiza la asesoría financiera',
        subtitulo: 'Tarifas justas basadas en eficiencia operativa',
        situacionReal:
          'Los servicios contables y financieros suelen estar diseñados únicamente para medianas y grandes empresas.',
        comoLoUsaLuisito:
          'Gracias a la estructura de costos liviana y herramientas digitales sencillas, lleva asesoría de calidad a negocios que nunca habían tenido un balance.',
        beneficioConcreto:
          'Crea empleo digno a futuro: cuando supere 30 clientes, podrá vincular a otro aprendiz egresado del SENA.',
      },
    },
    materialesClaveIds: ['MAT-03', 'MAT-04'],
    preguntaReflexion:
      '¿Cuántos clientes o unidades necesitarías vender al mes para que tu idea de negocio cubra todos sus costos y te genere un ingreso digno?',
  },
  {
    rapId: 'RAP-04',
    numero: '04',
    tituloCorto: 'Valoración y Pitch',
    tituloHistoria: 'Validar la propuesta con la comunidad y proyectar su crecimiento sostenible',
    subtituloEscena: 'Semana 4 · Evaluación técnica, financiera y social + sustentación ejecutiva',
    imagenUrl: '/src/assets/images/luisito_rap4_impacto_1795781405107.jpg',
    imagenAlt: 'Luisito liderando un taller de educación financiera comunitaria con tres microempresarios locales sonriendo alrededor de una mesa',
    pieDeFoto: 'Luisito realizando su primer piloto comunitario y validando la propuesta de MicroImpulso Barrio con vecinos emprendedores.',
    contextoHistoria:
      'Antes de graduarse del SENA, Luisito realiza un piloto real con tres negocios del barrio durante dos semanas y somete su propuesta completa a una valoración técnica, financiera y social frente a su instructor y posibles aliados. No busca solo aprobar una evidencia: quiere verificar si su empresa resiste la realidad del mercado.',
    dilemaClave:
      'Durante el piloto descubre dos riesgos reales: algunos tenderos olvidan registrar compras pequeñas en efectivo y la cobranza mensual se atrasa si se cobra el día 30 en lugar de pagos quincenales. ¿Abandona la idea o la ajusta con criterio empresarial?',
    puntoDeGiroSena:
      'Aplicando el RAP 04, Luisito evalúa su propuesta con criterios objetivos (rúbrica de viabilidad, indicadores de impacto y matriz de riesgos), ajusta la forma de cobro a quincenal, incorpora audios cortos de recordatorio por WhatsApp y sustenta un pitch claro y convincente que deja su emprendimiento listo para arrancar al egresar.',
    aplicacionesVidaReal: {
      personal: {
        dimension: 'personal',
        titulo: 'Capacidad de autocrítica, mejora continua y comunicación',
        subtitulo: 'Convertir la retroalimentación en crecimiento',
        situacionReal:
          'Muchos emprendedores se enamoran de su primera versión y toman las críticas del mercado como un fracaso personal.',
        comoLoUsaLuisito:
          'Usa la valoración sistemática para iterar con serenidad, hablar en público con seguridad y defender sus argumentos con evidencias reales.',
        beneficioConcreto:
          'Sale del SENA con confianza profesional para negociar con clientes, entidades financieras y programas de capital semilla.',
      },
      profesional: {
        dimension: 'profesional',
        titulo: 'Gestión de riesgos y control de calidad del negocio',
        subtitulo: 'Sostenibilidad más allá del primer año',
        situacionReal:
          'Los planes de negocio estáticos quedan guardados en una carpeta si no tienen indicadores de seguimiento.',
        comoLoUsaLuisito:
          'Establece metas medibles: tasa de renovación de clientes (>80%), reducción del crédito informal en sus asesorados y margen neto mensual.',
        beneficioConcreto:
          'Garantiza que MicroImpulso Barrio sea una empresa real, medible y escalable hacia otras comunas o municipios.',
      },
      social: {
        dimension: 'social',
        titulo: 'Impacto comunitario verificable y red solidaria',
        subtitulo: 'Medir el bienestar que genera la microempresa',
        situacionReal:
          'El emprendimiento con sentido social demuestra que ganar dinero honestamente y transformar la comunidad van de la mano.',
        comoLoUsaLuisito:
          'Organiza un taller mensual gratuito de educación financiera en la junta de acción comunal como parte de su responsabilidad social empresarial.',
        beneficioConcreto:
          'Consolida una red de microempresarios formales que crecen juntos y recomiendan el servicio boca a boca.',
      },
    },
    materialesClaveIds: ['MAT-04', 'MAT-01'],
    preguntaReflexion:
      'Si tuvieras 3 minutos frente a un comité del Fondo Emprender o un aliado financiero, ¿qué datos y qué impacto social demostrarían que tu negocio merece apoyo?',
  },
];

export const PEDAGOGICAL_UNITS: PedagogicalUnit[] = [
  {
    rapId: 'RAP-01',
    codigoRap: '240201529-01',
    nombreRap:
      'Integrar elementos de la cultura emprendedora teniendo en cuenta el perfil personal y el contexto de desarrollo social',
    semana: 1,
    tiempoHoras: 12,
    guiaAprendizaje: 'Guía de Aprendizaje 5 · Actividad de Proyecto / Fase Análisis',
    actividadAprendizaje: {
      codigo: 'GA5-240201529-AA1',
      descripcion:
        'Reconocer capacidades personales, competencias emprendedoras y factores del entorno productivo y social para formular el perfil emprendedor aplicado al sector microfinanciero.',
    },
    evidencia: {
      codigo: 'GA5-240201529-AA1-EV01',
      tipo: 'Producto',
      nombre: 'Taller de diagnóstico personal (DOFA) y perfil emprendedor',
      descripcion:
        'Documento reflexivo y matriz DOFA personal donde el aprendiz relaciona sus fortalezas técnicas en operaciones microfinancieras con su proyecto de vida personal, profesional y social.',
    },
    instrumentoEvaluacion: {
      codigo: 'IE-GA5-240201529-AA1-EV01',
      tipo: 'Lista de chequeo',
      itemsChecklist: [
        'Identifica con claridad sus fortalezas, debilidades, oportunidades y amenazas personales frente al emprendimiento.',
        'Integra elementos de la cultura emprendedora (iniciativa, resiliencia, liderazgo y ética) en su contexto real.',
        'Conecta los conocimientos del Técnico en Servicios y Operaciones Microfinancieras con posibles metas independientes.',
        'Formula acciones concretas de mejora personal con plazos verificables.',
      ],
    },
    conocimientosSaber: [
      'Cultura emprendedora: concepto, características y tipologías de emprendimiento (productivo, social, intraemprendimiento).',
      'Perfil emprendedor: autoconocimiento, proyecto de vida, liderazgo, creatividad e inteligencia emocional.',
      'Contexto productivo, económico y social del entorno local y del sector microfinanciero.',
    ],
    conocimientosProceso: [
      'Analizar fortalezas y oportunidades de mejora personal frente a retos emprendedores.',
      'Relacionar la mentalidad emprendedora con las dinámicas sociales y productivas de su comunidad.',
      'Establecer objetivos personales y profesionales coherentes con su formación técnica.',
    ],
    criteriosEvaluacion: [
      'Aplica acciones de emprendimiento de acuerdo con los elementos de desarrollo social y personal.',
      'Identifica las características emprendedoras personales según las necesidades del entorno.',
      'Plantea estrategias de autogestión acordes con su perfil y proyecto de vida.',
    ],
    materialesFormacionIds: ['MAT-01', 'MAT-02'],
  },
  {
    rapId: 'RAP-02',
    codigoRap: '240201529-02',
    nombreRap:
      'Caracterizar la idea de negocio teniendo en cuenta las oportunidades y necesidades del sector productivo y social',
    semana: 2,
    tiempoHoras: 12,
    guiaAprendizaje: 'Guía de Aprendizaje 5 · Fase Planeación',
    actividadAprendizaje: {
      codigo: 'GA5-240201529-AA2',
      descripcion:
        'Explorar necesidades reales del entorno productivo y comunitario para definir, segmentar y caracterizar una idea de negocio con propuesta de valor diferenciada.',
    },
    evidencia: {
      codigo: 'GA5-240201529-AA2-EV01',
      tipo: 'Producto',
      nombre: 'Documento de caracterización de la idea de negocio y propuesta de valor',
      descripcion:
        'Informe estructurado que describe el problema identificado en el sector productivo/social, el segmento de clientes, la solución propuesta y los factores diferenciadores.',
    },
    instrumentoEvaluacion: {
      codigo: 'IE-GA5-240201529-AA2-EV01',
      tipo: 'Lista de chequeo',
      itemsChecklist: [
        'Describe una problemática verificada en el sector productivo o social cercano.',
        'Caracteriza el segmento de clientes (necesidades, dolores y capacidad de pago).',
        'Define una propuesta de valor clara, viable y diferenciada frente a alternativas existentes.',
        'Evidencia coherencia entre la idea de negocio y las competencias técnicas microfinancieras.',
      ],
    },
    conocimientosSaber: [
      'Técnicas de ideación, observación del entorno e identificación de oportunidades de negocio.',
      'Segmentación de clientes, mapa de empatía y lienzo de propuesta de valor.',
      'Análisis básico de competencia, tendencias del mercado local y necesidades sociales insatisfechas.',
    ],
    conocimientosProceso: [
      'Detectar problemas y oportunidades del sector productivo y comunitario mediante indagación directa.',
      'Seleccionar y caracterizar una idea de negocio factible y pertinente.',
      'Formular la propuesta de valor diferenciadora para el público objetivo.',
    ],
    criteriosEvaluacion: [
      'Plantea ideas de negocio a partir de oportunidades y necesidades del mercado conforme con el análisis sectorial.',
      'Caracteriza clientes y competidores de acuerdo con metodologías de ideación y estudio básico de mercado.',
      'Argumenta el valor diferencial de su idea en términos productivos y sociales.',
    ],
    materialesFormacionIds: ['MAT-02', 'MAT-03'],
  },
  {
    rapId: 'RAP-03',
    codigoRap: '240201529-03',
    nombreRap:
      'Estructurar el plan de negocio de acuerdo con las características empresariales y tendencias de mercado',
    semana: 3,
    tiempoHoras: 12,
    guiaAprendizaje: 'Guía de Aprendizaje 5 · Fase Ejecución',
    actividadAprendizaje: {
      codigo: 'GA5-240201529-AA3',
      descripcion:
        'Diseñar los componentes estratégicos, operativos, organizacionales y financieros del plan de negocio (Modelo Canvas, presupuesto, punto de equilibrio y flujo de caja).',
    },
    evidencia: {
      codigo: 'GA5-240201529-AA3-EV01',
      tipo: 'Producto',
      nombre: 'Plan de negocio estructurado (Canvas + proyección financiera básica)',
      descripcion:
        'Documento y hoja de cálculo con los 9 bloques del Modelo de Negocio, estructura de costos fijos y variables, precio de venta, punto de equilibrio y proyección de flujo de caja.',
    },
    instrumentoEvaluacion: {
      codigo: 'IE-GA5-240201529-AA3-EV01',
      tipo: 'Rúbrica de evaluación',
      itemsChecklist: [
        'Desarrolla de forma articulada los 9 bloques del Modelo de Negocio Canvas.',
        'Clasifica correctamente costos fijos, costos variables, inversión inicial y gastos operativos.',
        'Calcula con precisión matemática el margen de contribución y el punto de equilibrio.',
        'Incluye estrategia comercial, canales de atención y requisitos básicos de formalización empresarial.',
      ],
    },
    conocimientosSaber: [
      'Estructura del plan de negocio y Modelo de Negocio Canvas (9 bloques).',
      'Componentes de mercadeo, operación, organización y aspectos legales de formalización en Colombia.',
      'Presupuestos, costos fijos y variables, fijación de precios, punto de equilibrio y flujo de caja.',
    ],
    conocimientosProceso: [
      'Estructurar el modelo de negocio integrando propuesta de valor, canales, recursos y aliados clave.',
      'Elaborar presupuestos de inversión, ingresos y egresos con criterio financiero.',
      'Calcular indicadores básicos de sostenibilidad y punto de equilibrio.',
    ],
    criteriosEvaluacion: [
      'Estructura un perfil de emprendimiento teniendo en cuenta las habilidades y principios de la gestión empresarial.',
      'Integra elementos básicos de investigación de mercado, operación y finanzas de acuerdo con el plan de negocio.',
      'Determina la viabilidad financiera preliminar mediante cálculos consistentes de costos e ingresos.',
    ],
    materialesFormacionIds: ['MAT-03', 'MAT-04'],
  },
  {
    rapId: 'RAP-04',
    codigoRap: '240201529-04',
    nombreRap:
      'Valorar la propuesta de negocio conforme con su estructura y necesidades del sector productivo y social',
    semana: 4,
    tiempoHoras: 12,
    guiaAprendizaje: 'Guía de Aprendizaje 5 · Fase Evaluación',
    actividadAprendizaje: {
      codigo: 'GA5-240201529-AA4',
      descripcion:
        'Evaluar integralmente la viabilidad técnica, comercial, financiera y el impacto social de la propuesta de negocio, proponiendo ajustes y sustentándola en formato Pitch.',
    },
    evidencia: {
      codigo: 'GA5-240201529-AA4-EV01',
      tipo: 'Desempeño',
      nombre: 'Sustentación ejecutiva (Pitch) y matriz de valoración de la propuesta',
      descripcion:
        'Presentación ejecutiva de 3 a 5 minutos junto con la matriz de evaluación de riesgos, indicadores de impacto social/productivo y plan de mejora.',
    },
    instrumentoEvaluacion: {
      codigo: 'IE-GA5-240201529-AA4-EV01',
      tipo: 'Rúbrica de desempeño y producto',
      itemsChecklist: [
        'Valora la coherencia entre el problema detectado, el modelo operativo y los resultados financieros.',
        'Identifica riesgos críticos del negocio y propone medidas realistas de mitigación.',
        'Argumenta el impacto productivo y social de la propuesta con indicadores verificables.',
        'Comunica la propuesta de manera clara, estructurada y persuasiva en el tiempo asignado.',
      ],
    },
    conocimientosSaber: [
      'Criterios de valoración de proyectos: viabilidad comercial, técnica, financiera y sostenibilidad social.',
      'Análisis de riesgos empresariales y planes de contingencia.',
      'Técnicas de comunicación efectiva y estructura de Elevator Pitch para aliados y fondos de financiación.',
    ],
    conocimientosProceso: [
      'Verificar la consistencia de todos los componentes del plan de negocio frente a las necesidades del entorno.',
      'Formular acciones de ajuste y mitigación a partir de pruebas piloto o retroalimentación.',
      'Sustentar la propuesta de negocio ante evaluadores o posibles aliados estratégicos.',
    ],
    criteriosEvaluacion: [
      'Determina grupos focales de mercado y valida la pertinencia de la propuesta según el sector.',
      'Construye propuestas empresariales y de negocio teniendo en cuenta las necesidades del entorno.',
      'Argumenta la viabilidad técnica, financiera y social de su emprendimiento con base en evidencias.',
    ],
    materialesFormacionIds: ['MAT-04', 'MAT-01'],
  },
];

export const WEEKLY_SESSIONS: WeeklySession[] = [
  {
    rapId: 'RAP-01',
    semana: 1,
    titulo: 'Sesión en Línea 1: Despertando la Cultura Emprendedora',
    objetivoSesion:
      'Comprender el alcance de la competencia 240201529 y guiar el desarrollo del RAP 01 a través del origen de Luisito y su matriz DOFA personal.',
    duracionTotalMin: 60,
    fechaSugerida: 'Semana 1 · Encuentro Sincrónico',
    slides: [
      {
        id: 'S1-1',
        numero: 1,
        tipo: 'portada',
        kicker: 'Sesión en Línea · Semana 1 · Competencia 240201529',
        titulo: 'Cultura Emprendedora: De buscar empleo a crear soluciones',
        subtitulo:
          'Técnico Laboral en Servicios y Operaciones Microfinancieras · RAP 01: Integrar elementos de la cultura emprendedora teniendo en cuenta el perfil personal y el contexto de desarrollo social.',
        imagenUrl: '/src/assets/images/luisito_rap1_origen_1795781403076.jpg',
        imagenAlt: 'Luisito estudiando microfinanzas en casa',
        destacado: {
          etiqueta: 'Propósito de hoy',
          contenido: 'Descubrir cómo tu formación en microfinanzas puede convertirse en tu propia empresa o en tu mayor ventaja profesional.',
        },
        notasInstructor:
          'Dé la bienvenida al grupo. Pregunte en el chat: "¿Quiénes entraron al SENA pensando únicamente en conseguir un empleo? ¿Y quiénes han pensado alguna vez en tener su propio negocio?". Presente a Luisito como el hilo conductor de las 4 semanas.',
        duracionMinutos: 8,
        materialAyudaId: 'MAT-01',
      },
      {
        id: 'S1-2',
        numero: 2,
        tipo: 'historia',
        kicker: 'Estudio de Caso · Capítulo 01',
        titulo: 'Conozcamos a Luisito y su dilema en el barrio',
        subtitulo: 'Una historia real que refleja el potencial del aprendiz SENA.',
        imagenUrl: '/src/assets/images/luisito_rap1_origen_1795781403076.jpg',
        imagenAlt: 'Luisito redactando sus metas',
        puntos: [
          {
            titulo: 'Punto de partida',
            detalle: 'Joven de escasos recursos que ingresa al SENA buscando emplearse rápido en una entidad microfinanciera.',
          },
          {
            titulo: 'El descubrimiento',
            detalle: 'Observa que los tenderos de su barrio pierden sus ganancias en préstamos gota a gota por falta de orden financiero.',
          },
          {
            titulo: 'Cambio de enfoque',
            detalle: 'Entiende que el conocimiento técnico que adquiere en el SENA tiene un valor directo para crear su propia empresa.',
          },
        ],
        notasInstructor:
          'Lea brevemente la situación de Luisito y pida a 2 aprendices que cuenten si en su barrio o vereda ocurre algo parecido con los tenderos o trabajadores independientes.',
        duracionMinutos: 12,
        materialAyudaId: 'MAT-01',
      },
      {
        id: 'S1-3',
        numero: 3,
        tipo: 'conceptos',
        kicker: 'Fundamentación · Conocimientos del Saber',
        titulo: '¿Qué es la Cultura Emprendedora y cómo se vive en 3 dimensiones?',
        puntos: [
          {
            titulo: 'Vida Personal',
            detalle: 'Autoconocimiento, manejo de emociones, disciplina, ahorro semilla y resiliencia ante la adversidad.',
          },
          {
            titulo: 'Vida Profesional',
            detalle: 'Convertir competencias técnicas (análisis de crédito, flujo de caja, servicio al cliente) en soluciones de alto valor.',
          },
          {
            titulo: 'Vida Social',
            detalle: 'Emprender con ética para resolver problemas reales de la comunidad y generar inclusión financiera.',
          },
        ],
        destacado: {
          etiqueta: 'Clave SENA',
          contenido: 'Emprender no es solo abrir un local; es una forma proactiva de pensar, gestionar recursos y crear valor sostenible.',
        },
        notasInstructor:
          'Explique la diferencia entre emprendimiento por necesidad y emprendimiento por oportunidad. Enfatice que el SENA busca llevar al aprendiz del segundo enfoque usando conocimiento técnico.',
        duracionMinutos: 15,
        materialAyudaId: 'MAT-01',
      },
      {
        id: 'S1-4',
        numero: 4,
        tipo: 'actividad',
        kicker: 'Aplicación Práctica en Vivo',
        titulo: 'Matriz DOFA Personal de Luisito: Convirtiendo retos en estrategia',
        puntos: [
          {
            titulo: 'Fortalezas (Interno)',
            detalle: 'Formación técnica en microfinanzas, empatía con el barrio, honestidad y dominio básico de hojas de cálculo.',
          },
          {
            titulo: 'Debilidades (Interno)',
            detalle: 'Bajo capital inicial, timidez para cobrar por su trabajo y poca experiencia comercial previa.',
          },
          {
            titulo: 'Oportunidades (Externo)',
            detalle: 'Alta informalidad en tiendas de barrio, programas de apoyo SENA (Fondo Emprender) y necesidad de educación financiera.',
          },
          {
            titulo: 'Amenazas (Externo)',
            detalle: 'Desconfianza inicial de algunos comerciantes y presión de prestamistas informales.',
          },
        ],
        notasInstructor:
          'Abra el laboratorio interactivo del Capítulo 01 dentro de este prototipo y ajuste en vivo las competencias de Luisito junto con los aprendices para mostrar cómo cambia el perfil.',
        duracionMinutos: 15,
        materialAyudaId: 'MAT-01',
      },
      {
        id: 'S1-5',
        numero: 5,
        tipo: 'evidencia',
        kicker: 'Orientación de Evidencia · Guía 5',
        titulo: 'Evidencia Semana 1: Diagnóstico DOFA y Perfil Emprendedor',
        puntos: [
          {
            titulo: 'Evidencia a entregar',
            detalle: 'GA5-240201529-AA1-EV01 — Taller de diagnóstico personal (DOFA) y perfil emprendedor.',
          },
          {
            titulo: 'Instrumento de evaluación',
            detalle: 'Lista de chequeo: claridad en las 4 variables DOFA, vínculo con microfinanzas y plan de acción personal.',
          },
          {
            titulo: 'Material de apoyo recomendado',
            detalle: 'Consulta "Cultura Emprendedora y Proyecto de Vida" en el botón de Ayuda del prototipo.',
          },
        ],
        destacado: {
          etiqueta: 'Recomendación para el aprendiz',
          contenido: 'No copies definiciones genéricas de internet: describe tu situación real y tus metas concretas al finalizar el SENA.',
        },
        notasInstructor:
          'Explique ruta de envío en la plataforma LMS, fecha límite y resuelva dudas puntuales sobre el instrumento de evaluación.',
        duracionMinutos: 10,
        materialAyudaId: 'MAT-01',
      },
    ],
  },
  {
    rapId: 'RAP-02',
    semana: 2,
    titulo: 'Sesión en Línea 2: De la Necesidad del Barrio a la Idea de Negocio',
    objetivoSesion:
      'Guiar la identificación de oportunidades productivas y sociales para caracterizar la idea de negocio y su propuesta de valor (RAP 02).',
    duracionTotalMin: 60,
    fechaSugerida: 'Semana 2 · Encuentro Sincrónico',
    slides: [
      {
        id: 'S2-1',
        numero: 1,
        tipo: 'portada',
        kicker: 'Sesión en Línea · Semana 2 · Competencia 240201529',
        titulo: 'Caracterización de la Idea de Negocio en Contextos Reales',
        subtitulo:
          'RAP 02: Caracterizar la idea de negocio teniendo en cuenta las oportunidades y necesidades del sector productivo y social.',
        imagenUrl: '/src/assets/images/luisito_rap2_tienda_1795781428416.jpg',
        imagenAlt: 'Luisito conversando con una tendera del barrio',
        destacado: {
          etiqueta: 'Regla de oro',
          contenido: 'Un buen negocio no nace de lo que tú quieres vender, sino de un problema real que tus clientes necesitan resolver.',
        },
        notasInstructor:
          'Retome brevemente el DOFA de la semana 1 y pregunte qué problemas económicos observaron los aprendices en sus barrios durante esta semana.',
        duracionMinutos: 8,
        materialAyudaId: 'MAT-02',
      },
      {
        id: 'S2-2',
        numero: 2,
        tipo: 'historia',
        kicker: 'Estudio de Caso · Capítulo 02',
        titulo: 'El recorrido de Luisito: Escuchando a Doña Marta, Don Carlos y Rosa',
        imagenUrl: '/src/assets/images/luisito_rap2_tienda_1795781428416.jpg',
        imagenAlt: 'Revisión del cuaderno de cuentas en tienda de barrio',
        puntos: [
          {
            titulo: 'Dolor #1 — Gota a gota',
            detalle: 'Doña Marta paga $180.000 mensuales en intereses informales porque cree que el banco nunca le prestaría.',
          },
          {
            titulo: 'Dolor #2 — Caja mezclada',
            detalle: 'Don Carlos saca dinero de la registradora para el mercado familiar y al final de mes no sabe si gana o pierde.',
          },
          {
            titulo: 'Dolor #3 — Falta de soportes',
            detalle: 'La señora Rosa vende confecciones al por mayor, pero no lleva registros ordenados para solicitar capital de trabajo.',
          },
        ],
        notasInstructor:
          'Destaque cómo Luisito aplica técnicas de indagación en campo antes de diseñar su servicio. Relacione esto con el perfil del asesor microfinanciero.',
        duracionMinutos: 12,
        materialAyudaId: 'MAT-02',
      },
      {
        id: 'S2-3',
        numero: 3,
        tipo: 'conceptos',
        kicker: 'Metodología · Propuesta de Valor',
        titulo: 'Cómo caracterizar profesionalmente una idea de negocio',
        puntos: [
          {
            titulo: 'Segmento de clientes',
            detalle: 'Microempresarios de barrio (tiendas, panaderías, talleres, vendedores independientes) con ventas diarias en efectivo.',
          },
          {
            titulo: 'Propuesta de valor (MicroImpulso Barrio)',
            detalle: 'Acompañamiento financiero cercano, en lenguaje sencillo y a domicilio, para ordenar cuentas y acceder a microcrédito formal.',
          },
          {
            titulo: 'Factor diferenciador',
            detalle: 'Atención personalizada en el local del cliente, sin tecnicismos intimidantes y con tarifa mensual accesible.',
          },
        ],
        notasInstructor:
          'Muestre la conexión directa entre dolores del cliente y aliviadores de la propuesta de valor. Evite que los aprendices definan "todo el mundo" como su cliente.',
        duracionMinutos: 15,
        materialAyudaId: 'MAT-02',
      },
      {
        id: 'S2-4',
        numero: 4,
        tipo: 'actividad',
        kicker: 'Laboratorio de Ideación',
        titulo: 'Priorizando oportunidades con el Radar de Necesidades',
        puntos: [
          {
            titulo: 'Urgencia del problema',
            detalle: '¿El cliente pierde dinero o tranquilidad hoy mismo si no lo resuelve?',
          },
          {
            titulo: 'Capacidad técnica del emprendedor',
            detalle: '¿Cuento con la formación del SENA para ofrecer una solución confiable y ética?',
          },
          {
            titulo: 'Disposición de pago y sostenibilidad',
            detalle: '¿El ahorro o beneficio que genera el servicio supera ampliamente el valor de la tarifa?',
          },
        ],
        notasInstructor:
          'Muestre el Laboratorio del Capítulo 02 en la aplicación y compare los 3 perfiles de clientes del barrio con los aprendices.',
        duracionMinutos: 15,
        materialAyudaId: 'MAT-02',
      },
      {
        id: 'S2-5',
        numero: 5,
        tipo: 'evidencia',
        kicker: 'Orientación de Evidencia · Guía 5',
        titulo: 'Evidencia Semana 2: Caracterización de la Idea de Negocio',
        puntos: [
          {
            titulo: 'Evidencia a entregar',
            detalle: 'GA5-240201529-AA2-EV01 — Documento de caracterización de la idea de negocio y propuesta de valor.',
          },
          {
            titulo: 'Elementos obligatorios',
            detalle: 'Problema detectado, cliente objetivo, descripción del producto/servicio, competencia local y valor diferencial.',
          },
          {
            titulo: 'Criterio de evaluación clave',
            detalle: 'Pertinencia frente a necesidades reales del sector productivo y social.',
          },
        ],
        notasInstructor:
          'Recuerde a los aprendices que pueden usar la plantilla práctica disponible en el Material de Formación MAT-02.',
        duracionMinutos: 10,
        materialAyudaId: 'MAT-02',
      },
    ],
  },
  {
    rapId: 'RAP-03',
    semana: 3,
    titulo: 'Sesión en Línea 3: Estructurando el Plan de Negocio y sus Finanzas',
    objetivoSesion:
      'Construir el Modelo Canvas y dominar los cálculos financieros clave (costos, precio, punto de equilibrio y flujo de caja) del RAP 03.',
    duracionTotalMin: 60,
    fechaSugerida: 'Semana 3 · Encuentro Sincrónico',
    slides: [
      {
        id: 'S3-1',
        numero: 1,
        tipo: 'portada',
        kicker: 'Sesión en Línea · Semana 3 · Competencia 240201529',
        titulo: 'Plan de Negocio: Estrategia, Operación y Punto de Equilibrio',
        subtitulo:
          'RAP 03: Estructurar el plan de negocio de acuerdo con las características empresariales y tendencias de mercado.',
        imagenUrl: '/src/assets/images/luisito_rap3_negocio_1795781428670.jpg',
        imagenAlt: 'Luisito trabajando en su lienzo Canvas y cálculos financieros',
        destacado: {
          etiqueta: 'Mentalidad técnica',
          contenido: 'Lo que no se presupuesta ni se mide, se convierte en gasto invisible. Aquí brillan tus conocimientos microfinancieros.',
        },
        notasInstructor:
          'Esta es la sesión más técnica y potente para estudiantes de microfinanzas. Conecte los cálculos del plan de negocio con el análisis de capacidad de pago que ya estudian en otras competencias.',
        duracionMinutos: 8,
        materialAyudaId: 'MAT-03',
      },
      {
        id: 'S3-2',
        numero: 2,
        tipo: 'conceptos',
        kicker: 'Arquitectura Empresarial · Modelo Canvas',
        titulo: 'Los 4 pilares que sostienen a MicroImpulso Barrio',
        puntos: [
          {
            titulo: 'Oferta y Clientes',
            detalle: 'Suscripción mensual de ordenamiento financiero y preparación de carpeta crediticia para microempresarios de barrio.',
          },
          {
            titulo: 'Operación liviana',
            detalle: 'Visitas presenciales semanales + plantillas digitales + soporte por WhatsApp sin pagar arriendo de oficina al inicio.',
          },
          {
            titulo: 'Alianzas clave',
            detalle: 'Cooperativas de ahorro, bancos microfinancieros, juntas de acción comunal y Centro de Desarrollo Empresarial SENA.',
          },
          {
            titulo: 'Estructura de ingresos',
            detalle: 'Plan mensual ($85.000 COP) + talleres grupales + diagnósticos puntuales de crédito.',
          },
        ],
        notasInstructor:
          'Explique cómo un modelo liviano reduce la barrera de entrada para un joven de escasos recursos: no se necesitan millones para empezar a facturar servicios profesionales.',
        duracionMinutos: 14,
        materialAyudaId: 'MAT-03',
      },
      {
        id: 'S3-3',
        numero: 3,
        tipo: 'actividad',
        kicker: 'Simulación Financiera en Vivo',
        titulo: 'Calculando el Punto de Equilibrio de Luisito',
        puntos: [
          {
            titulo: 'Costos Fijos Mensuales (CF)',
            detalle: '$680.000 COP (plan de datos, transporte, papelería base, ahorro formalización y fondo imprevistos).',
          },
          {
            titulo: 'Precio de Venta (PV) y Costo Variable (CV)',
            detalle: 'Tarifa mensual: $85.000 COP · Costo variable por cliente (libretas, impresiones, traslados): $17.000 COP.',
          },
          {
            titulo: 'Fórmula de Punto de Equilibrio',
            detalle: 'PE = CF / (PV - CV) = $680.000 / $68.000 = 10 clientes mensuales para no ganar ni perder.',
          },
        ],
        destacado: {
          etiqueta: 'Escenario objetivo de Luisito',
          contenido: 'Con 25 clientes activos al mes, la utilidad operativa neta supera $1.020.000 COP adicionales a su base operativa, creciendo de forma sostenible.',
        },
        notasInstructor:
          'Cambie a la vista "Estudio de Caso -> Capítulo 03" para manipular en vivo los deslizadores del Simulador de Punto de Equilibrio junto con los aprendices.',
        duracionMinutos: 18,
        materialAyudaId: 'MAT-03',
      },
      {
        id: 'S3-4',
        numero: 4,
        tipo: 'conceptos',
        kicker: 'Formalización Progresiva · Colombia',
        titulo: 'Hoja de ruta legal y tributaria para empezar con orden',
        puntos: [
          {
            titulo: 'Paso 1: Validación y RUT',
            detalle: 'Inscripción gratuita en el Registro Único Tributario (DIAN) como persona natural prestadora de servicios.',
          },
          {
            titulo: 'Paso 2: Registro Mercantil y Marca',
            detalle: 'Matrícula en Cámara de Comercio cuando la operación sea constante, beneficiándose de tarifas para microempresas.',
          },
          {
            titulo: 'Paso 3: Separación Bancaria',
            detalle: 'Cuenta o billetera digital exclusiva para el negocio (ej. cuenta de ahorros simplificada) para construir historial crediticio.',
          },
        ],
        notasInstructor:
          'Aclare mitos frecuentes sobre impuestos: iniciar ordenado no significa pagar impuestos impagables; al contrario, abre puertas a contratos y convocatorias públicas.',
        duracionMinutos: 10,
        materialAyudaId: 'MAT-03',
      },
      {
        id: 'S3-5',
        numero: 5,
        tipo: 'evidencia',
        kicker: 'Orientación de Evidencia · Guía 5',
        titulo: 'Evidencia Semana 3: Plan de Negocio y Proyección Financiera',
        puntos: [
          {
            titulo: 'Evidencia a entregar',
            detalle: 'GA5-240201529-AA3-EV01 — Modelo Canvas completo y hoja de costos, punto de equilibrio y flujo de caja.',
          },
          {
            titulo: 'Verificación clave',
            detalle: 'Coherencia entre las actividades clave del Canvas y los costos presupuestados en el Excel.',
          },
          {
            titulo: 'Material de apoyo',
            detalle: 'Abre MAT-03 para revisar paso a paso las fórmulas y el ejemplo resuelto de Luisito.',
          },
        ],
        notasInstructor:
          'Verifique que todos los aprendices comprendan cómo distinguir costo fijo de costo variable antes de cerrar la sesión.',
        duracionMinutos: 10,
        materialAyudaId: 'MAT-03',
      },
    ],
  },
  {
    rapId: 'RAP-04',
    semana: 4,
    titulo: 'Sesión en Línea 4: Valoración de la Propuesta y Sustentación (Pitch)',
    objetivoSesion:
      'Evaluar la viabilidad integral de la propuesta de negocio frente al sector productivo y social, y preparar la sustentación final del RAP 04.',
    duracionTotalMin: 60,
    fechaSugerida: 'Semana 4 · Encuentro Sincrónico de Cierre',
    slides: [
      {
        id: 'S4-1',
        numero: 1,
        tipo: 'portada',
        kicker: 'Sesión en Línea · Semana 4 · Competencia 240201529',
        titulo: 'Valorar, Ajustar y Sustentar una Propuesta con Impacto Real',
        subtitulo:
          'RAP 04: Valorar la propuesta de negocio conforme con su estructura y necesidades del sector productivo y social.',
        imagenUrl: '/src/assets/images/luisito_rap4_impacto_1795781405107.jpg',
        imagenAlt: 'Luisito liderando taller de educación financiera comunitaria',
        destacado: {
          etiqueta: 'Cierre de competencia',
          contenido: 'Un plan de negocio cobra vida cuando se prueba con clientes reales, se evalúa con rigor y se comunica con convicción.',
        },
        notasInstructor:
          'Felicite al grupo por llegar a la semana final de la competencia. Recuerde todo el recorrido de Luisito desde su cuarto de estudio hasta liderar talleres comunitarios.',
        duracionMinutos: 8,
        materialAyudaId: 'MAT-04',
      },
      {
        id: 'S4-2',
        numero: 2,
        tipo: 'historia',
        kicker: 'Estudio de Caso · Capítulo 04',
        titulo: 'El piloto real de Luisito: Qué funcionó y qué debió corregir',
        imagenUrl: '/src/assets/images/luisito_rap4_impacto_1795781405107.jpg',
        imagenAlt: 'Taller piloto con emprendedores del barrio',
        puntos: [
          {
            titulo: 'Hallazgo positivo',
            detalle: 'Los 3 microempresarios redujeron fugas de caja en un 18% durante las dos semanas del piloto.',
          },
          {
            titulo: 'Riesgo detectado #1',
            detalle: 'Cobrar $85.000 en un solo pago a fin de mes resultaba pesado; Luisito lo dividió en 2 cuotas quincenales de $42.500.',
          },
          {
            titulo: 'Riesgo detectado #2',
            detalle: 'Varios clientes olvidaban anotar gastos menores; implementó una nota de voz diaria de 1 minuto por WhatsApp.',
          },
        ],
        notasInstructor:
          'Muestre que detectar fallas en un piloto no es fracasar: es exactamente el propósito del RAP 04 (valorar y ajustar).',
        duracionMinutos: 14,
        materialAyudaId: 'MAT-04',
      },
      {
        id: 'S4-3',
        numero: 3,
        tipo: 'conceptos',
        kicker: 'Criterios de Evaluación Integral',
        titulo: 'Las 4 lentes para valorar la viabilidad de tu emprendimiento',
        puntos: [
          {
            titulo: 'Viabilidad de Mercado',
            detalle: 'Existe demanda real comprobada y clientes dispuestos a pagar por la solución.',
          },
          {
            titulo: 'Viabilidad Técnica y Operativa',
            detalle: 'El equipo cuenta con las competencias y herramientas para prestar el servicio con calidad.',
          },
          {
            titulo: 'Viabilidad Financiera',
            detalle: 'El punto de equilibrio es alcanzable y el flujo de caja permite sostener y hacer crecer el negocio.',
          },
          {
            titulo: 'Impacto Social y Productivo',
            detalle: 'Aporta bienestar verificable al barrio, fomenta formalidad y respeta principios éticos.',
          },
        ],
        notasInstructor:
          'Abra la Mesa de Valoración interactiva del Capítulo 04 en el prototipo para evaluar en grupo la propuesta de Luisito con la rúbrica.',
        duracionMinutos: 15,
        materialAyudaId: 'MAT-04',
      },
      {
        id: 'S4-4',
        numero: 4,
        tipo: 'actividad',
        kicker: 'Comunicación Ejecutiva · Estructura de Pitch',
        titulo: 'Guion de 3 minutos para sustentar tu propuesta de negocio',
        puntos: [
          {
            titulo: 'Minuto 0:00 – 0:45 · Problema y Rostro Real',
            detalle: 'Presenta el dolor concreto del sector (ej. cuánto pierden los tenderos en créditos informales).',
          },
          {
            titulo: 'Minuto 0:45 – 1:45 · Solución y Modelo de Negocio',
            detalle: 'Explica qué ofreces, cómo funciona y qué te diferencia de la competencia.',
          },
          {
            titulo: 'Minuto 1:45 – 2:30 · Cifras Clave y Viabilidad',
            detalle: 'Muestra tarifa, costos fijos, punto de equilibrio y proyección de clientes.',
          },
          {
            titulo: 'Minuto 2:30 – 3:00 · Impacto Social y Cierre',
            detalle: 'Concluye con el beneficio comunitario y el llamado a la acción para aliados o Fondo Emprender.',
          },
        ],
        notasInstructor:
          'Invite a un aprendiz voluntario a ensayar 60 segundos de su propio pitch y brinde retroalimentación constructiva.',
        duracionMinutos: 13,
        materialAyudaId: 'MAT-04',
      },
      {
        id: 'S4-5',
        numero: 5,
        tipo: 'evidencia',
        kicker: 'Cierre de Competencia 240201529 · Guía 5',
        titulo: 'Evidencia Final: Sustentación Pitch y Matriz de Valoración',
        puntos: [
          {
            titulo: 'Evidencia a entregar',
            detalle: 'GA5-240201529-AA4-EV01 — Video/sustentación Pitch (3–5 min) + matriz de valoración y riesgos.',
          },
          {
            titulo: 'Aplicación post-SENA',
            detalle: 'Este paquete completo sirve como insumo inicial para asesoría en los Centros de Desarrollo Empresarial SENA y convocatorias Fondo Emprender.',
          },
          {
            titulo: 'Mensaje final de Luisito',
            detalle: 'Tu título técnico te prepara para trabajar en el sector microfinanciero o para crear la empresa que tu comunidad necesita.',
          },
        ],
        notasInstructor:
          'Confirme fechas de entrega y recuperación de evidencias pendientes de las 4 semanas. Agradezca la participación del grupo.',
        duracionMinutos: 10,
        materialAyudaId: 'MAT-04',
      },
    ],
  },
];

export const STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: 'MAT-01',
    codigo: 'MF-240201529-01',
    rapIds: ['RAP-01', 'RAP-04'],
    titulo: 'Cultura Emprendedora, Perfil Personal y Proyecto de Vida',
    subtitulo: 'Componente formativo base para integrar el ser emprendedor con el entorno social y productivo',
    unidadGuia: 'Guía de Aprendizaje 5 · Unidad 1',
    tiempoLecturaMin: 12,
    resumen:
      'Explora los fundamentos de la mentalidad emprendedora, las competencias comportamentales del emprendedor (iniciativa, resiliencia, liderazgo, ética) y el uso de la matriz DOFA personal para transformar conocimientos técnicos en proyectos de vida sostenibles.',
    secciones: [
      {
        titulo: '1. ¿Qué significa emprender desde la formación técnica?',
        contenido:
          'Emprender no se limita a crear una gran compañía con alto capital. Significa identificar problemas reales en el entorno y movilizar capacidades personales, conocimientos técnicos y redes de apoyo para crear valor económico y social. En el sector microfinanciero, el aprendiz puede aplicar esta cultura como emprendedor independiente o como intraemprendedor innovador dentro de una entidad.',
        ejemploLuisito:
          'Luisito pasa de verse únicamente como aspirante a un cargo operativo a reconocerse como un técnico capaz de diseñar asesorías accesibles para los comercios de su barrio.',
      },
      {
        titulo: '2. Diagnóstico DOFA Personal aplicado al emprendimiento',
        contenido:
          'La matriz DOFA analiza dos dimensiones internas (Fortalezas y Debilidades sobre las cuales tienes control directo) y dos dimensiones externas (Oportunidades y Amenazas presentes en el mercado y la comunidad). Su objetivo no es solo describirse, sino cruzar variables para crear estrategias de acción.',
        ejemploLuisito:
          'Al cruzar su Fortaleza (conocimiento en cálculo de capacidad de pago) con una Oportunidad (tenderos sin registros para crédito formal), define el núcleo de su futuro servicio.',
      },
      {
        titulo: '3. Competencias emprendedoras clave en microfinanzas',
        contenido:
          'La confianza es el activo más valioso en cualquier servicio financiero. Por ello, las competencias técnicas deben acompañarse de integridad ética, escucha activa, disciplina presupuestal, persistencia y comunicación clara libre de jerga excluyente.',
        ejemploLuisito:
          'Luisito fija reglas claras de confidencialidad con cada tendero y cumple puntualmente las visitas acordadas, construyendo reputación desde el primer día.',
      },
    ],
    glosario: [
      {
        termino: 'Cultura Emprendedora',
        definicion: 'Conjunto de valores, actitudes y prácticas orientadas a identificar oportunidades, asumir riesgos calculados y crear soluciones sostenibles.',
      },
      {
        termino: 'Intraemprendimiento',
        definicion: 'Capacidad de proponer y liderar proyectos innovadores dentro de una empresa u organización existente.',
      },
      {
        termino: 'Resiliencia Empresarial',
        definicion: 'Habilidad para adaptarse a contratiempos del mercado, aprender de los errores y mantener el rumbo del proyecto.',
      },
    ],
    plantillaPractica: {
      titulo: 'Guía rápida para tu evidencia GA5-240201529-AA1-EV01',
      pasos: [
        'Lista al menos 4 fortalezas técnicas y personales adquiridas en tu vida y en el SENA.',
        'Reconoce 3 debilidades honestas y define una acción concreta para mejorar cada una en 90 días.',
        'Observa tu barrio o municipio e identifica 3 oportunidades relacionadas con finanzas, ahorro o microempresas.',
        'Redacta tu propósito emprendedor en tres dimensiones: personal, profesional y social.',
      ],
    },
  },
  {
    id: 'MAT-02',
    codigo: 'MF-240201529-02',
    rapIds: ['RAP-02', 'RAP-01'],
    titulo: 'Ideación, Análisis del Entorno y Propuesta de Valor',
    subtitulo: 'Herramientas prácticas para detectar oportunidades reales y caracterizar tu idea de negocio',
    unidadGuia: 'Guía de Aprendizaje 5 · Unidad 2',
    tiempoLecturaMin: 15,
    resumen:
      'Presenta metodologías para observar el sector productivo y social, entrevistar potenciales clientes, segmentar el mercado y construir una propuesta de valor que alivie dolores concretos del microempresario.',
    secciones: [
      {
        titulo: '1. Del problema cotidiano a la oportunidad de negocio',
        contenido:
          'Toda oportunidad sólida parte de un problema frecuente, costoso o frustrante para un grupo identificable de personas. Antes de definir precios o logotipos, el emprendedor debe salir a conversar con potenciales usuarios para validar que el problema realmente existe y cómo lo están resolviendo hoy.',
        ejemploLuisito:
          'En lugar de suponer qué necesitaban los vecinos, Luisito entrevistó a 15 comerciantes locales y confirmó que 11 de ellos pagaban intereses informales por falta de registros básicos.',
      },
      {
        titulo: '2. Lienzo de la Propuesta de Valor',
        contenido:
          'Conecta dos mitades: el Perfil del Cliente (sus tareas diarias, dolores y alegrías esperadas) y el Mapa de Valor (los servicios que ofreces, cómo alivian esos dolores y qué beneficios concretos generan). Cuando ambas mitades encajan con precisión, aparece el ajuste problema-solución.',
        ejemploLuisito:
          'Dolor de Doña Marta: miedo a los trámites bancarios y desorden en las cuentas fiadas. Aliviador de MicroImpulso Barrio: libreta simplificada + acompañamiento presencial para organizar su carpeta de microcrédito.',
      },
      {
        titulo: '3. Análisis de alternativas y diferenciación',
        contenido:
          'Incluso cuando no existe un negocio idéntico en el barrio, siempre existe competencia indirecta (ej. hacerlo mal por cuenta propia, pedir prestado al gota a gota o contratar un contador costoso). Tu diferenciador explica por qué el cliente te elegirá a ti.',
        ejemploLuisito:
          'Frente a contadores tradicionales que cobran tarifas altas y usan términos complejos, Luisito ofrece visitas semanales de 30 minutos en la tienda y reportes visuales fáciles de entender.',
      },
    ],
    glosario: [
      {
        termino: 'Segmento de Clientes',
        definicion: 'Grupo específico de personas o negocios con características, necesidades y capacidad de pago similares a quienes se dirige la oferta.',
      },
      {
        termino: 'Propuesta de Valor',
        definicion: 'Conjunto de beneficios concretos que explican por qué un cliente prefiere un servicio frente a otras opciones.',
      },
      {
        termino: 'Inclusión Financiera',
        definicion: 'Acceso y uso responsable de servicios financieros formales (ahorro, crédito, pagos) por parte de poblaciones tradicionalmente excluidas.',
      },
    ],
    plantillaPractica: {
      titulo: 'Guía rápida para tu evidencia GA5-240201529-AA2-EV01',
      pasos: [
        'Describe en un párrafo el problema específico que observaste en tu entorno productivo o social.',
        'Define tu cliente ideal: actividad económica, ubicación, edad aproximada y principal dolor financiero.',
        'Redacta tu propuesta de valor usando la fórmula: "Ayudamos a [cliente] a resolver [problema] mediante [servicio] para lograr [beneficio]".',
        'Compara tu idea con al menos 2 alternativas actuales y destaca tu ventaja diferencial.',
      ],
    },
  },
  {
    id: 'MAT-03',
    codigo: 'MF-240201529-03',
    rapIds: ['RAP-03', 'RAP-02'],
    titulo: 'Estructuración del Plan de Negocio y Finanzas Básicas',
    subtitulo: 'Modelo Canvas, estructura de costos, fijación de precios, punto de equilibrio y flujo de caja',
    unidadGuia: 'Guía de Aprendizaje 5 · Unidad 3',
    tiempoLecturaMin: 18,
    resumen:
      'Integra la arquitectura del Modelo de Negocio Canvas con los cálculos financieros indispensables para demostrar la viabilidad operativa de un microemprendimiento en Colombia.',
    secciones: [
      {
        titulo: '1. Modelo de Negocio Canvas en 9 bloques',
        contenido:
          'Permite visualizar en una sola página toda la lógica de la empresa: (1) Segmentos de clientes, (2) Propuesta de valor, (3) Canales, (4) Relación con clientes, (5) Fuentes de ingresos, (6) Recursos clave, (7) Actividades clave, (8) Socios clave y (9) Estructura de costos.',
        ejemploLuisito:
          'Luisito evita endeudarse en arriendo de oficina (bloque 9) operando con visitas programadas en los comercios y alianzas con la Junta de Acción Comunal (bloque 8).',
      },
      {
        titulo: '2. Costos Fijos, Costos Variables y Punto de Equilibrio',
        contenido:
          'Los costos fijos se pagan cada mes sin importar cuántos clientes atiendas (ej. internet, transporte base, salario mínimo asignado o mantenimiento). Los costos variables crecen con cada cliente atendido (ej. papelería personalizada, impresiones, traslados específicos). El Punto de Equilibrio indica cuántas unidades o clientes necesitas al mes para cubrir exactamente todos tus costos: PE = Costos Fijos / (Precio de Venta - Costo Variable Unitario).',
        ejemploLuisito:
          'Con $680.000 de costos fijos, tarifa de $85.000 y costo variable de $17.000 por cliente, el margen de contribución es $68.000; por tanto, necesita exactamente 10 clientes mensuales para llegar a punto de equilibrio.',
      },
      {
        titulo: '3. Flujo de Caja y Formalización Progresiva',
        contenido:
          'El flujo de caja registra las entradas y salidas reales de efectivo cada mes, permitiendo anticipar meses de menor venta y evitar iliquidez. En paralelo, iniciar con RUT, contabilidad separada y posterior matrícula mercantil habilita el acceso a crédito formal y programas del SENA.',
        ejemploLuisito:
          'Luisito proyecta crecer de 8 clientes en el mes 1 a 25 clientes en el mes 6, reservando un 10% mensual para fondo de contingencia y formalización.',
      },
    ],
    glosario: [
      {
        termino: 'Margen de Contribución',
        definicion: 'Diferencia entre el precio de venta de un servicio y su costo variable unitario; es lo que aporta cada cliente para cubrir costos fijos y generar utilidad.',
      },
      {
        termino: 'Punto de Equilibrio',
        definicion: 'Nivel mínimo de ventas (en clientes o pesos) donde los ingresos totales igualan a los costos totales (utilidad igual a cero).',
      },
      {
        termino: 'Flujo de Caja',
        definicion: 'Reporte que muestra el dinero que efectivamente entra y sale del negocio en un periodo determinado.',
      },
    ],
    plantillaPractica: {
      titulo: 'Guía rápida para tu evidencia GA5-240201529-AA3-EV01',
      pasos: [
        'Completa los 9 bloques del Modelo Canvas asegurando coherencia entre canales, operación y costos.',
        'Elabora la tabla de costos fijos mensuales y costos variables por unidad o cliente.',
        'Calcula tu punto de equilibrio en unidades y en pesos utilizando el simulador del Capítulo 03.',
        'Proyecta un escenario realista de ingresos y egresos para los primeros 6 meses.',
      ],
    },
  },
  {
    id: 'MAT-04',
    codigo: 'MF-240201529-04',
    rapIds: ['RAP-04', 'RAP-03'],
    titulo: 'Valoración de Propuestas, Gestión de Riesgos y Elevator Pitch',
    subtitulo: 'Criterios de viabilidad técnica, financiera y social para sustentar y perfeccionar tu negocio',
    unidadGuia: 'Guía de Aprendizaje 5 · Unidad 4',
    tiempoLecturaMin: 14,
    resumen:
      'Brinda las herramientas para someter la propuesta de negocio a una evaluación integral (mercado, finanzas, operación, riesgos e impacto social) y comunicarla eficazmente en una sustentación ejecutiva.',
    secciones: [
      {
        titulo: '1. Validación temprana mediante prueba piloto',
        contenido:
          'Antes de invertir todo el capital o comprometerse a gran escala, una prueba piloto controlada con 3 a 5 clientes reales revela fricciones de precios, cobro o entrega del servicio que nunca aparecen en el papel.',
        ejemploLuisito:
          'Gracias al piloto de dos semanas, Luisito descubrió que cobrar quincenalmente duplicaba la puntualidad de pago de los tenderos frente al cobro mensual.',
      },
      {
        titulo: '2. Matriz de Riesgos y Plan de Mitigación',
        contenido:
          'Todo emprendimiento enfrenta riesgos comerciales (baja demanda), operativos (incumplimiento de tiempos), financieros (cartera vencida) o del entorno. Valorar la propuesta significa identificar los 3 o 4 riesgos críticos y definir acciones preventivas antes de que ocurran.',
        ejemploLuisito:
          'Ante el riesgo de que los clientes abandonen el registro diario de ventas, creó una rutina guiada de 1 minuto por nota de voz al cierre del día.',
      },
      {
        titulo: '3. Estructura ganadora del Elevator Pitch',
        contenido:
          'Un pitch efectivo dura entre 3 y 5 minutos y responde con orden cinco preguntas: (1) ¿Qué problema duele y a quién?, (2) ¿Cuál es tu solución concreta?, (3) ¿Cómo gana dinero y cuál es su punto de equilibrio?, (4) ¿Qué impacto social y productivo genera?, y (5) ¿Cuál es el siguiente paso o apoyo que solicitas?',
        ejemploLuisito:
          'Luisito abre su sustentación con una cifra impactante del barrio (lo que paga una tienda promedio al gota a gota en un año) y cierra mostrando el ahorro comprobado en su piloto.',
      },
    ],
    glosario: [
      {
        termino: 'Prueba Piloto',
        definicion: 'Implementación a pequeña escala de un producto o servicio para validar hipótesis y realizar ajustes con bajo riesgo.',
      },
      {
        termino: 'Viabilidad Integral',
        definicion: 'Confirmación simultánea de que un proyecto tiene demanda real, es operable, es rentable y genera impacto positivo.',
      },
      {
        termino: 'Elevator Pitch',
        definicion: 'Presentación breve, estructurada y persuasiva de una propuesta de negocio dirigida a evaluadores, aliados o inversionistas.',
      },
    ],
    plantillaPractica: {
      titulo: 'Guía rápida para tu evidencia GA5-240201529-AA4-EV01',
      pasos: [
        'Aplica la Mesa de Valoración (Capítulo 04) a tu propia propuesta e identifica los criterios por debajo de 4/5.',
        'Redacta al menos 3 riesgos clave de tu negocio con su acción preventiva concreta.',
        'Prepara 4 diapositivas limpias (Problema, Solución/Canvas, Finanzas, Impacto) y ensaya tu pitch con cronómetro.',
        'Verifica cada ítem del instrumento de evaluación antes de cargar tu evidencia final.',
      ],
    },
  },
];
