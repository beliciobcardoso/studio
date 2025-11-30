"use client";

import { Button } from "@/components/ui/button";
import { GitHubIcon, GoogleIcon } from "@/components/icons";
import { signInWithPopup, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase-config';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export function SocialButtons() {
  const { toast } = useToast();
  const router = useRouter();

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    const authProvider = provider === 'google' ? new GoogleAuthProvider() : new GithubAuthProvider();
    try {
      await signInWithPopup(auth, authProvider);
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Falha no Login",
        description: error.message,
      });
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      <Button variant="outline" onClick={() => handleSocialLogin('google')}>
        <GoogleIcon className="mr-2 h-4 w-4" />
        Google
      </Button>
      <Button variant="outline" onClick={() => handleSocialLogin('github')}>
        <GitHubIcon className="mr-2 h-4 w-4" />
        GitHub
      </Button>
    </div>
  );
}
