'use client';

import { memo, useCallback, useEffect, useRef } from 'react';
import { cn } from '@/libs/utils';

type GlowingEffectProps = {
  blur?: number;
  inactiveZone?: number;
  proximity?: number;
  spread?: number;
  variant?: 'default' | 'white';
  glow?: boolean;
  className?: string;
  disabled?: boolean;
  movementDuration?: number;
  borderWidth?: number;
  gradient?: 'primary' | 'secondary' | 'accent';
  rotationSpeed?: number; // degrees per second
};
const GlowingEffect = memo(
  ({
    blur = 20, // in px
    inactiveZone: _inactiveZone = 0.1, // the inactive zone as a percentage of the container size (not used - mouse must be inside card)
    proximity: _proximity = 20, // the proximity as a percentage of the container size (not used - mouse must be inside card)
    spread = 1, // the spread as a percentage of the container size
    variant = 'default', // the variant to use
    glow = true, // if true, the effect will be visible
    className, // the class name to apply to the container
    movementDuration: _movementDuration = 2, // in seconds
    borderWidth = 1, // in px
    disabled = false, // if true, the effect will be disabled
    gradient = 'primary', // the gradient to use
    rotationSpeed = 30, // degrees per second
  }: GlowingEffectProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const lastPosition = useRef({ x: 0, y: 0 });
    const animationFrameRef = useRef<number>(0);
    const rotationFrameRef = useRef<number>(0);
    const rotationStartTimeRef = useRef<number>(0);
    const baseRotationRef = useRef<number>(0);
    const isActiveRef = useRef(false);

    const handleMove = useCallback(
      (e?: MouseEvent | { x: number; y: number }) => {
        if (!containerRef.current) {
          return;
        }

        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }

        animationFrameRef.current = requestAnimationFrame(() => {
          const element = containerRef.current;
          if (!element) {
            return;
          }

          const { left, top, width, height } = element.getBoundingClientRect();
          const mouseX = e?.x ?? lastPosition.current.x;
          const mouseY = e?.y ?? lastPosition.current.y;

          if (e) {
            lastPosition.current = { x: mouseX, y: mouseY };
          }

          // Only activate when mouse is actually inside the card bounds
          const isActive
            = mouseX >= left
              && mouseX <= left + width
              && mouseY >= top
              && mouseY <= top + height;

          element.style.setProperty('--active', isActive ? '1' : '0');

          // Update rotation base when becoming active
          if (isActive && !isActiveRef.current) {
            rotationStartTimeRef.current = performance.now();
            baseRotationRef.current = Number.parseFloat(element.style.getPropertyValue('--start')) || 0;
          }
          isActiveRef.current = isActive;
        });
      },
      [],
    );

    // Continuous rotation effect - only when active
    useEffect(() => {
      if (disabled) {
        return;
      }

      const element = containerRef.current;
      if (!element) {
        return;
      }

      // Check if element is currently active
      const checkActive = () => {
        const activeValue = element.style.getPropertyValue('--active');
        return activeValue === '1';
      };

      rotationStartTimeRef.current = performance.now();
      baseRotationRef.current = Number.parseFloat(element.style.getPropertyValue('--start')) || 0;

      const rotate = (currentTime: number) => {
        if (!containerRef.current) {
          return;
        }

        // Only rotate if the element is active (mouse is over it)
        const isCurrentlyActive = checkActive();
        isActiveRef.current = isCurrentlyActive;

        if (isCurrentlyActive) {
          const elapsed = (currentTime - rotationStartTimeRef.current) / 1000; // Convert to seconds
          const rotationAngle = (baseRotationRef.current + rotationSpeed * elapsed) % 360;
          containerRef.current.style.setProperty('--start', String(rotationAngle));
        } else {
          // Reset rotation start time when becoming active again
          rotationStartTimeRef.current = currentTime;
          baseRotationRef.current = Number.parseFloat(containerRef.current.style.getPropertyValue('--start')) || 0;
        }

        rotationFrameRef.current = requestAnimationFrame(rotate);
      };

      rotationFrameRef.current = requestAnimationFrame(rotate);

      return () => {
        if (rotationFrameRef.current) {
          cancelAnimationFrame(rotationFrameRef.current);
        }
      };
    }, [disabled, rotationSpeed]);

    // Mouse tracking for opacity/glow effect
    useEffect(() => {
      if (disabled) {
        return;
      }

      const handleScroll = () => handleMove();
      const handlePointerMove = (e: PointerEvent) => handleMove(e);

      window.addEventListener('scroll', handleScroll, { passive: true });
      document.body.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      });

      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        window.removeEventListener('scroll', handleScroll);
        document.body.removeEventListener('pointermove', handlePointerMove);
      };
    }, [handleMove, disabled]);

    return (
      <>
        <div
          className={cn(
            'pointer-events-none absolute -inset-px hidden rounded-[inherit] border opacity-0 transition-opacity',
            glow && 'opacity-100',
            variant === 'white' && 'border-white',
            disabled && '!block',
          )}
        />
        <div
          ref={containerRef}
          style={
            {
              '--blur': `${blur}px`,
              '--spread': spread,
              '--start': '0',
              '--active': '0',
              '--glowingeffect-border-width': `${borderWidth}px`,
              '--repeating-conic-gradient-times': '5',
              '--gradient':
                variant === 'white'
                  ? `repeating-conic-gradient(
                  from 236.84deg at 50% 50%,
                  var(--black),
                  var(--black) calc(25% / var(--repeating-conic-gradient-times))
                )`
                  : `var(--gradient-${gradient}, repeating-conic-gradient(from 236.84deg at 50% 50%, #dd7bbb 0%, #d79f1e calc(25% / var(--repeating-conic-gradient-times)), #5a922c calc(50% / var(--repeating-conic-gradient-times)), #4c7894 calc(75% / var(--repeating-conic-gradient-times)), #dd7bbb calc(100% / var(--repeating-conic-gradient-times))))`,
            } as React.CSSProperties
          }
          className={cn(
            'pointer-events-none absolute inset-0 rounded-[inherit] opacity-100 transition-opacity',
            glow && 'opacity-100',
            blur > 0 && 'blur-[var(--blur)] ',
            className,
            disabled && '!hidden',
          )}
        >
          <div
            className={cn(
              'glow',
              'rounded-[inherit]',
              'after:content-[""] after:rounded-[inherit] after:absolute after:inset-[calc(-1*var(--glowingeffect-border-width))]',
              'after:[border:var(--glowingeffect-border-width)_solid_transparent]',
              'after:[background:var(--gradient)] after:[background-attachment:fixed]',
              'after:opacity-[var(--active)] after:transition-opacity after:duration-300',
              'after:[mask-clip:padding-box,border-box]',
              'after:[mask-composite:intersect]',
              'after:[mask-image:linear-gradient(#0000,#0000),conic-gradient(from_calc((var(--start)-var(--spread))*1deg),#00000000_0deg,#fff,#00000000_calc(var(--spread)*2deg))]',
            )}
          />
        </div>
      </>
    );
  },
);

GlowingEffect.displayName = 'GlowingEffect';

export { GlowingEffect };
