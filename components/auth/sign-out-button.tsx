"use client";

import { signOut } from "next-auth/react";
import { Button, type ButtonProps } from "@/components/ui/button";

type SignOutButtonProps = ButtonProps;

export function SignOutButton({ onClick, ...props }: SignOutButtonProps) {
  const handleClick: SignOutButtonProps["onClick"] = async (event) => {
    onClick?.(event);
    if (event?.defaultPrevented) {
      return;
    }
    await signOut({ callbackUrl: "/" });
  };

  return <Button {...props} onClick={handleClick} />;
}
