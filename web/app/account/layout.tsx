import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/sign-in?callbackUrl=/account");
  }

  return <div className="mx-auto w-full max-w-5xl px-4 py-16">{children}</div>;
}
