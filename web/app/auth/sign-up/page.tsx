import Link from "next/link";
import { SignUpForm } from "@/components/auth/sign-up-form";

export default function SignUpPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-8 px-4 py-16">
      <div className="flex flex-col gap-2 text-center">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Join Luxora</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Create your account</h1>
        <p className="text-sm text-neutral-500">
          Save your preferences, access bespoke styling, and check out faster.
        </p>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white/80 p-8">
        <SignUpForm />
      </div>
      <p className="text-center text-sm text-neutral-500">
        Already have an account?{" "}
        <Link href="/auth/sign-in" className="font-medium text-neutral-900 underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
