import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createUsers,
  deleteUsers,
  getUsers,
  updateUsers,
} from '../services/userApi';
import { UserFormValues } from '../types';

const USER_QUERY_KEY = ['users'];

export const useUsers = () => {
  return useQuery({
    queryKey: USER_QUERY_KEY,
    queryFn: getUsers,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
};

export const useAddUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UserFormValues) => createUsers(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_QUERY_KEY,
      });
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UserFormValues }) =>
      updateUsers(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_QUERY_KEY,
      });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteUsers(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_QUERY_KEY,
      });
    },
  });
};
