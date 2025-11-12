'use server';

/**
 * @fileOverview Este archivo contiene el flujo de Genkit para predecir el rendimiento de los estudiantes en competencias de inglés.
 *
 * - predecirRendimientoEstudiante - Predice el rendimiento de un estudiante basado en datos históricos.
 * - PrediccionRendimientoInput - El tipo de entrada para la función predecirRendimientoEstudiante.
 * - PrediccionRendimientoOutput - El tipo de salida para la función predecirRendimientoEstudiante.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrediccionRendimientoInputSchema = z.object({
  idEstudiante: z.string().describe('El identificador único del estudiante.'),
  datosHistoricos: z.string().describe('Un array JSON stringificado de datos de rendimiento histórico, incluyendo puntajes para competencias orales, de escritura y de lectura.'),
  calificacionesActuales: z.string().describe('Un array JSON stringificado de las calificaciones actuales del estudiante en varias materias.'),
});
export type PrediccionRendimientoInput = z.infer<typeof PrediccionRendimientoInputSchema>;

const PrediccionRendimientoOutputSchema = z.object({
  nivelCompetenciaPrevisto: z.string().describe('El nivel de competencia general previsto del estudiante en inglés.'),
  areasParaMejorar: z.array(z.string()).describe('Áreas específicas donde el estudiante necesita mejorar, como gramática, vocabulario o pronunciación.'),
  evaluacionRiesgo: z.string().describe('Una evaluación del riesgo del estudiante de quedarse atrás, categorizada como bajo, medio o alto.'),
  intervencionesSugeridas: z.array(z.string()).describe('Intervenciones sugeridas para que el profesor implemente, como tutorías adicionales o tareas modificadas.'),
});
export type PrediccionRendimientoOutput = z.infer<typeof PrediccionRendimientoOutputSchema>;

export async function predecirRendimientoEstudiante(input: PrediccionRendimientoInput): Promise<PrediccionRendimientoOutput> {
  return flujoPredecirRendimientoEstudiante(input);
}

const prompt = ai.definePrompt({
  name: 'promptPrediccionRendimiento',
  input: {schema: PrediccionRendimientoInputSchema},
  output: {schema: PrediccionRendimientoOutputSchema},
  prompt: `Eres un experto en IA para predecir el rendimiento de los estudiantes basándose en sus datos históricos y calificaciones actuales.

Analiza la siguiente información para predecir el nivel de competencia del estudiante, identificar áreas de mejora, evaluar su riesgo de quedarse atrás y sugerir intervenciones.

ID del Estudiante: {{{idEstudiante}}}
Datos Históricos: {{{datosHistoricos}}}
Calificaciones Actuales: {{{calificacionesActuales}}}

Basado en estos datos, proporciona una predicción del nivel de competencia general del estudiante en inglés (p. ej., Principiante, Intermedio, Avanzado), áreas específicas de mejora, una evaluación de riesgo (Bajo, Medio, Alto) e intervenciones sugeridas para el profesor.

Asegúrate de que nivelCompetenciaPrevisto sea una cadena, areasParaMejorar sea una lista de cadenas, evaluacionRiesgo sea una de las tres cadenas: Bajo, Medio o Alto, e intervencionesSugeridas sea una lista de cadenas.`, 
});

const flujoPredecirRendimientoEstudiante = ai.defineFlow(
  {
    name: 'flujoPredecirRendimientoEstudiante',
    inputSchema: PrediccionRendimientoInputSchema,
    outputSchema: PrediccionRendimientoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
