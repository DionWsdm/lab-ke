import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

const PROJECT_URL = process.env.NODE_ENV === "development" ? "http://localhost:3000" : "https://lab-ke.vercel.app"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export async function serverFetch(route: string)
{
  try {
    const ENDPOINT_URL = PROJECT_URL + route;
    const res = await fetch(ENDPOINT_URL);
    const json = await res.json();

    return json;

  } catch (error) {
    console.log(error);
    throw error;
  } 
}
