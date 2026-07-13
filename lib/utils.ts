import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

const PROJECT_URL = process.env.NODE_ENV === "development" ? "http://localhost:3000" : "https://lab-ke.vercel.app"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
