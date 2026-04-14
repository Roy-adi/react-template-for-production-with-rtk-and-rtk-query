import { apiSlice } from "../../app/apiSlice";

export const groceryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET ALL GROCERIES
    getGroceries: builder.query({
      query: (params) => ({
        url: "/grocery",
        method: "GET",
        params,
      }),
      providesTags: ["Grocery"],
    }),

    // GET GROCERY BY ID
    getGroceryById: builder.query({
      query: (id) => ({
        url: `/grocery/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Grocery", id }],
    }),

    // CREATE GROCERY
    createGrocery: builder.mutation({
      query: (data) => ({
        url: '/grocery',
        method: 'POST',
        data,         
      }),
      invalidatesTags: ['Grocery'],
    }),
    // UPDATE GROCERY
    updateGrocery: builder.mutation({
      query: ({ id, data }) => ({
        url: `/grocery/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Grocery", id }],
    }),

    // DELETE GROCERY
    deleteGrocery: builder.mutation({
      query: (id) => ({
        url: `/grocery/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Grocery"],
    }),

    // GROCERY STATS
    getGroceryStats: builder.query({
      query: () => ({
        url: "/grocery/stats",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetGroceriesQuery,
  useGetGroceryByIdQuery,
  useCreateGroceryMutation,
  useUpdateGroceryMutation,
  useDeleteGroceryMutation,
  useGetGroceryStatsQuery,
} = groceryApi;
