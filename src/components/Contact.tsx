"use client";

import * as React from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Avatar,
  Stack,
} from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";

export default function Contact() {
  const [email, setEmail] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Hook up to a real subscription endpoint as needed.
  };

  return (
    <Box component="section" sx={{ backgroundColor: "#FFFFFF", py: { xs: 8, md: 10 } }}>
      <Container maxWidth="sm">
        <Stack spacing={2.5} sx={{ alignItems: "center", textAlign: "center" }}>
          <Avatar sx={{ bgcolor: "primary.main", width: 56, height: 56 }}>
            <MailOutlineIcon />
          </Avatar>

          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Daily Briefings
          </Typography>

          <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 460, lineHeight: 1.7 }}>
            Get the day&apos;s top headlines and expert analysis delivered
            straight to your inbox every morning at 7:00 AM.
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: "flex",
              gap: 1.5,
              width: "100%",
              maxWidth: 480,
              flexDirection: { xs: "column", sm: "row" },
              mt: 1,
            }}
          >
            <TextField
              fullWidth
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size="medium"
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#F3F2EF",
                  "& fieldset": { border: "none" },
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disableElevation
              sx={{ whiteSpace: "nowrap", px: 3 }}
            >
              Sign Up Now
            </Button>
          </Box>

          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            Join 500,000+ readers. Unsubscribe at any time.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
