<?php

namespace App\Http\Controllers;

use App\Models\Driver;
use App\Models\InventoryItem;
use App\Models\Tenant;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;

class SettingsController extends Controller
{
    public function getDatabaseStats()
    {
        return response()->json([
            'tenants' => Tenant::count(),
            'vehicles' => Vehicle::count(),
            'drivers' => Driver::count(),
            'inventory_items' => InventoryItem::count(),
            'database_size' => $this->getDatabaseSize(),
            'tables' => $this->getTableStats(),
        ]);
    }

    public function runMigrations()
    {
        try {
            Artisan::call('migrate', ['--force' => true]);
            $output = Artisan::output();
            
            return response()->json([
                'success' => true,
                'message' => 'Migrations executed successfully',
                'output' => $output
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Migration failed: ' . $e->getMessage()
            ], 500);
        }
    }

    public function runSeeders()
    {
        try {
            Artisan::call('db:seed', ['--force' => true]);
            $output = Artisan::output();
            
            return response()->json([
                'success' => true,
                'message' => 'Database seeded successfully',
                'output' => $output
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Seeding failed: ' . $e->getMessage()
            ], 500);
        }
    }

    public function resetDatabase()
    {
        try {
            Artisan::call('migrate:fresh', ['--seed' => true, '--force' => true]);
            $output = Artisan::output();
            
            return response()->json([
                'success' => true,
                'message' => 'Database reset successfully',
                'output' => $output
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Reset failed: ' . $e->getMessage()
            ], 500);
        }
    }

    private function getDatabaseSize()
    {
        try {
            $path = database_path('database.sqlite');
            if (file_exists($path)) {
                return round(filesize($path) / 1024 / 1024, 2) . ' MB';
            }
            return 'N/A';
        } catch (\Exception $e) {
            return 'N/A';
        }
    }

    private function getTableStats()
    {
        $tables = ['tenants', 'users', 'vehicles', 'drivers', 'inventory_items'];
        $stats = [];

        foreach ($tables as $table) {
            try {
                $count = DB::table($table)->count();
                $stats[] = [
                    'name' => $table,
                    'rows' => $count
                ];
            } catch (\Exception $e) {
                $stats[] = [
                    'name' => $table,
                    'rows' => 0
                ];
            }
        }

        return $stats;
    }
}
