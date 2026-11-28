import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

type Props = SelectHTMLAttributes<HTMLSelectElement>;

export function NativeSelect({ className = "", children, ...props }: Props) {
  return <span className="relative block w-full">
    <select {...props} style={{ paddingInline: 12, WebkitAppearance: "none", appearance: "none", ...props.style }} className={`box-border h-10 w-full rounded-[10px] border border-[#dbe2ec] bg-white text-xs text-[#334155] focus-visible:border-[#e60012] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e60012]/15 disabled:bg-slate-50 ${className}`}>
      {children}
    </select>
    <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-[#334155]" style={{ right: 12 }} />
  </span>;
}
