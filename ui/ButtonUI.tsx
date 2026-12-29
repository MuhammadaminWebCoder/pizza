import { ButtonUIType } from "@/types/ButtonUIType";
import React, { FC } from "react";
import { cn } from "@/lib/utils";

const sizeClasses = {
  default: "min-h-10 px-5 py-2 text-sm",
  sm: "min-h-9 px-4 py-2 text-sm",
  lg: "min-h-12 px-7 py-3 text-base",
  icon: "h-10 w-10 p-0",
};

const ButtonUI: FC<ButtonUIType> = ({
  children,
  icon,
  iconPosition,
  extraClass,
  bgColor,
  size = "default",
  type = "button",
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border-2 font-bold leading-none transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60",
        bgColor
          ? "border-transparent bg-[#FE5F1E] text-white hover:bg-[#e85012]"
          : "border-[#EB5A1E] bg-white text-[#EB5A1E] hover:bg-orange-50",
        sizeClasses[size],
        extraClass,
        className
      )}
      {...props}
    >
      {iconPosition === "left" && icon}
      {children}
      {iconPosition === "right" && icon}
    </button>
  );
};

export default ButtonUI;
