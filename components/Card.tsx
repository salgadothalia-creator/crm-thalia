import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ className, ...props }) => (
  <div
    className={`
      bg-white dark:bg-slate-900
      rounded-lg border border-gray-200 dark:border-slate-700
      shadow-md hover:shadow-lg transition-shadow duration-200
      ${className || ""}
    `}
    {...props}
  />
);

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardHeader: React.FC<CardHeaderProps> = ({ className, ...props }) => (
  <div className={`border-b border-gray-200 dark:border-slate-700 p-6 ${className || ""}`} {...props} />
);

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardContent: React.FC<CardContentProps> = ({ className, ...props }) => (
  <div className={`p-6 ${className || ""}`} {...props} />
);

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardFooter: React.FC<CardFooterProps> = ({ className, ...props }) => (
  <div className={`border-t border-gray-200 dark:border-slate-700 p-6 flex gap-3 ${className || ""}`} {...props} />
);

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export const CardTitle: React.FC<CardTitleProps> = ({ className, ...props }) => (
  <h3 className={`text-xl font-semibold text-gray-900 dark:text-white ${className || ""}`} {...props} />
);
