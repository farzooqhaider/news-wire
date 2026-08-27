"use client";

import * as React from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getNews, setSelectedArticle } from "@/redux/features/news/newsSlice";
import {Box,Container,Grid,Typography,Chip,IconButton,Stack,Card,CardMedia,CardContent} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

const CATEGORY_COLORS: Record<string, string> = {
  BBC: "#1652F0",
  CNN: "#0F8A5F",
  REUTERS: "#7C3AED",
  NEWS: "#1652F0",
};

export default function Stories() {
    const dispatch = useAppDispatch();

  const { articles, loading, error } = useAppSelector(
    (state) => state.news
  );

  useEffect(() => {
    dispatch(getNews());
  }, [dispatch]);

  if (loading) {
    return (
      <Typography sx={{ p: 5 }}>
        Loading...
      </Typography>
    );
  }

  if (error) {
    return (
      <Typography color="error" sx={{ p: 5 }}>
        {error}
      </Typography>
    );
  }
  const router = useRouter();

  const handleReadFullStory = (story: typeof articles[number]) => {
    dispatch(setSelectedArticle(story));
    const slug = encodeURIComponent(story.title.toLowerCase().replace(/\s+/g, "-").slice(0, 60));
    router.push(`/news/${slug}`);
  };

  const featuredStory = articles[0];

  const sideStories = articles.slice(1,3);
  if (!featuredStory) {
  return null;
}
  return (
    <Box component="section" sx={{ backgroundColor: "#F5F4F1", py: { xs: 8, md: 10 } }}>
      <Container>
        <Box sx={{display: "flex",justifyContent: "space-between",alignItems: "flex-start",mb: 5,}}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
              Latest Stories
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Curated updates from our global network of correspondents.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <IconButton
              size="small"
              sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1.5 }}
            >
              <ChevronLeftIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1.5 }}
            >
              <ChevronRightIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Box>

        <Grid container spacing={4}>
          
          <Grid size={{ xs: 12, md: 7 }}>
            <Card elevation={1} sx={{ backgroundColor: "#fff", borderRadius: 2 ,transition: 'transform 01s ease, box-shadow 0.3s ease', '&:hover': {boxShadow: 6, transform: 'translateY(-4px)','& .MuiCardMedia-root': {transform: 'scale(1.05)', }, }}}>
              <Box sx={{ position: "relative" }}>
                <CardMedia
                  component="img"
                  src={featuredStory.urlToImage ||"/assets/image2.png"} 
                  alt={featuredStory.title}
                  sx={{ width: "100%", height: 320, objectFit: "cover", backgroundColor: "#E4E2DD" }}
                />
                <Chip
                  label={featuredStory.source?.name ?? "News"}
                  size="small" sx={{position: "absolute",top: 16,left: 16,backgroundColor: CATEGORY_COLORS[CATEGORY_COLORS[featuredStory.source?.name ?? "News".toUpperCase()] ||"#1652F0"],color: "#fff",fontWeight: 700,fontSize: 11,letterSpacing: "0.04em", }}/>
              </Box>

              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={2.5} sx={{ alignItems: "center", color: "text.secondary", mb: 1.5 }}>
                  <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                    <CalendarTodayOutlinedIcon sx={{ fontSize: 15 }} />
                    <Typography variant="caption">{new Date(featuredStory.publishedAt).toLocaleDateString()}</Typography>
                  </Stack>
                  <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                    <AccessTimeOutlinedIcon sx={{ fontSize: 15 }} />
                    <Typography variant="caption">{"5 min read"}</Typography>
                  </Stack>
                </Stack>

                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1.5, lineHeight: 1.3 }}>
                  {featuredStory.title}
                </Typography>

                <Typography variant="body2" sx={{ color: "text.secondary", mb: 2, lineHeight: 1.7 }}>
                  {featuredStory.description ||"No description available."}
                </Typography>

                <Stack
                  direction="row"
                  spacing={0.75}
                  onClick={() => handleReadFullStory(featuredStory)}
                  sx={{alignItems: "center",color: "primary.main",fontWeight: 700,cursor: "pointer",width: "fit-content",}}>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    Read Full Story
                  </Typography>
                  <ArrowForwardIcon sx={{ fontSize: 17 }} />
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Two small cards stacked on the right */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={4} >
              {sideStories.map((story) => (
                <Card
                  key={story.title}
                  onClick={() => handleReadFullStory(story)}
                  elevation={1}
                  sx={{ display: "flex", backgroundColor: "#fff", borderRadius: 2 ,transition: 'transform 0.3s ease, box-shadow 0.3s ease', '&:hover': {boxShadow: 6, transform: 'translateY(-4px)', }}}
                >
                  <CardMedia
                    component="img"
                    src={story.urlToImage || "/assets/image3.png"} /* 👈 add your image path here */
                    alt={story.title}
                    sx={{ width: 140, minWidth: 140, height: "auto", objectFit: "cover", backgroundColor: "#E4E2DD" }}
                  />
                  <CardContent sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="caption" sx={{color: CATEGORY_COLORS[CATEGORY_COLORS[featuredStory.source?.name ?? "News".toUpperCase()] || "#1652F0"],fontWeight: 700,letterSpacing: "0.04em",}}>
                      {story.source?.name ?? "News"}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mt: 0.25, mb: 0.5 }}>
                      {story.title}
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.secondary",display: "-webkit-box",WebkitLineClamp: 2,WebkitBoxOrient: "vertical",overflow: "hidden",}}>
                      {story.description}
                    </Typography>
                    <Stack direction="row" spacing={1.5} sx={{ mt: 0.75, color: "text.secondary" }}>
                      <Typography variant="caption">{new Date(story.publishedAt).toLocaleDateString()}</Typography>
                      <Typography variant="caption">{"4 min read"}</Typography>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}