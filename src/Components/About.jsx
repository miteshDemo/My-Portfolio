import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Avatar,
  Divider,
  Grid,
  AppBar,
  Toolbar,
  Button,
  Chip,
  Stack,
  IconButton,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  GitHub as GitHubIcon,
  Code as CodeIcon,
  Build as BuildIcon,
  Computer as ComputerIcon,
  SportsCricket as SportsIcon,
  Terrain as OutdoorIcon,
  Videocam as CreativeIcon,
  Brightness4,
  Brightness7,
  Launch as LaunchIcon,
} from "@mui/icons-material";

import profileImg from "../profileImg/mitesh_img.jpg";
import darkBg from "../profileImg/react.jpg";
import lightBg from "../profileImg/reactlight.png";

const MotionBox = motion.create(Box);
const MotionGrid = motion.create(Grid);

const Navbar = ({ mode, toggleMode }) => {
  const location = useLocation();
  const isDark = mode === "dark";

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        zIndex: 2,
        backgroundColor: isDark
          ? "rgba(15, 23, 42, 0.7)"
          : "rgba(255, 255, 255, 0.75)",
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
        {/* <Mitesh /> Logo */}
        <Typography
          component={Link}
          to="/"
          variant="h6"
          sx={{
            textDecoration: "none",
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

        {/* Navigation Links & Theme Toggle */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 2.5 },
          }}
        >
          {["Home", "About", "Contact"].map((route) => {
            const path = `/${route.toLowerCase()}`;
            const isActive = location.pathname === path;

            return (
              <Button
                key={route}
                component={Link}
                to={path}
                sx={{
                  fontWeight: isActive ? 700 : 500,
                  fontFamily: "Poppins, sans-serif",
                  textTransform: "none",
                  fontSize: "0.95rem",
                  color: isActive ? "#38bdf8" : isDark ? "#e2e8f0" : "#334155",
                  "&:hover": {
                    color: "#38bdf8",
                    backgroundColor: "transparent",
                  },
                }}
              >
                {route}
              </Button>
            );
          })}

          {toggleMode && (
            <IconButton
              onClick={toggleMode}
              sx={{
                color: isDark ? "#38bdf8" : "#0284c7",
                border: `1px solid ${
                  isDark ? "rgba(56,189,248,0.3)" : "rgba(2,132,199,0.3)"
                }`,
                borderRadius: "12px",
                p: 0.8,
              }}
            >
              {isDark ? (
                <Brightness7 fontSize="small" />
              ) : (
                <Brightness4 fontSize="small" />
              )}
            </IconButton>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

const About = ({ mode, toggleMode }) => {
  const theme = useTheme();
  // Supports both prop `mode` and MUI `theme.palette.mode`
  const currentMode = mode || theme.palette.mode;
  const isDark = currentMode === "dark";

  const skillCategories = [
    {
      title: "Frontend Stack",
      icon: <CodeIcon sx={{ color: "#38bdf8" }} />,
      items: [
        "React.js",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Material UI",
        "Redux",
        "React Router",
      ],
    },
    {
      title: "Tools & Deployment",
      icon: <BuildIcon sx={{ color: "#38bdf8" }} />,
      items: ["Git & GitHub", "VS Code", "Vite", "Vercel"],
    },
    {
      title: "Environment",
      icon: <ComputerIcon sx={{ color: "#38bdf8" }} />,
      items: ["Windows OS", "Chrome DevTools"],
    },
  ];

  const hobbies = [
    {
      category: "Sports",
      icon: <SportsIcon sx={{ color: "#38bdf8", fontSize: 28 }} />,
      details: "Cricket, Volleyball",
    },
    {
      category: "Outdoor",
      icon: <OutdoorIcon sx={{ color: "#10b981", fontSize: 28 }} />,
      details: "Traveling, Trekking",
    },
    {
      category: "Creative",
      icon: <CreativeIcon sx={{ color: "#a855f7", fontSize: 28 }} />,
      details: "Videography, Mobile Photo & Video Editing",
    },
  ];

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
        backgroundAttachment: "fixed",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundColor: isDark
            ? "rgba(10, 15, 30, 0.82)"
            : "rgba(248, 250, 252, 0.82)",
          backdropFilter: "blur(5px)",
          zIndex: 0,
        },
      }}
    >
      <Navbar mode={currentMode} toggleMode={toggleMode} />

      <MotionBox
        sx={{
          flex: 1,
          py: { xs: 4, md: 6 },
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "center",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <Container maxWidth="md">
          {/* Main Glass Card */}
          <Box
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: "28px",
              backgroundColor: isDark
                ? "rgba(30, 41, 59, 0.55)"
                : "rgba(255, 255, 255, 0.75)",
              backdropFilter: "blur(16px)",
              border: `1px solid ${
                isDark
                  ? "rgba(255, 255, 255, 0.12)"
                  : "rgba(255, 255, 255, 0.9)"
              }`,
              boxShadow: isDark
                ? "0 25px 50px -12px rgba(0, 0, 0, 0.6)"
                : "0 20px 40px -15px rgba(0, 0, 0, 0.08)",
            }}
          >
            {/* Top Bio Section */}
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} sm={4} sx={{ textAlign: "center" }}>
                <Avatar
                  alt="Mitesh"
                  src={profileImg}
                  sx={{
                    width: { xs: 140, sm: 165 },
                    height: { xs: 140, sm: 165 },
                    border: "4px solid #38bdf8",
                    mx: "auto",
                    boxShadow: "0 0 25px rgba(56, 189, 248, 0.45)",
                  }}
                />
              </Grid>

              <MotionGrid
                item
                xs={12}
                sm={8}
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.7 }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "1.8rem", sm: "2.25rem" },
                    fontFamily: "Poppins, sans-serif",
                    background: isDark
                      ? "linear-gradient(135deg, #ffffff 30%, #38bdf8 100%)"
                      : "linear-gradient(135deg, #0f172a 30%, #0284c7 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    mb: 1.5,
                  }}
                >
                  <span style={{ color: "#38bdf8" }}>&lt;</span>
                  Who I Am
                  <span style={{ color: "#38bdf8" }}> /&gt;</span>
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    color: isDark ? "#e2e8f0" : "#334155",
                    lineHeight: 1.75,
                    mb: 1.5,
                  }}
                >
                  I'm <strong style={{ color: "#38bdf8" }}>Mitesh</strong>, a
                  passionate <strong>React.js Developer</strong> experienced in
                  building scalable, user-friendly web applications using modern
                  frontend technologies.
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    color: isDark ? "#cbd5e1" : "#475569",
                    lineHeight: 1.75,
                  }}
                >
                  I focus on writing clean code, crafting responsive interfaces,
                  and delivering seamless user experiences with strong attention
                  to performance and maintainability.
                </Typography>

                {/* GitHub CTA Button */}
                <Button
                  variant="outlined"
                  startIcon={<GitHubIcon />}
                  endIcon={<LaunchIcon fontSize="small" />}
                  href="https://github.com/miteshDemo?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    mt: 2.5,
                    borderRadius: "12px",
                    px: 2.5,
                    py: 0.8,
                    fontWeight: 600,
                    textTransform: "none",
                    fontFamily: "Poppins, sans-serif",
                    color: isDark ? "#38bdf8" : "#0284c7",
                    borderColor: isDark
                      ? "rgba(56, 189, 248, 0.4)"
                      : "rgba(2, 132, 199, 0.4)",
                    "&:hover": {
                      borderColor: "#38bdf8",
                      backgroundColor: "rgba(56, 189, 248, 0.1)",
                    },
                  }}
                >
                  github.com/miteshDemo
                </Button>
              </MotionGrid>
            </Grid>

            <Divider
              sx={{
                my: 4,
                borderColor: isDark
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(0,0,0,0.08)",
              }}
            />

            {/* Skills & Tools Section */}
            <MotionBox
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  mb: 2.5,
                  color: isDark ? "#f8fafc" : "#0f172a",
                  fontFamily: "Poppins, sans-serif",
                }}
              >
                Skills &amp; Tech Stack
              </Typography>

              <Grid container spacing={2.5} sx={{ mb: 4 }}>
                {skillCategories.map((cat, idx) => (
                  <Grid item xs={12} key={idx}>
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: "18px",
                        backgroundColor: isDark
                          ? "rgba(15, 23, 42, 0.65)"
                          : "rgba(255, 255, 255, 0.85)",
                        border: `1px solid ${
                          isDark
                            ? "rgba(255, 255, 255, 0.08)"
                            : "rgba(0, 0, 0, 0.06)"
                        }`,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          mb: 1.5,
                        }}
                      >
                        {cat.icon}
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontWeight: 700,
                            fontFamily: "Poppins, sans-serif",
                            color: isDark ? "#f1f5f9" : "#1e293b",
                          }}
                        >
                          {cat.title}
                        </Typography>
                      </Box>

                      <Stack
                        direction="row"
                        spacing={1}
                        flexWrap="wrap"
                        useFlexGap
                      >
                        {cat.items.map((skill, sIdx) => (
                          <Chip
                            key={sIdx}
                            label={skill}
                            sx={{
                              fontFamily: "Poppins, sans-serif",
                              fontWeight: 500,
                              fontSize: "0.82rem",
                              backgroundColor: isDark
                                ? "rgba(56, 189, 248, 0.12)"
                                : "rgba(2, 132, 199, 0.08)",
                              color: isDark ? "#38bdf8" : "#0284c7",
                              border: `1px solid ${
                                isDark
                                  ? "rgba(56, 189, 248, 0.25)"
                                  : "rgba(2, 132, 199, 0.2)"
                              }`,
                            }}
                          />
                        ))}
                      </Stack>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {/* Beyond Coding (Hobbies) Section */}
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  mb: 2.5,
                  color: isDark ? "#f8fafc" : "#0f172a",
                  fontFamily: "Poppins, sans-serif",
                }}
              >
                Beyond Coding
              </Typography>

              <Grid container spacing={2.5}>
                {hobbies.map((hobby, index) => (
                  <Grid item xs={12} sm={4} key={index}>
                    <Box
                      sx={{
                        height: "100%",
                        p: 2.5,
                        borderRadius: "18px",
                        backgroundColor: isDark
                          ? "rgba(15, 23, 42, 0.65)"
                          : "rgba(255, 255, 255, 0.85)",
                        border: `1px solid ${
                          isDark
                            ? "rgba(255, 255, 255, 0.08)"
                            : "rgba(0, 0, 0, 0.06)"
                        }`,
                        transition:
                          "transform 0.25s ease, border-color 0.25s ease",
                        "&:hover": {
                          transform: "translateY(-4px)",
                          borderColor: "#38bdf8",
                        },
                      }}
                    >
                      <Box sx={{ mb: 1 }}>{hobby.icon}</Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 700,
                          fontFamily: "Poppins, sans-serif",
                          color: isDark ? "#f1f5f9" : "#1e293b",
                          mb: 0.5,
                        }}
                      >
                        {hobby.category}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: "Poppins, sans-serif",
                          color: isDark ? "#94a3b8" : "#64748b",
                          lineHeight: 1.5,
                        }}
                      >
                        {hobby.details}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </MotionBox>
          </Box>
        </Container>
      </MotionBox>
    </Box>
  );
};

export default About;
