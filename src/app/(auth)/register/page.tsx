import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RegisterForm } from "@/components/auth/register-form";
import { SocialButtons } from "@/components/auth/social-buttons";
import { Separator } from "@/components/ui/separator";
import { AuthFlowLogo } from "@/components/icons";

export default function RegisterPage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <AuthFlowLogo className="h-10 w-10 text-primary" />
        </div>
        <CardTitle>Crie uma conta</CardTitle>
        <CardDescription>Digite seu e-mail abaixo para criar sua conta</CardDescription>
      </CardHeader>
      <CardContent>
        <RegisterForm />
        <Separator className="my-4" />
        <SocialButtons />
      </CardContent>
      <CardFooter>
        <div className="text-sm text-muted-foreground">
          Já tem uma conta?{" "}
          <Link
            href="/login"
            className="text-primary hover:underline"
          >
            Faça login
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
