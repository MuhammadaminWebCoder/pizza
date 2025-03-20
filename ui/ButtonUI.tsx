import { ButtonUIType } from "@/types/ButtonUIType";
import React, { FC } from "react";

const ButtonUI: FC<ButtonUIType> = ({ children, icon, iconPosition, extraClass,onClick }) => {
  return (
    <button onClick={onClick} className={`hover:opacity-90 duration-300 cursor-pointer flex items-center rounded-[30px] justify-center border-[2px] ${extraClass}`}>
      {iconPosition === "left" && icon}
      {children}
      {iconPosition === "right" && icon}
    </button>
  );
};

export default ButtonUI;
