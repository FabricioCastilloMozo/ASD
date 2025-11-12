'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from 'recharts';
import type { Estudiante } from '@/lib/datos';

const chartConfig = {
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
                <ChartContainer config={chartConfig} className="h-[250px] w-full">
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
                            <Cell key={`cell-${entry.key}`} fill={chartConfig[entry.key as 'oral'|'escritura'|'lectura'].color} />
                          ))}
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
