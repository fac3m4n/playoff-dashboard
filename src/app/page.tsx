"use client";

import { Button } from "@/components/ui/button";
import { usePrivy } from "@privy-io/react-auth";

export default function Home() {
  const { ready, authenticated, logout, login } = usePrivy();
  console.log("ready", ready);
  console.log("authenticated", authenticated);
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Button
        onClick={() => {
          login();
          setTimeout(() => {
            (
              document.querySelector('input[type="email"]') as HTMLInputElement
            )?.focus();
          }, 150);
        }}
      >
        Get started
      </Button>
      <Button
        onClick={() => {
          logout();
        }}
      >
        Logout
      </Button>
    </div>
  );
}
