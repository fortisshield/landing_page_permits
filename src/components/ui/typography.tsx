import * as React from "react"
import { cn } from "@/lib/utils"

const typographyStyles = {
  h1: "text-4xl font-semibold tracking-tight",
  h2: "text-3xl font-semibold tracking-tight",
  h3: "text-2xl font-semibold tracking-tight",
  h4: "text-xl font-semibold tracking-tight",
  h5: "text-lg font-semibold tracking-tight",
  h6: "text-base font-semibold tracking-tight",
  body: "text-base font-normal",
  "body-sm": "text-sm font-normal",
  "body-xs": "text-xs font-normal",
  code: "text-sm font-mono",
}

type TypographyType = keyof typeof typographyStyles;

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  type?: TypographyType;
  as?: React.ElementType;
}

export function Typography({
  type = "body",
  as,
  className,
  children,
  ...props
}: TypographyProps) {
  let Component: React.ElementType = as || "p";
  
  if (!as) {
    if (type.startsWith("h")) {
      Component = type as React.ElementType;
    } else if (type === "code") {
      Component = "code";
    }
  }

  return (
    <Component
      className={cn(typographyStyles[type], className)}
      {...props}
    >
      {children}
    </Component>
  )
}
