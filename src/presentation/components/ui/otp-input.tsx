import { OTPField } from "@base-ui/react/otp-field"

import { cn } from "@/presentation/lib/utils"

type OtpInputProps = {
  id?: string
  value: string
  onValueChange: (value: string) => void
  onComplete?: (value: string) => void
  length?: number
  className?: string
}

export function OtpInput({
  id,
  value,
  onValueChange,
  onComplete,
  length = 6,
  className,
}: OtpInputProps) {
  const half = Math.floor(length / 2)

  return (
    <OTPField.Root
      id={id}
      data-slot="otp-field"
      length={length}
      value={value}
      onValueChange={(next) => onValueChange(next)}
      onValueComplete={(next) => onComplete?.(next)}
      validationType="numeric"
      className={cn("flex items-center justify-center gap-2", className)}
    >
      {Array.from({ length }, (_, index) => (
        <span key={index} className="contents">
          {index === half && (
            <OTPField.Separator
              aria-hidden
              className="mx-0.5 h-0.5 w-2.5 rounded-full bg-border"
            />
          )}
          <OTPField.Input
            aria-label={index > 0 ? `인증 코드 ${index + 1}번째 자리` : undefined}
            className="metric-figure size-11 rounded-xl border border-input bg-card text-center text-lg font-semibold text-foreground transition-colors duration-150 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-filled:border-primary dark:bg-background/60 sm:size-12"
          />
        </span>
      ))}
    </OTPField.Root>
  )
}
