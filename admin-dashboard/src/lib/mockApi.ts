// Mock data for the chart
const chartData = [
  { name: 'Jan', users: 400 },
  { name: 'Feb', users: 300 },
  { name: 'Mar', users: 600 },
  { name: 'Apr', users: 800 },
  { name: 'May', users: 500 },
  { name: 'Jun', users: 700 },
];

export const getChartData = (): Promise<{ name: string; users: number }[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(chartData);
    }, 500); // Simulate network delay
  });
};

// Mock data for users table
let users = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: 'Editor' },
  { id: 3, name: 'Sam Green', email: 'sam.green@example.com', role: 'Viewer' },
  { id: 4, name: 'Alice Brown', email: 'alice.brown@example.com', role: 'Editor' },
];

export const getUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(users);
    }, 300);
  });
};

export const addUser = (user) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newUser = { ...user, id: Math.max(...users.map(u => u.id)) + 1 };
      users.push(newUser);
      resolve(newUser);
    }, 300);
  });
};

export const updateUser = (updatedUser) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      users = users.map(user => user.id === updatedUser.id ? updatedUser : user);
      resolve(updatedUser);
    }, 300);
  });
};

export const deleteUser = (userId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      users = users.filter(user => user.id !== userId);
      resolve({ success: true });
    }, 300);
  });
};
