import { useEffect, useState } from 'react';
import { Package, MapPin, Hash, Plus, Edit, Trash2 } from 'lucide-react';
import { Card, Button } from '../components/ui/common';
import { Modal, Input } from '../components/ui/Modal';

const API_URL = 'http://localhost:8000/api';

export default function Inventory() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({ name: '', sku: '', quantity: '', location: '' });
    const [submitting, setSubmitting] = useState(false);

    const fetchItems = async () => {
        try {
            const res = await fetch(`${API_URL}/inventory`, {
                headers: { 'X-Tenant-ID': '1' }
            });
            const data = await res.json();
            setItems(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const openAddModal = () => {
        setEditingItem(null);
        setFormData({ name: '', sku: '', quantity: '', location: '' });
        setModalOpen(true);
    };

    const openEditModal = (item) => {
        setEditingItem(item);
        setFormData({
            name: item.name,
            sku: item.sku,
            quantity: item.quantity,
            location: item.location || ''
        });
        setModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const url = editingItem
                ? `${API_URL}/inventory/${editingItem.id}`
                : `${API_URL}/inventory`;

            const res = await fetch(url, {
                method: editingItem ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Tenant-ID': '1'
                },
                body: JSON.stringify({
                    ...formData,
                    quantity: parseInt(formData.quantity)
                })
            });

            if (res.ok) {
                await fetchItems();
                setModalOpen(false);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;

        try {
            await fetch(`${API_URL}/inventory/${id}`, {
                method: 'DELETE',
                headers: { 'X-Tenant-ID': '1' }
            });
            await fetchItems();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Inventory Control</h1>
                    <p className="text-gray-500 mt-1">Real-time stock monitoring and warehouse locations.</p>
                </div>
                <Button onClick={openAddModal}>
                    <Plus size={18} className="mr-2" /> Add Item
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {loading ? (
                    [1, 2, 3, 4].map(i => <Card key={i} className="animate-pulse h-40" />)
                ) : items.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        No inventory items found. Add your first item!
                    </div>
                ) : (
                    items.map((item) => (
                        <Card key={item.id} className="border-t-4 border-t-primary-500 group">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-gray-50 rounded-lg text-gray-600">
                                    <Package size={20} />
                                </div>
                                <div className="flex gap-1">
                                    <button
                                        onClick={() => openEditModal(item)}
                                        className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        <Edit size={14} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${item.quantity < 20 ? 'text-red-600 bg-red-50' : 'text-blue-600 bg-blue-50'
                                        }`}>
                                        {item.quantity} in stock
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4">
                                <h3 className="font-bold text-gray-900">{item.name}</h3>
                                <div className="mt-3 space-y-2">
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <Hash size={12} /> <span className="font-mono">{item.sku}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <MapPin size={12} /> {item.location || 'No location'}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editingItem ? 'Edit Item' : 'Add Inventory Item'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Item Name"
                        placeholder="e.g., Engine Oil"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <Input
                        label="SKU"
                        placeholder="e.g., OIL-001"
                        value={formData.sku}
                        onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                        required
                    />
                    <Input
                        label="Quantity"
                        type="number"
                        placeholder="e.g., 50"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        required
                    />
                    <Input
                        label="Location"
                        placeholder="e.g., Aisle 1"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                    <div className="flex gap-3 pt-4">
                        <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1" disabled={submitting}>
                            {submitting ? 'Saving...' : (editingItem ? 'Update' : 'Add Item')}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
