"use client";

import { Button } from "@/components/ui/button";
import { GitHubIcon, GoogleIcon } from "@/components/icons";
import { signInWithRedirect, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase-config';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getRedirectResult } from "firebase/auth";
import { Loader2 } from "lucide-react";

export function SocialButtons() {
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<string | null>(null);

  useEffect(() => {
    const checkRedirect = async () => {
      setIsLoading('redirect');
      try {
        const result = await getRedirectResult(auth);
        if (result) {
          // O hook useAuth irá detectar o usuário logado e redirecionar para o dashboard
          // Não é necessário redirecionar manualmente aqui.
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
    checkRedirect();
  }, [toast]);


  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setIsLoading(provider);
    const authProvider = provider === 'google' ? new GoogleAuthProvider() : new GithubAuthProvider();
    try {
      await signInWithRedirect(auth, authProvider);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Falha no Login",
        description: error.message,
      });
       setIsLoading(null);
    }
  };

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
