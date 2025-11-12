'use server';

import { predecirRendimientoEstudiante, PrediccionRendimientoInput } from '@/ai/flows/prediccion-rendimiento';
import { sugerenciasAprendizajePersonalizadas, SugerenciasAprendizajePersonalizadasInput } from '@/ai/flows/sugerencias-aprendizaje-personalizadas';

export async function obtenerPrediccionRendimiento(input: PrediccionRendimientoInput) {
  try {
    const data = await predecirRendimientoEstudiante(input);
    return { success: true, data };
  } catch (error: any) {
    console.error(error);
    return { success: false, error: error.message || 'Ocurrió un error desconocido.' };
  }
}

export async function obtenerSugerenciasPersonalizadas(input: SugerenciasAprendizajePersonalizadasInput) {
  try {
    const data = await sugerenciasAprendizajePersonalizadas(input);
    return { success: true, data };
  } catch (error: any) {
    console.error(error);
    return { success: false, error: error.message || 'Ocurrió un error desconocido.' };
  }
}
