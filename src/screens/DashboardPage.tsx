
import React from 'react';
import type { Transaction } from '../types';
import {
  SearchIcon, BellIcon, ArrowUpIcon, ArrowDownIcon, HomeIcon, ClockIcon,
  WalletIcon, UserIcon, ShoppingBagIcon, PlaneIcon, LogoutIcon
} from '../components/Icons';

// The dashboard expects an `onLogout` function to be passed in as a prop.
interface DashboardPageProps {
  onLogout: () => void;
}

// Mock data for our transaction list. In a real app, this would come from a server.
const transactions: Transaction[] = [
  { id: 1, icon: <ShoppingBagIcon className="w-6 h-6 text-purple-400" />, name: 'Shopping', date: '12 May, 2024', amount: '- $ 120.00', type: 'expense' },
  { id: 2, icon: <ArrowUpIcon className="w-6 h-6 text-green-400" />, name: 'Top Up', date: '11 May, 2024', amount: '+ $ 500.00', type: 'income' },
  { id: 3, icon: <PlaneIcon className="w-6 h-6 text-blue-400" />, name: 'Travel', date: '10 May, 2024', amount: '- $ 85.50', type: 'expense' },
];

// A small, reusable component for each item in the bottom navigation bar.
const BottomNavItem = ({ icon, label, isActive }: { icon: React.ReactNode, label: string, isActive?: boolean }) => (
  <button className={`flex flex-col items-center gap-1 ${isActive ? 'text-blue-500' : 'text-gray-400'}`}>
    {icon}
    <span className="text-xs">{label}</span>
  </button>
);

const DashboardPage: React.FC<DashboardPageProps> = ({ onLogout }) => {
  return (
    // The main container for the dashboard. `flex-grow` makes it fill the available space.
    // `pb-20` adds padding at the bottom so content doesn't hide behind the fixed navigation bar.
    <div className="flex-grow bg-gray-900 text-white p-6 pb-24">
      
      {/* Header Section */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Hi, Ujjaini</h1>
          <p className="text-sm text-gray-400">Welcome back!</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-gray-800"><SearchIcon className="w-6 h-6" /></button>
          <button className="p-2 rounded-full hover:bg-gray-800"><BellIcon className="w-6 h-6" /></button>
          <button onClick={onLogout} className="p-2 rounded-full hover:bg-gray-800" aria-label="Logout">
            <LogoutIcon className="w-6 h-6 text-red-500" />
          </button>
        </div>
      </header>

      {/* Balance Card Section */}
      <div className="bg-blue-900/50 backdrop-blur-sm p-6 rounded-2xl mb-8 border border-blue-800">
        <p className="text-sm text-gray-400">Your current balance</p>
        <p className="text-4xl font-bold mt-2">$ 2,72,000.00</p>
        <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
          <span>Last payment</span>
          <span>$ 1,200.00</span>
        </div>
        <div className="flex gap-4 mt-6">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300">
            Pay
          </button>
          <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-300">
            Top up
          </button>
        </div>
      </div>
      
      {/* Recent Transactions Section */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
        <div className="space-y-4">
          {/* We "map" over our array of transactions to create a list item for each one. */}
          {transactions.map((t) => (
            <div key={t.id} className="flex items-center justify-between bg-gray-800 p-4 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gray-700 rounded-full">{t.icon}</div>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.date}</p>
                </div>
              </div>
              <p className={`font-bold ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                {t.amount}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom Navigation Bar */}
      {/* This is `fixed` to the bottom of the screen to always be visible, like in a real mobile app. */}
      <div className="fixed bottom-0 left-0 right-0 max-w-sm mx-auto bg-gray-800/80 backdrop-blur-sm border-t border-gray-700 p-4">
        <nav className="flex justify-around">
          <BottomNavItem icon={<HomeIcon className="w-6 h-6" />} label="Home" isActive />
          <BottomNavItem icon={<ClockIcon className="w-6 h-6" />} label="History" />
          <BottomNavItem icon={<WalletIcon className="w-6 h-6" />} label="Wallet" />
          <BottomNavItem icon={<UserIcon className="w-6 h-6" />} label="Profile" />
        </nav>
      </div>

    </div>
  );
};

export default DashboardPage;