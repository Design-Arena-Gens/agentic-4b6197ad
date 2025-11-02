'use client';

import { SessionProvider } from "next-auth/react";
import type { Session } from "next-auth";

type Props = {
  session?: Session | null;
  children: React.ReactNode;
};

export default function SessionProviders({ session, children }: Props) {
  return <SessionProvider session={session}>{children}</SessionProvider>;
}
