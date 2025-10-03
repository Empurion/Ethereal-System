import React, { useMemo } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";
import Smoke from '../Assets/Smoke'
import StarsCanvas from '../Assets/Stars'
import { SmokeScene } from "react-smoke";

export const textVariant = (delay) => {
  return {
    hidden: {
      opacity: 0,
    },
    show: {
      opacity: 1,
      transition: {
        type: "spring",
        duration: 10,
        delay: delay,
      },
    },
  };
};

export const fadeIn = (direction, type, delay, duration) => {
  return {
    hidden: {
      x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
      y: direction === "up" ? 100 : direction === "down" ? -100 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: type,
        delay: delay,
        duration: duration,
        ease: "easeOut",
      },
    },
  };
};

const Background = ({ }) => {
  const smokeColor = useMemo(() => new THREE.Color("#82BCFF"), []);
  const smokeColorTwo = useMemo(() => new THREE.Color("#e6a8d7"), []);
  const smokeColorThree = useMemo(() => new THREE.Color("orange"), []);

  return (
    <div className="page-background">
      <motion.div className="background"
        variants={textVariant()} initial="hidden" animate="show" key={`content`}>
        <div className="background-stars-primary">
          <StarsCanvas />
        </div>
        <div className="background-smoke-primary">
          <SmokeScene
            smoke={{
              color: smokeColor,
              density: 50,
              enableRotation: true,
            }}
          />
        </div>
      </motion.div>

    </div>
  )
}

export default Background