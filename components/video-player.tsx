"use client"

import { useState, useEffect, useRef } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  AlertCircle,
  ExternalLink,
  RefreshCw,
  X,
} from "lucide-react"

interface VideoPlayerProps {
  video: {
    id: number
    title: string
    description?: string
    url: string
    duration?: string
  }
}

export function VideoPlayer({ video }: VideoPlayerProps) {
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showModal, setShowModal] = useState(true)
  const modalRef = useRef<HTMLDivElement | null>(null)

  const handleIframeLoad = async () => {
    setIsLoading(false)
    setHasError(false)

    // Try fullscreen and orientation lock
    if (modalRef.current && modalRef.current.requestFullscreen) {
      try {
        await modalRef.current.requestFullscreen()
        if (screen.orientation && screen.orientation.lock) {
          await screen.orientation.lock("landscape")
        }
      } catch (err) {
        console.warn("Fullscreen or orientation lock failed:", err)
      }
    }
  }

  const handleIframeError = () => {
    setIsLoading(false)
    setHasError(true)
  }

  const openInNewTab = () => {
    const watchUrl = video.url.replace("/embed/", "/watch?v=")
    window.open(watchUrl, "_blank")
  }

  const retry = () => {
    setHasError(false)
    setIsLoading(true)
  }

  return (
    <>
      {showModal && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-2 sm:p-4"
        >
          <div className="relative w-full h-full sm:max-w-4xl sm:h-[90vh] bg-white rounded-lg shadow-xl overflow-hidden">
            {/* Close Button */}
            <button
              onClick={() => {
                setShowModal(false)
                if (document.fullscreenElement) {
                  document.exitFullscreen().catch(() => {})
                }
              }}
              className="absolute top-3 right-3 z-10 bg-black bg-opacity-50 text-white rounded-full p-1 hover:bg-opacity-80"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="p-4 border-b">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                  {video.title}
                </h2>
                {video.description && (
                  <p className="text-sm text-gray-600">
                    {video.description}
                  </p>
                )}
                <p className="text-xs text-gray-400 sm:hidden mt-1">
                  Tip: Rotate your phone to landscape ↔️ for best view
                </p>
              </div>

              {/* Video */}
              <div className="flex-1 relative">
                {hasError ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-8">
                    <AlertCircle className="w-16 h-16 text-red-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Video Unavailable
                    </h3>
                    <p className="text-gray-600 mb-4">
                      This video cannot be embedded. It might be restricted or the URL is invalid.
                    </p>
                    <div className="flex gap-2 flex-wrap justify-center">
                      <Button variant="outline" onClick={retry}>
                        <RefreshCw className="w-4 h-4 mr-1" />
                        Retry
                      </Button>
                      <Button onClick={openInNewTab}>
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Watch on YouTube
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    {isLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
                        <div className="animate-spin h-8 w-8 border-b-2 border-blue-600 rounded-full"></div>
                      </div>
                    )}
                    <iframe
                      src={video.url}
                      title={video.title}
                      className="w-full h-full"
                      allowFullScreen
                      onLoad={handleIframeLoad}
                      onError={handleIframeError}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  </>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t text-sm text-gray-600 flex justify-between items-center">
                <span>Duration: {video.duration || "Not specified"}</span>
                <Button variant="ghost" size="sm" onClick={openInNewTab}>
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Open in YouTube
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
