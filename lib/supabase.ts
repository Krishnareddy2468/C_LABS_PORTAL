import { createClient } from "@supabase/supabase-js"

// Get environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Validate environment variables
const isValidUrl =
  supabaseUrl &&
  supabaseUrl !== "your_supabase_project_url" &&
  supabaseUrl.startsWith("https://") &&
  supabaseUrl.includes(".supabase.co")

const isValidKey = supabaseAnonKey && supabaseAnonKey !== "your_supabase_anon_key" && supabaseAnonKey.length > 100

// Create Supabase client
export const supabase = isValidUrl && isValidKey ? createClient(supabaseUrl, supabaseAnonKey) : null

// Log connection status
if (typeof window !== "undefined") {
  console.log("Supabase connection status:", supabase ? "Connected" : "Using mock data")
  console.log("URL configured:", isValidUrl)
  console.log("Key configured:", isValidKey)
}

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
