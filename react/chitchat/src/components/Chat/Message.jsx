import React from 'react';
import clsx from 'clsx';

function Message({ message, isOwn }) {
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={clsx('flex', isOwn ? 'justify-end' : 'justify-start')}>
      <div
        className={clsx(
          'max-w-[70%] px-4 py-2 rounded-2xl shadow-sm',
          isOwn
            ? 'bg-indigo-600 text-white rounded-br-none'
            : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-bl-none'
        )}
      >
        <p className="text-sm">{message.text}</p>
        <p className={clsx('text-xs mt-1', isOwn ? 'text-indigo-200' : 'text-gray-400 dark:text-gray-500')}>
          {time}
        </p>
      </div>
    </div>
  );
}

export default Message;