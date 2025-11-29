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
        title: "Not Logged In",
        description: "You need to be logged in to resend a verification email.",
      });
      router.push("/login");
      return;
    }

    setIsSending(true);
    try {
      await sendEmailVerification(user);
      toast({
        title: "Email Sent",
        description: "A new verification email has been sent to your address.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to send verification email. Please try again later.",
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
        <CardTitle>Verify Your Email</CardTitle>
        <CardDescription>
          A verification link has been sent to your email address. Please check your inbox (and spam folder) to continue.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
            Didn't receive the email?
        </p>
        <Button onClick={handleResend} disabled={isSending}>
            {isSending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Resend Verification Email
        </Button>
        <div className="mt-4">
            <Link href="/login" className="text-sm text-primary hover:underline">
                Back to Login
            </Link>
        </div>
      </CardContent>
    </Card>
  );
}
