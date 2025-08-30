import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// No other utilities needed for now.
// If js-cookie is to be strictly part of lib, it would be re-exported or wrapped here.
// But typically, it's imported directly where used (e.g., AuthContext).
