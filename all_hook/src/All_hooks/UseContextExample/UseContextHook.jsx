import React, { useState, createContext } from 'react';

// Create the context
export const UserContext = createContext();

function UseContextHook({ children }) {
  // Define the state for user information
  const [userData, setUserData] = useState({
    name: "Prabhat",
    age: 28,
    company: "JAGRAN PRAKASHAN LTD",
  });

  // Prepare context value
  const contextValue = {
    userData,    // Expose the state to context consumers
    setUserData, // Optionally provide setter if you want to update context
  };

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
}

export default UseContextHook;
// Export context to use it in consumers
