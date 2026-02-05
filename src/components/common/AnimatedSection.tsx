    import { useRef } from 'react';
    import { useGSAP } from '../../hooks/useGSAP';
    import type { ReactNode } from 'react';
    import gsap from 'gsap';

    interface AnimatedSectionProps {
    children: ReactNode;
    animationType?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'stagger';
    className?: string;
    }

    export const AnimatedSection = ({ 
    children, 
    animationType = 'fadeUp',
    className = '' 
    }: AnimatedSectionProps) => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!sectionRef.current) return;

        const animations = {
        fadeUp: {
            y: 60,
            opacity: 0,
        },
        fadeIn: {
            opacity: 0,
        },
        slideLeft: {
            x: -100,
            opacity: 0,
        },
        stagger: {
            y: 40,
            opacity: 0,
            stagger: 0.2,
        },
        };

        gsap.from(sectionRef.current.children, {
        ...animations[animationType],
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
        },
        });
    }, { dependencies: [animationType], scope: sectionRef });

    return (
        <div ref={sectionRef} className={className}>
        {children}
        </div>
    );
    };