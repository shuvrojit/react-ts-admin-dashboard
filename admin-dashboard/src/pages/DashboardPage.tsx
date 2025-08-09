import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getChartData } from '../lib/mockApi';
import { DollarSign, Users, ShoppingCart } from 'lucide-react';

const StatCard = ({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) => (
  <div className="p-6 bg-white rounded-lg shadow-md">
    <div className="flex items-center">
      <div className="p-3 bg-indigo-100 rounded-full">
        {icon}
      </div>
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </div>
    </div>
  </div>
);

const DashboardPage: React.FC = () => {
  const [data, setData] = useState<{ name: string; users: number }[]>([]);

  useEffect(() => {
    getChartData().then(setData);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Revenue" value="$45,231.89" icon={<DollarSign className="w-6 h-6 text-indigo-600" />} />
        <StatCard title="New Users" value="+2,350" icon={<Users className="w-6 h-6 text-indigo-600" />} />
        <StatCard title="Sales" value="+1,980" icon={<ShoppingCart className="w-6 h-6 text-indigo-600" />} />
      </div>

      <div className="p-6 mt-8 bg-white rounded-lg shadow-md">
        <h2 className="mb-4 text-xl font-semibold">User Growth</h2>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="users" stroke="#8884d8" activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
