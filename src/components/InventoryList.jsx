import InventoryItem from "./InventoryItem";

function InventoryList({ items, deleteItem }) {
  return (
    <ul>
      {items.map(item => (
        <InventoryItem
          key={item.id}
          item={item}
          deleteItem={deleteItem}
        />
      ))}
    </ul>
  );
}

export default InventoryList;
