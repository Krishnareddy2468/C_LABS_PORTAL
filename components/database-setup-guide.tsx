"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Database, CheckCircle2, Copy } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

interface DatabaseSetupGuideProps {
  showSchoolsError?: boolean
}

export function DatabaseSetupGuide({ showSchoolsError = false }: DatabaseSetupGuideProps) {
  const [copied, setCopied] = useState(false)

  const sqlScript = `-- Run this script in your Supabase SQL Editor
-- Go to: https://supabase.com/dashboard/project/[your-project]/sql

-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) UNIQUE NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  address TEXT,
  contact_email VARCHAR(255),
  contact_phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);

-- Insert the schools
INSERT INTO schools (name, code) 
SELECT * FROM (VALUES 
  ('Vedham Tapovan', 'VT'),
  ('Vedham School of Excellence', 'VSE'),
  ('Rabindra High School', 'RHS'),
  ('Vaagdevi Vidyanikethan', 'VV'),
  ('Sri Prathibha High School', 'SPHS'),
  ('St Xavier''s High School', 'SXHS'),
  ('Vasavi World School', 'VWS')
) AS v(name, code)
WHERE NOT EXISTS (SELECT 1 FROM schools WHERE schools.name = v.name);

-- Enable Row Level Security
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;

-- Create policy for public access
DROP POLICY IF EXISTS "Allow all operations on schools" ON schools;
CREATE POLICY "Allow all operations on schools" ON schools FOR ALL USING (true);`

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(sqlScript)
      setCopied(true)
      toast.success("SQL script copied to clipboard!")
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error("Failed to copy to clipboard")
    }
  }

  if (!showSchoolsError) return null

  return (
    <Card className="border-l-4 border-l-orange-500 mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-orange-700">
          <AlertTriangle className="w-5 h-5" />
          Database Setup Required
        </CardTitle>
        <CardDescription>
          The schools table is missing from your database. Please run the setup script to enable the school dropdown.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            <Database className="w-3 h-3 mr-1" />
            Schools Table Missing
          </Badge>
        </div>

        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Quick Setup Steps:</h4>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
            <li>Go to your Supabase Dashboard</li>
            <li>Navigate to SQL Editor</li>
            <li>Copy and run the script below</li>
            <li>Refresh this page</li>
          </ol>
        </div>

        <div className="relative">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-xs overflow-x-auto max-h-64">
            <code>{sqlScript}</code>
          </pre>
          <Button
            variant="outline"
            size="sm"
            onClick={copyToClipboard}
            className="absolute top-2 right-2 bg-gray-800 border-gray-600 hover:bg-gray-700"
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 mr-1" />
                Copy
              </>
            )}
          </Button>
        </div>

        <div className="text-xs text-gray-500">
          <p>
            <strong>Note:</strong> The app will continue to work with mock school data until the database is set up.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
