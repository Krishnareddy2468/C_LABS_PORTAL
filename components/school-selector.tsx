"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { School } from "lucide-react"

interface SchoolSelectorProps {
  schools: Array<{
    id: number
    name: string
    code: string
  }>
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
}

export function SchoolSelector({ schools, value, onValueChange, placeholder = "Select school" }: SchoolSelectorProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {schools.map((school) => (
          <SelectItem key={school.id} value={school.name}>
            <div className="flex items-center gap-2">
              <School className="w-4 h-4" />
              <span>{school.name}</span>
              <Badge variant="outline" className="text-xs">
                {school.code}
              </Badge>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
