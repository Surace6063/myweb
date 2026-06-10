import React from "react";

interface MaxWidthContainerProps {
  children: React.ReactNode;
  className?: string; // optional additional classes
}

export default function MaxWidthContainer({ children, className = "" }: MaxWidthContainerProps) {
  return (
    <div
      className={`mx-auto px-4 sm:px-6 md:px-8 lg:px-12 max-w-screen-xl w-full ${className}`}
    >
      {children}
    </div>
  );
}
