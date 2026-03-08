import React from "react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm">
        <h1 className="mb-4 text-center text-4xl font-bold">
          営業日報システム
        </h1>
        <p className="text-center text-lg">
          営業担当者が日々の営業活動を記録・報告するシステム
        </p>
      </div>
    </main>
  );
}
