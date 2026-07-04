import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Login from '../Login/Login'; // we'll create this
import ChatList from '../Chat/ChatList';
import ChatWindow from '../Chat/ChatWindow';

function MainLayout() {
  const { user } = useAuth();

  if (!user) return <Login />;

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-80 border-r border-gray-200 dark:border-gray-700">
        <ChatList />
      </div>
      <div className="flex-1 flex flex-col">
        <ChatWindow />
      </div>
    </div>
  );
}

export default MainLayout;