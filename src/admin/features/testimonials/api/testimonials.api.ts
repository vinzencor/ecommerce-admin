// Testimonials API with Mock Data

export interface Testimonial {
  id: string
  name: string
  avatar?: string | File | null
  message: string
  rating: number
  status: 'active' | 'inactive'
  createdAt: string
}

export interface TestimonialListResponse {
  success: boolean
  message: string
  data: {
    testimonials: Testimonial[]
    pagination: {
      total: number
      page: number
      limit: number
      totalPages: number
    }
  }
}

// DUMMY DATA
let DUMMY_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    message:
      'The quality of products exceeded my expectations. Fast delivery and excellent customer service!',
    rating: 5,
    status: 'active',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: '2',
    name: 'Michael Chen',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    message: 'Great selection of tech gadgets. The checkout process was smooth and secure.',
    rating: 4,
    status: 'active',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: '3',
    name: 'Emma Wilson',
    avatar: 'https://i.pravatar.cc/150?u=emma',
    message: 'Love the eco-friendly packaging! Will definitely shop here again.',
    rating: 5,
    status: 'inactive',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
  {
    id: '4',
    name: 'James Rodriguez',
    avatar: 'https://i.pravatar.cc/150?u=james',
    message: 'Good experience overall. Some items were out of stock but the alerts worked well.',
    rating: 4,
    status: 'active',
    createdAt: new Date(Date.now() - 86400000 * 15).toISOString(),
  },
  {
    id: '5',
    name: 'Sophia Martinez',
    avatar: 'https://i.pravatar.cc/150?u=sophia',
    message: 'The mobile app makes shopping so easy. Highly recommend the subscription service.',
    rating: 5,
    status: 'active',
    createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
  },
]

// Add more dummy data for pagination testing
for (let i = 6; i <= 25; i++) {
  DUMMY_TESTIMONIALS.push({
    id: String(i),
    name: `User ${i}`,
    message: `This is a sample testimonial message for user ${i}. High quality service!`,
    rating: Math.floor(Math.random() * 2) + 4, // 4 or 5 stars
    status: i % 3 === 0 ? 'inactive' : 'active',
    createdAt: new Date(Date.now() - 86400000 * (20 + i)).toISOString(),
  })
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const getTestimonials = async (params: {
  search?: string
  status?: string
  rating?: string
  page?: number
  limit?: number
}): Promise<TestimonialListResponse> => {
  await delay(500)

  let filtered = [...DUMMY_TESTIMONIALS]

  if (params.search) {
    const s = params.search.toLowerCase()
    filtered = filtered.filter(
      (t) => t.name.toLowerCase().includes(s) || t.message.toLowerCase().includes(s)
    )
  }

  if (params.status && params.status !== 'all') {
    filtered = filtered.filter((t) => t.status === params.status)
  }

  if (params.rating && params.rating !== 'all') {
    filtered = filtered.filter((t) => t.rating === Number(params.rating))
  }

  const total = filtered.length
  const page = params.page || 1
  const limit = params.limit || 10
  const totalPages = Math.ceil(total / limit)

  const paginated = filtered.slice((page - 1) * limit, page * limit)

  return {
    success: true,
    message: 'Testimonials fetched successfully',
    data: {
      testimonials: paginated,
      pagination: { total, page, limit, totalPages },
    },
  }
}

export const getTestimonialById = async (
  id: string
): Promise<{ success: boolean; data: Testimonial }> => {
  await delay(300)
  const testimonial = DUMMY_TESTIMONIALS.find((t) => t.id === id)
  if (!testimonial) throw new Error('Testimonial not found')
  return { success: true, data: testimonial }
}

export const createTestimonial = async (
  data: Omit<Testimonial, 'id' | 'createdAt'>
): Promise<{ success: boolean; message: string }> => {
  await delay(500)
  const newTestimonial: Testimonial = {
    id: Math.random().toString(36).substring(7),
    ...data,
    createdAt: new Date().toISOString(),
  }
  DUMMY_TESTIMONIALS = [newTestimonial, ...DUMMY_TESTIMONIALS]
  return { success: true, message: 'Testimonial created successfully' }
}

export const updateTestimonial = async (
  id: string,
  data: Partial<Testimonial>
): Promise<{ success: boolean; message: string }> => {
  await delay(500)
  DUMMY_TESTIMONIALS = DUMMY_TESTIMONIALS.map((t) => (t.id === id ? { ...t, ...data } : t))
  return { success: true, message: 'Testimonial updated successfully' }
}

export const toggleTestimonialStatus = async (id: string, status: 'active' | 'inactive') => {
  await delay(300)
  DUMMY_TESTIMONIALS = DUMMY_TESTIMONIALS.map((t) => (t.id === id ? { ...t, status } : t))
  return {
    success: true,
    message: `Testimonial ${status === 'active' ? 'activated' : 'deactivated'} successfully`,
  }
}

export const deleteTestimonial = async (id: string) => {
  await delay(300)
  DUMMY_TESTIMONIALS = DUMMY_TESTIMONIALS.filter((t) => t.id !== id)
  return { success: true, message: 'Testimonial deleted successfully' }
}
