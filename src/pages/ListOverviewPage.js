import { useState } from "react";
import { useUser } from "../providers/UserProvider";
import { useShoppingLists } from "../providers/ShoppingListProvider";
import { useNavigate } from "react-router-dom";
import AddListModal from "../components/AddListModal";
import ConfirmDialog from "../components/ConfirmDialog";

const ListOverviewPage = () => {
  const { user } = useUser();
  const { lists, removeList, updateList, loading, error } = useShoppingLists();
  const [showArchived, setShowArchived] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [listToDelete, setListToDelete] = useState(null);
  const [listToArchive, setListToArchive] = useState(null);


  const navigate = useNavigate();

  const filteredLists = lists.filter(
    (list) => showArchived || !list.archived
  );

  return (
    <div className="page-container">
      <h2>Your Shopping Lists</h2>

      {loading && <p>Loading shopping lists...</p>}

{error && (
  <p style={{ color: "red", fontWeight: "bold" }}>
    {error}
  </p>
)}


      <label>
        <input
          type="checkbox"
          checked={showArchived}
          onChange={() => setShowArchived((prev) => !prev)}
        />
        Show archived
      </label>

      <br />
      <button onClick={() => setShowAddModal(true)}>+ Create New List</button>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1rem" }}>
        {!loading && !error && filteredLists.map((list) => (
          <div
            key={list.id}
            style={{
                backgroundColor: "#fff",
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "1rem",
                width: "250px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                cursor: "pointer",
                position: "relative"
            }}
          >
            <div
              onClick={() => navigate(`/lists/${list.id}`)}
              style={{ cursor: "pointer" }}
            >
              <h3>{list.name}</h3>
              <p>
                Owner: {list.ownerId === user.id ? "You" : "Another User"}
                <br />
                {list.archived && <em>Archived</em>}
              </p>
            </div>
            
            {list.ownerId === user.id && (
              <div style={{ marginTop: "0.5rem" }}>
                {!list.archived && (
                  <button onClick={() => setListToArchive(list)}>🗄 Archive</button>
                )}
                <button
                  onClick={() => setListToDelete(list)}
                  style={{ marginLeft: "0.5rem" }}
                >
                  🗑 Delete
                </button>
              </div>
            )}          

          </div>
        ))}
      </div>
        
      {showAddModal && (
        <AddListModal onClose={() => setShowAddModal(false)} />
      )}

      {listToDelete && (
        <ConfirmDialog
          message={`Delete list "${listToDelete.name}"?`}
          onConfirm={() => {
            removeList(listToDelete.id);
            setListToDelete(null);
          }}
          onCancel={() => setListToDelete(null)}
        />
      )}
      {listToArchive && (
  <ConfirmDialog
    message={`Archive list "${listToArchive.name}"?`}
    onConfirm={() => {
      const updated = { ...listToArchive, archived: true };
      updateList(updated);
      setListToArchive(null);
    }}
    onCancel={() => setListToArchive(null)}
  />
)}
    </div>
  );
};

export default ListOverviewPage;
