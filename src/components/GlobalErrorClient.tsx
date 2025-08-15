"use client";

import React from "react";

export default function GlobalErrorClient({ reset }: { reset?: () => void }) {
  return (
    <div>
      <button
        onClick={() => reset?.()}
        className="inline-block px-4 py-2 rounded-md bg-primary text-primary-foreground hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-offset-2"
      >
        Try again
      </button>
    </div>
  );
}
