"use client";

import * as React from "react";
import { Box, Container, Grid, Typography, Button, Chip, Paper } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

export default function Hero() {
  return (
    <Box component="section" sx={{ backgroundColor: "#FFFFFF", py: { xs: 8, md: 12 } }}>
      <Container>
        <Grid container spacing={6} sx={{ alignItems: "center" }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Chip
              label="ESTABLISHED 2024"
              size="small"
              sx={{
                backgroundColor: "#E9EEFE",
                color: "primary.main",
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: "0.04em",
                mb: 3,
              }}
            />
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2.4rem", md: "3rem" },
                lineHeight: 1.15,
                mb: 3,
              }}
            >
              Stay Informed with NewsWire
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "text.secondary", fontSize: "1.05rem", lineHeight: 1.7, mb: 4, maxWidth: 460 }}
            >
              The latest global updates, delivered with clarity and focus.
              Experience journalism that respects your time and intelligence.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                endIcon={<ArrowForwardIcon />}
              >
                Start Reading
              </Button>
              <Button
                variant="outlined"
                color="primary"
                size="large"
                sx={{ borderColor: "primary.main",'&:hover':{backgroundColor:'primary.main',color:'white'} }}
              >
                View Pricing
              </Button>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ position: "relative" }}>
              <Paper
                elevation={0}
                sx={{ borderRadius: 3, overflow: "hidden", border: "1px solid", borderColor: "divider",width: "100%",maxWidth: 700,height: 'auto',display: "flex",mx: "auto",background:"transparent" }}
                component="img"
                src="/assets/image1.png"
                
              >
                
              </Paper>

              <Paper
                elevation={4}
                sx={{
                  position: "absolute",
                  left: { xs: 16, md: -20 },
                  bottom: -28,
                  p: 2.5,
                  width: 240,
                  borderRadius: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 1 }}>
                  <TrendingUpIcon fontSize="small" color="primary" />
                  <Typography
                    variant="overline"
                    sx={{ color: "primary.main", fontWeight: 700, letterSpacing: "0.06em" }}
                  >
                    LIVE UPDATES
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 600, color: "text.primary" }}>
                  New global market trends just reported from Tokyo.
                </Typography>
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
