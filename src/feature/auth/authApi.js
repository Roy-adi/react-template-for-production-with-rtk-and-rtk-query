import { apiSlice } from '../../app/apiSlice';
import { setCredentials, clearCredentials } from './authSlice';

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        data: credentials,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // Your API wraps everything in data.data
          const { user } = data.data;
          dispatch(
            setCredentials({
              user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                role: user.role,
              },
            })
          );
        } catch {
          // login failed — state unchanged
        }
      },
    }),

    logout: builder.mutation({
      query: () => ({ url: '/auth/logout', method: 'GET' }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        // Clear client state regardless of server response
        try { await queryFulfilled; } catch { /* ignore */ }
        finally {
          dispatch(clearCredentials());
          dispatch(apiSlice.util.resetApiState());
        }
      },
    }),

    // Called on app load to verify cookie is still valid
    getMe: builder.query({
      query: () => ({ url: '/auth/me', method: 'GET' }),
    }),

  }),
  overrideExisting: false,
});

export const { useLoginMutation, useLogoutMutation, useGetMeQuery } = authApi;