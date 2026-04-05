"use client"

import { Package } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background border-border shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_15px_rgba(37,99,235,0.3)]">
            <Package className="h-5 w-5" />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-foreground">
            Product Manager
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="h-8 w-8 rounded-full border border-border bg-muted flex items-center justify-center overflow-hidden">
             <span className="text-xs font-mono text-muted-foreground">Ad</span>
          </div>
        </div>
      </div>
    </header>
  );
}
