import { supabase } from "./supabase"
import type { Student, Video, Notification } from "./supabase"

// School interface
export interface School {
  id: number
  name: string
  code: string
  address?: string
  contact_email?: string
  contact_phone?: string
  created_at: string
  is_active: boolean
}

// Mock schools data
const mockSchools = [
  { id: 1, name: "Vedham Tapovan", code: "VT", created_at: new Date().toISOString(), is_active: true },
  { id: 2, name: "Vedham School of Excellence", code: "VSE", created_at: new Date().toISOString(), is_active: true },
  { id: 3, name: "Rabindra High School", code: "RHS", created_at: new Date().toISOString(), is_active: true },
  { id: 4, name: "Vaagdevi Vidyanikethan", code: "VV", created_at: new Date().toISOString(), is_active: true },
  { id: 5, name: "Sri Prathibha High School", code: "SPHS", created_at: new Date().toISOString(), is_active: true },
  { id: 6, name: "St Xavier's High School", code: "SXHS", created_at: new Date().toISOString(), is_active: true },
  { id: 7, name: "Vasavi World School", code: "VWS", created_at: new Date().toISOString(), is_active: true },
]

// Mock data for when Supabase is not configured
const mockStudents = [
  {
    id: 1,
    name: "John Smith",
    class: "6",
    school: "Vedham Tapovan",
    username: "john_class6",
    password: "pass123",
    created_at: new Date().toISOString(),
    last_login: "2024-01-15",
    is_active: true,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    class: "7",
    school: "Vedham School of Excellence",
    username: "sarah_class7",
    password: "pass456",
    created_at: new Date().toISOString(),
    last_login: "2024-01-14",
    is_active: true,
  },
  {
    id: 3,
    name: "Mike Wilson",
    class: "8",
    school: "Rabindra High School",
    username: "mike_class8",
    password: "pass789",
    created_at: new Date().toISOString(),
    last_login: "2024-01-13",
    is_active: true,
  },
  {
    id: 4,
    name: "Emma Davis",
    class: "6",
    school: "Vaagdevi Vidyanikethan",
    username: "emma_class6",
    password: "pass321",
    created_at: new Date().toISOString(),
    last_login: "2024-01-12",
    is_active: true,
  },
  {
    id: 5,
    name: "Alex Brown",
    class: "7",
    school: "Sri Prathibha High School",
    username: "alex_class7",
    password: "pass654",
    created_at: new Date().toISOString(),
    last_login: "2024-01-11",
    is_active: true,
  },
  {
    id: 6,
    name: "Lisa Chen",
    class: "8",
    school: "St Xavier's High School",
    username: "lisa_class8",
    password: "pass987",
    created_at: new Date().toISOString(),
    last_login: "2024-01-10",
    is_active: true,
  },
]

const mockVideos = [
  {
    id: 1,
    title: "Introduction to Robotics",
    description: "Learn the basics of robotics and automation",
    url: "https://www.youtube.com/embed/O3XyDLbaUmU",
    class: "6",
    duration: "15:30",
    created_at: new Date().toISOString(),
    is_active: true,
  },
  {
    id: 2,
    title: "Basic Programming Concepts",
    description: "Understanding variables, functions, and loops",
    url: "https://www.youtube.com/embed/zOjov-2OZ0E",
    class: "6",
    duration: "22:45",
    created_at: new Date().toISOString(),
    is_active: true,
  },
  {
    id: 3,
    title: "Building Your First Robot",
    description: "Step-by-step robot construction guide",
    url: "https://www.youtube.com/embed/VXke6bFjLFc",
    class: "6",
    duration: "35:20",
    created_at: new Date().toISOString(),
    is_active: true,
  },
  {
    id: 4,
    title: "Advanced Robotics",
    description: "Complex robot mechanisms and control systems",
    url: "https://www.youtube.com/embed/fn3KWM1kuAw",
    class: "7",
    duration: "28:15",
    created_at: new Date().toISOString(),
    is_active: true,
  },
  {
    id: 5,
    title: "Sensor Integration",
    description: "Working with various sensors and data collection",
    url: "https://www.youtube.com/embed/rSQiOXMAKQc",
    class: "7",
    duration: "31:40",
    created_at: new Date().toISOString(),
    is_active: true,
  },
  {
    id: 6,
    title: "Programming Logic",
    description: "Advanced programming concepts and algorithms",
    url: "https://www.youtube.com/embed/8hly31xKli0",
    class: "7",
    duration: "25:30",
    created_at: new Date().toISOString(),
    is_active: true,
  },
  {
    id: 7,
    title: "AI and Machine Learning",
    description: "Introduction to AI concepts in robotics",
    url: "https://www.youtube.com/embed/aircAruvnKk",
    class: "8",
    duration: "42:10",
    created_at: new Date().toISOString(),
    is_active: true,
  },
  {
    id: 8,
    title: "Advanced Programming",
    description: "Complex programming techniques and optimization",
    url: "https://www.youtube.com/embed/8ext9G7xspg",
    class: "8",
    duration: "38:25",
    created_at: new Date().toISOString(),
    is_active: true,
  },
  {
    id: 9,
    title: "Robot Competition Prep",
    description: "Preparing for robotics competitions",
    url: "https://www.youtube.com/embed/QXjU9qTsYCc",
    class: "8",
    duration: "45:15",
    created_at: new Date().toISOString(),
    is_active: true,
  },
]

