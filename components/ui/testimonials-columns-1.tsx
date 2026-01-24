"use client";
import React from "react";
import { motion } from "motion/react";

export interface Testimonial {
    text: string;
    image?: string;
    name: string;
    role: string;
    company?: string;
}

export const TestimonialsColumn = (props: {
    className?: string;
    testimonials: Testimonial[];
    duration?: number;
}) => {
    return (
        <div className={props.className}>
            <motion.div
                animate={{
                    translateY: "-50%",
                }}
                transition={{
                    duration: props.duration || 10,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                }}
                className="flex flex-col gap-6 pb-6"
            >
                {[
                    ...new Array(2).fill(0).map((_, index) => (
                        <React.Fragment key={index}>
                            {props.testimonials.map(({ text, image, name, role, company }, i) => (
                                <div className="p-8 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 max-w-xs w-full" key={i}>
                                    <div className="text-secondary text-sm leading-relaxed mb-6 italic">"{text}"</div>
                                    <div className="flex items-center gap-3 mt-4">
                                        {image && (
                                            <img
                                                width={40}
                                                height={40}
                                                src={image}
                                                alt={name}
                                                className="h-10 w-10 rounded-full object-cover bg-gray-100"
                                            />
                                        )}
                                        <div className="flex flex-col">
                                            <div className="font-bold text-sm text-primary">{name}</div>
                                            <div className="text-[10px] uppercase tracking-widest text-secondary mt-0.5">{role}{company ? `, ${company}` : ''}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </React.Fragment>
                    )),
                ]}
            </motion.div>
        </div>
    );
};
