
import React, { useState, useMemo } from 'react';
import { SummaryCard } from './SummaryCard';
import { LoanCard } from './LoanCard';
import type { Loan, Manager, Payment } from '../types';
import { PlusIcon } from './icons/PlusIcon';

interface DashboardProps {
  loans: Loan[];
  managers: Manager[];
  onAddNewLoan: () => void;
  // FIX: Update the type of the `payment` parameter to align with the data passed from the `PaymentModal`.
  onRecordPayment: (loanId: string, payment: Omit<Payment, 'id' | 'principalAmount' | 'interestAmount'>) => void;
  onToggleActive: (loanId: string) => void;
  onManagerChange: (loanId: string, managerId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ loans, managers, onAddNewLoan, onRecordPayment, onToggleActive, onManagerChange }) => {
  const [filterName, setFilterName] = useState('');
  const [sortBy, setSortBy] = useState('dueDay');

  const summary = useMemo(() => {
    const activeLoans = loans.filter(l => l.status === 'active');
    return {
      activeCount: activeLoans.length,
      totalPrincipal: activeLoans.reduce((sum, l) => sum + l.principal, 0),
      totalMonthlyInterest: activeLoans.reduce((sum, l) => sum + l.monthlyInterest, 0),
      overdueCount: loans.filter(l => l.overdue).length,
    };
  }, [loans]);

  const filteredAndSortedLoans = useMemo(() => {
    return loans
      .filter(loan => loan.borrower.name.toLowerCase().includes(filterName.toLowerCase()))
      .sort((a, b) => {
        switch (sortBy) {
          case 'dueDay':
            return a.dueDay - b.dueDay;
          case 'name':
            return a.borrower.name.localeCompare(b.borrower.name);
          case 'outstandingBalance':
            return b.outstandingBalance - a.outstandingBalance;
          case 'manager':
            const managerA = managers.find(m => m.id === a.managerId)?.name || '';
            const managerB = managers.find(m => m.id === b.managerId)?.name || '';
            return managerA.localeCompare(managerB);
          default:
            return 0;
        }
      });
  }, [loans, filterName, sortBy, managers]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard title="Active Loans" value={summary.activeCount.toString()} />
        <SummaryCard title="Total Principal" value={`Ksh ${summary.totalPrincipal.toLocaleString()}`} />
        <SummaryCard title="Total Monthly Interest" value={`Ksh ${summary.totalMonthlyInterest.toLocaleString()}`} />
        <SummaryCard title="Overdue Loans" value={summary.overdueCount.toString()} color="text-red-500" />
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 bg-white p-4 rounded-lg shadow">
        <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Enter name..."
              value={filterName}
              onChange={(e) => setFilterName(e.target.value)}
              className="border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="dueDay">Sort by Due Date</option>
              <option value="name">Sort by Name</option>
              <option value="outstandingBalance">Sort by Outstanding</option>
              <option value="manager">Sort by Manager</option>
            </select>
        </div>
        <button
          onClick={onAddNewLoan}
          className="flex items-center justify-center w-full md:w-auto px-6 py-2 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add New Loan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAndSortedLoans.map(loan => (
          <LoanCard 
            key={loan.id} 
            loan={loan} 
            managers={managers} 
            onRecordPayment={onRecordPayment}
            onToggleActive={onToggleActive}
            onManagerChange={onManagerChange}
          />
        ))}
      </div>
    </div>
  );
};
