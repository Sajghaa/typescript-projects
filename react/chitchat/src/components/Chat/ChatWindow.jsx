import React, { useRef, useEffect } from 'react';
import { useChat } from '../../contexts/ChatContext';
import { useAuth } from '../../contexts/AuthContext';
import Message from './Message';
import MessageInput from './MessageInput';

function ChatWindow() {
  const { state } = useChat();
  const { user } = useAuth();
  const messagesEndRef = useRef(null);

  const activeContact = state.contacts.find(c => c.id === state.activeContactId);
  const contactMessages = state.messages.filter(m => m.contactId === state.activeContactId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [contactMessages]);

  if (!activeContact) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400">
        Select a contact to start chatting.
      </div>
    );
  }

  return (
    <>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-3">
        <span className="text-2xl">{activeContact.avatar}</span>
        <span className="font-semibold text-gray-800 dark:text-white">{activeContact.name}</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900/50">
        {contactMessages.map(msg => (
          <Message key={msg.id} message={msg} isOwn={msg.sender === 'me'} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <MessageInput contactId={activeContact.id} />
    </>
  );
}

export default ChatWindow;