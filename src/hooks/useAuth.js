import { useDispatch, useSelector } from 'react-redux';
import { selectCurrentUser, selectIsAuthenticated } from '../feature/auth/authSlice';
import { useLogoutMutation } from '../feature/auth/authApi';

const useAuth = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const [logoutMutation] = useLogoutMutation();

  const logout = async () => {
    await logoutMutation();
  };

  return { user, isAuthenticated, logout };
};

export default useAuth;