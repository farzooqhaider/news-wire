import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { NewsState, Article } from "@/types/news";
import { fetchNews } from "./newsApi";

const initialState:NewsState={
    articles: [],
    loading: false,
    error: null,
    selectedArticle: null,
}

export const getNews = createAsyncThunk(
  "news/getNews",
  async () => {
    const response = await fetchNews();
    return response.articles;
  }
);

const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {
    setSelectedArticle: (state, action: PayloadAction<Article>) => {
      state.selectedArticle = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(getNews.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = action.payload;
      })
      .addCase(getNews.rejected, (state) => {
        state.loading = false;
        state.error = "Unable to fetch news";
      });
  },
});

export const { setSelectedArticle } = newsSlice.actions;
export default newsSlice.reducer;