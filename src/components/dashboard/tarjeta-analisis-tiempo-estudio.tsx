'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import type { Estudiante } from '@/lib/datos';

const chartConfig = {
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
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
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
