import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AuthService, LoginCredentials, RegisterCredentials, AuthResponse } from '@/lib/services';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export const useAuth = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const getErrorMessage = (error: unknown, fallback: string) => {
    if (error instanceof Error) return error.message;
    return fallback;
  };

  // Get current user
  const { data: user, isLoading: isLoadingUser } = useQuery({
    queryKey: ['auth', 'user'],
    queryFn: AuthService.getCurrentUser,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => AuthService.login(credentials),
    onSuccess: (data: AuthResponse) => {
      queryClient.setQueryData(['auth', 'user'], data.user);
      toast.success('Xush kelibsiz!');
      router.push('/');
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Kirish amalga oshmadi"));
    },
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: (credentials: RegisterCredentials) => AuthService.register(credentials),
    onSuccess: (data: AuthResponse) => {
      queryClient.setQueryData(['auth', 'user'], data.user);
      toast.success('Akkaunt yaratildi');
      router.push('/');
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Ro'yxatdan o'tish amalga oshmadi"));
    },
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: AuthService.logout,
    onSuccess: () => {
      queryClient.setQueryData(['auth', 'user'], null);
      queryClient.removeQueries({ queryKey: ['auth'] });
      toast.success('Akkauntdan chiqdingiz');
      router.push('/login');
    },
    onError: () => {
      toast.error('Chiqishda xatolik yuz berdi');
    },
  });

  // Forgot password mutation
  const forgotPasswordMutation = useMutation({
    mutationFn: (email: string) => AuthService.forgotPassword(email),
    onSuccess: () => {
      toast.success('Parolni tiklash xabari yuborildi');
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, 'Parolni tiklash hozircha ishlamaydi'));
    },
  });

  return {
    // Data
    user,
    isAuthenticated: !!user,
    isLoadingUser,

    // Actions
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout: logoutMutation.mutate,
    forgotPassword: forgotPasswordMutation.mutate,

    // Loading states
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    isSendingResetEmail: forgotPasswordMutation.isPending,
  };
};
