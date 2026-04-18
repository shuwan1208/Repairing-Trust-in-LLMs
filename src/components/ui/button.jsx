import React from 'react';

const variants = {
  default: 'bg-slate-900 text-white hover:bg-slate-800 border-transparent',
  outline: 'border border-border bg-white text-foreground hover:bg-slate-50',
  ghost: 'border border-transparent bg-transparent text-foreground hover:bg-slate-100',
};

const sizes = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 px-3 text-sm',
};

export function Button({
  className = '',
  variant = 'default',
  size = 'default',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-50',
        variants[variant] ?? variants.default,
        sizes[size] ?? sizes.default,
        className,
      ].join(' ')}
      {...props}
    />
  );
}
