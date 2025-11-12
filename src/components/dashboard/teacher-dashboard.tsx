'use client'
import { useState } from 'react';
import { datosProfesor, todosLosEstudiantes, Estudiante } from '@/lib/datos';
import { WelcomeCard } from './welcome-card';
import { PerformancePredictionCard } from './performance-prediction-card';
import { StudentListCard } from './student-list-card';
import { ClassPerformanceOverviewCard } from './class-performance-overview-card';
import { PerformanceChartCard } from './performance-chart-card';


export function TeacherDashboard() {
  const [selectedStudent, setSelectedStudent] = useState<Estudiante>(todosLosEstudiantes[0]);

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-3">
      {/* Row 1 */}
      <div className="lg:col-span-3">
        <WelcomeCard name={datosProfesor.nombre} message="Aquí puedes monitorear el progreso de tu clase." />
      </div>
      
      {/* Row 2 - 2 columns */}
      <div className="grid gap-4 lg:col-span-2">
        <PerformancePredictionCard student={selectedStudent} />
        <PerformanceChartCard rendimiento={selectedStudent.rendimiento} />
        <ClassPerformanceOverviewCard students={todosLosEstudiantes} />
      </div>

      {/* Row 2 - 1 column */}
      <div className="grid gap-4">
        <StudentListCard students={todosLosEstudiantes} onSelectStudent={setSelectedStudent} selectedStudentId={selectedStudent.id} />
      </div>
    </div>
  );
}
