import React from "react";
import "./styles/App.css";
import AppRouter from "./router/Router";
import { UserProvider, useUser } from "./providers/UserProvider";
import { ShoppingListProvider } from "./providers/ShoppingListProvider";

function AppContent() {
  const { isLoadingUser } = useUser();

  if (isLoadingUser) {
    return <div className="loading">Loading user...</div>; 
  }

  return (
    <ShoppingListProvider>
      <AppRouter />
    </ShoppingListProvider>
  );
}

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;
