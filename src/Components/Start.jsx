import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Avatar,
  AppBar,
  Toolbar,
  Stack,
  IconButton,
  Tooltip,
} from "@mui/material";
import { keyframes } from "@mui/system";
import {
  Brightness4,
  Brightness7,
  GitHub,
  LinkedIn,
  ArrowForward,
  Description,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import darkBg from "../profileImg/react.jpg";
import lightBg from "../profileImg/reactlight.png";
import profileImg from "../profileImg/mitesh_img.jpg";

// MUI Keyframes (Clean approach)
const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const MotionBox = motion.create(Box);
const MotionTypography = motion.create(Typography);

const Start = ({ toggleMode, mode }) => {
  const navigate = useNavigate();
  const isDark = mode === "dark";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        backgroundImage: `url(${isDark ? darkBg : lightBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        "&::before": {
          // Background Overlay for better text contrast
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundColor: isDark
            ? "rgba(10, 15, 30, 0.78)"
            : "rgba(255, 255, 255, 0.75)",
          backdropFilter: "blur(4px)",
          zIndex: 0,
        },
      }}
    >
      {/* Transparent Glass AppBar */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          zIndex: 2,
          backgroundColor: isDark
            ? "rgba(15, 23, 42, 0.6)"
            : "rgba(255, 255, 255, 0.6)",
          backdropFilter: "blur(12px)",
          borderBottom: `1px solid ${
            isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"
          }`,
        }}
      >
        <Toolbar
          sx={{
            justifyContent: "space-between",
            maxWidth: "1200px",
            width: "100%",
            mx: "auto",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontFamily: "Poppins, sans-serif",
              letterSpacing: "1px",
              color: isDark ? "#fff" : "#0f172a",
            }}
          >
            <span style={{ color: "#38bdf8" }}>&lt;</span>
            Mitesh
            <span style={{ color: "#38bdf8" }}> /&gt;</span>
          </Typography>

          <IconButton
            onClick={toggleMode}
            sx={{
              color: isDark ? "#38bdf8" : "#0284c7",
              border: `1px solid ${isDark ? "rgba(56,189,248,0.3)" : "rgba(2,132,199,0.3)"}`,
              borderRadius: "12px",
              p: 1,
            }}
          >
            {isDark ? (
              <Brightness7 fontSize="small" />
            ) : (
              <Brightness4 fontSize="small" />
            )}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Main Hero Content */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 1,
          px: 2,
          py: 4,
        }}
      >
        <Container maxWidth="sm">
          {/* Glassmorphism Card */}
          <MotionBox
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            sx={{
              textAlign: "center",
              p: { xs: 4, sm: 6 },
              borderRadius: "28px",
              backgroundColor: isDark
                ? "rgba(30, 41, 59, 0.55)"
                : "rgba(255, 255, 255, 0.7)",
              backdropFilter: "blur(16px)",
              border: `1px solid ${
                isDark
                  ? "rgba(255, 255, 255, 0.12)"
                  : "rgba(255, 255, 255, 0.8)"
              }`,
              boxShadow: isDark
                ? "0 25px 50px -12px rgba(0, 0, 0, 0.6)"
                : "0 20px 40px -15px rgba(0, 0, 0, 0.1)",
            }}
          >
            {/* Floating Avatar with Glowing Ring */}
            <Avatar
              alt="Mitesh"
              src={profileImg}
              sx={{
                width: { xs: 140, sm: 170 },
                height: { xs: 140, sm: 170 },
                mx: "auto",
                mb: 3,
                border: "4px solid #38bdf8",
                boxShadow: "0 0 30px rgba(56, 189, 248, 0.5)",
                animation: `${float} 3.5s ease-in-out infinite`,
              }}
            />

            {/* Status Badge */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 2,
                py: 0.5,
                mb: 2,
                borderRadius: "20px",
                fontSize: "0.8rem",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 600,
                backgroundColor: isDark
                  ? "rgba(16, 185, 129, 0.15)"
                  : "rgba(16, 185, 129, 0.1)",
                color: "#10b981",
                border: "1px solid rgba(16, 185, 129, 0.3)",
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: "#10b981",
                }}
              />
              Available for Opportunities
            </Box>

            {/* Gradient Heading */}
            <MotionTypography
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2.2rem", sm: "3.2rem" },
                fontFamily: "Poppins, sans-serif",
                mb: 1,
                background: isDark
                  ? "linear-gradient(135deg, #ffffff 30%, #38bdf8 100%)"
                  : "linear-gradient(135deg, #0f172a 30%, #0284c7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Hi, I'm Mitesh
            </MotionTypography>

            {/* Typewriter Subtitle */}
            <Typography
              variant="h6"
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                fontSize: { xs: "1.1rem", sm: "1.35rem" },
                color: isDark ? "#94a3b8" : "#475569",
                mb: 4,
                minHeight: "36px",
              }}
            >
              <Typewriter
                words={[
                  "React.js Developer",
                  "Frontend UI Specialist",
                  "Modern Web Builder",
                ]}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={45}
                delaySpeed={1500}
              />
            </Typography>

            {/* Primary CTA Button */}
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForward />}
              onClick={() => navigate("/home")}
              sx={{
                fontWeight: 600,
                fontFamily: "Poppins, sans-serif",
                textTransform: "none",
                fontSize: "1rem",
                px: 4,
                py: 1.4,
                borderRadius: "14px",
                background: "linear-gradient(90deg, #0284c7 0%, #2563eb 100%)",
                boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.5)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 15px 30px -5px rgba(37, 99, 235, 0.7)",
                },
              }}
            >
              Explore Portfolio
            </Button>

            {/* Social Quick Links */}
            <Stack
              direction="row"
              spacing={2}
              justifyContent="center"
              sx={{ mt: 4 }}
            >
              <Tooltip title="GitHub">
                <IconButton
                  component="a"
                  href="https://github.com/miteshDemo"
                  target="_blank"
                  sx={{
                    color: isDark ? "#cbd5e1" : "#334155",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
                    "&:hover": { color: "#38bdf8", borderColor: "#38bdf8" },
                  }}
                >
                  <GitHub />
                </IconButton>
              </Tooltip>

              <Tooltip title="LinkedIn">
                <IconButton
                  component="a"
                  href="https://linkedin.com"
                  target="_blank"
                  sx={{
                    color: isDark ? "#cbd5e1" : "#334155",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
                    "&:hover": { color: "#38bdf8", borderColor: "#38bdf8" },
                  }}
                >
                  <LinkedIn />
                </IconButton>
              </Tooltip>

              <Tooltip title="Resume">
                <IconButton
                  component="a"
                  href="https://drive.google.com/file/d/1OLWf4fDnkQ8fz8cUlMpMPtVUWu2XDUvz/view?usp=sharing"
                  target="_blank"
                  sx={{
                    color: isDark ? "#cbd5e1" : "#334155",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
                    "&:hover": { color: "#38bdf8", borderColor: "#38bdf8" },
                  }}
                >
                  <Description />
                </IconButton>
              </Tooltip>
            </Stack>
          </MotionBox>
        </Container>
      </Box>
    </Box>
  );
};

export default Start;
