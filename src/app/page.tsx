"use client";

import { usePrivy } from "@privy-io/react-auth";

export default function Home() {
  const { ready, authenticated, logout, login } = usePrivy();
  console.log("ready", ready);
  console.log("authenticated", authenticated);
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <button
        className="bg-white text-brand-off-black mt-15 w-full max-w-md rounded-full px-4 py-2 hover:bg-gray-100 lg:px-8 lg:py-4 lg:text-xl"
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
      </button>
      <button
        className="bg-white text-brand-off-black mt-15 w-full max-w-md rounded-full px-4 py-2 hover:bg-gray-100 lg:px-8 lg:py-4 lg:text-xl"
        onClick={() => {
          logout();
        }}
      >
        Logout
      </button>
    </div>
  );
}
