import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy } from 'lucide-react';
import type { Estudiante } from '@/lib/datos';
import { ScrollArea } from '../ui/scroll-area';

export function RecentAchievementsCard({ logros }: { logros: Estudiante['logros'] }) {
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
