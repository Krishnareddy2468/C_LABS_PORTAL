"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraduationCap, Shield, Users, Sparkles, Zap, Star } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { authenticateStudent, authenticateAdmin } from "@/lib/auth"
import { supabase } from "@/lib/supabase"
import { LoadingScreen } from "@/components/loading-screen"
import Image from "next/image"

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState("student")
  const [showAdminTab, setShowAdminTab] = useState(false)

  const [studentLogin, setStudentLogin] = useState({ username: "", password: "" })
  const [adminLogin, setAdminLogin] = useState({ username: "", password: "" })
  const [loading, setLoading] = useState(false)
  const [showLoadingScreen, setShowLoadingScreen] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (!showLoadingScreen) {
      setTimeout(() => setIsVisible(true), 100)
    }
  }, [showLoadingScreen])

  const handleLoadingComplete = () => {
    setShowLoadingScreen(false)
  }

  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const result = await authenticateStudent(studentLogin.username, studentLogin.password)
      if (result.success && result.user) {
        localStorage.setItem("currentUser", JSON.stringify(result.user))
        toast.success(`Welcome back, ${result.user.name}! 🎉`)
        router.push("/student/dashboard")
      } else {
        toast.error(result.error || "Invalid username or password")
      }
    } catch (error) {
      toast.error("Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const result = await authenticateAdmin(adminLogin.username, adminLogin.password)
      if (result.success && result.user) {
        localStorage.setItem("currentUser", JSON.stringify(result.user))
        toast.success(`Welcome Administrator! `)
        router.push("/admin/dashboard")
      } else {
        toast.error(result.error || "Invalid admin credentials")
      }
    } catch (error) {
      toast.error("Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (showLoadingScreen) {
    return <LoadingScreen onComplete={handleLoadingComplete} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white relative overflow-hidden">

      {/* Animated Background */}
      <div className="particles-bg">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="particle"></div>
        ))}
      </div>

      {/* Floating Icons */}
      <div className="absolute top-20 left-20 animate-float">
  <Sparkles className="w-8 h-8 text-blue-400/30" />
</div>
<div className="absolute top-40 right-32 animate-float" style={{ animationDelay: "1s" }}>
  <Zap className="w-6 h-6 text-purple-400/30" />
</div>
<div className="absolute bottom-32 left-40 animate-float" style={{ animationDelay: "2s" }}>
  <Star className="w-7 h-7 text-cyan-400/30" />
</div>


      {/* Main Content */}
      <div className={`flex items-center justify-center min-h-screen p-4 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="w-full max-w-md">
          <div className="text-center mb-8 animate-bounce-in">
            <div
              className="logo-container mx-auto mb-4 animate-glow cursor-pointer"
              onClick={() => {
                setShowAdminTab(true)
                setActiveTab("admin")
              }}
            >
              <Image
                  src="/images/clabs-logo.png"
                  alt="C Labs Logo"
                  width={80}
                  height={80}
                  className="logo-image"
                />

            </div>
            <h1 className="text-4xl font-bold text-white mb-2 animate-slide-in-left">C-LABS</h1>
            <p className="text-white/80 text-lg animate-slide-in-right">Learning App</p>
            {!supabase && (
              <p className="text-white/60 text-sm mt-2 animate-fade-in">
                Using sample data. Configure Supabase to enable database mode.
              </p>
            )}
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full animate-slide-in-left">
            <TabsList className="w-full bg-white/10 backdrop-blur-sm border-white/20">
              <TabsTrigger
                value="student"
                className="flex items-center gap-2 data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 transition-all duration-300"
              >
                <GraduationCap className="w-4 h-4" />
                Student
              </TabsTrigger>
              {/* Admin tab only appears after logo click */}
              {showAdminTab && (
                <TabsTrigger
                  value="admin"
                  className="flex items-center gap-2 data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 transition-all duration-300"
                >
                  <Shield className="w-4 h-4" />
                  Admin
                </TabsTrigger>
              )}
            </TabsList>

            {/* Student Login */}
            <TabsContent value="student" className="animate-slide-in-right">
              <Card className="border border-white/20 shadow-xl bg-white/10 backdrop-blur-md transition-all duration-300 hover:shadow-2xl">

                <CardHeader className="text-center pb-4">
                  <CardTitle className="flex items-center justify-center gap-2 text-white">
                    <Users className="w-6 h-6 animate-float" />
                    Student Login
                  </CardTitle>
                  <CardDescription className="text-white/70">Enter your assigned username and password</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleStudentLogin} className="space-y-4">
                    <InputField label="Username" id="student-username" value={studentLogin.username} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStudentLogin({ ...studentLogin, username: e.target.value })} disabled={loading} />
                    <InputField label="Password" id="student-password" type="password" value={studentLogin.password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStudentLogin({ ...studentLogin, password: e.target.value })} disabled={loading} />
                    <SubmitButton loading={loading} label="Login to Dashboard " />
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Admin Login */}
            {showAdminTab && (
              <TabsContent value="admin" className="animate-slide-in-right">
                <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md card-hover">
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="flex items-center justify-center gap-2 text-white">
                      <Shield className="w-6 h-6 animate-float" />
                      Admin Panel
                    </CardTitle>
                    <CardDescription className="text-white/70">Secure access for administrators</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleAdminLogin} className="space-y-4">
                      <InputField label="Admin Username" id="admin-username" value={adminLogin.username} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAdminLogin({ ...adminLogin, username: e.target.value })} disabled={loading} />
                      <InputField label="Admin Password" id="admin-password" type="password" value={adminLogin.password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAdminLogin({ ...adminLogin, password: e.target.value })} disabled={loading} />
                      <SubmitButton loading={loading} label="Access Admin Panel ⚡" />
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            )}
          </Tabs>
        </div>
      </div>
    </div>
  )
}

// Reusable InputField component
function InputField({ label, id, type = "text", value, onChange, disabled }: any) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-white">
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        placeholder={`Enter your ${label.toLowerCase()}`}
        value={value}
        onChange={onChange}
        required
        disabled={disabled}
        className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:bg-white/30 transition-all duration-300"
      />
    </div>
  )
}

// Reusable Button
function SubmitButton({ loading, label }: { loading: boolean; label: string }) {
  return (
    <Button
  type="submit"
  className="w-full bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 text-white font-semibold py-3 hover:scale-105 transition-all duration-300"
  disabled={loading}
>
      {loading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          Logging in...
        </div>
      ) : (
        label
      )}
    </Button>
  )
}
