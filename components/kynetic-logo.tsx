import { cn } from "@/lib/utils"

export function KyneticLogo({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex size-9 shrink-0 items-center justify-center rounded bg-white", className)}>
      <svg viewBox="0 0 256 256" className="size-[72%]">
        <path d="M0 0H128L98 35H42V225L0 256Z" fill="#1F33C7" />
        <path d="M0 256L42 225H130V256Z" fill="#0F1A2E" />
        <path d="M75 90L165 0H225V45L110 160V195H75Z" fill="#1F33C7" />
        <path d="M125 135H160L190 170V220L160 185H125Z" fill="#FFD23F" />
        <path d="M170 256L220 215V170H256V215L215 256Z" fill="#0F1A2E" />
      </svg>
    </span>
  )
}
