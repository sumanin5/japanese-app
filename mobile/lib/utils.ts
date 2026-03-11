import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// shadcn-ui 经典的核心 CSS 类合并工具
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
