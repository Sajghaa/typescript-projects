export const mockUsers = [
  { id: 1, username: 'alice', name: 'Alice', avatar: '👩' },
  { id: 2, username: 'bob', name: 'Bob', avatar: '👨' },
  { id: 3, username: 'charlie', name: 'Charlie', avatar: '🧑' },
];

export const mockContacts = [
  { id: 1, name: 'Alice', avatar: '👩', lastMessage: 'Hey! How are you?' },
  { id: 2, name: 'Bob', avatar: '👨', lastMessage: 'See you tomorrow.' },
  { id: 3, name: 'Charlie', avatar: '🧑', lastMessage: 'Let’s catch up.' },
];

export const mockMessages = [
  { id: 1, contactId: 1, text: 'Hello Alice!', sender: 'me', timestamp: '2025-07-04T10:00:00' },
  { id: 2, contactId: 1, text: 'Hi! How are you?', sender: 'them', timestamp: '2025-07-04T10:01:00' },
  { id: 3, contactId: 2, text: 'Bob, ready for the meeting?', sender: 'me', timestamp: '2025-07-04T09:30:00' },
];