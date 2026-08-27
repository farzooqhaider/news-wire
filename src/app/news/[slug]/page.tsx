"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import {Box,Container,Typography,Chip,Stack,Button} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { Person2Outlined } from "@mui/icons-material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export default function NewsDetailPage() {
  const router = useRouter();
  const { selectedArticle } = useAppSelector((state) => state.news);

  if (!selectedArticle) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          No article selected.
        </Typography>
        <Button startIcon={<ArrowBackIcon />} onClick={() => router.push("/")}>
          Back to home
        </Button>
      </Container>
    );
  }

  const { title, description, content, urlToImage, source, author, publishedAt, url } =
    selectedArticle;

  return (
    <Box component="section" sx={{ backgroundColor: "#F5F4F1", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.back()}
          sx={{ mb: 3, textTransform: "none" }}
        >
          Back
        </Button>

        <Chip label={source?.name ?? "News"} size="small" sx={{ mb: 2, fontWeight: 700 }} />

        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, lineHeight: 1.25 }}>
          {title}
        </Typography>

        <Stack direction="row" spacing={3} sx={{ mb: 3, color: "text.secondary" }}>
          {author && (
            <Stack direction="row" spacing={0.5} sx={{alignItems:"center"}}>
              <Person2Outlined fontSize="small" />
              <Typography variant="body2">{author}</Typography>
            </Stack>
          )}
          <Stack direction="row" spacing={0.5} sx={{alignItems:"center"}}>
            <CalendarTodayOutlinedIcon fontSize="small" />
            <Typography variant="body2">
              {new Date(publishedAt).toLocaleDateString()}
            </Typography>
          </Stack>
        </Stack>

        <Box
          component="img"
          src={urlToImage || "/assets/image2.png"}
          alt={title}
          sx={{ width: "100%", height: 420, objectFit: "cover", borderRadius: 2, mb: 4, backgroundColor: "#E4E2DD" }}
        />

        <Typography variant="body1" sx={{ mb: 2, fontWeight: 600, lineHeight: 1.8 }}>
          {description}
        </Typography>

        <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8, color: "text.secondary" }}>
          {content?.replace(/\[\+\d+ chars\]$/, "") || "Full content not available."}
        </Typography>

        <Button
          variant="outlined"
          endIcon={<OpenInNewIcon />}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read original on {source?.name ?? "source"}
        </Button>
      </Container>
    </Box>
  );
}