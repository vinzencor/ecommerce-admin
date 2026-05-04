import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import {
  getOffers,
  getOfferById,
  createOffer,
  updateOffer,
  deleteOffer,
  toggleOfferStatus,
} from '../api/offer.api'
import type { CreateOfferData } from '../api/offer.api'

const OFFER_KEY = 'offers'

export function useOffers(
  search?: string,
  isActive?: string | boolean,
  fromDate?: string,
  toDate?: string
) {
  return useQuery({
    queryKey: [OFFER_KEY, search, isActive, fromDate, toDate],
    queryFn: () => getOffers(search, isActive, fromDate, toDate),
  })
}

export function useOfferDetail(id: string | undefined) {
  return useQuery({
    queryKey: [OFFER_KEY, id],
    queryFn: () => getOfferById(id!),
    enabled: !!id,
  })
}

export function useOfferActions() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const createMutation = useMutation({
    mutationFn: (data: CreateOfferData) => createOffer(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [OFFER_KEY] })
      toast.success('Offer created successfully')
      navigate('/admin/offers')
    },
    onError: (error: { response?: { data?: { message?: string } } }) => {
      toast.error(error?.response?.data?.message || 'Failed to create offer')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateOfferData> }) =>
      updateOffer(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [OFFER_KEY] })
      queryClient.invalidateQueries({ queryKey: [OFFER_KEY, 'detail'] })
      toast.success('Offer updated successfully')
      navigate('/admin/offers')
    },
    onError: (error: { response?: { data?: { message?: string } } }) => {
      toast.error(error?.response?.data?.message || 'Failed to update offer')
    },
  })

  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      toggleOfferStatus(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [OFFER_KEY] })
      toast.success('Status updated successfully')
    },
    onError: (error: { response?: { data?: { message?: string } } }) => {
      toast.error(error?.response?.data?.message || 'Failed to update status')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteOffer(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [OFFER_KEY] })
      toast.success('Offer deleted successfully')
    },
    onError: (error: { response?: { data?: { message?: string } } }) => {
      toast.error(error?.response?.data?.message || 'Failed to delete offer')
    },
  })

  return {
    createOffer: createMutation,
    updateOffer: updateMutation,
    toggleStatus: toggleStatusMutation,
    deleteOffer: deleteMutation,
    isPending: createMutation.isPending || updateMutation.isPending,
  }
}
