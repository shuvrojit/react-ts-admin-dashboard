import React, { useState, useEffect } from 'react';
import UserTable, { User } from '../components/UserTable';
import UserForm from '../components/UserForm';
import { getUsers, addUser, updateUser, deleteUser } from '../lib/mockApi';
import { UserFormData } from '../lib/schemas';
import { Plus } from 'lucide-react';

const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);

  const fetchUsers = async () => {
    const fetchedUsers = await getUsers() as User[];
    setUsers(fetchedUsers);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleOpenModal = (user: User | null = null) => {
    setUserToEdit(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setUserToEdit(null);
    setIsModalOpen(false);
  };

  const handleFormSubmit = async (data: UserFormData, userId?: number) => {
    if (userId) {
      await updateUser({ id: userId, ...data });
    } else {
      await addUser(data);
    }
    fetchUsers();
    handleCloseModal();
  };

  const handleDeleteUser = async (userId: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      await deleteUser(userId);
      fetchUsers();
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">User Management</h1>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add User
        </button>
      </div>

      <UserTable users={users} onEdit={handleOpenModal} onDelete={handleDeleteUser} />

      <UserForm
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
        userToEdit={userToEdit}
      />
    </div>
  );
};

export default UserManagementPage;
