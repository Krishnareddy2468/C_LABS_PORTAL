"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Bot,
  Users,
  Video,
  Bell,
  Plus,
  Edit,
  Trash2,
  LogOut,
  Eye,
  Activity,
  Database,
  Sparkles,
  Zap,
  Star,
} from "lucide-react"
import { toast } from "sonner"
import {
  getAllStudents,
  createStudent,
  deleteStudent as removeStudent,
  getAllVideos,
  createVideo,
  getAllNotifications,
  createNotification,
  deleteNotification as removeNotification,
  getStudentStats,
  updateVideo,
  deleteVideo,
  getAllSchools,
  mockSchools,
  updateStudent,
} from "@/lib/database"
import { supabase } from "@/lib/supabase"
import { VideoUrlGuide } from "@/components/video-url-guide"
import { DatabaseSetupGuide } from "@/components/database-setup-guide"

export default function AdminDashboard() {
  const [viewSchool, setViewSchool] = useState<string>("")
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [students, setStudents] = useState<any[]>([])
  const [videos, setVideos] = useState<any[]>([])
  const [notifications, setNotifications] = useState<any[]>([])
  const [stats, setStats] = useState({ totalStudents: 0, activeStudents: 0, totalVideos: 0, totalNotifications: 0 })
  const [loading, setLoading] = useState(true)
  const [schools, setSchools] = useState<any[]>([])
  const [showSchoolsSetupGuide, setShowSchoolsSetupGuide] = useState(false)

  // Dialog states
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false)
  const [isEditStudentOpen, setIsEditStudentOpen] = useState(false)
  const [isAddVideoOpen, setIsAddVideoOpen] = useState(false)
  const [isEditVideoOpen, setIsEditVideoOpen] = useState(false)
  const [isViewVideoOpen, setIsViewVideoOpen] = useState(false)
  const [isAddNotificationOpen, setIsAddNotificationOpen] = useState(false)

  // Selected items
  const [selectedVideo, setSelectedVideo] = useState<any>(null)
  const [editingVideo, setEditingVideo] = useState({
    id: 0,
    title: "",
    url: "",
    description: "",
    class: "",
  })

  const [editingStudent, setEditingStudent] = useState({
    id: 0,
    name: "",
    class: "",
    school: "",
    username: "",
    password: "",
  })

  const router = useRouter()

  // Form states
  const [newStudent, setNewStudent] = useState({
    name: "",
    class: "",
    school: "",
    username: "",
    password: "",
  })

  const [newVideo, setNewVideo] = useState({
    title: "",
    url: "",
    description: "",
    class: "",
  })

  const [newNotification, setNewNotification] = useState({
    title: "",
    message: "",
    target_class: "all",
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        const user = localStorage.getItem("currentUser")
        if (user) {
          const parsedUser = JSON.parse(user)
          if (parsedUser.type === "admin") {
            setCurrentUser(parsedUser)

            console.log("Loading admin dashboard data...")
            // Load all data
            const [studentsData, videosData, notificationsData, statsData, schoolsData] = await Promise.all([
              getAllStudents(),
              getAllVideos(),
              getAllNotifications(),
              getStudentStats(),
              getAllSchools(),
            ])

            console.log("Loaded data:")
            console.log("- Students:", studentsData?.length || 0)
            console.log("- Videos:", videosData?.length || 0)
            console.log("- Notifications:", notificationsData?.length || 0)
            console.log("- Schools:", schoolsData?.length || 0)
            console.log("- Stats:", statsData)

            setStudents(studentsData || [])
            setVideos(videosData || [])
            setNotifications(notificationsData || [])
            setStats(statsData)
            setSchools(schoolsData || [])

            // Check if we're getting mock data due to missing table
            if (schoolsData === mockSchools || schoolsData.length === 7) {
              // Likely using mock data, show setup guide
              setShowSchoolsSetupGuide(true)
            } else {
              setShowSchoolsSetupGuide(false)
            }
          } else {
            router.push("/")
          }
        } else {
          router.push("/")
        }
      } catch (error) {
        console.error("Error loading admin data:", error)
        toast.error("Failed to load admin data")
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    router.push("/")
  }

  const handleAddStudent = async () => {
    if (!newStudent.name || !newStudent.class || !newStudent.school || !newStudent.username || !newStudent.password) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      console.log("Creating new student:", newStudent.name)
      const student = await createStudent(newStudent)
      setStudents([...students, student])
      setNewStudent({ name: "", class: "", school: "", username: "", password: "" })
      setIsAddStudentOpen(false)
      toast.success("Student added successfully! 🎉")
    } catch (error: any) {
      console.error("Error creating student:", error)
      toast.error(error.message || "Failed to add student. Username might already exist.")
    }
  }

  const handleEditStudent = (student: any) => {
    setEditingStudent({
      id: student.id,
      name: student.name,
      class: student.class,
      school: student.school,
      username: student.username,
      password: student.password,
    })
    setIsEditStudentOpen(true)
  }

  const handleUpdateStudent = async () => {
    if (
      !editingStudent.name ||
      !editingStudent.class ||
      !editingStudent.school ||
      !editingStudent.username ||
      !editingStudent.password
    ) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      console.log("Updating student:", editingStudent.id)
      const updatedStudent = await updateStudent(editingStudent.id, {
        name: editingStudent.name,
        class: editingStudent.class,
        school: editingStudent.school,
        username: editingStudent.username,
        password: editingStudent.password,
      })

      setStudents(students.map((s) => (s.id === editingStudent.id ? updatedStudent : s)))
      setIsEditStudentOpen(false)
      toast.success("Student updated successfully! ✨")
    } catch (error: any) {
      console.error("Error updating student:", error)
      toast.error(error.message || "Failed to update student")
    }
  }

  const handleAddVideo = async () => {
    if (!newVideo.title || !newVideo.url || !newVideo.class) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      console.log("Creating new video:", newVideo.title)
      const video = await createVideo({
        ...newVideo,
        created_by: currentUser?.id,
      })
      setVideos([...videos, video])
      setNewVideo({ title: "", url: "", description: "", class: "" })
      setIsAddVideoOpen(false)
      toast.success("Video added successfully! 🎬")
    } catch (error: any) {
      console.error("Error creating video:", error)
      toast.error(error.message || "Failed to add video")
    }
  }

  const handleAddNotification = async () => {
    if (!newNotification.title || !newNotification.message) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      console.log("Creating new notification:", newNotification.title)
      const notification = await createNotification({
        ...newNotification,
        created_by: currentUser?.id,
      })
      setNotifications([...notifications, notification])
      setNewNotification({ title: "", message: "", target_class: "all" })
      setIsAddNotificationOpen(false)
      toast.success("Notification sent successfully! 📢")
    } catch (error: any) {
      console.error("Error creating notification:", error)
      toast.error(error.message || "Failed to send notification")
    }
  }

  const handleEditVideo = (video: any) => {
    setEditingVideo({
      id: video.id,
      title: video.title,
      url: video.url,
      description: video.description || "",
      class: video.class,
    })
    setIsEditVideoOpen(true)
  }

  const handleUpdateVideo = async () => {
    if (!editingVideo.title || !editingVideo.url || !editingVideo.class) {
      toast.error("Please fill in all required fields")
      return
    }

    try {
      console.log("Updating video:", editingVideo.id)
      const updatedVideo = await updateVideo(editingVideo.id, {
        title: editingVideo.title,
        url: editingVideo.url,
        description: editingVideo.description,
        class: editingVideo.class,
      })

      setVideos(videos.map((v) => (v.id === editingVideo.id ? updatedVideo : v)))
      setIsEditVideoOpen(false)
      toast.success("Video updated successfully! 🎥")
    } catch (error: any) {
      console.error("Error updating video:", error)
      toast.error(error.message || "Failed to update video")
    }
  }

  const handleViewVideo = (video: any) => {
    setSelectedVideo(video)
    setIsViewVideoOpen(true)
  }

  const handleDeleteVideo = async (id: number, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        console.log("Deleting video:", id)
        await deleteVideo(id)
        setVideos(videos.filter((v) => v.id !== id))
        toast.success("Video deleted successfully! 🗑️")
      } catch (error: any) {
        console.error("Error deleting video:", error)
        toast.error(error.message || "Failed to delete video")
      }
    }
  }

  const deleteStudent = async (id: number) => {
    if (window.confirm("Are you sure you want to remove this student?")) {
      try {
        console.log("Deleting student:", id)
        await removeStudent(id)
        setStudents(students.filter((s) => s.id !== id))
        toast.success("Student removed successfully! 👋")
      } catch (error: any) {
        console.error("Error deleting student:", error)
        toast.error(error.message || "Failed to remove student")
      }
    }
  }

  const deleteNotification = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this notification?")) {
      try {
        console.log("Deleting notification:", id)
        await removeNotification(id)
        setNotifications(notifications.filter((n) => n.id !== id))
        toast.success("Notification deleted successfully! 🗑️")
      } catch (error: any) {
        console.error("Error deleting notification:", error)
        toast.error(error.message || "Failed to delete notification")
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-main-admin flex items-center justify-center">
        <div className="text-center animate-bounce-in">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 mx-auto animate-glow">
            <Bot className="w-10 h-10 text-white animate-float" />
          </div>
          <p className="text-white text-xl font-semibold">Loading admin panel...</p>
          <div className="flex space-x-2 mt-4 justify-center">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
          </div>
        </div>
      </div>
    )
  }

  if (!currentUser) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  const videosByClass = videos.reduce(
    (acc, video) => {
      if (!acc[video.class]) acc[video.class] = []
      acc[video.class].push(video)
      return acc
    },
    {} as Record<string, any[]>,
  )

  // Group students by school
  const studentsBySchool = schools.reduce((acc: Record<string, any[]>, school: any) => {
    acc[school.name] = students.filter((student) => student.school === school.name)
    return acc
  }, {})

  return (
    <div className="min-h-screen bg-main-admin relative overflow-hidden">
      {/* Animated particles background */}
      <div className="particles-bg">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-20 animate-float">
        <Sparkles className="w-8 h-8 text-white/20" />
      </div>
      <div className="absolute top-40 right-32 animate-float" style={{ animationDelay: "1s" }}>
        <Zap className="w-6 h-6 text-white/20" />
      </div>
      <div className="absolute bottom-32 left-40 animate-float" style={{ animationDelay: "2s" }}>
        <Star className="w-7 h-7 text-white/20" />
      </div>

      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md shadow-lg border-b border-white/20 animate-slide-in-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center py-4 gap-4">
            {/* Logo and Info Section */}
            <div className="flex items-center gap-4">
              <img
                src="/images/clabs-logo.png"
                alt="C Labs Logo"
                className="w-12 h-12 object-contain rounded-full shrink-0"
              />

              <div className="text-white">
                <h1 className="text-xl font-bold">C-LABS Admin Panel</h1>
                <div className="flex flex-wrap items-center gap-2 text-sm text-white/70">
                  <p>Manage students, videos, and notifications</p>
                  <Badge
                    variant={supabase ? "default" : "secondary"}
                    className="text-xs bg-white/20 text-white border-white/30"
                  >
                    <Database className="w-3 h-3 mr-1" />
                    {supabase ? "DB" : "Mock"}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Logout */}
            <div className="w-full sm:w-auto text-right">
              <Button
                variant="outline"
                onClick={handleLogout}
                className="w-full sm:w-auto flex items-center gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20 btn-animated"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-slide-in-right">
          <Card className="border-0 shadow-2xl bg-gradient-ocean card-hover animate-glow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center animate-float">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.totalStudents}</p>
                  <p className="text-sm text-white/80">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl bg-gradient-forest card-hover animate-glow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center animate-float">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.totalVideos}</p>
                  <p className="text-sm text-white/80">Total Videos</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl bg-gradient-sunset card-hover animate-glow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center animate-float">
                  <Bell className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.totalNotifications}</p>
                  <p className="text-sm text-white/80">Active Notifications</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl bg-gradient-fire card-hover animate-glow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center animate-float">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.activeStudents}</p>
                  <p className="text-sm text-white/80">Active Users</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <DatabaseSetupGuide showSchoolsError={showSchoolsSetupGuide} />

        <Tabs defaultValue="students" className="space-y-6 animate-fade-in">
          <TabsList className="grid w-full grid-cols-3 max-w-md bg-white/10 backdrop-blur-md border-white/20">
            <TabsTrigger
              value="students"
              className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 transition-all duration-300"
            >
              Students
            </TabsTrigger>
            <TabsTrigger
              value="videos"
              className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 transition-all duration-300"
            >
              Videos
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 transition-all duration-300"
            >
              Notifications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-white animate-slide-in-left">Student Management</h3>
              <Dialog open={isAddStudentOpen} onOpenChange={setIsAddStudentOpen}>
                <DialogTrigger asChild>
                  <Button className="flex items-center gap-2 bg-gradient-ocean btn-animated text-white">
                    <Plus className="w-4 h-4" />
                    Add Student
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white/95 backdrop-blur-md">
                  <DialogHeader>
                    <DialogTitle className="text-gray-800">Add New Student</DialogTitle>
                    <DialogDescription className="text-gray-600">
                      Create a new student account with login credentials.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-700">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        value={newStudent.name}
                        onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                        placeholder="Enter student's full name"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="class" className="text-gray-700">
                        Class
                      </Label>
                      <Select
                        value={newStudent.class}
                        onValueChange={(value) => setNewStudent({ ...newStudent, class: value })}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-blue-500">
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3">Class 3</SelectItem>
                          <SelectItem value="4">Class 4</SelectItem>
                          <SelectItem value="5">Class 5</SelectItem>
                          <SelectItem value="6">Class 6</SelectItem>
                          <SelectItem value="7">Class 7</SelectItem>
                          <SelectItem value="8">Class 8</SelectItem>
                          <SelectItem value="9">Class 9</SelectItem>
                          <SelectItem value="10">Class 10</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="school" className="text-gray-700">
                        School
                      </Label>
                      <Select
                        value={newStudent.school}
                        onValueChange={(value) => setNewStudent({ ...newStudent, school: value })}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-blue-500">
                          <SelectValue placeholder="Select school" />
                        </SelectTrigger>
                        <SelectContent>
                          {schools.map((school) => (
                            <SelectItem key={school.id} value={school.name}>
                              {school.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="username" className="text-gray-700">
                        Username
                      </Label>
                      <Input
                        id="username"
                        value={newStudent.username}
                        onChange={(e) => setNewStudent({ ...newStudent, username: e.target.value })}
                        placeholder="Create unique username"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-gray-700">
                        Password
                      </Label>
                      <Input
                        id="password"
                        value={newStudent.password}
                        onChange={(e) => setNewStudent({ ...newStudent, password: e.target.value })}
                        placeholder="Create password"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddStudentOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddStudent} className="bg-gradient-ocean text-white">
                      Add Student
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Edit Student Dialog */}
              <Dialog open={isEditStudentOpen} onOpenChange={setIsEditStudentOpen}>
                <DialogContent className="bg-white/95 backdrop-blur-md">
                  <DialogHeader>
                    <DialogTitle className="text-gray-800">Edit Student</DialogTitle>
                    <DialogDescription className="text-gray-600">
                      Update the student's information and credentials.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-name" className="text-gray-700">
                        Full Name
                      </Label>
                      <Input
                        id="edit-name"
                        value={editingStudent.name}
                        onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                        placeholder="Enter student's full name"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-class" className="text-gray-700">
                        Class
                      </Label>
                      <Select
                        value={editingStudent.class}
                        onValueChange={(value) => setEditingStudent({ ...editingStudent, class: value })}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-blue-500">
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3">Class 3</SelectItem>
                          <SelectItem value="4">Class 4</SelectItem>
                          <SelectItem value="5">Class 5</SelectItem>
                          <SelectItem value="6">Class 6</SelectItem>
                          <SelectItem value="7">Class 7</SelectItem>
                          <SelectItem value="8">Class 8</SelectItem>
                          <SelectItem value="9">Class 9</SelectItem>
                          <SelectItem value="10">Class 10</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-school" className="text-gray-700">
                        School
                      </Label>
                      <Select
                        value={editingStudent.school}
                        onValueChange={(value) => setEditingStudent({ ...editingStudent, school: value })}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-blue-500">
                          <SelectValue placeholder="Select school" />
                        </SelectTrigger>
                        <SelectContent>
                          {schools.map((school) => (
                            <SelectItem key={school.id} value={school.name}>
                              {school.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-username" className="text-gray-700">
                        Username
                      </Label>
                      <Input
                        id="edit-username"
                        value={editingStudent.username}
                        onChange={(e) => setEditingStudent({ ...editingStudent, username: e.target.value })}
                        placeholder="Enter username"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-password" className="text-gray-700">
                        Password
                      </Label>
                      <Input
                        id="edit-password"
                        value={editingStudent.password}
                        onChange={(e) => setEditingStudent({ ...editingStudent, password: e.target.value })}
                        placeholder="Enter password"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsEditStudentOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleUpdateStudent} className="bg-gradient-ocean text-white">
                      Update Student
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {/* Display school names with view button */}
            <div className="space-y-4">
              {viewSchool
                ? schools
                    .filter((school) => school.name === viewSchool)
                    .map((school) => (
                      <Card key={school.name} className="border-0 shadow-2xl bg-white/10 backdrop-blur-md card-hover animate-fade-in">
                        <CardHeader className="flex flex-row items-center justify-between">
                          <div>
                            <CardTitle className="flex items-center gap-2 text-white">
                              <Users className="w-5 h-5 animate-float" />
                              {school.name}
                            </CardTitle>
                            <CardDescription className="text-white/70">
                              {(studentsBySchool[school.name] || []).length} student{(studentsBySchool[school.name] || []).length !== 1 ? "s" : ""} in this school
                            </CardDescription>
                          </div>
                          <Button
                            variant="outline"
                            className="bg-white/10 border-white/30 text-white hover:bg-white/20 btn-animated"
                            onClick={() => setViewSchool("")}
                          >
                            Back
                          </Button>
                        </CardHeader>
                        <CardContent className="p-0">
                          <Table>
                            <TableHeader>
                              <TableRow className="border-white/20">
                                <TableHead className="text-white">Name</TableHead>
                                <TableHead className="text-white">Class</TableHead>
                                <TableHead className="text-white">Username</TableHead>
                                <TableHead className="text-white">Last Login</TableHead>
                                <TableHead className="text-white">Actions</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {(studentsBySchool[school.name] || []).map((student, index) => (
                                <TableRow key={student.id} className="border-white/10 hover:bg-white/5 transition-colors animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                  <TableCell className="font-medium text-white">{student.name}</TableCell>
                                  <TableCell>
                                    <Badge className="bg-gradient-ocean text-white border-0">Class {student.class}</Badge>
                                  </TableCell>
                                  <TableCell className="font-mono text-sm text-white/80">{student.username}</TableCell>
                                  <TableCell className="text-white/80">{student.last_login || "Never"}</TableCell>
                                  <TableCell>
                                    <div className="flex items-center gap-2">
                                      <Button variant="outline" size="sm" onClick={() => handleEditStudent(student)} title="Edit Student" className="bg-white/10 border-white/30 text-white hover:bg-white/20 btn-animated">
                                        <Edit className="w-3 h-3" />
                                      </Button>
                                      <Button variant="outline" size="sm" onClick={() => deleteStudent(student.id)} title="Delete Student" className="bg-red-500/20 border-red-300/30 text-red-200 hover:bg-red-500/30 btn-animated">
                                        <Trash2 className="w-3 h-3" />
                                      </Button>
                                    </div>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </CardContent>
                      </Card>
                    ))
                : schools.map((school, schoolIndex) => (
                    <Card key={school.name} className="border-0 shadow-2xl bg-white/10 backdrop-blur-md card-hover animate-fade-in" style={{ animationDelay: `${schoolIndex * 0.2}s` }}>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center gap-2 text-white">
                            <Users className="w-5 h-5 animate-float" />
                            {school.name}
                          </CardTitle>
                          <CardDescription className="text-white/70">
                            {(studentsBySchool[school.name] || []).length} student{(studentsBySchool[school.name] || []).length !== 1 ? "s" : ""} in this school
                          </CardDescription>
                        </div>
                        <Button
                          variant="outline"
                          className="bg-gradient-ocean text-white border-white/30 hover:bg-white/20 btn-animated"
                          onClick={() => setViewSchool(school.name)}
                        >
                          View
                        </Button>
                      </CardHeader>
                    </Card>
                  ))}
            </div>
          </TabsContent>

          <TabsContent value="videos" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-white animate-slide-in-left">Video Management</h3>
              <Dialog open={isAddVideoOpen} onOpenChange={setIsAddVideoOpen}>
                <DialogTrigger asChild>
                  <Button className="flex items-center gap-2 bg-gradient-forest btn-animated text-white">
                    <Plus className="w-4 h-4" />
                    Add Video
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white/95 backdrop-blur-md">
                  <DialogHeader>
                    <DialogTitle className="text-gray-800">Add New Video</DialogTitle>
                    <DialogDescription className="text-gray-600">
                      Add a new video lesson for a specific class.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="video-title" className="text-gray-700">
                        Video Title
                      </Label>
                      <Input
                        id="video-title"
                        value={newVideo.title}
                        onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                        placeholder="Enter video title"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="video-url" className="text-gray-700">
                        Video URL
                      </Label>
                      <Input
                        id="video-url"
                        value={newVideo.url}
                        onChange={(e) => setNewVideo({ ...newVideo, url: e.target.value })}
                        placeholder="YouTube, Vimeo, or Google Drive embed URL"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="video-description" className="text-gray-700">
                        Description
                      </Label>
                      <Textarea
                        id="video-description"
                        value={newVideo.description}
                        onChange={(e) => setNewVideo({ ...newVideo, description: e.target.value })}
                        placeholder="Brief description of the video content"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="video-class" className="text-gray-700">
                        Target Class
                      </Label>
                      <Select
                        value={newVideo.class}
                        onValueChange={(value) => setNewVideo({ ...newVideo, class: value })}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-blue-500">
                          <SelectValue placeholder="Select target class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="6">Class 6</SelectItem>
                          <SelectItem value="7">Class 7</SelectItem>
                          <SelectItem value="8">Class 8</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddVideoOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddVideo} className="bg-gradient-forest text-white">
                      Add Video
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <VideoUrlGuide />

            <div className="space-y-6">
              {Object.entries(videosByClass).map(([classNum, classVideos], index) => (
                <Card
                  key={classNum}
                  className="border-0 shadow-2xl bg-white/10 backdrop-blur-md card-hover animate-fade-in"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Video className="w-5 h-5 animate-float" />
                      Class {classNum} Videos
                    </CardTitle>
                    <CardDescription className="text-white/70">
                      {(classVideos as any[]).length} video{(classVideos as any[]).length !== 1 ? "s" : ""} available
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {(classVideos as any[]).map((video: any, videoIndex: number) => (
                        <div
                          key={video.id}
                          className="flex items-center justify-between p-3 bg-white/10 rounded-lg border border-white/20 animate-slide-in-left"
                          style={{ animationDelay: `${videoIndex * 0.1}s` }}
                        >
                          <div className="flex-1">
                            <h4 className="font-medium text-white">{video.title}</h4>
                            <p className="text-sm text-white/70">{video.description}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewVideo(video)}
                              title="View Video"
                              className="bg-white/10 border-white/30 text-white hover:bg-white/20 btn-animated"
                            >
                              <Eye className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditVideo(video)}
                              title="Edit Video"
                              className="bg-blue-500/20 border-blue-300/30 text-blue-200 hover:bg-blue-500/30 btn-animated"
                            >
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteVideo(video.id, video.title)}
                              title="Delete Video"
                              className="bg-red-500/20 border-red-300/30 text-red-200 hover:bg-red-500/30 btn-animated"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Edit Video Dialog */}
            <Dialog open={isEditVideoOpen} onOpenChange={setIsEditVideoOpen}>
              <DialogContent className="bg-white/95 backdrop-blur-md">
                <DialogHeader>
                  <DialogTitle className="text-gray-800">Edit Video</DialogTitle>
                  <DialogDescription className="text-gray-600">Update the video information.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-video-title" className="text-gray-700">
                      Video Title
                    </Label>
                    <Input
                      id="edit-video-title"
                      value={editingVideo.title}
                      onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                      placeholder="Enter video title"
                      className="border-gray-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-video-url" className="text-gray-700">
                      Video URL
                    </Label>
                    <Input
                      id="edit-video-url"
                      value={editingVideo.url}
                      onChange={(e) => setEditingVideo({ ...editingVideo, url: e.target.value })}
                      placeholder="YouTube, Vimeo, or Google Drive embed URL"
                      className="border-gray-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-video-description" className="text-gray-700">
                      Description
                    </Label>
                    <Textarea
                      id="edit-video-description"
                      value={editingVideo.description}
                      onChange={(e) => setEditingVideo({ ...editingVideo, description: e.target.value })}
                      placeholder="Brief description of the video content"
                      className="border-gray-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-video-class" className="text-gray-700">
                      Target Class
                    </Label>
                    <Select
                      value={editingVideo.class}
                      onValueChange={(value) => setEditingVideo({ ...editingVideo, class: value })}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-blue-500">
                        <SelectValue placeholder="Select target class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6">Class 6</SelectItem>
                        <SelectItem value="7">Class 7</SelectItem>
                        <SelectItem value="8">Class 8</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsEditVideoOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleUpdateVideo} className="bg-gradient-forest text-white">
                    Update Video
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {/* View Video Dialog */}
            <Dialog open={isViewVideoOpen} onOpenChange={setIsViewVideoOpen}>
              <DialogContent className="max-w-4xl bg-white/95 backdrop-blur-md">
                <DialogHeader>
                  <DialogTitle className="text-gray-800">{selectedVideo?.title}</DialogTitle>
                  <DialogDescription className="text-gray-600">
                    Class {selectedVideo?.class} • {selectedVideo?.duration || "Duration not set"}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  {selectedVideo?.description && (
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Description</Label>
                      <p className="text-sm text-gray-600 mt-1">{selectedVideo.description}</p>
                    </div>
                  )}
                  <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
                    {selectedVideo?.url ? (
                      <iframe
                        src={selectedVideo.url}
                        title={selectedVideo.title}
                        className="w-full h-full"
                        allowFullScreen
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <p className="text-gray-500">No video URL provided</p>
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    Created:{" "}
                    {selectedVideo?.created_at ? new Date(selectedVideo.created_at).toLocaleDateString() : "Unknown"}
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsViewVideoOpen(false)}>
                    Close
                  </Button>
                  <Button
                    onClick={() => {
                      setIsViewVideoOpen(false)
                      handleEditVideo(selectedVideo)
                    }}
                    className="bg-gradient-forest text-white"
                  >
                    Edit Video
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-white animate-slide-in-left">Notification Management</h3>
              <Dialog open={isAddNotificationOpen} onOpenChange={setIsAddNotificationOpen}>
                <DialogTrigger asChild>
                  <Button className="flex items-center gap-2 bg-gradient-sunset btn-animated text-white">
                    <Plus className="w-4 h-4" />
                    Send Notification
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white/95 backdrop-blur-md">
                  <DialogHeader>
                    <DialogTitle className="text-gray-800">Send New Notification</DialogTitle>
                    <DialogDescription className="text-gray-600">
                      Send a notification to students in specific classes or all students.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="notification-title" className="text-gray-700">
                        Title
                      </Label>
                      <Input
                        id="notification-title"
                        value={newNotification.title}
                        onChange={(e) => setNewNotification({ ...newNotification, title: e.target.value })}
                        placeholder="Notification title"
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="notification-message" className="text-gray-700">
                        Message
                      </Label>
                      <Textarea
                        id="notification-message"
                        value={newNotification.message}
                        onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })}
                        placeholder="Notification message"
                        rows={3}
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="notification-class" className="text-gray-700">
                        Target Audience
                      </Label>
                      <Select
                        value={newNotification.target_class}
                        onValueChange={(value) => setNewNotification({ ...newNotification, target_class: value })}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-blue-500">
                          <SelectValue placeholder="Select target audience" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Students</SelectItem>
                          <SelectItem value="6">Class 6 Only</SelectItem>
                          <SelectItem value="7">Class 7 Only</SelectItem>
                          <SelectItem value="8">Class 8 Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddNotificationOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddNotification} className="bg-gradient-sunset text-white">
                      Send Notification
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-4">
              {notifications.map((notification, index) => (
                <Card
                  key={notification.id}
                  className="border-0 shadow-2xl bg-white/10 backdrop-blur-md card-hover animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-white">{notification.title}</h4>
                          <Badge
                            className={`${notification.target_class === "all" ? "bg-gradient-fire" : "bg-gradient-ocean"} text-white border-0`}
                          >
                            {notification.target_class === "all" ? "All Classes" : `Class ${notification.target_class}`}
                          </Badge>
                        </div>
                        <p className="text-white/80 mb-2">{notification.message}</p>
                        <p className="text-xs text-white/60">
                          Sent on {new Date(notification.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteNotification(notification.id)}
                          className="bg-red-500/20 border-red-300/30 text-red-200 hover:bg-red-500/30 btn-animated"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
