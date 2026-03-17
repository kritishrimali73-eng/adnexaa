// Header.jsx
import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import BoltIcon from "@mui/icons-material/Bolt";

const navLinks = ["Work", "Studio", "Services", "Journal", "Contact"];

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: "#0a0a0a",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          px: { xs: 1, md: 3 },
        }}
      >
        <Toolbar sx={{ minHeight: 72, justifyContent: "space-between" }}>
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 34,
                height: 34,
                background: "linear-gradient(135deg, #e94560, #ff6b35)",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BoltIcon sx={{ color: "#fff", fontSize: 20 }} />
            </Box>
            <Typography
              sx={{
                fontFamily: "'Georgia', serif",
                fontWeight: 700,
                fontSize: "1.3rem",
                color: "#fff",
                letterSpacing: "-0.5px",
              }}
            >
              VOLTA
              <Box component="span" sx={{ color: "#e94560" }}>
                .
              </Box>
            </Typography>
            <Chip
              label="BETA"
              size="small"
              sx={{
                ml: 0.5,
                height: 18,
                fontSize: "0.58rem",
                fontWeight: 700,
                letterSpacing: 1.5,
                backgroundColor: "rgba(233,69,96,0.15)",
                color: "#e94560",
                border: "1px solid rgba(233,69,96,0.3)",
                borderRadius: 1,
              }}
            />
          </Box>

          {/* Desktop Nav */}
          <Box
            component="nav"
            sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5 }}
          >
            {navLinks.map((link) => (
              <Button
                key={link}
                onMouseEnter={() => setHovered(link)}
                onMouseLeave={() => setHovered(null)}
                sx={{
                  color: hovered === link ? "#fff" : "rgba(255,255,255,0.5)",
                  fontFamily: "'Georgia', serif",
                  fontWeight: hovered === link ? 600 : 400,
                  fontSize: "0.88rem",
                  letterSpacing: 1,
                  textTransform: "none",
                  px: 2,
                  py: 1,
                  position: "relative",
                  transition: "all 0.25s",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: 6,
                    left: "50%",
                    transform: hovered === link ? "translateX(-50%) scaleX(1)" : "translateX(-50%) scaleX(0)",
                    width: "60%",
                    height: "1.5px",
                    backgroundColor: "#e94560",
                    transition: "transform 0.3s ease",
                  },
                }}
              >
                {link}
              </Button>
            ))}
          </Box>

          {/* CTA + Mobile Menu */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Button
              variant="outlined"
              size="small"
              sx={{
                display: { xs: "none", md: "flex" },
                borderColor: "rgba(255,255,255,0.2)",
                color: "#fff",
                fontFamily: "'Georgia', serif",
                textTransform: "none",
                fontSize: "0.85rem",
                borderRadius: 2,
                px: 2.5,
                "&:hover": {
                  borderColor: "#e94560",
                  backgroundColor: "rgba(233,69,96,0.08)",
                  color: "#e94560",
                },
                transition: "all 0.3s",
              }}
            >
              Get Started
            </Button>

            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { xs: "flex", md: "none" }, color: "#fff" }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: "#0a0a0a",
            borderLeft: "1px solid rgba(255,255,255,0.07)",
            p: 3,
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Typography sx={{ color: "#fff", fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: "1.1rem" }}>
            Menu
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: "rgba(255,255,255,0.5)" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.07)", mb: 2 }} />

        <List disablePadding>
          {navLinks.map((link) => (
            <ListItem
              key={link}
              disablePadding
              sx={{
                mb: 0.5,
                "&:hover .link-text": { color: "#e94560" },
              }}
            >
              <ListItemText
                primary={link}
                className="link-text"
                primaryTypographyProps={{
                  className: "link-text",
                  sx: {
                    color: "rgba(255,255,255,0.6)",
                    fontFamily: "'Georgia', serif",
                    fontSize: "1.1rem",
                    letterSpacing: 1,
                    py: 1,
                    cursor: "pointer",
                    transition: "color 0.2s",
                  },
                }}
              />
            </ListItem>
          ))}
        </List>

        <Box sx={{ mt: "auto", pt: 4 }}>
          <Button
            fullWidth
            variant="contained"
            sx={{
              background: "linear-gradient(135deg, #e94560, #ff6b35)",
              color: "#fff",
              fontFamily: "'Georgia', serif",
              textTransform: "none",
              borderRadius: 2,
              py: 1.3,
              fontSize: "0.95rem",
              boxShadow: "0 8px 24px rgba(233,69,96,0.3)",
            }}
          >
            Get Started
          </Button>
        </Box>
      </Drawer>
    </>
  );
}