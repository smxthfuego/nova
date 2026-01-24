import React from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SendButtonProps extends ButtonProps {
    children?: React.ReactNode;
}

const SendButton = React.forwardRef<HTMLButtonElement, SendButtonProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <Button
                ref={ref}
                className={cn(
                    "relative overflow-hidden bg-gradient-to-r from-[#4B99AD] to-[#3d7a8a] hover:from-[#3d7a8a] hover:to-[#2f5e6b] text-white shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] w-full py-4 h-auto text-lg font-medium tracking-wide",
                    className
                )}
                {...props}
            >
                <span className="relative z-10 flex items-center justify-center gap-2">
                    {children}
                </span>
                {/* Subtle sheen effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[100%] animate-[shimmer_2s_infinite]" />
            </Button>
        );
    }
);
SendButton.displayName = "SendButton";

export default SendButton;
