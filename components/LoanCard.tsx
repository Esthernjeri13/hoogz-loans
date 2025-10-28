
import React, { useState, useMemo } from 'react';
import type { Loan, Manager, Payment } from '../types';
import { PaymentModal } from './PaymentModal';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';

interface LoanCardProps {
    loan: Loan;
    managers: Manager[];
    // FIX: Correct the type of the `payment` parameter for `onRecordPayment`. It should not include
    // `principalAmount` or `interestAmount` as these are calculated in the parent component.
    onRecordPayment: (loanId: string, payment: Omit<Payment, 'id' | 'principalAmount' | 'interestAmount'>) => void;
    onToggleActive: (loanId: string) => void;
    onManagerChange: (loanId: string, managerId: string) => void;
}

const LoanDetailRow: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="flex justify-between text-sm py-1">
        <span className="text-gray-500">{label}:</span>
        <span className="font-medium text-gray-800 text-right">{value}</span>
    </div>
);

export const LoanCard: React.FC<LoanCardProps> = ({ loan, managers, onRecordPayment, onToggleActive, onManagerChange }) => {
    const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
    const [showHistory, setShowHistory] = useState(false);

    const manager = useMemo(() => managers.find(m => m.id === loan.managerId), [managers, loan.managerId]);
    const managerColor = manager?.color || '#ccc';

    const renderStatusIcon = () => {
        if (loan.status === 'fully_paid') {
            return <div className="flex items-center text-green-600"><CheckCircleIcon className="h-5 w-5 mr-1" /> Paid</div>;
        }
        if (loan.status === 'inactive') {
            return <div className="flex items-center text-gray-500"><XCircleIcon className="h-5 w-5 mr-1" /> Inactive</div>;
        }
        return <div className="flex items-center text-yellow-600"><XCircleIcon className="h-5 w-5 mr-1" /> Unpaid</div>;
    };
    
    return (
        <div className={`bg-white rounded-lg shadow-lg overflow-hidden flex transition-opacity duration-300 ${loan.status === 'inactive' ? 'opacity-50' : 'opacity-100'}`}>
            <div style={{ backgroundColor: managerColor }} className="w-2 flex-shrink-0"></div>
            <div className="p-5 flex-grow relative">
                {loan.overdue && loan.status === 'active' && (
                    <div className="absolute top-2 right-2 bg-red-100 text-red-800 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center animate-pulse">
                        <ExclamationTriangleIcon className="h-4 w-4 mr-1"/>
                        OVERDUE
                    </div>
                )}
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-gray-900">{loan.borrower.name}</h3>
                    <div className="text-sm font-semibold">{renderStatusIcon()}</div>
                </div>

                <div className="mt-4 space-y-2">
                    <LoanDetailRow label="Principal" value={`Ksh ${loan.principal.toLocaleString()}`} />
                    <LoanDetailRow label="Interest Rate" value={`${loan.interestRate}%`} />
                    <LoanDetailRow label="Monthly Interest" value={`Ksh ${loan.monthlyInterest.toLocaleString()}`} />
                    <LoanDetailRow label="Outstanding" value={`Ksh ${loan.outstandingBalance.toLocaleString()}`} />
                    <LoanDetailRow label="Phone" value={loan.borrower.phone || 'N/A'} />
                    <LoanDetailRow label="Due Date" value={`Recurring: ${loan.dueDay}${loan.dueDay === 1 ? 'st' : loan.dueDay === 2 ? 'nd' : loan.dueDay === 3 ? 'rd' : 'th'} of month`} />
                     <div className="flex justify-between items-center text-sm py-1">
                        <span className="text-gray-500">Manager:</span>
                        <select
                            value={loan.managerId}
                            onChange={(e) => onManagerChange(loan.id, e.target.value)}
                            className="font-medium text-gray-800 border-gray-300 rounded-md shadow-sm py-1 pl-2 pr-8 text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        >
                            {managers.map(m => (
                                <option key={m.id} value={m.id}>
                                    {m.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 flex flex-wrap gap-2">
                    {loan.status !== 'fully_paid' && (
                        <button onClick={() => setPaymentModalOpen(true)} className="flex-1 text-center bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 text-sm font-medium">Record Payment</button>
                    )}
                    {loan.status === 'fully_paid' && (
                         <button disabled className="flex-1 text-center bg-gray-300 text-gray-500 px-4 py-2 rounded-md text-sm font-medium cursor-not-allowed">Fully Paid</button>
                    )}
                    <button onClick={() => onToggleActive(loan.id)} className="flex-1 text-center bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 text-sm font-medium">
                        {loan.status === 'inactive' ? 'Mark as Active' : 'Mark as Inactive'}
                    </button>
                </div>
                 <div className="mt-2 flex flex-wrap gap-2">
                    <button onClick={() => setShowHistory(!showHistory)} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">{showHistory ? 'Hide' : 'Show'} Payment History</button>
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">Show Communication Log</button>
                </div>
                
                {showHistory && (
                    <div className="mt-4 space-y-2 text-sm">
                        <h4 className="font-semibold text-gray-700">Payment History</h4>
                        {loan.payments.length > 0 ? (
                             <ul className="list-disc list-inside text-gray-600">
                                {[...loan.payments].reverse().map(p => (
                                    <li key={p.id}>
                                        {new Date(p.paymentDate).toLocaleDateString()}: Ksh {p.amount.toLocaleString()} ({p.notes || 'No notes'})
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 italic">No payments recorded.</p>
                        )}
                    </div>
                )}
            </div>
            {isPaymentModalOpen && (
                <PaymentModal 
                    loan={loan} 
                    onClose={() => setPaymentModalOpen(false)} 
                    onSave={(payment) => {
                        onRecordPayment(loan.id, payment);
                        setPaymentModalOpen(false);
                    }} 
                />
            )}
        </div>
    );
};
