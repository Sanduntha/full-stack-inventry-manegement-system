import { useEffect, useState } from 'react';
import { Truck, AlertCircle, CheckCircle2, MoreVertical, Plus, Trash2, Edit } from 'lucide-react';
import { Card, Button } from '../components/ui/common';
import { Modal, Input, Select } from '../components/ui/Modal';

const API_URL = 'http://localhost:8000/api';

export default function Fleet() {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [formData, setFormData] = useState({ make: '', model: '', license_plate: '', status: 'active' });
    const [submitting, setSubmitting] = useState(false);

    const fetchVehicles = async () => {
        try {
            const res = await fetch(`${API_URL}/fleet`, {
                headers: { 'X-Tenant-ID': '1' }
            });
            const data = await res.json();
            setVehicles(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchVehicles();
    }, []);

    const openAddModal = () => {
        setEditingVehicle(null);
        setFormData({ make: '', model: '', license_plate: '', status: 'active' });
        setModalOpen(true);
    };

    const openEditModal = (vehicle) => {
        setEditingVehicle(vehicle);
        setFormData({
            make: vehicle.make,
            model: vehicle.model,
            license_plate: vehicle.license_plate,
            status: vehicle.status
        });
        setModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const url = editingVehicle
                ? `${API_URL}/fleet/${editingVehicle.id}`
                : `${API_URL}/fleet`;

            const res = await fetch(url, {
                method: editingVehicle ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Tenant-ID': '1'
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                await fetchVehicles();
                setModalOpen(false);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this vehicle?')) return;

        try {
            await fetch(`${API_URL}/fleet/${id}`, {
                method: 'DELETE',
                headers: { 'X-Tenant-ID': '1' }
            });
            await fetchVehicles();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Fleet Management</h1>
                    <p className="text-gray-500 mt-1">Manage and track your company vehicles.</p>
                </div>
                <Button onClick={openAddModal}>
                    <Plus size={18} className="mr-2" /> Add Vehicle
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [1, 2, 3].map(i => <Card key={i} className="animate-pulse h-48" />)
                ) : vehicles.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        No vehicles found. Add your first vehicle!
                    </div>
                ) : (
                    vehicles.map((vehicle) => (
                        <Card key={vehicle.id} className="relative overflow-hidden group hover:shadow-lg transition-all hover:-translate-y-1">
                            <div className="flex items-start justify-between">
                                <div className="p-3 bg-primary-100 text-primary-600 rounded-xl">
                                    <Truck size={24} />
                                </div>
                                <div className="flex gap-1">
                                    <button
                                        onClick={() => openEditModal(vehicle)}
                                        className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(vehicle.id)}
                                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-4">
                                <h3 className="font-bold text-lg text-gray-900">{vehicle.make} {vehicle.model}</h3>
                                <p className="text-sm text-gray-500 font-mono mt-1">{vehicle.license_plate}</p>
                            </div>

                            <div className="mt-6 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    {vehicle.status === 'active' ? (
                                        <span className="flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 px-2 py-1 rounded-full">
                                            <CheckCircle2 size={12} /> Active
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1.5 text-xs font-semibold text-orange-700 bg-orange-50 px-2 py-1 rounded-full">
                                            <AlertCircle size={12} /> {vehicle.status}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Make"
                        placeholder="e.g., Toyota"
                        value={formData.make}
                        onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                        required
                    />
                    <Input
                        label="Model"
                        placeholder="e.g., Hino"
                        value={formData.model}
                        onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                        required
                    />
                    <Input
                        label="License Plate"
                        placeholder="e.g., ABC-1234"
                        value={formData.license_plate}
                        onChange={(e) => setFormData({ ...formData, license_plate: e.target.value })}
                        required
                    />
                    <Select
                        label="Status"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        options={[
                            { value: 'active', label: 'Active' },
                            { value: 'maintenance', label: 'Maintenance' },
                            { value: 'inactive', label: 'Inactive' },
                        ]}
                    />
                    <div className="flex gap-3 pt-4">
                        <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1" disabled={submitting}>
                            {submitting ? 'Saving...' : (editingVehicle ? 'Update' : 'Add Vehicle')}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
