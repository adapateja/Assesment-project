import React from 'react';
import { useStore } from '../context/Store';
import API from '../api/client';
import { toast } from 'react-toastify';

const sampleHobbies = ['football', 'coding', 'music', 'reading', 'gaming', 'hiking'];

const Sidebar = () => {
  const { refresh } = useStore();

  const addUser = async () => {
    const username = prompt('Enter username:');
    if (!username) return;

    try {
      await API.post('/users', { username, hobbies: sampleHobbies });
      toast.success('User added!');
      refresh();
    } catch (err) {
      toast.error('Failed to add user');
    }
  };

  return (
    <div>
      <button onClick={addUser}>Add User</button>
    </div>
  );
};

export default Sidebar;
