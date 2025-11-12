'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from 'recharts';
import type { Estudiante } from '@/lib/datos';

const chartConfig = {
  prom: { label: "Promedio de Clase" },
  oral: { label: 'Oral', color: 'hsl(var(--chart-1))' },
  escritura: { label: 'Escritura', color: 'hsl(var(--chart-2))' },
  lectura: { label: 'Lectura', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig;

export function TarjetaResumenRendimientoClase({ estudiantes }: { estudiantes: Estudiante[] }) {
    if (!estudiantes || estudiantes.length === 0) {
      return (
        <Card>
          <CardHeader>
            <CardTitle>Rendimiento General de la Clase</CardTitle>
            <CardDescription>No hay datos de estudiantes para mostrar.</CardDescription>
          </CardHeader>
          <CardContent className="flex h-[250px] items-center justify-center">
            <p className="text-muted-foreground">Sin datos</p>
          </CardContent>
        </Card>
      );
    }

    const totalEstudiantes = estudiantes.length;
    const promOral = Math.round(estudiantes.reduce((acc, s) => acc + s.rendimiento.oral, 0) / totalEstudiantes);
    const promEscritura = Math.round(estudiantes.reduce((acc, s) => acc + s.rendimiento.escritura, 0) / totalEstudiantes);
    const promLectura = Math.round(estudiantes.reduce((acc, s) => acc + s.rendimiento.lectura, 0) / totalEstudiantes);

    const chartData = [
        { competencia: 'Oral', prom: promOral, key: 'oral' },
        { competencia: 'Escritura', prom: promEscritura, key: 'escritura' },
        { competencia: 'Lectura', prom: promLectura, key: 'lectura' },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Rendimiento General de la Clase</CardTitle>
                <CardDescription>Promedio de la clase en cada competencia.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <BarChart data={chartData} accessibilityLayer>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="competencia"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis domain={[0, 20]}/>
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="prom" name="Promedio" radius={8}>
                          {chartData.map((entry) => (
                            <Cell key={`cell-${entry.key}`} fill={chartConfig[entry.key as 'oral'|'escritura'|'lectura'].color} />
                          ))}
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
