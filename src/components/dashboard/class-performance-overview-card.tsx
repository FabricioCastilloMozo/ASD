'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from 'recharts';
import type { Student } from '@/lib/data';

const chartConfig = {
  avg: { label: "Promedio de Clase" },
  oral: { label: 'Oral', color: 'hsl(var(--chart-1))' },
  writing: { label: 'Escritura', color: 'hsl(var(--chart-2))' },
  reading: { label: 'Lectura', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig;

export function ClassPerformanceOverviewCard({ students }: { students: Student[] }) {
    if (!students || students.length === 0) {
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

    const totalStudents = students.length;
    const avgOral = Math.round(students.reduce((acc, s) => acc + s.performance.oral, 0) / totalStudents);
    const avgWriting = Math.round(students.reduce((acc, s) => acc + s.performance.writing, 0) / totalStudents);
    const avgReading = Math.round(students.reduce((acc, s) => acc + s.performance.reading, 0) / totalStudents);

    const chartData = [
        { competency: 'Oral', avg: avgOral, key: 'oral' },
        { competency: 'Escritura', avg: avgWriting, key: 'writing' },
        { competency: 'Lectura', avg: avgReading, key: 'reading' },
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
                            dataKey="competency"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis domain={[0, 20]}/>
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="avg" name="Promedio" radius={8}>
                          {chartData.map((entry) => (
                            <Cell key={`cell-${entry.key}`} fill={chartConfig[entry.key as 'oral'|'writing'|'reading'].color} />
                          ))}
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
