import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

/** Word count used by the content gate (Latin + Arabic, whitespace separated). */
export const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
