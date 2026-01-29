<?php

namespace App\Http\Controllers;

use App\Models\Driver;
use Illuminate\Http\Request;

class DriverController extends Controller
{
    public function index()
    {
        return response()->json(Driver::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'license_number' => 'required|string|unique:drivers,license_number',
            'phone' => 'required|string|max:20',
            'status' => 'sometimes|string|in:active,on-leave,inactive',
        ]);

        $driver = Driver::create($validated);
        return response()->json($driver, 201);
    }

    public function update(Request $request, $id)
    {
        $driver = Driver::findOrFail($id);
        
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'license_number' => 'sometimes|string|unique:drivers,license_number,' . $id,
            'phone' => 'sometimes|string|max:20',
            'status' => 'sometimes|string|in:active,on-leave,inactive',
        ]);

        $driver->update($validated);
        return response()->json($driver);
    }

    public function destroy($id)
    {
        $driver = Driver::findOrFail($id);
        $driver->delete();
        return response()->json(['message' => 'Driver deleted successfully']);
    }
}
