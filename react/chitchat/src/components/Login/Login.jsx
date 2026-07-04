import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth'; // using the hook
import Button from '../UI/Button';

function Login() {
  const [username, setUsername] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username.trim());
    if (!success) alert('User not found! Try alice, bob, or charlie.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white">ChitChat</h1>
        <p className="text-center text-gray-500 dark:text-gray-400 mt-2">Login to start chatting</p>
        <form onSubmit={handleSubmit} className="mt-6">
          <input
            type="text"
            placeholder="Enter username (alice, bob, charlie)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <Button type="submit" className="w-full mt-4">Login</Button>
        </form>
      </div>
    </div>
  );
}

export default Login;