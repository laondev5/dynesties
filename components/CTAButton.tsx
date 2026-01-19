import React, { useRef } from "react";
import { useHoverMagnet } from "../animations/useAnimations";

interface CTAButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "outline";
  className?: string;
}

const CTAButton: React.FC<CTAButtonProps> = ({
  children,
  onClick,
  variant = "primary",
  className = "",
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  useHoverMagnet(btnRef);

  const baseStyles =
    "px-8 py-4 rounded-full font-medium transition-all duration-300 relative overflow-hidden group";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    outline:
      "bg-transparent border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white",
  };

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export default CTAButton;
