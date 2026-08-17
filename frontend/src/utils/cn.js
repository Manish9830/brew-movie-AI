import { clsx } from "clsx";

/**
 * Merges class names conditionally (clsx wrapper).
 * Usage: cn("base", condition && "extra", { active: isActive })
 */
export const cn = (...args) => clsx(args);
