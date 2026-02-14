"use client";

import { useEffect } from "react";
import { fireValentineConfetti } from "@/lib/confetti";

export function CelebrationScreen() {
  useEffect(() => {
    fireValentineConfetti();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-8 text-center px-4 pb-12">
      {/* Hero */}
      <div
        className="text-7xl md:text-8xl"
        style={{ animation: "heartbeat 1s ease-in-out infinite" }}
      >
        🎉
      </div>

      <div className="space-y-3">
        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary"
          style={{ fontFamily: "var(--font-dancing), cursive" }}
        >
          Yay! You said YES!
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto">
          You&apos;ve made me the happiest person in the world! 🥰
        </p>
      </div>

      {/* Final message */}
      <div className="space-y-2 mt-4">
        <h2
          className="text-3xl md:text-4xl font-bold text-primary"
          style={{ fontFamily: "var(--font-dancing), cursive" }}
        >
          Happy Valentine&apos;s Day!
        </h2>
      </div>
    </div>
  );
}
