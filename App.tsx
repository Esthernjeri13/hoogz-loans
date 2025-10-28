
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AddLoanView } from './components/AddLoanView';
import { AnalyticsView } from './components/AnalyticsView';
import { AddManagerModal } from './components/AddManagerModal';
import { initialLoans, initialManagers } from './data/mockData';
import { colorPalette } from './constants';
import type { Loan, Manager, Payment } from './types';

type View = 'dashboard' | 'addLoan' | 'analytics';

const App: React.FC = () => {
  const [view, setView] = useState<View>('dashboard');
  const [loans, setLoans] = useState<Loan[]>(initialLoans);
  const [managers, setManagers] = useState<Manager[]>(initialManagers);
  const [isAddManagerModalOpen, setAddManagerModalOpen] = useState(false);

  const currentUser = useMemo(() => managers.find(m => m.name === 'Mahugu'), [managers]);

  useEffect(() => {
    // Simulate checking for overdue loans on app load
    const today = new Date();
    const updatedLoans = loans.map(loan => {
      const dueDate = new Date(loan.nextDueDate);
      if (loan.status === 'active' && dueDate < today) {
        return { ...loan, overdue: true };
      }
      return loan;
    });
    setLoans(updatedLoans);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getNextColor = (usedColors: string[]): string => {
    const unused = colorPalette.find(c => !usedColors.includes(c));
    return unused || `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
  };

  const handleAddManager = useCallback((name: string, email: string) => {
    const newManager: Manager = {
      id: `m${managers.length + 1}`,
      name,
      email,
      role: 'manager',
      color: getNextColor(managers.map(m => m.color)),
    };
    setManagers(prev => [...prev, newManager]);
    setAddManagerModalOpen(false);
  }, [managers]);

  const handleAddLoan = useCallback((newLoanData: Omit<Loan, 'id' | 'payments' | 'overdue'>) => {
    const newLoan: Loan = {
      id: `l${loans.length + 1}`,
      ...newLoanData,
      payments: [],
      overdue: false,
    };
    setLoans(prev => [newLoan, ...prev]);
    setView('dashboard');
  }, [loans.length]);

  // FIX: Update the `payment` parameter type to Omit `principalAmount` and `interestAmount`,
  // as they are calculated here, not passed from the modal.
  const handleRecordPayment = useCallback((loanId: string, payment: Omit<Payment, 'id' | 'principalAmount' | 'interestAmount'>) => {
    setLoans(prevLoans => prevLoans.map(loan => {
      if (loan.id === loanId) {
        // Payment allocation: interest first, then principal
        const interestPaid = Math.min(payment.amount, loan.monthlyInterest);
        const principalPaid = payment.amount - interestPaid;
        
        const newPayment: Payment = {
          id: `p${loan.payments.length + 1}`,
          ...payment,
          interestAmount: interestPaid,
          principalAmount: principalPaid,
        };

        const newOutstandingBalance = loan.outstandingBalance - principalPaid;
        const isFullyPaid = newOutstandingBalance <= 0;

        return {
          ...loan,
          outstandingBalance: newOutstandingBalance,
          payments: [...loan.payments, newPayment],
          status: isFullyPaid ? 'fully_paid' : loan.status,
          overdue: isFullyPaid ? false : loan.overdue, // Clear overdue on payment if fully paid
        };
      }
      return loan;
    }));
  }, []);

  const handleToggleActive = useCallback((loanId: string) => {
      setLoans(prevLoans => prevLoans.map(loan => {
          if(loan.id === loanId) {
              const newStatus = loan.status === 'inactive' ? 'active' : 'inactive';
              return {...loan, status: newStatus};
          }
          return loan;
      }));
  }, []);

  const handleManagerChange = useCallback((loanId: string, managerId: string) => {
    setLoans(prevLoans => prevLoans.map(loan => {
        if(loan.id === loanId) {
            return {...loan, managerId};
        }
        return loan;
    }));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header
        user={currentUser}
        onNavigate={setView}
        onAddManager={() => setAddManagerModalOpen(true)}
      />
      <main className="p-4 sm:p-6 lg:p-8">
        {view === 'dashboard' && (
          <Dashboard 
            loans={loans} 
            managers={managers}
            onAddNewLoan={() => setView('addLoan')} 
            onRecordPayment={handleRecordPayment}
            onToggleActive={handleToggleActive}
            onManagerChange={handleManagerChange}
          />
        )}
        {view === 'addLoan' && <AddLoanView managers={managers} currentUser={currentUser} onSave={handleAddLoan} onCancel={() => setView('dashboard')} />}
        {view === 'analytics' && <AnalyticsView loans={loans} />}
      </main>
      {isAddManagerModalOpen && (
        <AddManagerModal
          onClose={() => setAddManagerModalOpen(false)}
          onSave={handleAddManager}
        />
      )}
    </div>
  );
};

export default App;
