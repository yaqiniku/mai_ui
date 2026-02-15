"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "small" | "medium" | "large";
  iconSize?: number; // Custom icon size (override default)
  className?: string;
}

export default function Button({
  text,
  href,
  onClick,
  variant = "primary",
  size = "small",
  iconSize,
  className = "",
}: ButtonProps) {
  // Base styles
  const baseStyles =
    "inline-flex items-center justify-between gap-4 rounded-full border-2 border-gray-300 bg-white hover:shadow transition-all duration-300 group";

  // Size styles
  const sizeStyles = {
    small: "pl-4 pr-1 py-1 text-sm",
    medium: "pl-6 pr-1.5 py-1.5 text-base",
    large: "pl-8 pr-2 py-2 text-lg",
  };

  // Circle size based on button size
  const circleSizes = {
    small: "w-10 h-10",
    medium: "w-12 h-12",
    large: "w-14 h-14",
  };

  // Icon size based on button size
  const defaultIconSizes = {
    small: 16,
    medium: 20,
    large: 24,
  };

  // Use custom iconSize if provided, otherwise use default based on size
  const finalIconSize = iconSize || defaultIconSizes[size];

  const buttonClasses = `${baseStyles} ${sizeStyles[size]} ${className}`;

  // Content dengan text dan icon dalam circle yang berotasi saat hover
  const content = (
    <>
      <span className="font-semibold text-gray-900">{text}</span>
      <div
        className={`${circleSizes[size]} flex items-center justify-center rounded-full bg-blue-900 transition-transform duration-300 group-hover:rotate-45`}
      >
        <ArrowUpRight size={finalIconSize} className="text-white" />
      </div>
    </>
  );

  // Jika ada href, render sebagai Link
  if (href) {
    return (
      <Link href={href} className={buttonClasses}>
        {content}
      </Link>
    );
  }

  // Jika ada onClick, render sebagai button
  return (
    <button type="button" onClick={onClick} className={buttonClasses}>
      {content}
    </button>
  );
}
