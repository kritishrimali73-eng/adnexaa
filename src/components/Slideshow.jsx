// Slideshow.jsx
import { useState, useEffect } from "react";
import {
  Box,
  IconButton,
  Typography,
  MobileStepper,
  Chip,
} from "@mui/material";
import { KeyboardArrowLeft, KeyboardArrowRight, FiberManualRecord } from "@mui/icons-material";

const slides = [
  {
    id: 1,
    title: "Explore the Mountains",
    subtitle: "Adventure awaits beyond the horizon",
    tag: "Nature",
    bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    accent: "#e94560",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
  },
  {
    id: 2,
    title: "Urban Architecture",
    subtitle: "Where steel and glass meet the sky",
    tag: "City",
    bg: "linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 50%, #2d2d2d 100%)",
    accent: "#00d4ff",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
  },
  {
    id: 3,
    title: "Ocean Serenity",
    subtitle: "Lose yourself in the endless blue",
    tag: "Ocean",
    bg: "linear-gradient(135deg, #0a192f 0%, #112240 50%, #1b3a5c 100%)",
    accent: "#64ffda",
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=80",
  },
];

export default function Slideshow() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = (index) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(index);
      setAnimating(false);
    }, 300);
  };

  const next = () => goTo((active + 1) % slides.length);
  const prev = () => goTo((active - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [active]);

  const slide = slides[active];

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 900,
        mx: "auto",
        borderRadius: 4,
        overflow: "hidden",
        position: "relative",
        boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        fontFamily: "'Georgia', serif",
      }}
    >
      {/* Background Image */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${slide.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: animating ? 0 : 0.35,
          transition: "opacity 0.6s ease",
          filter: "saturate(0.6)",
        }}
      />

      {/* Gradient Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: slide.bg,
          opacity: 0.85,
          transition: "background 0.6s ease",
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: "relative",
          height: 480,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          p: 5,
        }}
      >
        <Chip
          label={slide.tag}
          size="small"
          sx={{
            mb: 2,
            width: "fit-content",
            backgroundColor: slide.accent,
            color: "#000",
            fontWeight: 700,
            fontSize: "0.7rem",
            letterSpacing: 2,
            textTransform: "uppercase",
            borderRadius: 1,
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(10px)" : "translateY(0)",
            transition: "all 0.5s ease 0.1s",
          }}
        />

        <Typography
          variant="h2"
          sx={{
            color: "#fff",
            fontFamily: "'Georgia', serif",
            fontWeight: 700,
            fontSize: { xs: "2rem", md: "3.2rem" },
            lineHeight: 1.1,
            mb: 1.5,
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(20px)" : "translateY(0)",
            transition: "all 0.5s ease 0.2s",
          }}
        >
          {slide.title}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "rgba(255,255,255,0.65)",
            fontSize: "1.05rem",
            letterSpacing: 0.5,
            mb: 4,
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(20px)" : "translateY(0)",
            transition: "all 0.5s ease 0.3s",
          }}
        >
          {slide.subtitle}
        </Typography>

        {/* Controls */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            onClick={prev}
            sx={{
              border: `1px solid rgba(255,255,255,0.2)`,
              color: "#fff",
              backdropFilter: "blur(8px)",
              "&:hover": { backgroundColor: slide.accent, borderColor: slide.accent, color: "#000" },
              transition: "all 0.3s",
            }}
          >
            <KeyboardArrowLeft />
          </IconButton>

          <Box sx={{ display: "flex", gap: 0.8, mx: 1 }}>
            {slides.map((_, i) => (
              <Box
                key={i}
                onClick={() => goTo(i)}
                sx={{
                  width: i === active ? 28 : 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: i === active ? slide.accent : "rgba(255,255,255,0.3)",
                  cursor: "pointer",
                  transition: "all 0.4s ease",
                }}
              />
            ))}
          </Box>

          <IconButton
            onClick={next}
            sx={{
              border: `1px solid rgba(255,255,255,0.2)`,
              color: "#fff",
              backdropFilter: "blur(8px)",
              "&:hover": { backgroundColor: slide.accent, borderColor: slide.accent, color: "#000" },
              transition: "all 0.3s",
            }}
          >
            <KeyboardArrowRight />
          </IconButton>

          <Typography sx={{ ml: "auto", color: "rgba(255,255,255,0.35)", fontSize: "0.85rem", letterSpacing: 2 }}>
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}