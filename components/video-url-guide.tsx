"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Info } from "lucide-react"

export function VideoUrlGuide() {
  return (
    <Card className="border-l-4 border-l-blue-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <Info className="w-4 h-4" />
          Video URL Guide
        </CardTitle>
        <CardDescription>How to get the correct embed URLs for your videos</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="font-medium">YouTube Videos</h4>
              <p className="text-sm text-gray-600 mb-2">
                Use the embed URL format:{" "}
                <code className="bg-gray-100 px-1 rounded">https://www.youtube.com/embed/VIDEO_ID</code>
              </p>
              <div className="text-xs text-gray-500">
                <p>1. Go to your YouTube video</p>
                <p>2. Click "Share" → "Embed"</p>
                <p>3. Copy the URL from the iframe src</p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="font-medium">Vimeo Videos</h4>
              <p className="text-sm text-gray-600 mb-2">
                Use: <code className="bg-gray-100 px-1 rounded">https://player.vimeo.com/video/VIDEO_ID</code>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="font-medium">Google Drive Videos</h4>
              <p className="text-sm text-gray-600 mb-2">
                Use: <code className="bg-gray-100 px-1 rounded">https://drive.google.com/file/d/FILE_ID/preview</code>
              </p>
              <div className="text-xs text-gray-500">
                <p>Make sure the file is set to "Anyone with the link can view"</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">Supported Formats</Badge>
          </div>
          <div className="text-xs text-gray-600 space-y-1">
            <p>• YouTube (most educational content)</p>
            <p>• Vimeo (high-quality videos)</p>
            <p>• Google Drive (private/school videos)</p>
            <p>• Direct MP4 links (self-hosted)</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
