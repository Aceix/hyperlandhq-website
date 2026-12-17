import React from "react";
import { Link } from "react-router-dom";

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  to,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}) => {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50";

  const variants = {
    primary: "bg-primary hover:bg-primary-hover dark:bg-primary-hover dark:hover:bg-primary text-white",
    secondary:
      "bg-surface-muted hover:bg-surface-strong text-ink",
    outline:
      "border border-line-strong hover:border-ink-muted text-ink-body hover:text-ink shadow-sm",
  };

  const combinedClasses = `${baseStyles} ${className.includes(variants[variant]) ? '' : variants[variant]} ${className}`;

  if (to) {
    const isExternal = to.startsWith("http") || to.startsWith("mailto:");

    if (isExternal) {
      return (
        <a
          href={to}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }

    return (
      <Link to={to} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};
