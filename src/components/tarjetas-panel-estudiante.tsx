'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, FileCheck, Award, Trophy, Wand2 } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, LabelList, Cell, Line, LineChart } from 'recharts';
import type { Estudiante } from '@/lib/datos';
import { useState, useTransition } from 'react';
import { obtenerSugerenciasPersonalizadas } from '@/app/acciones';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

// --- TarjetaBienvenida ---
export function TarjetaBienvenida({ nombre, mensaje }: { nombre: string; mensaje: string; }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">¡Bienvenido/a de nuevo, {nombre}!</CardTitle>
        <CardDescription>{mensaje}</CardDescription>
      </CardHeader>
    </Card>
  );
}


// --- TarjetaAccesoRapido ---
export function TarjetaAccesoRapido() {
  return (
    <Card className="h-full">
      <CardContent className="p-4 flex h-full flex-col items-center justify-center gap-2 sm:flex-row sm:p-4 lg:flex-col lg:justify-around">
        <Button className="w-full justify-start" variant="ghost">
          <BookOpen className="mr-2 h-4 w-4" /> Clases
        </Button>
        <Button className="w-full justify-start" variant="ghost">
          <FileCheck className="mr-2 h-4 w-4" /> Entregas
        </Button>
        <Button className="w-full justify-start" variant="ghost">
          <Award className="mr-2 h-4 w-4" /> Notas
        </Button>
      </CardContent>
    </Card>
  );
}


// --- TarjetaMetricasProgreso ---
const chartConfigMetricas = {
  oral: { label: 'Oral', color: 'hsl(var(--chart-1))' },
  escritura: { label: 'Escritura', color: 'hsl(var(--chart-2))' },
  lectura: { label: 'Lectura', color: 'hsl(var(--chart-4))' },
};

export function TarjetaMetricasProgreso({ rendimiento }: { rendimiento: Estudiante['rendimiento'] }) {
  const promedio = Math.round((rendimiento.oral + rendimiento.escritura + rendimiento.lectura) / 3);
  const porcentajePromedio = Math.round((promedio / 20) * 100);
  
  const chartData = [
    { name: 'Oral', value: rendimiento.oral, fill: 'var(--color-oral)' },
    { name: 'Escritura', value: rendimiento.escritura, fill: 'var(--color-escritura)' },
    { name: 'Lectura', value: rendimiento.lectura, fill: 'var(--color-lectura)' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Métricas de Progreso</CardTitle>
        <CardDescription>Un vistazo rápido a tus competencias actuales.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
        <div className="flex flex-col items-center justify-center gap-2">
            <div
                className="relative flex h-48 w-48 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(hsl(var(--primary)) ${porcentajePromedio * 3.6}deg, hsl(var(--muted)) 0deg)`,
                }}
              >
              <div className="absolute flex h-40 w-40 items-center justify-center rounded-full bg-card">
                <span className="text-4xl font-bold">{promedio}</span>
              </div>
            </div>
            <p className="text-center font-medium text-muted-foreground">Promedio General (0-20)</p>
        </div>
        <div className="flex items-center">
          <ChartContainer config={chartConfigMetricas} className="h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 20, right: 40 }}>
              <CartesianGrid horizontal={false} />
              <XAxis type="number" hide domain={[0,20]} />
              <Bar dataKey="value" radius={5}>
                <LabelList
                  position="right"
                  offset={10}
                  className="fill-foreground"
                  fontSize={14}
                  formatter={(value: number, index: number) => {
                    const entry = chartData[index];
                    if (entry) {
                      return `${entry.name}: ${value}`;
                    }
                    return value;
                  }}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}


