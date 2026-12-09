import { cva, type VariantProps } from "class-variance-authority";
import { WarBadge } from "@warlockcode/warui-react";
import * as React from "react";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        accent: "border-transparent bg-accent text-accent-foreground",
        outline: "text-foreground",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

const WAR = {
  default: { variant: "primary", appearance: "filled" },
  secondary: { variant: "neutral", appearance: "soft" },
  accent: { variant: "primary", appearance: "soft" },
  outline: { variant: "neutral", appearance: "outlined" },
  destructive: { variant: "danger", appearance: "filled" },
} as const;

function Badge({ className, variant, children, ...props }: BadgeProps) {
  return (
    <WarBadge standalone className={className} {...WAR[variant ?? "default"]} {...(props as object)}>
      {children}
    </WarBadge>
  );
}

export { Badge, badgeVariants };
