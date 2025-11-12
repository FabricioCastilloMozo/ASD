import { todosLosEstudiantes } from '@/lib/datos';
import { QuickAccessCard } from './quick-access-card';
import { PerformanceChartCard } from './performance-chart-card';
import { TodoListCard } from './todo-list-card';
import { RecentAchievementsCard } from './recent-achievements-card';
import { StudyTimeAnalysisCard } from './study-time-analysis-card';
import { PersonalizedSuggestionsCard } from './personalized-suggestions-card';
import { ProgressMetricsCard } from './progress-metrics-card';
import { WelcomeCard } from './welcome-card';

// For demonstration, we'll use the first student's data
const studentData = todosLosEstudiantes[0];

export function StudentDashboard() {
  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-3">
      {/* Row 1 */}
      <div className="lg:col-span-2">
        <WelcomeCard name={studentData.nombre} message="Aquí tienes un resumen de tu progreso y tus tareas."/>
      </div>
      <QuickAccessCard />
      
      {/* Row 2 */}
      <div className="lg:col-span-3">
        <ProgressMetricsCard rendimiento={studentData.rendimiento} />
      </div>

      {/* Row 3 - 2 columns */}
      <div className="grid gap-4 lg:col-span-2">
        <PerformanceChartCard rendimiento={studentData.rendimiento} />
        <PersonalizedSuggestionsCard 
          nombreEstudiante={studentData.nombre}
          debilidades={studentData.debilidades}
          estiloAprendizaje={studentData.estiloAprendizaje}
        />
      </div>

      {/* Row 3 - 1 column */}
      <div className="grid gap-4">
        <StudyTimeAnalysisCard tiempoEstudio={studentData.tiempoEstudio} />
        <TodoListCard tareas={studentData.tareas} />
        <RecentAchievementsCard logros={studentData.logros} />
      </div>
    </div>
  );
}
