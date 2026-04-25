import { useState, useEffect } from 'react';

function ItemForm({ onSubmit, editingItem, onCancelEdit }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setDescription(editingItem.description);
      setPrice(editingItem.price);
    } else {
      setName('');
      setDescription('');
      setPrice('');
    }
  }, [editingItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !description || !price) return;
    onSubmit({ name, description, price: Number(price) });
    setName('');
    setDescription('');
    setPrice('');
  };

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <input
        id="input-name"
        type="text"
        placeholder="Item name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        id="input-description"
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <input
        id="input-price"
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <div className="form-buttons">
        <button id="btn-submit" type="submit">
          {editingItem ? '✏️ Update Item' : '➕ Add Item'}
        </button>
        {editingItem && (
          <button id="btn-cancel" type="button" className="btn-cancel" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ItemForm;
