import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useGetMeQuery } from '../../feature/auth/authApi';
import { setCredentials, clearCredentials } from '../../feature/auth/authSlice';

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  const { data, isSuccess, isError, isLoading } = useGetMeQuery(undefined, {
    refetchOnMountOrArgChange: false,
    refetchOnFocus: false,
    refetchOnReconnect: false,
  });

  useEffect(() => {
    if (isLoading) return;

    if (isSuccess) {
      // /auth/me returns { success, message, data: { _id, name, ... } }
      const user = data.data;
      dispatch(setCredentials({
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          role: user.role,
        },
      }));
    }

    if (isError) {
      dispatch(clearCredentials());
    }
  }, [isLoading, isSuccess, isError, data, dispatch]);

  if (isLoading) return null;

  return children;
};

export default AuthInitializer;