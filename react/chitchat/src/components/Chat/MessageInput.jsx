import React, { useState } from 'react';
import { useChat } from '../../contexts/ChatContext';
import Button from '../UI/Button';

function MessageInput({ contactId }) {
  const [text, setText] = useState('');
  const { sendMessage } = useChat();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(contactId, text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 dark:border-gray-700 flex gap-2 bg-white dark:bg-gray-900">
      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
      />
      <Button type="submit" variant="primary" className="rounded-full px-6">Send</Button>
    </form>
  );
}

export default MessageInput;