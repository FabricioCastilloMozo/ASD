'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, LabelList } from 'recharts';
import type { Estudiante } from '@/lib/datos';

const chartConfig = {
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
          <ChartContainer config={chartConfig} className="h-[200px] w-full">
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
