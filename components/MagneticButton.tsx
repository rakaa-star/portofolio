"use client";

import React from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  strength?: number;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
  title?: string;
  asAnchor?: boolean;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  type = "button",
  target,
  rel,
  title,
  asAnchor = false,
}: MagneticButtonProps) {
  const innerClassName = "inline-flex items-center w-full";
  const innerStyle: React.CSSProperties = {
    gap: "inherit",
    justifyContent: "inherit",
  };

  if (asAnchor && href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        title={title}
        className={`relative inline-flex items-center justify-center cursor-pointer select-none transition-all duration-200 active:scale-95 ${className}`}
      >
        <span className={innerClassName} style={innerStyle}>{children}</span>
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      title={title}
      className={`relative inline-flex items-center justify-center cursor-pointer select-none transition-all duration-200 active:scale-95 ${className}`}
    >
      <span className={innerClassName} style={innerStyle}>{children}</span>
    </button>
  );
}
