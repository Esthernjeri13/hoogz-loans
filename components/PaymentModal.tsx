
import React, { useState } from 'react';
import type { Loan } from '../types';

interface PaymentModalProps {
  loan: Loan;
  onClose: () => void;
  onSave: (payment: { amount: number; paymentDate: string; notes?: string }) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ loan, onClose, onSave }) => {
  const [amount, setAmount] = useState(loan.monthlyInterest.toString());
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const paymentAmount = parseFloat(amount);
    if (!isNaN(paymentAmount) && paymentAmount > 0) {
      onSave({
        amount: paymentAmount,
        paymentDate: new Date().toISOString(),
        notes,
      });
    }
  };

  const currentMonthYear = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
      <div className="relative mx-auto p-8 border w-full max-w-lg shadow-lg rounded-md bg-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900">Record Payment for {loan.borrower.name}</h3>
          <div className="mt-4 text-left bg-gray-100 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Monthly Interest: <span className="font-semibold">Ksh {loan.monthlyInterest.toLocaleString()}</span></p>
            <p className="text-sm text-gray-600">Paid this month ({currentMonthYear}): <span className="font-semibold">Ksh 0</span></p>
            <p className="text-sm text-gray-600">Remaining this month: <span className="font-semibold">Ksh {loan.monthlyInterest.toLocaleString()}</span></p>
          </div>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Payment Amount (KES)</label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                required
              />
            </div>
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Notes (Optional)</label>
              <textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Save Payment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
