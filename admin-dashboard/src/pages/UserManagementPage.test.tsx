import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import UserManagementPage from './UserManagementPage';
import * as api from '../lib/mockApi';

// Mock the API module
vi.mock('../lib/mockApi');

const mockUsers = [
  { id: 1, name: 'Test User 1', email: 'test1@example.com', role: 'Admin' },
  { id: 2, name: 'Test User 2', email: 'test2@example.com', role: 'Editor' },
];

describe('UserManagementPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (api.getUsers as vi.Mock).mockResolvedValue([...mockUsers]); // Use a copy
    (api.deleteUser as vi.Mock).mockResolvedValue({ success: true });
    (api.addUser as vi.Mock).mockImplementation(user => Promise.resolve({ id: 3, ...user }));
  });

  it('fetches and displays users on mount', async () => {
    render(
      <MemoryRouter>
        <UserManagementPage />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /user management/i })).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Test User 1')).toBeInTheDocument();
      expect(screen.getByText('test1@example.com')).toBeInTheDocument();
      expect(screen.getByText('Test User 2')).toBeInTheDocument();
    });
  });

  it('opens the add user modal when "Add User" is clicked', async () => {
    render(
      <MemoryRouter>
        <UserManagementPage />
      </MemoryRouter>
    );

    // Wait for initial users to load
    await waitFor(() => {
      expect(screen.getByText('Test User 1')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /add user/i }));

    await waitFor(() => {
      // The modal is identified by its title
      expect(screen.getByRole('heading', { name: /add user/i })).toBeInTheDocument();
    });
  });
});
