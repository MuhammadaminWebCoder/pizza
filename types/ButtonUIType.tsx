import { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonUIType extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  size?: "default" | "sm" | "lg" | "icon";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  extraClass?: string;
  bgColor?: boolean;
}
