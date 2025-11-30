const STORAGE_KEY = "shopping_lists";

let lists = load();

function load() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [
    {
      id: 1,
      name: "Groceries",
      ownerId: 1,
      members: [1, 2],
      archived: false,
      items: [
        { id: 1, text: "Milk", done: false },
        { id: 2, text: "Bread", done: true }
      ]
    }
  ];
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
}

function delay(ms = 1000) {
  return new Promise((res) => setTimeout(res, ms));
}

export async function getLists() {
  await delay();
  return [...lists];
}

export async function addList(list) {
  await delay();
  list.id = Date.now();
  lists.push(list);
  save();
  return list;
}

export async function updateList(updatedList) {
  await delay();
  lists = lists.map((l) => (l.id === updatedList.id ? updatedList : l));
  save();
  return updatedList;
}

export async function removeList(id) {
  await delay();
  lists = lists.filter((l) => l.id !== id);
  save();
  return true;
}
