"use client";

import { useEffect, useRef } from "react";

/**
 * Pointer-driven 3D tilt. Writes --rx / --ry (deg) on the element, rAF-throttled,
 * no React state. Only on fine pointers with motion allowed — touch/reduced users
 * get the static pose. `zoneRef` is the element that listens (defaults to the target).
 */
export function useTilt(max = 10, zoneRef) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        const zone = zoneRef?.current ?? el;
        if (!el || !zone) return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

        let frame = 0;
        const onMove = (e) => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                const r = zone.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
                el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
            });
        };
        const onLeave = () => {
            cancelAnimationFrame(frame);
            frame = 0;
            el.style.setProperty("--ry", "0deg");
            el.style.setProperty("--rx", "0deg");
        };

        zone.addEventListener("pointermove", onMove, { passive: true });
        zone.addEventListener("pointerleave", onLeave);
        return () => {
            cancelAnimationFrame(frame);
            zone.removeEventListener("pointermove", onMove);
            zone.removeEventListener("pointerleave", onLeave);
        };
    }, [max, zoneRef]);

    return ref;
}
