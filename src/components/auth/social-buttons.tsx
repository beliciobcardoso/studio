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
      try {
        const result = await getRedirectResult(auth);
        if (result) {
          // This will trigger the useAuth hook to redirect to dashboard
        }
      } catch (error: any) {
        toast({
          variant: "destructive",
          title: "Falha no Login",
          description: "Não foi possível fazer login com o provedor social. Por favor, tente novamente.",
        });
      }
    };
    checkRedirect();
  }, [router, toast]);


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
