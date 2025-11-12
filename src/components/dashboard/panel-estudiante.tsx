import { todosLosEstudiantes } from '@/lib/datos';
import { TarjetaBienvenida } from './tarjeta-bienvenida';
import { TarjetaAccesoRapido } from './tarjeta-acceso-rapido';
import { TarjetaGraficoRendimiento } from './tarjeta-grafico-rendimiento';
import { TarjetaListaTareas } from './tarjeta-lista-tareas';
import { TarjetaLogrosRecientes } from './tarjeta-logros-recientes';
import { TarjetaAnalisisTiempoEstudio } from './tarjeta-analisis-tiempo-estudio';
import { TarjetaSugerenciasPersonalizadas } from './tarjeta-sugerencias-personalizadas';
import { TarjetaMetricasProgreso } from './tarjeta-metricas-progreso';

// Para la demostración, usaremos los datos del primer estudiante
const datosEstudiante = todosLosEstudiantes[0];

export function PanelEstudiante() {
  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-3">
      {/* Fila 1 */}
      <div className="lg:col-span-2">
        <TarjetaBienvenida nombre={datosEstudiante.nombre} mensaje="Aquí tienes un resumen de tu progreso y tus tareas."/>
      </div>
      <TarjetaAccesoRapido />
      
      {/* Fila 2 */}
      <div className="lg:col-span-3">
        <TarjetaMetricasProgreso rendimiento={datosEstudiante.rendimiento} />
      </div>

      {/* Fila 3 - 2 columnas */}
      <div className="grid gap-4 lg:col-span-2">
        <TarjetaGraficoRendimiento rendimiento={datosEstudiante.rendimiento} />
        <TarjetaSugerenciasPersonalizadas 
          nombreEstudiante={datosEstudiante.nombre}
          debilidades={datosEstudiante.debilidades}
          estiloAprendizaje={datosEstudiante.estiloAprendizaje}
        />
      </div>

      {/* Fila 3 - 1 columna */}
      <div className="grid gap-4">
        <TarjetaAnalisisTiempoEstudio tiempoEstudio={datosEstudiante.tiempoEstudio} />
        <TarjetaListaTareas tareas={datosEstudiante.tareas} />
        <TarjetaLogrosRecientes logros={datosEstudiante.logros} />
      </div>
    </div>
  );
}
