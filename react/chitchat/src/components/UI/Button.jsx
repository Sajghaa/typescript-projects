import React from 'react';
import clsx from 'clsx';

function Button({ children, variant = 'primary', className, ...props }) {
  const base = 'px-4 py-2 rounded-lg font-semibold transition-colors duration-200';
  const variants = {
    primary: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    outline: 'border border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30',
  };
  return (
    <button className={clsx(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

export default Button;