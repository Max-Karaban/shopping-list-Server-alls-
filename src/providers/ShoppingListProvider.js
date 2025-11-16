import React, { createContext, useContext, useState } from "react";
import { fakeLists } from "../utils/fakeLists";

const ShoppingListContext = createContext();

export const ShoppingListProvider = ({ children }) => {
  const [lists, setLists] = useState(fakeLists);

  const addList = (newList) => {
    setLists((prev) => [...prev, newList]);
  };

  const removeList = (id) => {
    setLists((prev) => prev.filter((list) => list.id !== id));
  };

  const updateList = (updatedList) => {
  setLists((prev) =>
    prev.map((list) => (list.id === updatedList.id ? updatedList : list))
  );
};

  return (
    <ShoppingListContext.Provider value={{ lists, addList, removeList, updateList }}>
      {children}
    </ShoppingListContext.Provider>
  );
};

export const useShoppingLists = () => useContext(ShoppingListContext);
