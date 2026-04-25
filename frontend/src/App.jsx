import { useEffect, useState } from 'react';
import { getItems, createItem, deleteItem, updateItem } from './api';
import ItemForm from './ItemForm';
import ItemList from './ItemList';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  const fetchItems = async () => {
    try {
      const res = await getItems();
      setItems(res.data);
    } catch (err) {
      console.error('Failed to fetch items:', err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleAddOrUpdate = async (data) => {
    try {
      if (editingItem) {
        await updateItem(editingItem._id, data);
        setEditingItem(null);
      } else {
        await createItem(data);
      }
      fetchItems();
    } catch (err) {
      console.error('Failed to save item:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteItem(id);
      fetchItems();
    } catch (err) {
      console.error('Failed to delete item:', err);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
  };

  return (
    <div className="app-container">
      <h1>🛒 Item Manager</h1>
      <ItemForm
        onSubmit={handleAddOrUpdate}
        editingItem={editingItem}
        onCancelEdit={handleCancelEdit}
      />
      <ItemList items={items} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}

export default App;