import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// Course subjects enum
export const COURSE_SUBJECTS = [
  'English',
  'Amharic',
  'Civic',
  'Math',
  'Science'
] as const

export type CourseSubject = typeof COURSE_SUBJECTS[number]

// Database types
export interface Course {
  id: string
  title: string
  content: string
  subject: CourseSubject
  status: 'active' | 'inactive'
  token: string
  author_id: string
  author_name: string
  images: string[]
  created_at: string
  updated_at: string
}

export interface AdminUser {
  id: string
  username: string
  password_hash: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ChannelMember {
  id: string
  user_id: string
  username?: string
  first_name?: string
  last_name?: string
  joined_at: string
}