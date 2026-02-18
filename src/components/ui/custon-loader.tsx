import { motion, type Transition, type Variants } from "motion/react";

const dotStyle = {
  width: '1rem',
  height: '1rem',
  backgroundColor: '#000000',
  borderRadius: '50%',
  display: 'inline-block',
};

const containerStyle = {
  display: 'flex',
  gap: '0.5rem',
  justifyContent: 'center',
  padding: '2rem',
};

const dotVariants: Variants = {
  initial: {
    y: 0,
  },
  animate: {
    y: -15,
  },
};

const containerVariants: Variants = {
  initial: {
  },
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const dotTransition: Transition = {
  duration: 0.5,
  repeat: Infinity,
  repeatType: "reverse",
  ease: "easeInOut",
};

const CustomLoader = () => {
  return (
    <motion.div
      style={containerStyle}
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      <motion.span style={dotStyle} variants={dotVariants} transition={dotTransition} />
      <motion.span style={dotStyle} variants={dotVariants} transition={dotTransition} />
      <motion.span style={dotStyle} variants={dotVariants} transition={dotTransition} />
    </motion.div>
  );
};

export default CustomLoader;