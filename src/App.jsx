// App.jsx
import { Box, CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import Header from "./components/Header";
import Slideshow from "./components/Slideshow";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#516ded",
    },
    background: {
      default: "#080808",
      paper: "#0a0a0a",
    },
  },
  typography: {
    fontFamily: "'Georgia', serif",
  },
});

export default function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          background: "radial-gradient(ellipse at top, #1a0a0f 0%, #080808 60%)",
        }}
      >
        {/* Header */}
        <Header />

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            px: { xs: 2, md: 4 },
            py: 8,
            gap: 6,
          }}
        >
          {/* Page Heading */}
          <Box sx={{ textAlign: "center", maxWidth: 600 }}>
            <Box
              sx={{
                display: "inline-block",
                px: 2,
                py: 0.5,
                mb: 2,
                border: "1px solid rgba(233,69,96,0.3)",
                borderRadius: 1,
                backgroundColor: "rgba(233,69,96,0.07)",
                color: "#e94560",
                fontSize: "0.72rem",
                fontFamily: "'Georgia', serif",
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              Featured Stories
            </Box>

            <Box
              component="h1"
              sx={{
                m: 0,
                fontFamily: "'Georgia', serif",
                fontSize: { xs: "2.2rem", md: "3.5rem" },
                fontWeight: 700,
                color: "#fff",
                lineHeight: 1.1,
                letterSpacing: "-1px",
              }}
            >
              Discover the{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(135deg, #e94560, #ff6b35)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                World
              </Box>
            </Box>

            <Box
              component="p"
              sx={{
                mt: 2,
                mb: 0,
                color: "rgba(255,255,255,0.45)",
                fontSize: "1rem",
                lineHeight: 1.7,
                fontFamily: "'Georgia', serif",
              }}
            >
              Curated visual stories from across the globe — nature, cities, and
              everything in between.
            </Box>
          </Box>

          {/* Slideshow */}
          <Box sx={{ width: "100%", maxWidth: 900 }}>
            <Slideshow />
          </Box>

          {/* Footer Note */}
          <Box
            sx={{
              color: "rgba(255,255,255,0.2)",
              fontSize: "0.78rem",
              letterSpacing: 2,
              textTransform: "uppercase",
              fontFamily: "'Georgia', serif",
              textAlign: "center",
            }}
          >
            © 2026 Volta Studio — All rights reserved
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}