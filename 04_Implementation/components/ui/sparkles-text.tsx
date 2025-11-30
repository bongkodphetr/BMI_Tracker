"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { cn } from "@/lib/utils";

interface SparklesTextProps {
    text: string;
    colors?: {
        first: string;
        second: string;
    };
    className?: string;
    sparklesCount?: number;
}

const Sparkle = ({
    size,
    color,
    style,
}: {
    size: number;
    color: string;
    style: React.CSSProperties;
}) => {
    return (
        <motion.span
            style={style}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inline-block z-10 pointer-events-none"
        >
            <svg
                width={size}
                height={size}
                viewBox="0 0 160 160"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M80 0C80 0 84.2846 41.2925 101.496 58.504C118.707 75.7154 160 80 160 80C160 80 118.707 84.2846 101.496 101.496C84.2846 118.707 80 160 80 160C80 160 75.7154 118.707 58.504 101.496C41.2925 84.2846 0 80 0 80C0 80 41.2925 75.7154 58.504 58.504C75.7154 41.2925 80 0 80 0Z"
                    fill={color}
                />
            </svg>
        </motion.span>
    );
};

export const SparklesText = ({
    text,
    colors = { first: "#9E7AFF", second: "#FE8BBB" },
    className,
    sparklesCount = 10,
}: SparklesTextProps) => {
    const [sparkles, setSparkles] = useState<
        { id: string; x: number; y: number; size: number; color: string }[]
    >([]);

    useEffect(() => {
        const generateSparkle = () => {
            const star = {
                id: String(Date.now()),
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 10 + 10,
                color: Math.random() > 0.5 ? colors.first : colors.second,
            };
            setSparkles((prev) => [...prev, star]);
            setTimeout(() => {
                setSparkles((prev) => prev.filter((s) => s.id !== star.id));
            }, 1000);
        };

        const interval = setInterval(generateSparkle, 500);
        return () => clearInterval(interval);
    }, [colors]);

    return (
        <div className={cn("relative inline-block", className)}>
            <span className="relative z-20">{text}</span>
            {sparkles.map((sparkle) => (
                <Sparkle
                    key={sparkle.id}
                    size={sparkle.size}
                    color={sparkle.color}
                    style={{
                        top: `${sparkle.y}%`,
                        left: `${sparkle.x}%`,
                    }}
                />
            ))}
        </div>
    );
};
