import Link from "next/link";
import { SignInForm } from "@/components/auth/sign-in-form";

export default function SignInPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-8 px-4 py-16">
      <div className="flex flex-col gap-2 text-center">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Welcome back</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Sign in</h1>
        <p className="text-sm text-neutral-500">
          Access your saved looks, appointments, and order history.
        </p>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white/80 p-8">
        <SignInForm />
      </div>
      <p className="text-center text-sm text-neutral-500">
        New to Luxora?{" "}
        <Link href="/auth/sign-up" className="font-medium text-neutral-900 underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
