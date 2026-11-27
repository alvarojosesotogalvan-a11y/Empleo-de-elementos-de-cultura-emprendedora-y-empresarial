export type RapId = 'RAP-01' | 'RAP-02' | 'RAP-03' | 'RAP-04';

export type LifeDimension = 'personal' | 'profesional' | 'social';

export type AppSection = 'caso' | 'sesiones' | 'planeacion' | 'materiales';

export interface DimensionApplication {
  dimension: LifeDimension;
  titulo: string;
  subtitulo: string;
  situacionReal: string;
  comoLoUsaLuisito: string;
  beneficioConcreto: string;
}

export interface PedagogicalUnit {
  rapId: RapId;
  codigoRap: string;
  nombreRap: string;
  semana: number;
  tiempoHoras: number;
  guiaAprendizaje: string;
  actividadAprendizaje: {
    codigo: string;
    descripcion: string;
  };
  evidencia: {
    codigo: string;
    tipo: 'Conocimiento' | 'Desempeño' | 'Producto';
    nombre: string;
    descripcion: string;
  };
  instrumentoEvaluacion: {
    codigo: string;
    tipo: string;
    itemsChecklist: string[];
  };
  conocimientosSaber: string[];
  conocimientosProceso: string[];
  criteriosEvaluacion: string[];
  materialesFormacionIds: string[];
}

export interface LuisitoChapter {
  rapId: RapId;
  numero: string;
  tituloCorto: string;
  tituloHistoria: string;
  subtituloEscena: string;
  imagenUrl: string;
  imagenAlt: string;
  pieDeFoto: string;
  contextoHistoria: string;
  dilemaClave: string;
  puntoDeGiroSena: string;
  aplicacionesVidaReal: Record<LifeDimension, DimensionApplication>;
  materialesClaveIds: string[];
  preguntaReflexion: string;
}

export interface SlideBullet {
  titulo: string;
  detalle: string;
}

export interface SessionSlide {
  id: string;
  numero: number;
  tipo: 'portada' | 'historia' | 'conceptos' | 'actividad' | 'evidencia';
  kicker: string;
  titulo: string;
  subtitulo?: string;
  imagenUrl?: string;
  imagenAlt?: string;
  puntos?: SlideBullet[];
  destacado?: {
    etiqueta: string;
    contenido: string;
  };
  notasInstructor: string;
  duracionMinutos: number;
  materialAyudaId?: string;
}

export interface WeeklySession {
  rapId: RapId;
  semana: number;
  titulo: string;
  objetivoSesion: string;
  duracionTotalMin: number;
  fechaSugerida: string;
  slides: SessionSlide[];
}

export interface StudyMaterialSection {
  titulo: string;
  contenido: string;
  ejemploLuisito: string;
}

export interface StudyMaterial {
  id: string;
  codigo: string;
  rapIds: RapId[];
  titulo: string;
  subtitulo: string;
  unidadGuia: string;
  tiempoLecturaMin: number;
  resumen: string;
  secciones: StudyMaterialSection[];
  glosario: { termino: string; definicion: string }[];
  plantillaPractica: {
    titulo: string;
    pasos: string[];
  };
}

export interface ProgramMeta {
  programa: string;
  nivel: string;
  competenciaCodigo: string;
  competenciaNombre: string;
  duracionTotalHoras: number;
  guiaReferencia: string;
  nombreEmprendimiento: string;
  estadoSincronizacion: string;
}
