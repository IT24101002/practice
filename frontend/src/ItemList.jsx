function ItemList({ items, onDelete, onEdit }) {
  if (items.length === 0) {
    return <p className="empty-msg">No items yet. Add one above!</p>;
  }

  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item._id} className="item-card">
          <div className="item-info">
            <h3>{item.name}</h3>
            <p className="item-desc">{item.description}</p>
            <span className="item-price">💲{Number(item.price).toFixed(2)}</span>
          </div>
          <div className="item-actions">
            <button id={`btn-edit-${item._id}`} className="btn-edit" onClick={() => onEdit(item)}>
              ✏️ Edit
            </button>
            <button id={`btn-delete-${item._id}`} className="btn-delete" onClick={() => onDelete(item._id)}>
              🗑️ Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ItemList;
