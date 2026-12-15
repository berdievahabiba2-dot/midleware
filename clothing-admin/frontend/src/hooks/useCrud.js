import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api';

export const useList = (table) =>
  useQuery({ queryKey: [table], queryFn: () => api('/' + table) });

export function useSave(table) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item) =>
      item.id
        ? api(`/${table}/${item.id}`, { method: 'PUT', body: item })
        : api('/' + table, { method: 'POST', body: item }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [table] });
      qc.invalidateQueries({ queryKey: ['stats'] });
    },
  });
}

export function useRemove(table) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => api(`/${table}/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [table] });
      qc.invalidateQueries({ queryKey: ['stats'] });
    },
  });
}
