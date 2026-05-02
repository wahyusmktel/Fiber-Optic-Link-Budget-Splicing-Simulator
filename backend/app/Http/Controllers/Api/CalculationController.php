<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Scenario;
use App\Models\StudentSubmission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CalculationController extends Controller
{
    /**
     * Standard FO constants used for link budget calculation.
     */
    private const ALPHA = [
        '1310nm' => 0.35, // dB/km
        '1550nm' => 0.20, // dB/km
    ];

    private const LOSS_PER_SPLICE = 0.1;    // dB (fusion splice average)
    private const LOSS_PER_CONNECTOR = 0.5;  // dB
    private const SAFETY_MARGIN = 3.0;       // dB

    /**
     * Calculate total link budget loss.
     *
     * Formula: L = (Alpha × L_cable) + (n_splice × S) + (n_connector × C) + Ms
     */
    public function calculate(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'cable_length_km' => 'required|numeric|min:0.01',
            'num_splices' => 'required|integer|min:0',
            'num_connectors' => 'required|integer|min:0',
            'wavelength' => 'required|string|in:1310nm,1550nm',
        ]);

        $result = $this->computeLinkBudget(
            cableLengthKm: $validated['cable_length_km'],
            numSplices: $validated['num_splices'],
            numConnectors: $validated['num_connectors'],
            wavelength: $validated['wavelength'],
        );

        return response()->json([
            'success' => true,
            'data' => $result,
        ]);
    }

    /**
     * Submit a student's calculation result and save to database.
     */
    public function submit(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'scenario_id' => 'required|exists:scenarios,id',
            'student_name' => 'required|string|max:255',
            'cable_length_km' => 'required|numeric|min:0.01',
            'num_splices' => 'required|integer|min:0',
            'num_connectors' => 'required|integer|min:0',
            'wavelength' => 'required|string|in:1310nm,1550nm',
            'splice_positions' => 'nullable|array',
            'splice_positions.*' => 'numeric|min:0',
        ]);

        // Calculate the link budget
        $result = $this->computeLinkBudget(
            cableLengthKm: $validated['cable_length_km'],
            numSplices: $validated['num_splices'],
            numConnectors: $validated['num_connectors'],
            wavelength: $validated['wavelength'],
        );

        // Determine pass/fail based on scenario's target loss limit
        $scenario = Scenario::findOrFail($validated['scenario_id']);
        $status = $result['total_loss_db'] <= $scenario->target_loss_limit ? 'pass' : 'fail';

        // Build the full configuration JSON
        $configurationJson = [
            'cable_length_km' => $validated['cable_length_km'],
            'num_splices' => $validated['num_splices'],
            'num_connectors' => $validated['num_connectors'],
            'wavelength' => $validated['wavelength'],
            'splice_positions' => $validated['splice_positions'] ?? [],
            'breakdown' => $result['breakdown'],
        ];

        // Save submission
        $submission = StudentSubmission::create([
            'scenario_id' => $validated['scenario_id'],
            'student_name' => $validated['student_name'],
            'total_loss_calculated' => $result['total_loss_db'],
            'status' => $status,
            'configuration_json' => $configurationJson,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Submission saved successfully.',
            'data' => [
                'submission' => $submission,
                'calculation' => $result,
                'status' => $status,
                'target_loss_limit' => $scenario->target_loss_limit,
            ],
        ], 201);
    }

    /**
     * List all submissions, optionally filtered by scenario_id.
     */
    public function index(Request $request): JsonResponse
    {
        $query = StudentSubmission::with('scenario');

        if ($request->has('scenario_id')) {
            $query->where('scenario_id', $request->input('scenario_id'));
        }

        $submissions = $query->orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $submissions,
        ]);
    }

    /**
     * Compute link budget based on FO standard constants.
     *
     * @return array{total_loss_db: float, breakdown: array, parameters: array}
     */
    private function computeLinkBudget(
        float $cableLengthKm,
        int $numSplices,
        int $numConnectors,
        string $wavelength,
    ): array {
        $alpha = self::ALPHA[$wavelength];

        $cableLoss = round($alpha * $cableLengthKm, 4);
        $spliceLoss = round($numSplices * self::LOSS_PER_SPLICE, 4);
        $connectorLoss = round($numConnectors * self::LOSS_PER_CONNECTOR, 4);
        $safetyMargin = self::SAFETY_MARGIN;

        $totalLoss = round($cableLoss + $spliceLoss + $connectorLoss + $safetyMargin, 4);

        return [
            'total_loss_db' => $totalLoss,
            'breakdown' => [
                'cable_loss' => $cableLoss,
                'splice_loss' => $spliceLoss,
                'connector_loss' => $connectorLoss,
                'safety_margin' => $safetyMargin,
            ],
            'parameters' => [
                'alpha_db_per_km' => $alpha,
                'cable_length_km' => $cableLengthKm,
                'num_splices' => $numSplices,
                'num_connectors' => $numConnectors,
                'wavelength' => $wavelength,
            ],
        ];
    }
}
