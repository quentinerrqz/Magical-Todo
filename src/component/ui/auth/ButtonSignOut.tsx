"use client";
import { signOut } from "next-auth/react";
import React from "react";

const ButtonSignOut = () => {
  return (
    <button
      onClick={async () => {
        await signOut();
      }}
      className="rounded bg-red-500 px-4 py-2 text-white"
    >
      Sign out
    </button>
  );
};

export default ButtonSignOut;
