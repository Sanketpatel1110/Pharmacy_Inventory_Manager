import { useState, useEffect } from "react";
import AddMedicine from "./components/AddMedicine";
import InventoryList from "./components/InventoryList";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("inventory"));
    if (stored) setItems(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("inventory", JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems([...items, { ...item, id: Date.now() }]);
  };

  const deleteItem = (id) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <div className="container">
      <h1>Pharmacy Inventory Manager</h1>
      <AddMedicine addItem={addItem} />
      <InventoryList items={items} deleteItem={deleteItem} />
    </div>
  );
}

export default App;
