import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../feature/auth/authSlice';

const Homepage = () => {
  const user = useSelector(selectCurrentUser);

  return (
    <div className="space-y-4">
      <div className="bg-white border rounded-lg p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-14 h-14 rounded-full object-cover"
          />
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Hello, {user?.name} 👋 Radhe Govindo
            </h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
            <span className="inline-block mt-1 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full capitalize">
              {user?.role}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;