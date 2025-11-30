import Link from "next/link";
import { Activity } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white py-12 text-slate-600">
            <div className="mx-auto max-w-6xl px-6">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center rounded-lg bg-indigo-600 p-1.5">
                            <Activity className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-lg font-bold text-slate-900">BMI Tracker</span>
                    </div>
                    <p className="text-sm">
                        © {new Date().getFullYear()} BMI Tracker. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-sm hover:text-indigo-600 transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="text-sm hover:text-indigo-600 transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
