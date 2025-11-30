import Link from "next/link";
import { Activity } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
                    <div className="flex items-center justify-center rounded-lg bg-indigo-600 p-1.5">
                        <Activity className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-lg font-bold text-slate-900">BMI Tracker</span>
                </Link>



                <div className="md:hidden">
                    {/* Mobile menu button placeholder - can be expanded later */}
                    <button className="p-2 text-slate-600">
                        <span className="sr-only">Open menu</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                    </button>
                </div>
            </div>
        </nav>
    );
}
