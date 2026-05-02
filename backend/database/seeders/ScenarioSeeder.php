<?php

namespace Database\Seeders;

use App\Models\Scenario;
use Illuminate\Database\Seeder;

class ScenarioSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Scenario::create([
            'title' => 'Tugas 1: FTTH Jarak Menengah',
            'description' => 'Simulasi jaringan Fiber to the Home untuk jarak menengah (10 KM). Pastikan link budget di bawah 15 dB.',
            'target_loss_limit' => 15.00,
            'cable_length_km' => 10.00,
        ]);

        Scenario::create([
            'title' => 'Tugas 2: Backbone Antar Kota',
            'description' => 'Simulasi jaringan Backbone jarak jauh (35 KM). Usahakan menekan redaman di bawah 25 dB.',
            'target_loss_limit' => 25.00,
            'cable_length_km' => 35.00,
        ]);
        
        Scenario::create([
            'title' => 'Latihan Bebas',
            'description' => 'Gunakan ini untuk bereksperimen dengan panjang kabel dan jumlah sambungan tanpa limit ketat.',
            'target_loss_limit' => 50.00,
            'cable_length_km' => 5.00,
        ]);
    }
}
