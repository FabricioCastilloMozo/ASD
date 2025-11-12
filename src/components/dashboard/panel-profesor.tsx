'use client'
import { useState } from 'react';
import { datosProfesor, todosLosEstudiantes, Estudiante } from '@/lib/datos';
import { TarjetaBienvenida } from './tarjeta-bienvenida';
import { TarjetaPrediccionRendimiento } from './tarjeta-prediccion-rendimiento';
import { TarjetaListaEstudiantes } from './tarjeta-lista-estudiantes';
import { TarjetaResumenRendimientoClase } from './tarjeta-resumen-rendimiento-clase';
import { TarjetaGraficoRendimiento } from './tarjeta-grafico-rendimiento';


export function PanelProfesor() {
  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState<Estudiante>(todosLosEstudiantes[0]);

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-3">
      {/* Fila 1 */}
      <div className="lg:col-span-3">
        <TarjetaBienvenida nombre={datosProfesor.nombre} mensaje="Aquí puedes monitorear el progreso de tu clase." />
      </div>
      
      {/* Fila 2 - 2 columnas */}
      <div className="grid gap-4 lg:col-span-2">
        <TarjetaPrediccionRendimiento estudiante={estudianteSeleccionado} />
        <TarjetaGraficoRendimiento rendimiento={estudianteSeleccionado.rendimiento} />
        <TarjetaResumenRendimientoClase estudiantes={todosLosEstudiantes} />
      </div>

      {/* Fila 2 - 1 columna */}
      <div className="grid gap-4">
        <TarjetaListaEstudiantes estudiantes={todosLosEstudiantes} onSelectStudent={setEstudianteSeleccionado} selectedStudentId={estudianteSeleccionado.id} />
      </div>
    </div>
  );
}
