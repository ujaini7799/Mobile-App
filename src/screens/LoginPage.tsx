
import React, { useState } from 'react';

// This defines the "props" that our LoginPage component expects to receive.
// Props are like instructions or data you pass from a parent component (App) to a child (LoginPage).
// Here, we're saying LoginPage needs one prop: `onLoginSuccess`, which must be a function.
interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  // We use `useState` to keep track of what the user types into the input fields.
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  // We also use state to store any error messages we want to show.
  const [error, setError] = useState('');

  // This function is called when the user clicks the "Login" button.
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); // This stops the browser from reloading the page, which is the default for form submissions.

    // Super simple validation logic.
    // In a real app, you would send the loginId and password to a server to check them.
    // Here, we just check if they match our hardcoded values.
    if (loginId === 'admin' && password === 'admin') {
      setError(''); // Clear any previous errors.
      onLoginSuccess(); // Call the function from App.tsx to tell it the login was successful!
    } else {
      // If the login details are wrong, we set an error message.
      setError('Invalid Login ID or Password');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-8">
      <div className="w-full max-w-md text-center">
        <h1 className="text-4xl font-bold mb-2 text-blue-400">Welcome Back</h1>
        <p className="text-gray-400 mb-8">Login to continue your financial journey.</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <input
              type="text"
              placeholder="Login ID"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Login ID"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Password"
            />
          </div>

          {/* If there's an error message in our state, we display it here. */}
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;