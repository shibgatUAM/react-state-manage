import { useState } from 'react';

const initialItems = [
  { title: 'Beef Teheri', id: 0 },
  { title: 'Morog Polao', id: 1 },
  { title: 'Mutton Kacchi', id: 2 },
];

export default function Menu() {
  const [items, setItems] = useState(initialItems);
  const [selectedId, setSelectedId] = useState(0);

  const selectedItem = items.find((item) => item.id === selectedId);

  const handleItemsChange = (id, e) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            title: e.target.value,
          };
        } else {
          return item;
        }
      })
    );
  };

  return (
    <>
      <h1 className="text-2xl font-bold text-indigo-500 mb-4">
        What's your lunch meal?
      </h1>
      <div>
        {items.map((item, index) => (
          <li className="list-none flex gap-2" key={index}>
            <input
              value={item.title}
              className="border border-solid border-slate-500/75 mb-4 p-2"
              onChange={(e) => {
                handleItemsChange(item.id, e);
              }}
            />
            <button
              onClick={() => setSelectedId(item.id)}
              className="border-2 bg-indigo-600 text-white border-none px-2 py-0.5 mb-4 cursor-pointer"
            >
              Choose
            </button>
          </li>
        ))}
        <p>You picked {selectedItem.title}</p>
      </div>
    </>
  );
}
