import React from "react";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  circle?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = "100%",
  height = "1rem",
  circle = false,
  className,
  ...props
}) => {
  const style = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
  };

  return (
    <div
      style={style}
      className={`
        bg-gray-200 dark:bg-slate-700 animate-pulse
        ${circle ? "rounded-full" : "rounded-md"}
        ${className || ""}
      `}
      {...props}
    />
  );
};

interface SkeletonLineProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
}

export const SkeletonLine: React.FC<SkeletonLineProps> = ({
  count = 3,
  className,
  ...props
}) => {
  return (
    <div className={`space-y-2 ${className || ""}`} {...props}>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton
          key={i}
          width={i === count - 1 ? "80%" : "100%"}
          height="0.875rem"
        />
      ))}
    </div>
  );
};

interface SkeletonCardProps {
  count?: number;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ count = 3 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700">
          <Skeleton width="60%" height="1.25rem" />
          <SkeletonLine count={2} />
        </div>
      ))}
    </div>
  );
};
