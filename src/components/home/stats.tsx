"use client";

import { useEffect, useState, useRef } from 'react';

function AnimatedCounter({ end, duration = 2, suffix = '' }: { end: number, duration?: number, suffix?: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);
    
    useEffect(() => {
        if (!inView) return;
        
        let start = 0;
        const endValue = end;
        const frameDuration = 1000 / 60;
        const totalFrames = Math.round((duration * 1000) / frameDuration);
        const increment = endValue / totalFrames;

        const counter = setInterval(() => {
            start += increment;
            if (start >= endValue) {
                setCount(endValue);
                clearInterval(counter);
            } else {
                setCount(Math.ceil(start));
            }
        }, frameDuration);

        return () => clearInterval(counter);
    }, [inView, end, duration]);

    return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export function Stats() {
    return (
        <section className="py-12 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="p-8 glass-card">
                        <h3 className="text-5xl font-bold text-primary"><AnimatedCounter end={150} />+</h3>
                        <p className="text-muted-foreground mt-2">Projects Completed</p>
                    </div>
                    <div className="p-8 glass-card">
                        <h3 className="text-5xl font-bold text-primary"><AnimatedCounter end={99} />%</h3>
                        <p className="text-muted-foreground mt-2">Client Satisfaction</p>
                    </div>
                    <div className="p-8 glass-card">
                        <h3 className="text-5xl font-bold text-primary"><AnimatedCounter end={300} />%</h3>
                        <p className="text-muted-foreground mt-2">Average ROI Growth</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
