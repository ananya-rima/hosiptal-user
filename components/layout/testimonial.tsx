

"use client";

import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, Button } from "@mui/material";
import { Star, KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";

const reviews = [
  {
    name: "Emily Johnson",
    text: "The doctors are extremely professional and the digital system is very smooth.",
  },
  {
    name: "Rahul Sharma",
    text: "Best hospital experience I've had. Booking was seamless.",
  },
  {
    name: "Sophia Lee",
    text: "Modern facilities and very caring staff.",
  },
  {
    name: "Arjun Mehta",
    text: "Efficient service and very friendly staff. Highly recommend!",
  },
  {
    name: "Priya Singh",
    text: "Clean environment, advanced facilities, and attentive doctors.",
  },
];

export default function Testimonials() {
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = reviews.length;
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % maxSteps);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => setActiveStep((prev) => (prev + 1) % maxSteps);
  const handleBack = () => setActiveStep((prev) => (prev - 1 + maxSteps) % maxSteps);

  return (
    <section className="py-32 relative">
      <Box textAlign="center" mb={10}>
        <Typography
          variant="h3"
          fontWeight="bold"
          fontStyle="italic"
          sx={{ color: "white" }}
        >
          What Our Patients Say
        </Typography>
      </Box>

      <Box
        maxWidth="800px"
        mx="auto"
        overflow="hidden"
        position="relative"
        sx={{ borderRadius: "2rem" }}
      >
        {/* Slides Container */}
        <Box
          ref={containerRef}
          display="flex"
          sx={{
            transform: `translateX(-${activeStep * 100}%)`,
            transition: "transform 0.8s ease-in-out",
          }}
        >
          {reviews.map((review, i) => (
            <Box
              key={i}
              flex="0 0 100%"
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              sx={{
                bgcolor: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "2rem",
                p: 6,
                mx: 2,
                backdropFilter: "blur(12px)",
                minHeight: 200,
              }}
            >
              <Star sx={{ color: "#00bcd4", mb: 2 }} fontSize="large" />
              <Typography
                color="white"
                textAlign="center"
                mb={2}
                fontSize={{ xs: "1rem", sm: "1.125rem" }}
              >
                {review.text}
              </Typography>
              <Typography fontWeight="bold" color="white">
                {review.name}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Navigation Arrows */}
        <Button
          onClick={handleBack}
          sx={{
            position: "absolute",
            top: "50%",
            left: 0,
            transform: "translateY(-50%)",
            color: "white",
          }}
        >
          <KeyboardArrowLeft />
        </Button>
        <Button
          onClick={handleNext}
          sx={{
            position: "absolute",
            top: "50%",
            right: 0,
            transform: "translateY(-50%)",
            color: "white",
          }}
        >
          <KeyboardArrowRight />
        </Button>
      </Box>
    </section>
  );
}