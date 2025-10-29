"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [showLogo, setShowLogo] = useState(false)

  useEffect(() => {
    const logoTimer = setTimeout(() => {
      setShowLogo(true)
    }, 300)

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 200)

    return () => {
      clearTimeout(logoTimer)
      clearInterval(progressTimer)
    }
  }, [onComplete])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white relative overflow-hidden">

      {/* Particles */}
      <div className="particles-bg absolute inset-0 z-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="particle bg-white/10 backdrop-blur-md animate-float" />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Logo */}
        {showLogo && (
          <div className="mb-6 animate-glow">
            <Image
              src="/images/clabs-logo.png"
              alt="C Labs Logo"
              width={180}
              height={180}
              className="object-contain"
            />
          </div>
        )}

        {/* Text */}
        <div className="text-3xl font-bold text-white animate-bounce-in mb-4">C-LABS Learning</div>

        {/* Progress Bar */}
        <div className="w-80 h-2 bg-white/20 rounded-full mt-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-500 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage */}
        <div className="text-white/80 mt-3 text-lg font-medium">
          Loading... {Math.round(progress)}%
        </div>

        {/* Bouncing Dots */}
        <div className="flex space-x-2 mt-4">
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
        </div>
      </div>
    </div>
  )
}
