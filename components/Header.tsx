"use client";
import { Badge } from "@/components/ui/badge";

export default function Header({ right }: { right?: React.ReactNode }){
  return (
    <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-cyan-600 shadow-inner" />
          <h1 className="text-xl font-bold tracking-tight">EvoluOsint</h1>
          <Badge className="ml-2" variant="secondary">Demo</Badge>
        </div>
        {right}
      </div>
    </header>
  );
}
