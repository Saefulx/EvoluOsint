"use client";
import * as React from "react";

type Ctx = { value: string; onValueChange?: (v: string)=>void };
const SelectCtx = React.createContext<Ctx>({ value: "All" });

export function Select({ value, onValueChange, children }:
  { value: string; onValueChange: (v:string)=>void; children: React.ReactNode }) {
  return <SelectCtx.Provider value={{ value, onValueChange }}>{children}</SelectCtx.Provider>;
}
export function SelectTrigger({ className, children }:{ className?: string; children?: React.ReactNode }){
  return <div className={className}>{children}</div>;
}
export function SelectValue({ placeholder }:{ placeholder?: string }){
  return <div className="hidden" data-placeholder={placeholder} />;
}
export function SelectContent({ children }:{ children?: React.ReactNode }){
  return <div className="mt-2 inline-flex gap-2">{children}</div>;
}
export function SelectItem({ value, children }:{ value: string; children?: React.ReactNode }){
  const { onValueChange } = React.useContext(SelectCtx);
  return (
    <button
      type="button"
      className="rounded-lg border px-2 py-1 text-sm hover:bg-slate-50"
      onClick={()=> onValueChange && onValueChange(value)}
    >
      {children}
    </button>
  );
}
