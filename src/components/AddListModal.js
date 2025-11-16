import { useState } from "react";
import { useUser } from "../providers/UserProvider";
import { useShoppingLists } from "../providers/ShoppingListProvider";

const AddListModal = ({ onClose }) => {
  const { user } = useUser();
  const { addList } = useShoppingLists();
  const [name, setName] = useState("");

  const handleAdd = () => {
    if (name.trim() === "") return;
    const newList = {
      id: Date.now(),
      name,
      ownerId: user.id,
      members: [user.id],
      archived: false,
      items: []
    };
    addList(newList);
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Create New List</h3>
        <input
          type="text"
          placeholder="List name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <button onClick={handleAdd}>Create</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default AddListModal;
