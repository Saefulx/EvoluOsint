import * as React from "react";
import { cn } from "./utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn("w-full rounded-xl border px-3 py-2 text-sm", className)} {...props} />
  )
);
Input.displayName = "Input";
export default Input;
