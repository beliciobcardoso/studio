import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginForm } from "@/components/auth/login-form";
import { SocialButtons } from "@/components/auth/social-buttons";
import { Separator } from "@/components/ui/separator";
import { AuthFlowLogo } from "@/components/icons";

export default function LoginPage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <AuthFlowLogo className="h-10 w-10 text-primary"/>
        </div>
        <CardTitle>Bem-vindo de volta</CardTitle>
        <CardDescription>Faça login para continuar no AuthFlow</CardDescription>
      </CardHeader>
      <CardContent>
        <LoginForm />
        <Separator className="my-4" />
        <SocialButtons />
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <div className="text-sm text-muted-foreground">
          <Link href="/forgot-password"
            className="text-primary hover:underline"
          >
            Esqueceu sua senha?
          </Link>
        </div>
        <div className="text-sm text-muted-foreground">
          Não tem uma conta?{" "}
          <Link
            href="/register"
            className="text-primary hover:underline"
          >
            Cadastre-se
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
