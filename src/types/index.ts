export type UserRole = 'customer' | 'driver' | 'admin'

export type JobStatus =
  | 'pending'
  | 'accepted'
  | 'in_progress'
  | 'completed'
  | 'cancelled'

export type ScrapType =
  | 'metal'
  | 'electronics'
  | 'appliances'
  | 'construction'
  | 'furniture'
  | 'mixed'
  | 'other'

export interface Profile {
  id: string
  email: string
  full_name: string
  phone: string
  role: UserRole
  avatar_url?: string
  created_at: string
}

export interface Driver {
  id: string
  user_id: string
  license_number: string
  vehicle_type: string
  vehicle_plate: string
  is_approved: boolean
  is_available: boolean
  current_lat?: number
  current_lng?: number
  rating: number
  total_jobs: number
  stripe_account_id?: string
  created_at: string
  profile?: Profile
}

export interface Job {
  id: string
  customer_id: string
  driver_id?: string
  title: string
  description: string
  scrap_type: ScrapType
  pickup_address: string
  pickup_lat: number
  pickup_lng: number
  estimated_weight?: string
  photos: string[]
  status: JobStatus
  price?: number
  scheduled_at?: string
  completed_at?: string
  created_at: string
  customer?: Profile
  driver?: Driver
}

export interface Payment {
  id: string
  job_id: string
  customer_id: string
  driver_id: string
  amount: number
  platform_fee: number
  driver_payout: number
  stripe_payment_intent_id: string
  status: 'pending' | 'completed' | 'refunded'
  created_at: string
}

export interface Rating {
  id: string
  job_id: string
  from_user_id: string
  to_user_id: string
  score: number
  comment?: string
  created_at: string
}
