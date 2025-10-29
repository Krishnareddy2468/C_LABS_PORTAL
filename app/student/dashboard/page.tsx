"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bot, Play, Bell, LogOut, BookOpen, Video, Clock, School } from "lucide-react"
import { getVideosByClass, getNotificationsForClass } from "@/lib/database"
import { VideoPlayer } from "@/components/video-player"

const classThemes = {
  "3": { color: "from-yellow-300 to-green-400", icon: "🧒", name: "Foundations" },
  "4": { color: "from-green-300 to-blue-400", icon: "📘", name: "Basics" },
  "5": { color: "from-blue-400 to-indigo-500", icon: "🎓", name: "Pre-Beginners" },
  "6": { color: "from-green-400 to-blue-500", icon: "🤖", name: "Beginners" },
  "7": { color: "from-purple-400 to-pink-500", icon: "⚡", name: "Intermediate" },
  "8": { color: "from-orange-400 to-red-500", icon: "🚀", name: "Advanced" },
  "9": { color: "from-red-500 to-yellow-400", icon: "🧠", name: "Experts" },
}

export default function StudentDashboard() {
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [selectedVideo, setSelectedVideo] = useState<any>(null)
  const [videos, setVideos] = useState<any[]>([])
  const [notifications, setNotifications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const loadData = async () => {
      try {
        const user = localStorage.getItem("currentUser")
        if (user) {
          const parsedUser = JSON.parse(user)
          if (parsedUser.type === "student") {
            setCurrentUser(parsedUser)

            const [videosData, notificationsData] = await Promise.all([
              getVideosByClass(parsedUser.class),
              getNotificationsForClass(parsedUser.class),
            ])

            setVideos(videosData || [])
            setNotifications(notificationsData || [])
          } else {
            router.push("/")
          }
        } else {
          router.push("/")
        }
      } catch (error) {
        console.error("Error loading student data:", error)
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

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <p>Loading...</p>
      </div>
    )
  }

  if (!currentUser) {
    return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>
  }

  const theme = classThemes[currentUser.class as keyof typeof classThemes]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
      <header className="bg-white/10 backdrop-blur-md shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <img
                src="/images/clabs-logo.png"
                alt="C Labs Logo"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-full"
              />
              <div>
                <h1 className="text-xl font-bold text-white">C-LABS Learning</h1>
                <p className="text-sm text-white/70">Welcome back, {currentUser.name}!</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="flex items-center gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="mb-8 bg-white/5 backdrop-blur-sm border border-white/20 text-white shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className={`bg-gradient-to-r ${theme?.color} text-white text-xl font-bold`}>
                  {currentUser.name
                    .split(" ")
                    .map((n: string) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold">{currentUser.name}</h2>
                <div className="flex items-center gap-4 mt-2">
                  <Badge variant="secondary" className="bg-white/10 border border-white/30 text-white">
                    <BookOpen className="w-3 h-3 mr-1" />
                    Class {currentUser.class} - {theme?.name}
                  </Badge>
                  <Badge variant="outline" className="bg-white/10 border border-white/30 text-white">
                    <School className="w-3 h-3 mr-1" />
                    {currentUser.school}
                  </Badge>
                </div>
              </div>
              <div className="text-4xl">{theme?.icon}</div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="videos" className="space-y-6 text-white">
          <TabsList className="grid w-full grid-cols-2 max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-lg shadow">
  <TabsTrigger
    value="videos"
    className="flex items-center gap-2 text-white/90 data-[state=active]:bg-white/20 rounded-lg transition-all"
  >
    <Video className="w-4 h-4" />
    Video Lessons ({videos.length})
  </TabsTrigger>

  <TabsTrigger
    value="notifications"
    className="flex items-center gap-2 text-white/90 data-[state=active]:bg-white/20 rounded-lg transition-all"
  >
    <Bell className="w-4 h-4" />
    Notifications ({notifications.length})
  </TabsTrigger>
</TabsList>


          <TabsContent value="videos">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                {videos.map((video) => (
                  <Card
                    key={video.id}
                    className={`bg-white/10 border border-white/20 cursor-pointer hover:shadow-xl ${
                      selectedVideo?.id === video.id ? "ring-2 ring-blue-400" : ""
                    }`}
                    onClick={() => setSelectedVideo(video)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <Play className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">{video.title}</h4>
                          <p className="text-sm text-white/70 mt-1">{video.description}</p>
                          <div className="flex items-center gap-2 mt-2 text-white/50">
                            <Clock className="w-3 h-3" />
                            <span className="text-xs">{video.duration || "Not specified"}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div>
                {selectedVideo ? (
                  <VideoPlayer video={selectedVideo} />
                ) : (
                  <Card className="bg-white/10 border border-white/20 text-center p-8">
                    <p className="text-white/70">Select a video to start learning!</p>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            {notifications.length === 0 ? (
              <Card className="bg-white/10 border border-white/20 p-6 text-center text-white/70">
                No notifications yet.
              </Card>
            ) : (
              notifications.map((notification) => (
                <Card key={notification.id} className="bg-white/10 border border-white/20 p-4">
                  <CardContent>
                    <h4 className="text-white font-semibold">{notification.title}</h4>
                    <p className="text-white/70">{notification.message}</p>
                    <p className="text-xs text-white/50 mt-2">
                      {new Date(notification.created_at).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
