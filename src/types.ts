
/**
 * This file is like a dictionary for our app's data.
 * We define the "shape" of different pieces of data so that our code knows
 * what to expect. This helps prevent bugs.
 */

// We're defining what a "Transaction" looks like.
// It must have all these properties with the specified types.
export interface Transaction {
  id: number;
  icon: React.ReactNode; // The icon can be any React component.
  name: string;
  date: string;
  amount: string;
  type: 'income' | 'expense'; // The type can only be 'income' or 'expense'.
}