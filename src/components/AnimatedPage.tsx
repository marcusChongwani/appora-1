import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { ReactNode, useEffect, useState } from "react";

interface AnimatedPageProps {
  children: ReactNode;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    scale: 0.95,
  }),
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

export const AnimatedPage = ({ children }: AnimatedPageProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [direction, setDirection] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);

  // Define page hierarchy for direction detection
  const pageHierarchy = [
    "/",
    "/business",
    "/booking/options",
    "/booking/services", 
    "/booking/guests",
    "/booking/confirmation"
  ];

  useEffect(() => {
    const currentIndex = pageHierarchy.findIndex(path => 
      location.pathname.startsWith(path)
    );
    const newDirection = currentIndex > pageIndex ? 1 : -1;
    setDirection(newDirection);
    setPageIndex(currentIndex);
  }, [location.pathname]);

  const paginate = (newDirection: number) => {
    // This could be used for swipe gestures in the future
    setDirection(newDirection);
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={location.pathname}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
            scale: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);

            if (swipe < -swipeConfidenceThreshold) {
              paginate(1);
            } else if (swipe > swipeConfidenceThreshold) {
              paginate(-1);
            }
          }}
          className="w-full h-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}; 