const mockNotifications = [
  {
    id: 1,
    title: "Workshop Tomorrow",
    message: "Don't forget about the robotics workshop tomorrow at 2 PM!",
    target_class: "all",
    created_at: new Date().toISOString(),
    is_active: true,
  },
  {
    id: 2,
    title: "New Video Uploaded",
    message: "Check out the new lesson on sensor integration!",
    target_class: "7",
    created_at: new Date().toISOString(),
    is_active: true,
  },
]

// School operations
export async function getAllSchools(): Promise<School[]> {
  try {
    if (supabase) {
      console.log("Fetching schools from database...")

      // First check if the schools table exists by trying to query it
      const { data, error } = await supabase
        .from("schools")
        .select("*")
        .eq("is_active", true)
        .order("name", { ascending: true })
        .limit(1)

      if (error) {
        // Check if it's a "relation does not exist" error
        if (
          error.message.includes('relation "public.schools" does not exist') ||
          error.message.includes('table "schools" does not exist') ||
          error.code === "PGRST116"
        ) {
          console.warn("Schools table does not exist, using mock data. Please run the database setup script.")
          return mockSchools
        }

        console.error("Database error fetching schools, using mock data:", error)
        return mockSchools
      }

      // If we got here, the table exists, so fetch all schools
      const { data: allSchools, error: fetchError } = await supabase
        .from("schools")
        .select("*")
        .eq("is_active", true)
        .order("name", { ascending: true })

      if (fetchError) {
        console.error("Error fetching all schools, using mock data:", fetchError)
        return mockSchools
      }

      console.log("Fetched", allSchools?.length || 0, "schools from database")
      return allSchools || mockSchools
    } else {
      console.log("Using mock schools data (no Supabase connection)")
      return mockSchools
    }
  } catch (error) {
    console.error("Error fetching schools:", error)
    return mockSchools
  }
}

// Student operations
export async function getAllStudents() {
  try {
    if (supabase) {
      console.log("Fetching students from database...")
      const { data, error } = await supabase
        .from("students")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Database error, using mock data:", error)
        return mockStudents
      }

      console.log("Fetched", data?.length || 0, "students from database")
      return data || mockStudents
    } else {
      console.log("Using mock students data")
      return mockStudents
    }
  } catch (error) {
    console.error("Error fetching students:", error)
    return mockStudents
  }
}

export async function createStudent(student: Omit<Student, "id" | "created_at" | "is_active">) {
  try {
    if (supabase) {
      console.log("Creating student in database:", student.name)
      const { data, error } = await supabase
        .from("students")
        .insert([{ ...student, is_active: true }])
        .select()
        .single()

      if (error) {
        console.error("Database error creating student:", error)
        throw new Error(`Failed to create student: ${error.message}`)
      }

      console.log("Student created successfully in database")
      return data
    } else {
      console.log("Creating mock student")
      // Mock creation
      const newStudent = {
        ...student,
        id: mockStudents.length + Math.floor(Math.random() * 1000),
        created_at: new Date().toISOString(),
        is_active: true,
      }
      mockStudents.push(newStudent)
      return newStudent
    }
  } catch (error) {
    console.error("Error creating student:", error)
    throw error
  }
}

export async function updateStudent(id: number, updates: Partial<Student>) {
  try {
    if (supabase) {
      console.log("Updating student in database:", id)
      const { data, error } = await supabase.from("students").update(updates).eq("id", id).select().single()

      if (error) {
        console.error("Database error updating student:", error)
        throw new Error(`Failed to update student: ${error.message}`)
      }

      return data
    } else {
      console.log("Updating mock student")
      // Mock update
      const index = mockStudents.findIndex((s) => s.id === id)
      if (index !== -1) {
        mockStudents[index] = { ...mockStudents[index], ...updates }
        return mockStudents[index]
      }
      throw new Error("Student not found")
    }
  } catch (error) {
    console.error("Error updating student:", error)
    throw error
  }
}

