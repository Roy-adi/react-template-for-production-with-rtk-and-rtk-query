import { apiSlice } from '../../app/apiSlice';

export const categoryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => ({ url: "/categories", method: "GET" }),
      providesTags: ['Categories'],
      keepUnusedDataFor: 3600,
    }),
  }),
});

export const { useGetCategoriesQuery } = categoryApi;
