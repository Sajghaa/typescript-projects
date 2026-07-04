import React from 'react';
import clsx from 'clsx';

function Avatar({ name, src, size = 'md' }) {
  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-14 h-14 text-2xl',
  };
  const fallback = name ? name.charAt(0).toUpperCase() : '?';

  return (
    <div className={clsx('rounded-full flex items-center justify-center bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300', sizes[size])}>
      {src ? src : fallback}
    </div>
  );
}

export default Avatar;