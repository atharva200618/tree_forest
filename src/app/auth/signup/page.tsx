export const dynamic = "force-dynamic";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/AuthForm";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-charcoal px-4 pt-20">
      <Suspense>
        <AuthForm mode="signup" />
      </Suspense>
    </div>
  );
}
