import { supabase } from "./supabase"

export interface AuthResponse {
  success: boolean
  user?: any
  error?: string
}

// Mock data for fallback
const mockStudents = [
  {
    id: 1,
    username: "john_class6",
    password: "pass123",
    name: "John Smith",
    class: "6",
    school: "Tech High School",
    created_at: new Date().toISOString(),
    is_active: true,
    type: "student",
  },
  {
    id: 2,
    username: "sarah_class7",
    password: "pass456",
    name: "Sarah Johnson",
    class: "7",
    school: "Innovation Academy",
    created_at: new Date().toISOString(),
    is_active: true,
    type: "student",
  },
  {
    id: 3,
    username: "mike_class8",
    password: "pass789",
    name: "Mike Wilson",
    class: "8",
    school: "Future School",
    created_at: new Date().toISOString(),
    is_active: true,
    type: "student",
  },
]

const mockAdmin = {
  id: 1,
  username: "admin",
  password: "admin123",
  name: "System Administrator",
  email: "admin@clabs.com",
  created_at: new Date().toISOString(),
  is_active: true,
  type: "admin",
}
const mockAdmin = {
  id: 2,
  username: "Naresh",
  password: "Naresh@1234",
  name: "System Administrator",
  email: "admin@clabs.com",
  created_at: new Date().toISOString(),
  is_active: true,
  type: "admin",
}
export async function authenticateStudent(username: string, password: string): Promise<AuthResponse> {
  try {
    if (supabase) {
      console.log("Attempting database authentication for student:", username)

      const { data, error } = await supabase
        .from("students")
        .select("*")
        .eq("username", username)
        .eq("password", password)
        .eq("is_active", true)
        .single()

      if (error) {
        console.error("Database authentication error:", error)
        // Fall back to mock data if database fails
        const student = mockStudents.find((s) => s.username === username && s.password === password)
        if (student) {
          console.log("Falling back to mock data for student")
          return { success: true, user: student }
        }
        return { success: false, error: "Invalid username or password" }
      }

      if (!data) {
        return { success: false, error: "Invalid username or password" }
      }

      // Update last login in database
      await supabase.from("students").update({ last_login: new Date().toISOString() }).eq("id", data.id)

      console.log("Database authentication successful for:", data.name)
      return {
        success: true,
        user: { ...data, type: "student" },
      }
    } else {
      console.log("Using mock authentication for student")
      // Use mock data when Supabase is not available
      const student = mockStudents.find((s) => s.username === username && s.password === password)

      if (student) {
        return { success: true, user: student }
      } else {
        return { success: false, error: "Invalid username or password" }
      }
    }
  } catch (error) {
    console.error("Authentication error:", error)
    // Fall back to mock data on any error
    const student = mockStudents.find((s) => s.username === username && s.password === password)
    if (student) {
      console.log("Error occurred, falling back to mock data")
      return { success: true, user: student }
    }
    return { success: false, error: "Authentication failed" }
  }
}

export async function authenticateAdmin(username: string, password: string): Promise<AuthResponse> {
  try {
    if (supabase) {
      console.log("Attempting database authentication for admin:", username)

      const { data, error } = await supabase
        .from("admins")
        .select("*")
        .eq("username", username)
        .eq("password", password)
        .eq("is_active", true)
        .single()

      if (error) {
        console.error("Database authentication error:", error)
        // Fall back to mock data if database fails
        if (username === mockAdmin.username && password === mockAdmin.password) {
          console.log("Falling back to mock data for admin")
          return { success: true, user: mockAdmin }
        }
        return { success: false, error: "Invalid admin credentials" }
      }

      if (!data) {
        return { success: false, error: "Invalid admin credentials" }
      }

      // Update last login in database
      await supabase.from("admins").update({ last_login: new Date().toISOString() }).eq("id", data.id)

      console.log("Database authentication successful for admin:", data.name)
      return {
        success: true,
        user: { ...data, type: "admin" },
      }
    } else {
      console.log("Using mock authentication for admin")
      // Use mock data when Supabase is not available
      if (username === mockAdmin.username && password === mockAdmin.password) {
        return { success: true, user: mockAdmin }
      } else {
        return { success: false, error: "Invalid admin credentials" }
      }
    }
  } catch (error) {
    console.error("Authentication error:", error)
    // Fall back to mock data on any error
    if (username === mockAdmin.username && password === mockAdmin.password) {
      console.log("Error occurred, falling back to mock data")
      return { success: true, user: mockAdmin }
    }
    return { success: false, error: "Authentication failed" }
  }
}
