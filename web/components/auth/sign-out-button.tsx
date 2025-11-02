"use client";

import { signOut } from "next-auth/react";
import { Button, type ButtonProps } from "@/components/ui/button";

export function SignOutButton({ onClick, ...props }: ButtonProps) {
  const handleClick: ButtonProps["onClick"] = async (event) => {
    onClick?.(event);
    if (event?.defaultPrevented) {
      return;
    }
    await signOut({ callbackUrl: "/" });
  };

  return <Button {...props} onClick={handleClick} />;
}
