
export interface Manager {
  id: string;
  name: string;
  email: string;
  role: 'manager' | 'admin';
  color: string;
}

export interface Borrower {
  id: string;
  name: string;
  phone?: string;
}

export interface Payment {
  id: string;
  amount: number;
  principalAmount: number;
  interestAmount: number;
  paymentDate: string; // ISO string
  notes?: string;
}

export interface Loan {
  id: string;
  borrower: Borrower;
  principal: number;
  interestRate: number; // percentage
  monthlyInterest: number;
  outstandingBalance: number;
  dueDay: number; // Day of month
  nextDueDate: string; // ISO string
  status: 'active' | 'fully_paid' | 'inactive';
  managerId: string;
  payments: Payment[];
  overdue: boolean;
}
