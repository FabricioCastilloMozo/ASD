import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, FileCheck, Award } from 'lucide-react';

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
