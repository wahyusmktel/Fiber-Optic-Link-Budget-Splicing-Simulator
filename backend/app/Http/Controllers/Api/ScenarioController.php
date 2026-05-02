<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Scenario;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ScenarioController extends Controller
{
    /**
     * Display a listing of all scenarios.
     */
    public function index(): JsonResponse
    {
        $scenarios = Scenario::withCount('submissions')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $scenarios,
        ]);
    }

    /**
     * Store a newly created scenario.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'target_loss_limit' => 'required|numeric|min:0',
            'cable_length_km' => 'required|numeric|min:0.01',
        ]);

        $scenario = Scenario::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Scenario created successfully.',
            'data' => $scenario,
        ], 201);
    }

    /**
     * Display the specified scenario with its submissions.
     */
    public function show(Scenario $scenario): JsonResponse
    {
        $scenario->load('submissions');

        return response()->json([
            'success' => true,
            'data' => $scenario,
        ]);
    }

    /**
     * Update the specified scenario.
     */
    public function update(Request $request, Scenario $scenario): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'target_loss_limit' => 'sometimes|required|numeric|min:0',
            'cable_length_km' => 'sometimes|required|numeric|min:0.01',
        ]);

        $scenario->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Scenario updated successfully.',
            'data' => $scenario,
        ]);
    }

    /**
     * Remove the specified scenario.
     */
    public function destroy(Scenario $scenario): JsonResponse
    {
        $scenario->delete();

        return response()->json([
            'success' => true,
            'message' => 'Scenario deleted successfully.',
        ]);
    }
}
