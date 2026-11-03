import React from "react";

interface AvatarProps {
  src?: string;
  name?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const INITIAL_COLORS = [
  "#7881ff",
  "#f97066",
  "#f0b429",
  "#2dd4bf",
  "#c084fc",
  "#fb7185",
];

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-12 h-12 text-lg",
  lg: "w-28 h-28 text-4xl",
};

const colorForName = (name: string): string => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return INITIAL_COLORS[Math.abs(hash) % INITIAL_COLORS.length];
};

export const Avatar: React.FC<AvatarProps> = ({ src, name = "", size = "md", className = "" }) => {
  if (src) {
    return (
      <div
        className={`${sizeClasses[size]} ${className} shrink-0 bg-center bg-cover bg-no-repeat rounded-full`}
        style={{ backgroundImage: `url(${src})` }}
      />
    );
  }

  return (
    <div
      className={`${sizeClasses[size]} ${className} shrink-0 rounded-full flex items-center justify-center font-semibold text-white`}
      style={{ backgroundColor: colorForName(name || "?") }}
    >
      {name?.trim()?.[0]?.toUpperCase() || "?"}
    </div>
  );
};