export async function deleteStudent(id: number) {
  try {
    if (supabase) {
      console.log("Deleting student from database:", id)
      const { error } = await supabase.from("students").update({ is_active: false }).eq("id", id)

      if (error) {
        console.error("Database error deleting student:", error)
        throw new Error(`Failed to delete student: ${error.message}`)
      }
    } else {
      console.log("Deleting mock student")
      // Mock deletion
      const index = mockStudents.findIndex((s) => s.id === id)
      if (index !== -1) {
        mockStudents[index].is_active = false
      }
    }
  } catch (error) {
    console.error("Error deleting student:", error)
    throw error
  }
}

// Video operations
export async function getVideosByClass(className: string) {
  try {
    if (supabase) {
      console.log("Fetching videos for class", className, "from database...")
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("class", className)
        .eq("is_active", true)
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Database error, using mock data:", error)
        return mockVideos.filter((v) => v.class === className && v.is_active)
      }

      console.log("Fetched", data?.length || 0, "videos for class", className)
      return data || mockVideos.filter((v) => v.class === className && v.is_active)
    } else {
      console.log("Using mock videos for class", className)
      return mockVideos.filter((v) => v.class === className && v.is_active)
    }
  } catch (error) {
    console.error("Error fetching videos:", error)
    return mockVideos.filter((v) => v.class === className && v.is_active)
  }
}

export async function getAllVideos() {
  try {
    if (supabase) {
      console.log("Fetching all videos from database...")
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("is_active", true)
        .order("class", { ascending: true })

      if (error) {
        console.error("Database error, using mock data:", error)
        return mockVideos.filter((v) => v.is_active)
      }

      console.log("Fetched", data?.length || 0, "videos from database")
      return data || mockVideos.filter((v) => v.is_active)
    } else {
      console.log("Using mock videos data")
      return mockVideos.filter((v) => v.is_active)
    }
  } catch (error) {
    console.error("Error fetching videos:", error)
    return mockVideos.filter((v) => v.is_active)
  }
}

export async function createVideo(video: Omit<Video, "id" | "created_at" | "is_active">) {
  try {
    if (supabase) {
      console.log("Creating video in database:", video.title)
      const { data, error } = await supabase
        .from("videos")
        .insert([{ ...video, is_active: true }])
        .select()
        .single()

      if (error) {
        console.error("Database error creating video:", error)
        throw new Error(`Failed to create video: ${error.message}`)
      }

      console.log("Video created successfully in database")
      return data
    } else {
      console.log("Creating mock video")
      // Mock creation
      const newVideo = {
        ...video,
        id: mockVideos.length + Math.floor(Math.random() * 1000),
        created_at: new Date().toISOString(),
        is_active: true,
      }
      mockVideos.push(newVideo)
      return newVideo
    }
  } catch (error) {
    console.error("Error creating video:", error)
    throw error
  }
}

export async function updateVideo(id: number, updates: Partial<Video>) {
  try {
    if (supabase) {
      console.log("Updating video in database:", id)
      const { data, error } = await supabase.from("videos").update(updates).eq("id", id).select().single()

      if (error) {
        console.error("Database error updating video:", error)
        throw new Error(`Failed to update video: ${error.message}`)
      }

      return data
    } else {
      console.log("Updating mock video")
      // Mock update
      const index = mockVideos.findIndex((v) => v.id === id)
      if (index !== -1) {
        mockVideos[index] = { ...mockVideos[index], ...updates }
        return mockVideos[index]
      }
      throw new Error("Video not found")
    }
  } catch (error) {
    console.error("Error updating video:", error)
    throw error
  }
}

export async function deleteVideo(id: number) {
  try {
    if (supabase) {
      console.log("Deleting video from database:", id)
      const { error } = await supabase.from("videos").update({ is_active: false }).eq("id", id)

      if (error) {
        console.error("Database error deleting video:", error)
        throw new Error(`Failed to delete video: ${error.message}`)
      }
    } else {
      console.log("Deleting mock video")
      // Mock deletion
      const index = mockVideos.findIndex((v) => v.id === id)
      if (index !== -1) {
        mockVideos[index].is_active = false
      }
    }
  } catch (error) {
    console.error("Error deleting video:", error)
    throw error
  }
}