// --- TarjetaGraficoRendimiento ---
const chartConfigRendimiento = {
  puntaje: { label: "Puntuación" },
  oral: { label: 'Oral', color: 'hsl(var(--chart-1))' },
  escritura: { label: 'Escritura', color: 'hsl(var(--chart-2))' },
  lectura: { label: 'Lectura', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig;

export function TarjetaGraficoRendimiento({ rendimiento }: { rendimiento: Estudiante['rendimiento'] }) {
    const chartData = [
        { competencia: 'Oral', puntaje: rendimiento.oral, key: 'oral' },
        { competencia: 'Escritura', puntaje: rendimiento.escritura, key: 'escritura' },
        { competencia: 'Lectura', puntaje: rendimiento.lectura, key: 'lectura' },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Rendimiento por Competencia</CardTitle>
                <CardDescription>Comparación de tus puntuaciones en áreas clave.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfigRendimiento} className="h-[250px] w-full">
                    <BarChart data={chartData} accessibilityLayer>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="competencia"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis domain={[0,20]} />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="puntaje" radius={8}>
                          {chartData.map((entry) => (
                            <Cell key={`cell-${entry.key}`} fill={chartConfigRendimiento[entry.key as 'oral'|'escritura'|'lectura'].color} />
                          ))}
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}

// --- TarjetaSugerenciasPersonalizadas ---
interface TarjetaSugerenciasPersonalizadasProps {
  nombreEstudiante: string;
  debilidades: string;
  estiloAprendizaje: string;
}

export function TarjetaSugerenciasPersonalizadas({ nombreEstudiante, debilidades, estiloAprendizaje }: TarjetaSugerenciasPersonalizadasProps) {
  const [sugerencias, setSugerencias] = useState('');
  const [error, setError] = useState('');
  const [pendiente, startTransition] = useTransition();

  const manejarObtenerSugerencias = () => {
    startTransition(async () => {
      setError('');
      setSugerencias('');
      const result = await obtenerSugerenciasPersonalizadas({ nombreEstudiante, debilidades, estiloAprendizaje });
      if (result.success && result.data) {
        setSugerencias(result.data.sugerencias);
      } else {
        setError(result.error || 'Ocurrió un error desconocido.');
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          Sugerencias Personalizadas (IA)
        </CardTitle>
        <CardDescription>Obtén recomendaciones de estudio generadas por IA para mejorar tus puntos débiles.</CardDescription>
      </CardHeader>
      <CardContent>
        {!sugerencias && !pendiente && !error && (
          <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 p-8 text-center">
            <p className="text-sm text-muted-foreground">Haz clic para que la IA genere un plan de estudio para ti.</p>
            <Button onClick={manejarObtenerSugerencias} disabled={pendiente}>
              {pendiente ? 'Generando...' : 'Generar Sugerencias'}
            </Button>
          </div>
        )}
        {pendiente && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        )}
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
            <Button onClick={manejarObtenerSugerencias} variant="link" className="mt-2 text-destructive-foreground">Intentar de nuevo</Button>
          </Alert>
        )}
        {sugerencias && (
          <div className="space-y-2 rounded-lg border bg-muted/30 p-4 text-sm">
            <h4 className="font-semibold">Plan de Estudio Sugerido:</h4>
            <ul className="list-disc space-y-1 pl-5">
              {sugerencias.split('- ').filter(s => s.trim() !== '').map((sugerencia, index) => (
                <li key={index}>{sugerencia.trim().replace(/\.$/, '')}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


// --- TarjetaAnalisisTiempoEstudio ---
const chartConfigTiempoEstudio = {
  horas: { label: 'Horas de Estudio', color: 'hsl(var(--primary))' },
} satisfies ChartConfig;

export function TarjetaAnalisisTiempoEstudio({ tiempoEstudio }: { tiempoEstudio: Estudiante['tiempoEstudio'] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Análisis de Tiempo de Estudio</CardTitle>
        <CardDescription>Tus horas de estudio durante la última semana.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfigTiempoEstudio} className="h-[200px] w-full">
          <LineChart data={tiempoEstudio} accessibilityLayer margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="fecha" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} unit="h"/>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel indicator='dot' />} />
            <Line dataKey="horas" type="monotone" stroke="var(--color-horas)" strokeWidth={3} dot={true} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

// --- TarjetaListaTareas ---
export function TarjetaListaTareas({ tareas }: { tareas: Estudiante['tareas'] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tareas Pendientes</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-40">
          <ul className="space-y-4">
            {tareas.map((tarea) => (
              <li key={tarea.id} className="flex items-start gap-4">
                <Checkbox id={tarea.id} checked={tarea.completada} className="mt-1" />
                <div className="grid gap-1.5">
                  <label htmlFor={tarea.id} className={`font-medium ${tarea.completada ? 'line-through text-muted-foreground' : ''}`}>
                    {tarea.titulo}
                  </label>
                  {!tarea.completada && <Badge variant="outline">Vence en {tarea.fechaVencimiento}</Badge>}
                </div>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

// --- TarjetaLogrosRecientes ---
export function TarjetaLogrosRecientes({ logros }: { logros: Estudiante['logros'] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Logros Recientes</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-40">
          <ul className="space-y-4">
            {logros.map((logro) => (
              <li key={logro.id} className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <Trophy className="h-5 w-5" />
                </div>
                <div className="grid gap-0.5">
                  <p className="font-medium">{logro.titulo}</p>
                  <p className="text-sm text-muted-foreground">{logro.fecha}</p>
                </div>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
