import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api/shoppingListApi";

const ShoppingListContext = createContext();

export const ShoppingListProvider = ({ children }) => {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Načítání při spuštění
  useEffect(() => {
    setLoading(true);
    api.getLists()
      .then((data) => {
        setLists(data);
        setError(null);
      })
      .catch(() => {
        setError("Failed to load shopping lists.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Přidání seznamu
  const addList = async (newList) => {
    try {
      const created = await api.addList(newList);
      setLists((prev) => [...prev, created]);
    } catch (e) {
      console.error("Failed to add list", e);
    }
  };

  //Aktualizace seznamu
  const updateList = async (updatedList) => {
    try {
      await api.updateList(updatedList);
      setLists((prev) =>
        prev.map((list) => (list.id === updatedList.id ? updatedList : list))
      );
    } catch (e) {
      console.error("Failed to update list", e);
    }
  };

  //Smazat seznam
  const removeList = async (id) => {
    try {
      await api.removeList(id);
      setLists((prev) => prev.filter((list) => list.id !== id));
    } catch (e) {
      console.error("Failed to remove list", e);
    }
  };

  return (
    <ShoppingListContext.Provider
      value={{
        lists,
        addList,
        updateList,
        removeList,
        loading,
        error,
      }}
    >
      {children}
    </ShoppingListContext.Provider>
  );
};

export const useShoppingLists = () => useContext(ShoppingListContext);
