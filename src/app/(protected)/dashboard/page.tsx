import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, Activity } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Painel</h1>
        <p className="text-muted-foreground">
          Bem-vindo! Aqui está um resumo rápido do status do seu aplicativo.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Usuários
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">
              +20.1% do último mês
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Usuários Ativos
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">
              +21 desde a última hora
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Cadastros (Últimos 7 dias)
            </CardTitle>
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" x2="19" y1="8" y2="14"></line><line x1="22" x2="16" y1="11" y2="11"></line></svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">102</div>
            <p className="text-xs text-muted-foreground">
              -5% da semana anterior
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Taxa de Rejeição
            </CardTitle>
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><path d="m21.2 8.4-6.4 6.3-4.4-4.4-7.4 7.5"></path><path d="M14.8 8.4H21v6.2"></path></svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34.7%</div>
            <p className="text-xs text-muted-foreground">
              +2.3% do último mês
            </p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Atividade Recente</CardTitle>
          <CardDescription>Um registro de logins e atividades recentes dos usuários.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="text-sm font-medium">user@example.com fez login.</div>
              <div className="ml-auto text-xs text-muted-foreground">5 minutos atrás</div>
            </div>
            <div className="flex items-center">
              <div className="text-sm font-medium">another@example.com se registrou.</div>
              <div className="ml-auto text-xs text-muted-foreground">1 hora atrás</div>
            </div>
             <div className="flex items-center">
              <div className="text-sm font-medium">admin@example.com fez login via Google.</div>
              <div className="ml-auto text-xs text-muted-foreground">3 horas atrás</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
