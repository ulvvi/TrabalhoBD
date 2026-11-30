import React from 'react';

interface QueryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  isSelected?: boolean;
}

export function QueryButton({
  title,
  subtitle,
  icon,
  isSelected = false,
  className = '',
  type = 'button',
  ...props
}: QueryButtonProps) {
  return (
    <button
      type={type}
      aria-pressed={isSelected}
      className={`w-full flex items-center gap-3 p-4 rounded-lg border text-left transition-colors cursor-pointer ${
        isSelected
          ? 'bg-[#0a2540] border-[#0a2540] text-white'
          : 'bg-white border-slate-600 text-slate-900 hover:bg-slate-50'
      } ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0 text-xl">{icon}</span>}

      <div className="flex flex-col gap-1">
        <span className="font-bold text-sm leading-tight">{title}</span>
        <span
          className={`text-xs ${
            isSelected ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </span>
      </div>
    </button>
  );
}

export default QueryButton;