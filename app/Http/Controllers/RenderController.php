<?php

namespace App\Http\Controllers;

use App\Models\Report;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Developer;
use App\Models\Settings;
class RenderController extends Controller
{

    public function index()
    {
        return Inertia::render('Landing',[
            "settings" => Settings::first()
        ]);
    }

    public function dashboard(){
        return Inertia::render('Dashboard', [
            "reports" => Report::with("developer")->get(),
           "reportsUserCount" => Report::where("user_id", request()->user()->id)->count(),
        ]);
    }

    public function reports(){
        return Inertia::render('Reports', [
            "reports" => Report::with(["developer", "user"])->get()
        ]);
    }

    public function developer(string $nickname)
    {
        $developer = Developer::where('nickname', $nickname)->first();
        if (!$developer) return back();

        return Inertia::render('Developer', [
            'reports'   => Report::with('user')->where('dev_id', $developer->id)->get(),
            'developer' => $developer,
        ]);
    }

    public function profile(){
        return Inertia::render('Profile', [
            "reports" => Report::with(["developer","user"])->where("user_id", auth()->user()->id)->get(),
        ]);
    }
}
