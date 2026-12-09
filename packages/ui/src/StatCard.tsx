import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  description: string;
}

export function StatCard({
  title,
  value,
  icon,
  description
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200
      bg-white p-5 shadow-sm dark:border-slate-700
      dark:bg-slate-800">

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500
          dark:text-slate-400">
          {title}
        </p>

        <div className="rounded-lg bg-indigo-100
          p-2 text-indigo-600">
          {icon}
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-bold">
        {value}
      </h2>

      <p className="mt-2 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}
