import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  AppBar,
  Toolbar,
  Divider,
  Chip,
  Stack,
  IconButton,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  Code as CodeIcon,
  GitHub as GitHubIcon,
  Launch as LaunchIcon,
  ArrowBack as ArrowBackIcon,
  Brightness4,
  Brightness7,
} from "@mui/icons-material";

import darkBg from "../profileImg/react.jpg";
import lightBg from "../profileImg/reactlight.png";

// Motion-enhanced components
const MotionBox = motion.create(Box);
const MotionTypography = motion.create(Typography);
const MotionGrid = motion.create(Grid);
const MotionCard = motion.create(Card);

const projects = [
  {
    title: "Modern-Notes",
    description:
      "A responsive web-based Notes Application allowing users to create, edit, delete, and organize notes efficiently. Includes category color coding, pin/unpin notes, instant search, dark/light mode, character counter, trash management with restore options, and localStorage persistence.",
    techStack: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
    githubLink: "https://github.com/miteshDemo/Modern-Notes",
    link: "https://modern-notes27.vercel.app/",
  },
];

const Navbar = ({ mode, toggleMode }) => {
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
          {["about", "contact"].map((route) => (
            <Button
              key={route}
              component={Link}
              to={`/${route}`}
              sx={{
                fontWeight: 600,
                fontFamily: "Poppins, sans-serif",
                textTransform: "none",
                fontSize: "0.95rem",
                color: isDark ? "#e2e8f0" : "#334155",
                "&:hover": {
                  color: "#38bdf8",
                  backgroundColor: "transparent",
                },
              }}
            >
              {route.charAt(0).toUpperCase() + route.slice(1)}
            </Button>
          ))}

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

const Home = ({ mode, toggleMode }) => {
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
      <Navbar mode={mode} toggleMode={toggleMode} />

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
        <Container maxWidth="lg">
          {/* Main Glass Container */}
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
            {/* Header Section */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
                mb: 2,
              }}
            >
              <Box>
                <MotionTypography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "1.75rem", sm: "2.25rem" },
                    fontFamily: "Poppins, sans-serif",
                    background: isDark
                      ? "linear-gradient(135deg, #ffffff 30%, #38bdf8 100%)"
                      : "linear-gradient(135deg, #0f172a 30%, #0284c7 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <span style={{ color: "#38bdf8" }}>&lt;</span>
                  Things I've Built
                  <span style={{ color: "#38bdf8" }}> /&gt;</span>
                </MotionTypography>
                <Typography
                  variant="body2"
                  sx={{
                    color: isDark ? "#94a3b8" : "#64748b",
                    fontFamily: "Poppins, sans-serif",
                    mt: 0.5,
                  }}
                >
                  Explore some of my recent frontend development work
                </Typography>
              </Box>

              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/")}
                sx={{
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
                Back to Start
              </Button>
            </Box>

            <Divider
              sx={{
                mb: 4,
                borderColor: isDark
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(0,0,0,0.08)",
              }}
            />

            {/* Projects Grid */}
            <Grid container spacing={4} justifyContent="center">
              {projects.map((project, index) => (
                <MotionGrid
                  item
                  xs={12}
                  md={6}
                  key={index}
                  sx={{ display: "flex" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 * index, duration: 0.5 }}
                >
                  <MotionCard
                    sx={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      borderRadius: "20px",
                      p: 1.5,
                      backgroundColor: isDark
                        ? "rgba(15, 23, 42, 0.75)"
                        : "rgba(255, 255, 255, 0.95)",
                      border: `1px solid ${
                        isDark
                          ? "rgba(56, 189, 248, 0.2)"
                          : "rgba(2, 132, 199, 0.15)"
                      }`,
                      boxShadow: isDark
                        ? "0 10px 30px rgba(0,0,0,0.4)"
                        : "0 10px 25px rgba(0,0,0,0.06)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: "#38bdf8",
                        boxShadow: isDark
                          ? "0 15px 35px rgba(56, 189, 248, 0.2)"
                          : "0 15px 35px rgba(2, 132, 199, 0.15)",
                      },
                    }}
                    whileHover={{ y: -6 }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      {/* Card Header */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          mb: 2,
                        }}
                      >
                        <Box
                          sx={{
                            p: 1.2,
                            borderRadius: "12px",
                            backgroundColor: isDark
                              ? "rgba(56, 189, 248, 0.15)"
                              : "rgba(2, 132, 199, 0.1)",
                            color: "#38bdf8",
                            display: "flex",
                          }}
                        >
                          <CodeIcon />
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            fontFamily: "Poppins, sans-serif",
                            color: isDark ? "#f8fafc" : "#0f172a",
                          }}
                        >
                          {project.title}
                        </Typography>
                      </Box>

                      {/* Project Description */}
                      <Typography
                        variant="body2"
                        sx={{
                          lineHeight: 1.7,
                          fontFamily: "Poppins, sans-serif",
                          color: isDark ? "#cbd5e1" : "#475569",
                          mb: 2.5,
                        }}
                      >
                        {project.description}
                      </Typography>

                      {/* Tech Stack Chips */}
                      <Stack
                        direction="row"
                        spacing={1}
                        flexWrap="wrap"
                        useFlexGap
                      >
                        {project.techStack.map((tech, idx) => (
                          <Chip
                            key={idx}
                            label={tech}
                            size="small"
                            sx={{
                              fontFamily: "Poppins, sans-serif",
                              fontWeight: 600,
                              fontSize: "0.75rem",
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
                    </CardContent>

                    {/* Action Buttons */}
                    <CardActions sx={{ px: 2, pb: 2, pt: 1, gap: 1.5 }}>
                      <Button
                        variant="contained"
                        endIcon={<LaunchIcon fontSize="small" />}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          flex: 1,
                          py: 1,
                          fontFamily: "Poppins, sans-serif",
                          borderRadius: "12px",
                          fontWeight: 600,
                          textTransform: "none",
                          background:
                            "linear-gradient(90deg, #0284c7 0%, #2563eb 100%)",
                          boxShadow: "0 4px 14px rgba(37, 99, 235, 0.4)",
                          "&:hover": {
                            background:
                              "linear-gradient(90deg, #0369a1 0%, #1d4ed8 100%)",
                          },
                        }}
                      >
                        Live Demo
                      </Button>

                      <Button
                        variant="outlined"
                        startIcon={<GitHubIcon fontSize="small" />}
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          flex: 1,
                          py: 1,
                          fontFamily: "Poppins, sans-serif",
                          borderRadius: "12px",
                          fontWeight: 600,
                          textTransform: "none",
                          color: isDark ? "#e2e8f0" : "#334155",
                          borderColor: isDark
                            ? "rgba(255,255,255,0.2)"
                            : "rgba(0,0,0,0.2)",
                          "&:hover": {
                            borderColor: "#38bdf8",
                            color: "#38bdf8",
                            backgroundColor: "rgba(56, 189, 248, 0.08)",
                          },
                        }}
                      >
                        Source Code
                      </Button>
                    </CardActions>
                  </MotionCard>
                </MotionGrid>
              ))}
            </Grid>
          </Box>
        </Container>
      </MotionBox>
    </Box>
  );
};

export default Home;
