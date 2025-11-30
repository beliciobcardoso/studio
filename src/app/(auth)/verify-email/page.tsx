"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AuthFlowLogo } from "@/components/icons";
import { MailCheck, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { sendEmailVerification } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function VerifyEmailPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isSending, setIsSending] = useState(false);

  const handleResend = async () => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Não autenticado",
        description: "Você precisa estar logado para reenviar um e-mail de verificação.",
      });
      router.push("/login");
      return;
    }

    setIsSending(true);
    try {
      await sendEmailVerification(user);
      toast({
        title: "E-mail enviado",
        description: "Um novo e-mail de verificação foi enviado para o seu endereço.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Falha ao enviar e-mail de verificação. Por favor, tente novamente mais tarde.",
      });
    } finally {
      setIsSending(false);
    }
  };


  return (
    <Card className="w-full max-w-md text-center">
      <CardHeader>
        <div className="flex justify-center mb-4">
          <MailCheck className="h-12 w-12 text-primary" />
        </div>
        <CardTitle>Verifique seu e-mail</CardTitle>
        <CardDescription>
          Um link de verificação foi enviado para o seu endereço de e-mail. Por favor, verifique sua caixa de entrada (e pasta de spam) para continuar.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
            Não recebeu o e-mail?
        </p>
        <Button onClick={handleResend} disabled={isSending}>
            {isSending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Reenviar e-mail de verificação
        </Button>
        <div className="mt-4">
            <Link href="/login" className="text-sm text-primary hover:underline">
                Voltar para o Login
            </Link>
        </div>
      </CardContent>
    </Card>
  );
}
