<?php

namespace Database\Seeders;

use App\Models\Driver;
use App\Models\InventoryItem;
use App\Models\Tenant;
use App\Models\User;
use App\Models\Vehicle;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Tenant 1: Swift Logistics
        $tenant1 = Tenant::create([
            'name' => 'Swift Logistics',
            'slug' => 'swift-logistics',
        ]);

        // Set session for global scope during seeding
        session(['tenant_id' => $tenant1->id]);

        User::create([
            'tenant_id' => $tenant1->id,
            'name' => 'Sandun Perera',
            'email' => 'sandun@swift.com',
            'password' => Hash::make('password'),
        ]);

        Vehicle::create(['make' => 'Toyota', 'model' => 'Hino', 'license_plate' => 'ABC-1234', 'status' => 'active']);
        Vehicle::create(['make' => 'Isuzu', 'model' => 'Forward', 'license_plate' => 'XYZ-5678', 'status' => 'maintenance']);

        Driver::create(['name' => 'John Doe', 'license_number' => 'L12345', 'phone' => '0771234567', 'status' => 'active']);
        Driver::create(['name' => 'Jane Smith', 'license_number' => 'L67890', 'phone' => '0779876543', 'status' => 'active']);

        InventoryItem::create(['name' => 'Engine Oil', 'sku' => 'OIL-001', 'quantity' => 50, 'location' => 'Aisle 1']);
        InventoryItem::create(['name' => 'Rear Tires', 'sku' => 'TIRE-002', 'quantity' => 12, 'location' => 'Rack B']);

        // Tenant 2: Global Cargo
        $tenant2 = Tenant::create([
            'name' => 'Global Cargo',
            'slug' => 'global-cargo',
        ]);

        session(['tenant_id' => $tenant2->id]);

        User::create([
            'tenant_id' => $tenant2->id,
            'name' => 'Admin Global',
            'email' => 'admin@global.com',
            'password' => Hash::make('password'),
        ]);

        Vehicle::create(['make' => 'Mercedes', 'model' => 'Actros', 'license_plate' => 'GBL-9999', 'status' => 'active']);
        Driver::create(['name' => 'Mike Ross', 'license_number' => 'G11111', 'phone' => '0112233445', 'status' => 'on-leave']);
        InventoryItem::create(['name' => 'Brake Pads', 'sku' => 'BRK-500', 'quantity' => 100, 'location' => 'Parts Room']);
        
        // Reset session
        session()->forget('tenant_id');
    }
}
