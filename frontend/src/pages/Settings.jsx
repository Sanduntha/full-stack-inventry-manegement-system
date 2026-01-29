import { useEffect, useState } from 'react';
import { Database, Play, RefreshCw, Trash2, HardDrive, Table, AlertTriangle } from 'lucide-react';
import { Card, Button } from '../components/ui/common';

export default function Settings() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const fetchStats = async () => {
        try {
            const res = await fetch('http://localhost:8000/api/settings/database/stats', {
                headers: { 'X-Tenant-ID': '1' }
            });
            const data = await res.json();
            setStats(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    const handleAction = async (endpoint, confirmMsg) => {
        if (confirmMsg && !window.confirm(confirmMsg)) return;

        setActionLoading(true);
        setMessage(null);

        try {
            const res = await fetch(`http://localhost:8000/api/settings/database/${endpoint}`, {
                method: 'POST',
                headers: { 'X-Tenant-ID': '1' }
            });
            const data = await res.json();

            setMessage({
                type: data.success ? 'success' : 'error',
                text: data.message
            });

            if (data.success) {
                await fetchStats();
            }
        } catch (err) {
            setMessage({
                type: 'error',
                text: 'Operation failed: ' + err.message
            });
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
                <p className="text-gray-500 mt-1">Manage database and application configuration.</p>
            </div>

            {message && (
                <div className={`p-4 rounded-lg border ${message.type === 'success'
                        ? 'bg-green-50 border-green-200 text-green-800'
                        : 'bg-red-50 border-red-200 text-red-800'
                    }`}>
                    {message.text}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Database Overview */}
                <Card className="lg:col-span-2">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                            <Database size={24} />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900">Database Overview</h2>
                    </div>

                    {loading ? (
                        <div className="animate-pulse space-y-4">
                            <div className="h-16 bg-gray-100 rounded"></div>
                            <div className="h-16 bg-gray-100 rounded"></div>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Tenants</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.tenants || 0}</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Vehicles</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.vehicles || 0}</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Drivers</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.drivers || 0}</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Items</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.inventory_items || 0}</p>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-4">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold text-gray-900">Table Statistics</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <HardDrive size={16} />
                                        <span>{stats?.database_size}</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    {stats?.tables?.map((table) => (
                                        <div key={table.name} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center gap-2">
                                                <Table size={16} className="text-gray-400" />
                                                <span className="font-mono text-sm text-gray-700">{table.name}</span>
                                            </div>
                                            <span className="text-sm font-semibold text-gray-900">{table.rows} rows</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </Card>

                {/* Database Actions */}
                <Card>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                            <AlertTriangle size={24} />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900">Actions</h2>
                    </div>

                    <div className="space-y-3">
                        <Button
                            variant="secondary"
                            className="w-full justify-start"
                            onClick={() => handleAction('migrate')}
                            disabled={actionLoading}
                        >
                            <Play size={18} className="mr-2" />
                            Run Migrations
                        </Button>

                        <Button
                            variant="secondary"
                            className="w-full justify-start"
                            onClick={() => handleAction('seed')}
                            disabled={actionLoading}
                        >
                            <RefreshCw size={18} className="mr-2" />
                            Seed Database
                        </Button>

                        <div className="border-t border-gray-200 my-4"></div>

                        <Button
                            variant="secondary"
                            className="w-full justify-start text-red-600 hover:bg-red-50"
                            onClick={() => handleAction('reset', 'Are you sure? This will DELETE all data and reseed the database!')}
                            disabled={actionLoading}
                        >
                            <Trash2 size={18} className="mr-2" />
                            Reset Database
                        </Button>
                    </div>

                    <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-xs text-yellow-800">
                            <strong>Warning:</strong> Database operations can affect all tenants. Use with caution.
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
}
