import { createClient } from "@supabase/supabase-js"

// Supabase configuration
const supabaseUrl = "https://rjhdlifbgtbfzlbzqcuo.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqaGRsaWZiZ3RiZnpsYnpxY3VvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxMzk5NTAsImV4cCI6MjA2OTcxNTk1MH0.CBznYPwcGs4hOnhU-ya1NfZR2KP7OGQxZgMFfY6bgzk"

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Student {
  id: number
  name: string
  class: string
  school: string
  username: string
  password: string
  created_at: string
  last_login?: string
  is_active: boolean
}

export interface Admin {
  id: number
  username: string
  password: string
  name: string
  email?: string
  created_at: string
  last_login?: string
  is_active: boolean
}

export interface Video {
  id: number
  title: string
  description?: string
  url: string
  class: string
  duration?: string
  created_at: string
  created_by?: number
  is_active: boolean
}

export interface Notification {
  id: number
  title: string
  message: string
  target_class?: string
  created_at: string
  created_by?: number
  is_active: boolean
}

export interface StudentActivity {
  id: number
  student_id: number
  activity_type: string
  activity_data?: any
  created_at: string
}
