// src/components/ui/Skeleton.jsx
export function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse bg-gray-200 rounded-xl ${className}`}
    ></div>
  );
}