// Notification operations
export async function getNotificationsForClass(className: string) {
  try {
    if (supabase) {
      console.log("Fetching notifications for class", className, "from database...")
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .or(`target_class.eq.all,target_class.eq.${className}`)
        .eq("is_active", true)
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Database error, using mock data:", error)
        return mockNotifications.filter(
          (n) => (n.target_class === "all" || n.target_class === className) && n.is_active,
        )
      }

      console.log("Fetched", data?.length || 0, "notifications for class", className)
      return (
        data ||
        mockNotifications.filter((n) => (n.target_class === "all" || n.target_class === className) && n.is_active)
      )
    } else {
      console.log("Using mock notifications for class", className)
      return mockNotifications.filter((n) => (n.target_class === "all" || n.target_class === className) && n.is_active)
    }
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return mockNotifications.filter((n) => (n.target_class === "all" || n.target_class === className) && n.is_active)
  }
}

export async function getAllNotifications() {
  try {
    if (supabase) {
      console.log("Fetching all notifications from database...")
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Database error, using mock data:", error)
        return mockNotifications.filter((n) => n.is_active)
      }

      console.log("Fetched", data?.length || 0, "notifications from database")
      return data || mockNotifications.filter((n) => n.is_active)
    } else {
      console.log("Using mock notifications data")
      return mockNotifications.filter((n) => n.is_active)
    }
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return mockNotifications.filter((n) => n.is_active)
  }
}

export async function createNotification(notification: Omit<Notification, "id" | "created_at" | "is_active">) {
  try {
    if (supabase) {
      console.log("Creating notification in database:", notification.title)
      const { data, error } = await supabase
        .from("notifications")
        .insert([{ ...notification, is_active: true }])
        .select()
        .single()

      if (error) {
        console.error("Database error creating notification:", error)
        throw new Error(`Failed to create notification: ${error.message}`)
      }

      console.log("Notification created successfully in database")
      return data
    } else {
      console.log("Creating mock notification")
      // Mock creation
      const newNotification = {
        ...notification,
        id: mockNotifications.length + Math.floor(Math.random() * 1000),
        created_at: new Date().toISOString(),
        is_active: true,
      }
      mockNotifications.push(newNotification)
      return newNotification
    }
  } catch (error) {
    console.error("Error creating notification:", error)
    throw error
  }
}

export async function deleteNotification(id: number) {
  try {
    if (supabase) {
      console.log("Deleting notification from database:", id)
      const { error } = await supabase.from("notifications").update({ is_active: false }).eq("id", id)

      if (error) {
        console.error("Database error deleting notification:", error)
        throw new Error(`Failed to delete notification: ${error.message}`)
      }
    } else {
      console.log("Deleting mock notification")
      // Mock deletion
      const index = mockNotifications.findIndex((n) => n.id === id)
      if (index !== -1) {
        mockNotifications[index].is_active = false
      }
    }
  } catch (error) {
    console.error("Error deleting notification:", error)
    throw error
  }
}

// Analytics
export async function getStudentStats() {
  try {
    if (supabase) {
      console.log("Fetching stats from database...")
      const [studentsResult, videosResult, notificationsResult] = await Promise.all([
        supabase.from("students").select("id, last_login").eq("is_active", true),
        supabase.from("videos").select("id").eq("is_active", true),
        supabase.from("notifications").select("id").eq("is_active", true),
      ])

      const students = studentsResult.data || []
      const videos = videosResult.data || []
      const notifications = notificationsResult.data || []

      const totalStudents = students.length
      const activeStudents = students.filter((s) => s.last_login && s.last_login !== "Never").length

      console.log(
        "Fetched stats from database - Students:",
        totalStudents,
        "Videos:",
        videos.length,
        "Notifications:",
        notifications.length,
      )

      return {
        totalStudents,
        activeStudents,
        totalVideos: videos.length,
        totalNotifications: notifications.length,
      }
    } else {
      console.log("Using mock stats data")
      // Return mock stats
      const totalStudents = mockStudents.filter((s) => s.is_active).length
      const activeStudents = mockStudents.filter((s) => s.is_active && s.last_login && s.last_login !== "Never").length
      const totalVideos = mockVideos.filter((v) => v.is_active).length
      const totalNotifications = mockNotifications.filter((n) => n.is_active).length

      return {
        totalStudents,
        activeStudents,
        totalVideos,
        totalNotifications,
      }
    }
  } catch (error) {
    console.error("Error fetching stats:", error)
    // Return mock stats on error
    return {
      totalStudents: 6,
      activeStudents: 4,
      totalVideos: 9,
      totalNotifications: 2,
    }
  }
}

export { mockSchools }
