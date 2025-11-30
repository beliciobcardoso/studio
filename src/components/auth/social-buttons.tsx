"use client";

import { Button } from "@/components/ui/button";
import { GitHubIcon, GoogleIcon } from "@/components/icons";
import { signInWithPopup, GoogleAuthProvider, GithubAuthProvider, getRedirectResult } from 'firebase/auth';
import { auth } from '@/lib/firebase-config';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export function SocialButtons() {
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<string | null>(null);

  useEffect(() => {
    const checkRedirectResult = async () => {
      setIsLoading('redirect');
      try {
        const result = await getRedirectResult(auth);
        if (result) {
          router.push('/dashboard');
        }
      } catch (error: any) {
        let description = "Não foi possível fazer login com o provedor social. Por favor, tente novamente.";
        if (error.code === 'auth/account-exists-with-different-credential') {
          description = "Já existe uma conta com este e-mail, mas com um método de login diferente.";
        }
        toast({
          variant: "destructive",
          title: "Falha no Login",
          description: description,
        });
      } finally {
        setIsLoading(null);
      }
    };

    checkRedirectResult();
  }, [router, toast]);


  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setIsLoading(provider);
    const authProvider = provider === 'google' ? new GoogleAuthProvider() : new GithubAuthProvider();
    try {
      await signInWithPopup(auth, authProvider);
      router.push('/dashboard');
    } catch (error: any) {
       let description = "Não foi possível fazer login com o provedor social. Por favor, tente novamente.";
        if (error.code === 'auth/account-exists-with-different-credential') {
          description = "Já existe uma conta com este e-mail, mas com um método de login diferente.";
        } else if (error.code === 'auth/popup-blocked') {
            description = "O pop-up de login foi bloqueado pelo seu navegador. Por favor, habilite os pop-ups para este site e tente novamente.";
        } else if (error.code === 'auth/cancelled-popup-request') {
            description = "A solicitação de login foi cancelada.";
            setIsLoading(null);
            return;
        }
       toast({
        variant: "destructive",
        title: "Falha no Login",
        description: description,
      });
    } finally {
      setIsLoading(null);
    }
  };

  if (isLoading === 'redirect') {
    return (
      <div className="flex justify-center items-center">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        <span>Verificando autenticação...</span>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      <Button variant="outline" onClick={() => handleSocialLogin('google')} disabled={!!isLoading}>
        {isLoading === 'google' ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <GoogleIcon className="mr-2 h-4 w-4" />}
        Google
      </Button>
      <Button variant="outline" onClick={() => handleSocialLogin('github')} disabled={!!isLoading}>
        {isLoading === 'github' ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <GitHubIcon className="mr-2 h-4 w-4" />}
        GitHub
      </Button>
    </div>
  );
}
