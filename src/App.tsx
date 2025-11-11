
import React, { useState, useCallback } from 'react';
import LoginPage from './screens/LoginPage';
import DashboardPage from './screens/DashboardPage';

/**
 * This is the main component of our application.
 * Think of it as the director of a play. It decides which "scene" (or page) to show the user.
 * 
 * We use a concept called "state" to remember things. Here, we use a state variable
 * called `isAuthenticated` to remember if the user has successfully logged in or not.
 * It's a simple boolean: `true` if they are logged in, `false` if they are not.
 */
function App() {
  // `useState(false)` initializes our `isAuthenticated` state to `false`,
  // meaning the user is not logged in by default.
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  /**
   * This is a function we'll give to the LoginPage. When the login is successful,
   * the LoginPage will call this function.
   * `useCallback` is a React Hook that helps optimize our app. It ensures this function
   * isn't recreated on every render, which is good for performance.
   */
  const handleLoginSuccess = useCallback(() => {
    // We set `isAuthenticated` to `true` to remember that the user is now logged in.
    setIsAuthenticated(true);
  }, []);

  /**
   * This function is for logging out. We'll give it to the DashboardPage.
   * When the user wants to log out, this function will be called.
   */
  const handleLogout = useCallback(() => {
    // We set `isAuthenticated` back to `false`.
    setIsAuthenticated(false);
  }, []);

  return (
    // This div simulates the screen of a mobile phone.
    // `mx-auto` centers it, `max-w-sm` sets a maximum width like a phone,
    // `min-h-screen` makes sure it fills the height of the browser window,
    // and other classes give it a shadow and a background color for a realistic look.
    <div className="relative mx-auto max-w-sm min-h-screen bg-white dark:bg-black shadow-2xl flex flex-col">
      {/*
        This is the core logic: The Ternary Operator. It's like a mini if-else statement.
        It checks: "is `isAuthenticated` true?"
        - If YES, it shows the `<DashboardPage />` and gives it the `handleLogout` function.
        - If NO, it shows the `<LoginPage />` and gives it the `handleLoginSuccess` function.
      */}
      {isAuthenticated ? (
        <DashboardPage onLogout={handleLogout} />
      ) : (
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;