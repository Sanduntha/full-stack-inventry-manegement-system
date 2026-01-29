import { useEffect, useState } from 'react';
import { User, Phone, Plus, Edit, Trash2 } from 'lucide-react';
import { Card, Button } from '../components/ui/common';
import { Modal, Input, Select } from '../components/ui/Modal';

const API_URL = 'http://localhost:8000/api';

export default function Drivers() {
    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingDriver, setEditingDriver] = useState(null);
    const [formData, setFormData] = useState({ name: '', license_number: '', phone: '', status: 'active' });
    const [submitting, setSubmitting] = useState(false);

    const fetchDrivers = async () => {
        try {
            const res = await fetch(`${API_URL}/drivers`, {
                headers: { 'X-Tenant-ID': '1' }
            });
            const data = await res.json();
            setDrivers(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchDrivers();
    }, []);

    const openAddModal = () => {
        setEditingDriver(null);
        setFormData({ name: '', license_number: '', phone: '', status: 'active' });
        setModalOpen(true);
    };

    const openEditModal = (driver) => {
        setEditingDriver(driver);
        setFormData({
            name: driver.name,
            license_number: driver.license_number,
            phone: driver.phone,
            status: driver.status
        });
        setModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const url = editingDriver
                ? `${API_URL}/drivers/${editingDriver.id}`
                : `${API_URL}/drivers`;

            const res = await fetch(url, {
                method: editingDriver ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Tenant-ID': '1'
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                await fetchDrivers();
                setModalOpen(false);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this driver?')) return;

        try {
            await fetch(`${API_URL}/drivers/${id}`, {
                method: 'DELETE',
                headers: { 'X-Tenant-ID': '1' }
            });
            await fetchDrivers();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Driver Registry</h1>
                    <p className="text-gray-500 mt-1">Assignment and status management for your team.</p>
                </div>
                <Button onClick={openAddModal}>
                    <Plus size={18} className="mr-2" /> Register Driver
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 border-b border-gray-100">
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Driver</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">License ID</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Contact</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {loading ? (
                            [1, 2, 3].map(i => (
                                <tr key={i} className="animate-pulse">
                                    <td colSpan="5" className="px-6 py-4 h-16"></td>
                                </tr>
                            ))
                        ) : drivers.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                    No drivers found. Register your first driver!
                                </td>
                            </tr>
                        ) : (
                            drivers.map((driver) => (
                                <tr key={driver.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700">
                                                <User size={20} />
                                            </div>
                                            <span className="font-medium text-gray-900">{driver.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 font-mono">{driver.license_number}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${driver.status === 'active'
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-orange-100 text-orange-700'
                                            }`}>
                                            {driver.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1.5 text-sm text-gray-600">
                                            <Phone size={14} /> {driver.phone}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-1">
                                            <button
                                                onClick={() => openEditModal(driver)}
                                                className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(driver.id)}
                                                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editingDriver ? 'Edit Driver' : 'Register Driver'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Full Name"
                        placeholder="e.g., John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <Input
                        label="License Number"
                        placeholder="e.g., L12345"
                        value={formData.license_number}
                        onChange={(e) => setFormData({ ...formData, license_number: e.target.value })}
                        required
                    />
                    <Input
                        label="Phone Number"
                        placeholder="e.g., 0771234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                    />
                    <Select
                        label="Status"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        options={[
                            { value: 'active', label: 'Active' },
                            { value: 'on-leave', label: 'On Leave' },
                            { value: 'inactive', label: 'Inactive' },
                        ]}
                    />
                    <div className="flex gap-3 pt-4">
                        <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1" disabled={submitting}>
                            {submitting ? 'Saving...' : (editingDriver ? 'Update' : 'Register')}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
