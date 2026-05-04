// import { useMutation, useQueryClient } from '@tanstack/react-query';
// import { useNavigate } from 'react-router-dom';

// import { toast } from '@/components/common/ToastMessage';

// import { loginAdmin, logoutAdmin } from '../api/auth.api';
// import { useAuthStore } from '../store/auth.store';

// export const useLogin = () => {
//   const navigate = useNavigate();
//   const setAuth = useAuthStore((state) => state.setAuth);

//   return useMutation({
//     mutationFn: loginAdmin,

//     onSuccess: (response) => {
//       const user = response?.data?.user;

//       if (!user) {
//         toast.error('Invalid login response');
//         return;
//       }

//       setAuth(user);
//       toast.success('Logged in successfully');
//       navigate('/');
//     },

//     onError: (error) => {
//       const message = error?.response?.data?.message || 'Login failed';
//       toast.error(message);
//     },
//   });
// };

// export const useLogout = () => {
//   const navigate = useNavigate();
//   const clearAuth = useAuthStore((state) => state.clearAuth);
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: logoutAdmin,

//     onSuccess: () => {
//       clearAuth();
//       queryClient.clear();
//       toast.success('Logged out successfully');
//       navigate('/login', { replace: true });
//     },

//     onError: (error) => {
//       const message = error?.response?.data?.message || 'Logout failed';
//       toast.error(message);

//       clearAuth();
//       navigate('/login');
//     },
//   });
// };
