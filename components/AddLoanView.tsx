
import React, { useState, useEffect, useMemo } from 'react';
import type { Loan, Manager } from '../types';

interface AddLoanViewProps {
  managers: Manager[];
  currentUser?: Manager;
  onSave: (loanData: Omit<Loan, 'id' | 'payments' | 'overdue'>) => void;
  onCancel: () => void;
}

export const AddLoanView: React.FC<AddLoanViewProps> = ({ managers, currentUser, onSave, onCancel }) => {
  const [borrowerName, setBorrowerName] = useState('');
  const [phone, setPhone] = useState('');
  const [principal, setPrincipal] = useState('');
  const [interestRate, setInterestRate] = useState('10');
  const [dueDay, setDueDay] = useState('');
  const [managerId, setManagerId] = useState(currentUser?.id || '');

  const monthlyInterest = useMemo(() => {
    const p = parseFloat(principal);
    const r = parseFloat(interestRate);
    if (!isNaN(p) && !isNaN(r) && p > 0 && r > 0) {
      return (p * r) / 100;
    }
    return 0;
  }, [principal, interestRate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(principal);
    const r = parseFloat(interestRate);
    const d = parseInt(dueDay, 10);

    if (isNaN(p) || isNaN(r) || isNaN(d) || !borrowerName.trim() || !managerId) {
      alert('Please fill out all required fields correctly.');
      return;
    }

    const today = new Date();
    const nextDueDate = new Date(today.getFullYear(), today.getMonth(), d);
    if (nextDueDate <= today) {
        nextDueDate.setMonth(nextDueDate.getMonth() + 1);
    }

    onSave({
      borrower: { id: `b-new-${Date.now()}`, name: borrowerName.trim(), phone: phone.trim() },
      principal: p,
      interestRate: r,
      monthlyInterest,
      outstandingBalance: p,
      dueDay: d,
      nextDueDate: nextDueDate.toISOString(),
      status: 'active',
      managerId,
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Add New Loan</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="borrowerName" className="block text-sm font-medium text-gray-700">Borrower's Name</label>
            <input type="text" id="borrowerName" value={borrowerName} onChange={e => setBorrowerName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number (Optional)</label>
            <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label htmlFor="principal" className="block text-sm font-medium text-gray-700">Loan Amount (KES)</label>
            <input type="number" id="principal" value={principal} onChange={e => setPrincipal(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label htmlFor="interestRate" className="block text-sm font-medium text-gray-700">Interest Rate (%)</label>
            <input type="number" id="interestRate" value={interestRate} onChange={e => setInterestRate(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Monthly Interest</label>
            <div className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm">Ksh {monthlyInterest.toLocaleString()}</div>
          </div>
          <div>
            <label htmlFor="dueDay" className="block text-sm font-medium text-gray-700">Due Day of Month (e.g., 9)</label>
            <input type="number" id="dueDay" min="1" max="31" value={dueDay} onChange={e => setDueDay(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="manager" className="block text-sm font-medium text-gray-700">Relation Manager</label>
            <select id="manager" value={managerId} onChange={e => setManagerId(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <option value="" disabled>Select a manager</option>
              {managers.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex justify-end space-x-4 pt-4">
          <button type="button" onClick={onCancel} className="px-6 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-medium">Cancel</button>
          <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium">Save Loan</button>
        </div>
      </form>
    </div>
  );
};
