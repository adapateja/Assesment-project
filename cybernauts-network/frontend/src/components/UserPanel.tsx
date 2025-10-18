import React from 'react';
import { useStore } from '../context/Store';
import API from '../api/client';
import { toast } from 'react-toastify';

const UserPanel = () => {
  const { refresh } = useStore();

  const deleteUser = async (id: string) => {
    if (!confirm('Are you sure?')) return;

    try {
      await API.delete(`/users/${id}`);
      toast.success('User deleted!');
      refresh();
    } catch (err) {
      toast.error('Failed to delete user');
    }
  };

  return <div>User panel works</div>;
};

export default UserPanel;
