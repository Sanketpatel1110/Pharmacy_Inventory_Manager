function InventoryItem({ item, deleteItem }) {
  return (
    <li>
      <span>{item.name} — Qty: {item.quantity}</span>
      <button onClick={() => deleteItem(item.id)}>Delete</button>
    </li>
  );
}

export default InventoryItem;
