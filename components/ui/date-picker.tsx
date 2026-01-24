import React from "react";
import { cn } from "@/lib/utils";
import { Calendar } from "lucide-react";

// Simplified DatePicker using native input for now to avoid dependency issues
// In a real shadcn setup, this would use Popover + Calendar
export function DatePicker({ className }: { className?: string }) {
    return (
        <div className={cn("relative", className)}>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <Calendar className="h-4 w-4" />
            </div>
            <input
                type="date"
                className={cn(
                    "flex h-12 w-full rounded-lg border border-gray-300 bg-white pl-10 pr-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-gray-900",
                    className
                )}
            />
        </div>
    );
}
