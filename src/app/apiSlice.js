import { createApi } from '@reduxjs/toolkit/query/react';
import  {axiosBaseQuery}  from '../service/basequery';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Grocery', 'Categories'],
  endpoints: () => ({})
});