export type Competencia = 'oral' | 'escritura' | 'lectura';

export interface Estudiante {
  id: string;
  nombre: string;
  idAvatar: string;
  rendimiento: {
    [key in Competencia]: number;
  };
  tareas: {
    id: string;
    titulo: string;
    fechaVencimiento: string;
    completada: boolean;
  }[];
  logros: {
    id: string;
    titulo: string;
    fecha: string;
  }[];
  tiempoEstudio: { fecha: string; horas: number }[];
  debilidades: string;
  estiloAprendizaje: string;
  datosHistoricos: string;
  calificacionesActuales: string;
}

export const todosLosEstudiantes: Estudiante[] = [
  {
    id: 'student-1',
    nombre: 'Alex Doe',
    idAvatar: 'student-alex-doe',
    rendimiento: {
      oral: 17,
      escritura: 14,
      lectura: 18,
    },
    tareas: [
      { id: 't1', titulo: 'Ensayo sobre "The Great Gatsby"', fechaVencimiento: '3 días', completada: false },
      { id: 't2', titulo: 'Presentación oral: Mi poeta favorito', fechaVencimiento: '5 días', completada: false },
      { id: 't3', titulo: 'Leer capítulo 5 de "To Kill a Mockingbird"', fechaVencimiento: '1 día', completada: true },
      { id: 't4', titulo: 'Completar ejercicios de gramática', fechaVencimiento: 'mañana', completada: false },
    ],
    logros: [
      { id: 'a1', titulo: 'Puntuación perfecta en el quiz de vocabulario', fecha: 'hace 2 días' },
      { id: 'a2', titulo: 'Líder del grupo en debate', fecha: 'la semana pasada' },
    ],
    tiempoEstudio: [
      { fecha: 'Lun', horas: 2 },
      { fecha: 'Mar', horas: 3 },
      { fecha: 'Mié', horas: 1.5 },
      { fecha: 'Jue', horas: 4 },
      { fecha: 'Vie', horas: 2.5 },
      { fecha: 'Sáb', horas: 5 },
      { fecha: 'Dom', horas: 1 },
    ],
    debilidades: 'Dificultad con los tiempos verbales complejos y la fluidez en la conversación.',
    estiloAprendizaje: 'Visual y kinestésico',
    datosHistoricos: JSON.stringify([
      { "fecha": "2024-01-15", "oral": 14, "escritura": 13, "lectura": 16 },
      { "fecha": "2024-02-15", "oral": 15, "escritura": 14, "lectura": 17 },
      { "fecha": "2024-03-15", "oral": 16, "escritura": 14, "lectura": 18 },
    ]),
    calificacionesActuales: JSON.stringify([
      { "materia": "Matemáticas", "calificacion": "B" },
      { "materia": "Historia", "calificacion": "A" },
      { "materia": "Ciencia", "calificacion": "B+" }
    ])
  },
  { 
    id: 'student-2', 
    nombre: 'Brenda M.', 
    idAvatar: 'student-brenda-m', 
    rendimiento: { oral: 18, escritura: 18, lectura: 19 }, 
    tareas: [],
    logros: [],
    tiempoEstudio: [],
    debilidades: 'Vocabulario limitado en temas académicos.', 
    estiloAprendizaje: 'Auditivo',
    datosHistoricos: JSON.stringify([
      { "fecha": "2024-01-15", "oral": 16, "escritura": 16, "lectura": 18 },
      { "fecha": "2024-02-15", "oral": 17, "escritura": 17, "lectura": 18 },
      { "fecha": "2024-03-15", "oral": 18, "escritura": 17, "lectura": 18 },
    ]),
    calificacionesActuales: JSON.stringify([
      { "materia": "Matemáticas", "calificacion": "A" },
      { "materia": "Historia", "calificacion": "A" },
      { "materia": "Ciencia", "calificacion": "A-" }
    ])
  },
  { 
    id: 'student-3', 
    nombre: 'Carlos R.', 
    idAvatar: 'student-carlos-r',
    rendimiento: { oral: 13, escritura: 14, lectura: 14 }, 
    tareas: [],
    logros: [],
    tiempoEstudio: [],
    debilidades: 'Problemas con la estructura de las oraciones y la gramática.', 
    estiloAprendizaje: 'Lector/escritor',
    datosHistoricos: JSON.stringify([
      { "fecha": "2024-01-15", "oral": 12, "escritura": 12, "lectura": 13 },
      { "fecha": "2024-02-15", "oral": 12, "escritura": 13, "lectura": 14 },
      { "fecha": "2024-03-15", "oral": 13, "escritura": 14, "lectura": 14 },
    ]),
    calificacionesActuales: JSON.stringify([
      { "materia": "Matemáticas", "calificacion": "C" },
      { "materia": "Historia", "calificacion": "B-" },
      { "materia": "Ciencia", "calificacion": "C+" }
    ])
  },
];

export const datosProfesor = {
  id: 'teacher-1',
  nombre: 'Prof. Ana Smith',
  idAvatar: 'teacher-ana-smith',
};
