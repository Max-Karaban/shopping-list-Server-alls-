import React from "react";
import "./styles/App.css";
import AppRouter from "./router/Router";
import { UserProvider } from "./providers/UserProvider";
import { ShoppingListProvider } from "./providers/ShoppingListProvider";

function App() {
  return (
    <UserProvider>
      <ShoppingListProvider>
        <AppRouter />
      </ShoppingListProvider>
    </UserProvider>
  );
}

export default App;
