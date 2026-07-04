import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { mockMessages, mockContacts } from '../utils/mockData';

// Create context
const ChatContext = createContext();

// Initial state
const initialState = {
  contacts: mockContacts,
  messages: mockMessages,
  activeContactId: mockContacts[0]?.id || null,
};

// Reducer to handle state updates
function chatReducer(state, action) {
  switch (action.type) {
    case 'SET_ACTIVE_CONTACT':
      return { ...state, activeContactId: action.payload };

    case 'SEND_MESSAGE': {
      const newMsg = {
        id: Date.now(),
        contactId: action.payload.contactId,
        text: action.payload.text,
        sender: 'me',
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        messages: [...state.messages, newMsg],
      };
    }

    case 'RECEIVE_MESSAGE': {
      const newMsg = {
        id: Date.now() + 1,
        contactId: action.payload.contactId,
        text: action.payload.text,
        sender: 'them',
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        messages: [...state.messages, newMsg],
      };
    }

    default:
      return state;
  }
}

// Provider component
export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  // Simulate receiving a reply after 1-2 seconds
  const sendMessage = (contactId, text) => {
    // Send message (optimistic update)
    dispatch({ type: 'SEND_MESSAGE', payload: { contactId, text } });

    // Auto‑reply after random delay
    const delay = 1000 + Math.random() * 1500;
    setTimeout(() => {
      const replies = [
        "That's great!",
        "Tell me more.",
        "Interesting, I'll think about it.",
        "Got it!",
        "Sure, let's do that.",
        "Thanks for sharing!",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      dispatch({ type: 'RECEIVE_MESSAGE', payload: { contactId, text: reply } });
    }, delay);
  };

  // Context value
  const value = {
    state,
    dispatch,
    sendMessage,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

// Custom hook for using the context
export const useChat = () => useContext(ChatContext);