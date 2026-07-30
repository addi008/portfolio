import { HTMLAttributes, forwardRef } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  hud?: boolean;
}

/**
 * Base glass-panel surface used across the site. Pass `hud` to add the
 * cyan/violet corner-bracket signature framing.
 */
export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className = "", hud = false, children, ...rest }, ref) => {
    return (
      <div
        ref={ref}
        className={`glass ${hud ? "hud-frame" : ""} ${className}`.trim()}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
