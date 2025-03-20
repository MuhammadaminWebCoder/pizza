import { ReactNode } from "react";

export interface ButtonUIType {
  children: ReactNode;
  size?: "default" | "sm" | "lg" | "icon";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  extraClass?: string;
  bgColor?: boolean;
  onClick?:any
}
