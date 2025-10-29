"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Database, Wifi, WifiOff, AlertCircle } from "lucide-react"
import { supabase } from "@/lib/supabase"

export function DatabaseStatus() {
  const [status, setStatus] = useState<{
    connected: boolean
    mode: "database" | "mock"
    error?: string
    envVars: {
      url: boolean
      key: boolean
    }
  }>({
    connected: false,
    mode: "mock",
    envVars: {
      url: false,
      key: false,
    },
  })

  useEffect(() => {
    const checkConnection = async () => {
      // Check environment variables
      const hasUrl =
        !!process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== "your_supabase_project_url"
      const hasKey =
        !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "your_supabase_anon_key"

      setStatus((prev) => ({
        ...prev,
        envVars: {
          url: hasUrl,
          key: hasKey,
        },
      }))

      if (!hasUrl || !hasKey) {
        setStatus((prev) => ({
          ...prev,
          connected: false,
          mode: "mock",
          error: "Environment variables not configured",
        }))
        return
      }

      if (!supabase) {
        setStatus((prev) => ({
          ...prev,
          connected: false,
          mode: "mock",
          error: "Supabase client not initialized",
        }))
        return
      }

      try {
        // Test database connection
        const { data, error } = await supabase.from("students").select("count").limit(1)

        if (error) {
          setStatus((prev) => ({
            ...prev,
            connected: false,
            mode: "mock",
            error: `Database error: ${error.message}`,
          }))
        } else {
          setStatus((prev) => ({
            ...prev,
            connected: true,
            mode: "database",
            error: undefined,
          }))
        }
      } catch (err) {
        setStatus((prev) => ({
          ...prev,
          connected: false,
          mode: "mock",
          error: `Connection failed: ${err instanceof Error ? err.message : "Unknown error"}`,
        }))
      }
    }

    checkConnection()
  }, [])

  return (
    <Card className="mb-4 border-l-4 border-l-blue-500">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-sm">
          <Database className="w-4 h-4" />
          Database Connection Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2">
          {status.connected ? (
            <Wifi className="w-4 h-4 text-green-600" />
          ) : (
            <WifiOff className="w-4 h-4 text-red-600" />
          )}
          <Badge variant={status.connected ? "default" : "destructive"}>
            {status.mode === "database" ? "Database Connected" : "Mock Mode"}
          </Badge>
        </div>

        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-medium">Environment Variables:</span>
          </div>
          <div className="ml-4 space-y-1">
            <div className="flex items-center gap-2">
              {status.envVars.url ? (
                <div className="w-2 h-2 bg-green-500 rounded-full" />
              ) : (
                <div className="w-2 h-2 bg-red-500 rounded-full" />
              )}
              <span>NEXT_PUBLIC_SUPABASE_URL</span>
            </div>
            <div className="flex items-center gap-2">
              {status.envVars.key ? (
                <div className="w-2 h-2 bg-green-500 rounded-full" />
              ) : (
                <div className="w-2 h-2 bg-red-500 rounded-full" />
              )}
              <span>NEXT_PUBLIC_SUPABASE_ANON_KEY</span>
            </div>
          </div>
        </div>

        {status.error && (
          <div className="flex items-start gap-2 p-2 bg-red-50 rounded text-xs text-red-700">
            <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
            <span>{status.error}</span>
          </div>
        )}

        {!status.connected && (
          <div className="p-2 bg-blue-50 rounded text-xs text-blue-700">
            <p className="font-medium mb-1">Running in Mock Mode</p>
            <p>The app is using sample data. To enable database mode:</p>
            <ol className="list-decimal list-inside mt-1 space-y-1">
              <li>Set up Supabase project</li>
              <li>Configure environment variables in Vercel</li>
              <li>Redeploy the application</li>
            </ol>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
