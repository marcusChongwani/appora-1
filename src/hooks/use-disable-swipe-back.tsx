import { useEffect } from 'react';

export const useDisableSwipeBack = () => {
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    const threshold = 50; // Minimum distance for swipe
    const edgeThreshold = 20; // Distance from left edge to trigger

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!startX || !startY) return;

      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const deltaX = currentX - startX;
      const deltaY = currentY - startY;

      // Check if swipe starts from left edge and moves right
      if (
        startX <= edgeThreshold && // Starts from left edge
        deltaX > threshold && // Moves right significantly
        Math.abs(deltaY) < Math.abs(deltaX) && // More horizontal than vertical
        deltaX > 0 // Moving right
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const handleTouchEnd = () => {
      startX = 0;
      startY = 0;
    };

    // Add event listeners
    document.addEventListener('touchstart', handleTouchStart, { passive: false });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: false });

    // Cleanup
    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);
}; 