import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ordersApi, type OrderStatus, type Order } from '../api/orders.api'

export function useOrders() {
  return useQuery({
    queryKey: ['erp_orders', 'list'],
    queryFn: ordersApi.getOrders,
  })
}

export function useOrderStats() {
  return useQuery({
    queryKey: ['erp_orders', 'stats'],
    queryFn: ordersApi.getStats,
  })
}

export function useOrderDetails(id: string | undefined) {
  return useQuery({
    queryKey: ['erp_orders', 'detail', id],
    queryFn: () => ordersApi.getOrderById(id!),
    enabled: !!id,
  })
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      ordersApi.updateOrderStatus(id, status),
    onSuccess: (updatedOrder) => {
      // Optimitically update list and singular detail
      queryClient.setQueryData(['erp_orders', 'list'], (old: Order[] | undefined) => {
        if (!old) return old
        return old.map((o: Order) => (o.id === updatedOrder.id ? updatedOrder : o))
      })
      queryClient.invalidateQueries({ queryKey: ['erp_orders', 'detail', updatedOrder.id] })
    },
  })
}
