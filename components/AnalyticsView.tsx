
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import type { Loan } from '../types';

interface AnalyticsViewProps {
  loans: Loan[];
}

const COLORS = {
  active: '#4ade80', // green-400
  inactive: '#9ca3af', // gray-400
  fully_paid: '#60a5fa', // blue-400
};

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ loans }) => {
  const statusData = useMemo(() => {
    const counts = loans.reduce((acc, loan) => {
      acc[loan.status] = (acc[loan.status] || 0) + 1;
      return acc;
    }, {} as Record<Loan['status'], number>);

    return Object.entries(counts).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1).replace('_', ' '),
      value,
    }));
  }, [loans]);

  const monthlyInterestData = useMemo(() => {
    // This is a mock implementation. A real backend would provide aggregated data.
    const data = [
      { name: 'May', interest: 42000 },
      { name: 'Jun', interest: 45000 },
      { name: 'Jul', interest: 47000 },
      { name: 'Aug', interest: 46500 },
      { name: 'Sep', interest: 48500 },
      { name: 'Oct', interest: loans.reduce((sum, l) => sum + l.monthlyInterest, 0) },
    ];
    return data;
  }, [loans]);

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Loan Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase().replace(' ', '_') as keyof typeof COLORS]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Monthly Interest Collected (Last 6 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyInterestData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: number) => `Ksh ${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="interest" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
