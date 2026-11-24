import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  AppBar,
  Toolbar,
  Divider,
  Button,
  Grid,
  IconButton,
  TextField,
  Tooltip,
  Snackbar,
  Alert,
  Chip,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationOnIcon,
  Description as DescriptionIcon,
  GitHub as GitHubIcon,
  WhatsApp as WhatsAppIcon,
  ContentCopy as CopyIcon,
  Check as CheckIcon,
  Send as SendIcon,
  Brightness4,
  Brightness7,
  Launch as LaunchIcon,
  FiberManualRecord as DotIcon,
} from "@mui/icons-material";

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
        {/* Clickable <Mitesh /> Logo */}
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
            transition: "transform 0.25s ease",
            "&:hover": {
              transform: "scale(1.05)",
            },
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

const Contact = ({ mode, toggleMode }) => {
  const theme = useTheme();
  const currentMode = mode || theme.palette.mode;
  const isDark = currentMode === "dark";

  const [copiedField, setCopiedField] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    message: "",
  });

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setSnackbarOpen(true);
    setTimeout(() => setCopiedField(""), 2000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi Mitesh,\n\n${formData.message}\n\nBest regards,\n${formData.name}`
    );
    window.location.href = `mailto:thakormitesh2702@gmail.com?subject=${subject}&body=${body}`;
  };

  const contactItems = [
    {
      id: "email",
      label: "Email",
      value: "thakormitesh2702@gmail.com",
      href: "mailto:thakormitesh2702@gmail.com",
      icon: <EmailIcon sx={{ color: "#38bdf8" }} />,
      copyable: true,
    },
    {
      id: "phone",
      label: "Phone",
      value: "+91 93134 43520",
      href: "tel:+919313443520",
      icon: <PhoneIcon sx={{ color: "#10b981" }} />,
      copyable: true,
    },
    {
      id: "location",
      label: "Location",
      value: "Navsari, Gujarat, India",
      href: "https://maps.google.com/?q=Navsari,Gujarat,India",
      icon: <LocationOnIcon sx={{ color: "#f43f5e" }} />,
      copyable: false,
    },
  ];

  const inputStyles = {
    "& .MuiOutlinedInput-root": {
      fontFamily: "Poppins, sans-serif",
      borderRadius: "14px",
      backgroundColor: isDark
        ? "rgba(15, 23, 42, 0.55)"
        : "rgba(255, 255, 255, 0.85)",
      color: isDark ? "#f8fafc" : "#0f172a",
      "& fieldset": {
        borderColor: isDark
          ? "rgba(255, 255, 255, 0.12)"
          : "rgba(0, 0, 0, 0.12)",
      },
      "&:hover fieldset": {
        borderColor: "#38bdf8",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#38bdf8",
      },
    },
    "& .MuiInputLabel-root": {
      fontFamily: "Poppins, sans-serif",
      color: isDark ? "#94a3b8" : "#64748b",
      "&.Mui-focused": {
        color: "#38bdf8",
      },
    },
  };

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
            {/* Header + Availability Pill */}
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Chip
                icon={
                  <DotIcon
                    sx={{
                      color: "#10b981 !important",
                      fontSize: "14px",
                      animation: "pulse 1.8s infinite",
                      "@keyframes pulse": {
                        "0%": { opacity: 1 },
                        "50%": { opacity: 0.35 },
                        "100%": { opacity: 1 },
                      },
                    }}
                  />
                }
                label="Available for React.js Roles & Freelance"
                sx={{
                  mb: 2,
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  fontSize: "0.8rem",
                  backgroundColor: isDark
                    ? "rgba(16, 185, 129, 0.14)"
                    : "rgba(16, 185, 129, 0.1)",
                  color: "#10b981",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                }}
              />

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "1.85rem", sm: "2.35rem" },
                  fontFamily: "Poppins, sans-serif",
                  background: isDark
                    ? "linear-gradient(135deg, #ffffff 30%, #38bdf8 100%)"
                    : "linear-gradient(135deg, #0f172a 30%, #0284c7 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 1,
                }}
              >
                <span style={{ color: "#38bdf8" }}>&lt;</span>
                Get In Touch
                <span style={{ color: "#38bdf8" }}> /&gt;</span>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  color: isDark ? "#cbd5e1" : "#475569",
                  maxWidth: "540px",
                  mx: "auto",
                }}
              >
                Have a project in mind, a job opportunity, or just want to
                connect? Drop a message or reach out directly below.
              </Typography>
            </Box>

            <Grid container spacing={4}>
              {/* Left Column: Direct Contact Info & Quick Actions */}
              <MotionGrid
                size={{ xs: 12, md: 6 }}
                initial={{ x: -25, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    fontFamily: "Poppins, sans-serif",
                    color: isDark ? "#f8fafc" : "#0f172a",
                    mb: 2,
                  }}
                >
                  Contact Details
                </Typography>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {contactItems.map((item) => (
                    <Box
                      key={item.id}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        p: 1.8,
                        borderRadius: "16px",
                        backgroundColor: isDark
                          ? "rgba(15, 23, 42, 0.65)"
                          : "rgba(255, 255, 255, 0.85)",
                        border: `1px solid ${
                          isDark
                            ? "rgba(255, 255, 255, 0.08)"
                            : "rgba(0, 0, 0, 0.06)"
                        }`,
                        transition: "transform 0.2s ease, border-color 0.2s ease",
                        "&:hover": {
                          transform: "translateX(4px)",
                          borderColor: "#38bdf8",
                        },
                      }}
                    >
                      <Box
                        component="a"
                        href={item.href}
                        target={item.id === "location" ? "_blank" : undefined}
                        rel={
                          item.id === "location"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          textDecoration: "none",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            p: 1,
                            borderRadius: "12px",
                            backgroundColor: isDark
                              ? "rgba(56, 189, 248, 0.1)"
                              : "rgba(2, 132, 199, 0.08)",
                            display: "flex",
                          }}
                        >
                          {item.icon}
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            variant="caption"
                            sx={{
                              display: "block",
                              fontFamily: "Poppins, sans-serif",
                              color: isDark ? "#94a3b8" : "#64748b",
                            }}
                          >
                            {item.label}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              fontFamily: "Poppins, sans-serif",
                              fontWeight: 600,
                              color: isDark ? "#f1f5f9" : "#1e293b",
                              wordBreak: "break-word",
                            }}
                          >
                            {item.value}
                          </Typography>
                        </Box>
                      </Box>

                      {item.copyable && (
                        <Tooltip
                          title={
                            copiedField === item.label
                              ? "Copied!"
                              : `Copy ${item.label}`
                          }
                        >
                          <IconButton
                            size="small"
                            onClick={() => handleCopy(item.value, item.label)}
                            sx={{
                              color:
                                copiedField === item.label
                                  ? "#10b981"
                                  : isDark
                                  ? "#94a3b8"
                                  : "#64748b",
                              "&:hover": { color: "#38bdf8" },
                            }}
                          >
                            {copiedField === item.label ? (
                              <CheckIcon fontSize="small" />
                            ) : (
                              <CopyIcon fontSize="small" />
                            )}
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  ))}
                </Box>

                <Divider
                  sx={{
                    my: 3,
                    borderColor: isDark
                      ? "rgba(255,255,255,0.1)"
                      : "rgba(0,0,0,0.08)",
                  }}
                />

                {/* Action Buttons */}
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    startIcon={<DescriptionIcon />}
                    endIcon={<LaunchIcon fontSize="small" />}
                    href="https://drive.google.com/file/d/1OLWf4fDnkQ8fz8cUlMpMPtVUWu2XDUvz/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      py: 1.2,
                      borderRadius: "14px",
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 600,
                      textTransform: "none",
                      background: "linear-gradient(135deg, #0284c7, #38bdf8)",
                      boxShadow: "0 8px 20px rgba(56, 189, 248, 0.3)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #0369a1, #0284c7)",
                      },
                    }}
                  >
                    Explore My Resume
                  </Button>

                  <Box sx={{ display: "flex", gap: 1.5 }}>
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<WhatsAppIcon />}
                      href="https://wa.me/919313443520"
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        py: 1,
                        borderRadius: "14px",
                        fontFamily: "Poppins, sans-serif",
                        fontWeight: 600,
                        textTransform: "none",
                        color: "#10b981",
                        borderColor: "rgba(16, 185, 129, 0.4)",
                        "&:hover": {
                          borderColor: "#10b981",
                          backgroundColor: "rgba(16, 185, 129, 0.1)",
                        },
                      }}
                    >
                      WhatsApp
                    </Button>

                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<GitHubIcon />}
                      href="https://github.com/miteshDemo"
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        py: 1,
                        borderRadius: "14px",
                        fontFamily: "Poppins, sans-serif",
                        fontWeight: 600,
                        textTransform: "none",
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
                      GitHub
                    </Button>
                  </Box>
                </Box>
              </MotionGrid>

              {/* Right Column: Quick Message Form */}
              <MotionGrid
                size={{ xs: 12, md: 6 }}
                initial={{ x: 25, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    fontFamily: "Poppins, sans-serif",
                    color: isDark ? "#f8fafc" : "#0f172a",
                    mb: 2,
                  }}
                >
                  Send a Quick Message
                </Typography>

                <Box
                  component="form"
                  onSubmit={handleSendMessage}
                  sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                >
                  <TextField
                    label="Your Name"
                    variant="outlined"
                    fullWidth
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    sx={inputStyles}
                  />

                  <TextField
                    label="Subject"
                    variant="outlined"
                    fullWidth
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    sx={inputStyles}
                  />

                  <TextField
                    label="Message"
                    variant="outlined"
                    fullWidth
                    required
                    multiline
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    sx={inputStyles}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    endIcon={<SendIcon />}
                    sx={{
                      py: 1.2,
                      borderRadius: "14px",
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 600,
                      textTransform: "none",
                      backgroundColor: isDark ? "#38bdf8" : "#0284c7",
                      color: isDark ? "#0f172a" : "#ffffff",
                      "&:hover": {
                        backgroundColor: isDark ? "#7dd3fc" : "#0369a1",
                      },
                    }}
                  >
                    Send via Email
                  </Button>
                </Box>
              </MotionGrid>
            </Grid>
          </Box>
        </Container>
      </MotionBox>

      {/* Copy Confirmation Toast */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          sx={{ fontFamily: "Poppins, sans-serif", borderRadius: "12px" }}
        >
          {copiedField} copied to clipboard!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;