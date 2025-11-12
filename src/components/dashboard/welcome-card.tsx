import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function WelcomeCard({ name, message }: { name: string; message: string; }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">¡Bienvenido/a de nuevo, {name}!</CardTitle>
        <CardDescription>{message}</CardDescription>
      </CardHeader>
    </Card>
  );
}
