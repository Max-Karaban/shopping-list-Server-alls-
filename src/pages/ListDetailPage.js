import { useParams, useNavigate } from "react-router-dom";
import { useShoppingLists } from "../providers/ShoppingListProvider";
import { useUser } from "../providers/UserProvider";
import { fakeUsers } from "../utils/fakeUsers";
import { useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";


const ListDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lists, removeList, updateList } = useShoppingLists();
  const { user } = useUser();

  const list = lists.find((l) => l.id === Number(id));
  const isOwner = list?.ownerId === user.id;

  const [editName, setEditName] = useState(list?.name || "");
  const [showOnlyUnresolved, setShowOnlyUnresolved] = useState(false);
  const [newItemText, setNewItemText] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [showArchiveConfirm, setShowArchiveConfirm] = useState(false);



  if (!list) {
    return <p>List not found</p>;
  }

  if (!list.members.includes(user.id)) {
  return (
    <div>
      <h2>Access denied</h2>
      <p>You are not invited to this list.</p>
    </div>
  );
}


  const handleAddMember = () => {
  if (!selectedUserId) return;
  const updatedList = {
    ...list,
    members: [...list.members, selectedUserId]
  };
  updateList(updatedList);
  setSelectedUserId("");
};

const handleRemoveMember = (memberId) => {
  const updatedList = {
    ...list,
    members: list.members.filter((id) => id !== memberId)
  };
  updateList(updatedList);
};
    
  const handleAddItem = () => {
    if (newItemText.trim() === "") return;
    const newItem = {
      id: Date.now(),
      text: newItemText,
      done: false
    };
    list.items.push(newItem);
    setNewItemText("");
  };

  const handleToggleDone = (itemId) => {
  const updatedList = {
    ...list,
    items: list.items.map((item) =>
      item.id === itemId ? { ...item, done: !item.done } : item
    )
  };
  updateList(updatedList);
};

  const handleRemoveItem = (itemId) => {
  const updatedList = {
    ...list,
    items: list.items.filter((i) => i.id !== itemId)
  };
  updateList(updatedList);
};


  const handleLeave = () => {
    // remove the current user from members
    list.members = list.members.filter((mId) => mId !== user.id);
    navigate("/lists");
  };

  const handleNameChange = () => {
    if (editName.trim() !== "") {
      list.name = editName;
    }
  };

  return (
    <div className="page-container">
      <h2>Shopping List Detail</h2>

      { }
      {isOwner ? (
        <>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <button onClick={handleNameChange}>Save name</button>
        </>
      ) : (
        <h3>{list.name}</h3>
      )}

      { }
      <p>Members: {list.members.join(", ")}</p>

      <h4>Members:</h4>
<ul>
  {list.members.map((id) => {
    const userObj = fakeUsers.find((u) => u.id === id);
    return <li key={id}>{userObj?.name || "Unknown User"}</li>;
  })}
</ul>
{isOwner && (
  <>
    <h4>Add Member:</h4>
    <select
      value={selectedUserId}
      onChange={(e) => setSelectedUserId(Number(e.target.value))}
    >
      <option value="">-- Select user --</option>
      {fakeUsers
        .filter((u) => !list.members.includes(u.id))
        .map((u) => (
          <option key={u.id} value={u.id}>
            {u.name} ({u.email})
          </option>
        ))}
    </select>
    <button onClick={handleAddMember}>Add</button>

    <h4>Remove Member:</h4>
    <ul>
      {list.members
        .filter((id) => id !== user.id) // you can't delete yourself
        .map((id) => {
          const u = fakeUsers.find((f) => f.id === id);
          return (
            <li key={id}>
              {u?.name}
              <button onClick={() => handleRemoveMember(id)}>Remove</button>
            </li>
          );
        })}
    </ul>
  </>
)}

     
      <label>
        <input
          type="checkbox"
          checked={showOnlyUnresolved}
          onChange={() => setShowOnlyUnresolved((prev) => !prev)}
        />
        Show only unresolved items
      </label>

      
      {!isOwner && list.members.includes(user.id) && (
        <button onClick={handleLeave} style={{ marginTop: "1rem" }}>
          Leave this list
        </button>
      )}
            <hr />
  
      <h4>Add item</h4>
      <input
        type="text"
        value={newItemText}
        onChange={(e) => setNewItemText(e.target.value)}
        placeholder="Enter item name"
      />
      <button onClick={handleAddItem}>Add</button>

      <h4>Items</h4>
      <ul>
        {list.items
          .filter((item) => !showOnlyUnresolved || !item.done)
          .map((item) => (
            <li key={item.id}>
              <span
                style={{
                  textDecoration: item.done ? "line-through" : "none",
                  cursor: "pointer"
                }}
                onClick={() => handleToggleDone(item.id)}
              >
                {item.text}
              </span>
              <button
                onClick={() => handleRemoveItem(item.id)}
                style={{ marginLeft: "1rem" }}
              >
                ❌
              </button>
            </li>
          ))}
      </ul>

        {isOwner && !list.archived && (
        <button
            style={{ marginTop: "1rem", backgroundColor: "#ddd" }}
            onClick={() => setShowArchiveConfirm(true)}
                >
                Archive this list
        </button>
        )}

                {showArchiveConfirm && (
        <ConfirmDialog
            message="Are you sure you want to archive this list?"
            onConfirm={() => {
            const updatedList = { ...list, archived: true };
            updateList(updatedList);
            setShowArchiveConfirm(false);
            navigate("/lists");
            }}
            onCancel={() => setShowArchiveConfirm(false)}
        />
        )}

    </div>
  );
};

export default ListDetailPage;
