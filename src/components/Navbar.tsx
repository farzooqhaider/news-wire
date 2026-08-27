"use client";

import * as React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const NAV_LINKS = ["Politics", "Technology", "Finance", "Sports"];

export default function Navbar() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "#FFFFFF",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar
        sx={{
          maxWidth: "1280px",
          width: "100%",
          mx: "auto",
          px: { xs: 2, md: 3 },
          py: 1.5,
          gap: 4,
        }}
      >
        <Typography
          variant="h6"
          component="a"
          href="#"
          sx={{
            fontWeight: 700,
            color: "text.primary",
            textDecoration: "none",
            mr: 2,
          }}
        >
          NewsWire
        </Typography>

        <Stack
          direction="row"
          spacing={3.5}
          sx={{ display: { xs: "none", md: "flex" }, flexGrow: 1 }}
        >
          {NAV_LINKS.map((link) => (
            <Typography
              key={link}
              component="a"
              href="#"
              variant="body2"
              sx={{
                color: "text.secondary",
                textDecoration: "none",
                fontWeight: 500,
                "&:hover": { color: "text.primary" },
              }}
            >
              {link}
            </Typography>
          ))}
        </Stack>

        <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />

        <TextField
          size="small"
          placeholder="Search news..."
          sx={{
            display: { xs: "none", sm: "flex" },
            width: 220,
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#F3F2EF",
              borderRadius: 1.5,
              "& fieldset": { border: "none" },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: "text.secondary" }} />
                </InputAdornment>
              ),
            },
          }}
        />

        <Button variant="contained" color="primary" disableElevation>
          Subscribe
        </Button>
      </Toolbar>
    </AppBar>
  );
}
