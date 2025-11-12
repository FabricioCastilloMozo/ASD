'use server';

/**
 * @fileOverview Un flujo para proporcionar sugerencias de aprendizaje personalizadas a los estudiantes según sus debilidades.
 *
 * - sugerenciasAprendizajePersonalizadas - Una función que proporciona sugerencias de aprendizaje personalizadas.
 * - SugerenciasAprendizajePersonalizadasInput - El tipo de entrada para la función sugerenciasAprendizajePersonalizadas.
 * - SugerenciasAprendizajePersonalizadasOutput - El tipo de retorno para la función sugerenciasAprendizajePersonalizadas.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SugerenciasAprendizajePersonalizadasInputSchema = z.object({
  nombreEstudiante: z.string().describe('El nombre del estudiante.'),
  debilidades: z.string().describe('Una descripción de las debilidades del estudiante en inglés.'),
  estiloAprendizaje: z.string().describe('El estilo de aprendizaje preferido del estudiante.'),
});
export type SugerenciasAprendizajePersonalizadasInput = z.infer<typeof SugerenciasAprendizajePersonalizadasInputSchema>;

const SugerenciasAprendizajePersonalizadasOutputSchema = z.object({
  sugerencias: z.string().describe('Una lista de sugerencias de aprendizaje personalizadas para el estudiante.'),
});
export type SugerenciasAprendizajePersonalizadasOutput = z.infer<typeof SugerenciasAprendizajePersonalizadasOutputSchema>;

export async function sugerenciasAprendizajePersonalizadas(input: SugerenciasAprendizajePersonalizadasInput): Promise<SugerenciasAprendizajePersonalizadasOutput> {
  return flujoSugerenciasAprendizajePersonalizadas(input);
}

const prompt = ai.definePrompt({
  name: 'promptSugerenciasAprendizajePersonalizadas',
  input: {schema: SugerenciasAprendizajePersonalizadasInputSchema},
  output: {schema: SugerenciasAprendizajePersonalizadasOutputSchema},
  prompt: `Eres un asistente de IA que proporciona sugerencias de aprendizaje personalizadas a los estudiantes.

  Basándote en las debilidades del estudiante, su estilo de aprendizaje y el contexto del proyecto de tesis, proporciona una lista de sugerencias de aprendizaje personalizadas.
  El proyecto de tesis trata sobre un sistema web basado en aprendizaje supervisado en la gestión de competencias de inglés en una escuela pública en Lima, 2025.

  Nombre del Estudiante: {{{nombreEstudiante}}}
  Debilidades: {{{debilidades}}}
  Estilo de Aprendizaje: {{{estiloAprendizaje}}}
  Sugerencias:`, // Asegúrate de que las sugerencias sean contextualmente relevantes para el proyecto.
});

const flujoSugerenciasAprendizajePersonalizadas = ai.defineFlow(
  {
    name: 'flujoSugerenciasAprendizajePersonalizadas',
    inputSchema: SugerenciasAprendizajePersonalizadasInputSchema,
    outputSchema: SugerenciasAprendizajePersonalizadasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
