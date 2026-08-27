"use client";

import * as React from "react";
import { Box, Container, Typography, Stack, IconButton } from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import PublicIcon from "@mui/icons-material/Public";

const LINKS = ["About Us", "Contact", "Privacy Policy", "Terms of Service"];

export default function Footer() {
  return (
    <Box component="footer" sx={{ backgroundColor: "#F5F4F1", pt: 5, pb: 3 }}>
      <Container>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "flex-start" },
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              NewsWire
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Precision. Clarity. Focus.
            </Typography>
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 1, sm: 4 }}
            sx={{ pt: { md: 0.5 } }}
          >
            {LINKS.map((link) => (
              <Typography
                key={link}
                component="a"
                href="#"
                variant="body2"
                sx={{
                  color: "text.secondary",
                  textDecoration: "none",
                  "&:hover": { color: "text.primary" },
                }}
              >
                {link}
              </Typography>
            ))}
          </Stack>

          <Stack direction="row" spacing={1}>
            <IconButton size="small" sx={{ border: "1px solid", borderColor: "divider" }}>
              <PublicIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ border: "1px solid", borderColor: "divider" }}>
              <LanguageIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>

        <Box sx={{ borderTop: "1px solid", borderColor: "divider", mt: 4, pt: 3 }}>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            © 2024 NewsWire. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
