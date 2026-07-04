import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { useAuth } from '../../contexts/AuthContext';
import Avatar from '../UI/Avatar';

function ChatList() {
  const { state, dispatch } = useChat();
  const { user } = useAuth();

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-3">
        <Avatar name={user.name} src={user.avatar} size="md" />
        <div>
          <p className="font-semibold text-gray-800 dark:text-white">{user.name}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Online</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {state.contacts.map(contact => (
          <div
            key={contact.id}
            onClick={() => dispatch({ type: 'SET_ACTIVE_CONTACT', payload: contact.id })}
            className={`flex items-center gap-3 p-4 cursor-pointer transition hover:bg-gray-100 dark:hover:bg-gray-800 ${
              state.activeContactId === contact.id ? 'bg-gray-100 dark:bg-gray-800' : ''
            }`}
          >
            <Avatar name={contact.name} src={contact.avatar} size="md" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-800 dark:text-white">{contact.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{contact.lastMessage}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChatList;