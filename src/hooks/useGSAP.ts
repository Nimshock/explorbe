    import { useLayoutEffect, useRef, type RefObject } from 'react';
    import gsap from 'gsap';
    import { ScrollTrigger } from 'gsap/ScrollTrigger';

    gsap.registerPlugin(ScrollTrigger);

    interface UseGSAPOptions {
    dependencies?: unknown[];
    scope?: RefObject<HTMLElement | null>; 
    }

    export const useGSAP = (
    callback: () => void | (() => void),
    options: UseGSAPOptions = {}
    ) => {
    const { dependencies = [], scope } = options;

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
        callback();
        }, scope?.current || undefined);

        return () => {
        ctx.revert();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scope, ...dependencies]);
    };

    export const useGSAPTimeline = (dependencies: unknown[] = []) => {
    const timelineRef = useRef<gsap.core.Timeline | null>(null);

    useLayoutEffect(() => {
        timelineRef.current = gsap.timeline({ paused: true });

        return () => {
        timelineRef.current?.kill();
        timelineRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [...dependencies]);

    return timelineRef;
    };