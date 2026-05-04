// import { create } from 'zustand';

// export const useStoreStore = create((set) => ({
//   pagination: {
//     page: 1,
//     limit: 50,
//   },
//   filters: {
//     search: '',
//     type: '',
//     isActive: '',
//   },
//   setPagination: (pagination) =>
//     set((state) => ({
//       pagination: { ...state.pagination, ...pagination },
//     })),
//   setFilters: (filters) =>
//     set((state) => ({
//       filters: { ...state.filters, ...filters },
//       pagination: { ...state.pagination, page: 1 }, // Reset to page 1 on filter change
//     })),
//   reset: () =>
//     set({
//       pagination: { page: 1, limit: 50 },
//       filters: { search: '', type: '', isActive: '' },
//     }),
// }));
