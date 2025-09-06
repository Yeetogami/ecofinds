"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"

interface SearchAndFilterProps {
  currentSearch?: string
  currentCategory?: string
}

const categories = [
  { value: "all", label: "All Categories" },
  { value: "Electronics", label: "Electronics" },
  { value: "Clothing", label: "Clothing" },
  { value: "Home & Garden", label: "Home & Garden" },
  { value: "Books", label: "Books" },
  { value: "Sports", label: "Sports" },
  { value: "Toys", label: "Toys" },
  { value: "Furniture", label: "Furniture" },
  { value: "Automotive", label: "Automotive" },
  { value: "Other", label: "Other" },
]

export function SearchAndFilter({ currentSearch = "", currentCategory = "all" }: SearchAndFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(currentSearch)
  const [category, setCategory] = useState(currentCategory)

  useEffect(() => {
    setSearch(currentSearch)
    setCategory(currentCategory || "all")
  }, [currentSearch, currentCategory])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    updateURL()
  }

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory)
    updateURL(newCategory)
  }

  const updateURL = (newCategory?: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (search.trim()) {
      params.set("search", search.trim())
    } else {
      params.delete("search")
    }

    const categoryValue = newCategory || category
    if (categoryValue && categoryValue !== "all") {
      params.set("category", categoryValue)
    } else {
      params.delete("category")
    }

    router.push(`/?${params.toString()}`)
  }

  const clearFilters = () => {
    setSearch("")
    setCategory("all")
    router.push("/")
  }

  return (
    <div className="mb-8 space-y-4">
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
        <div className="flex gap-2">
          <Input
            placeholder="Search ...."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-500 h-12 text-lg"
          />
          <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-6">
            Search
          </Button>
        </div>
      </form>

      {/* Filter Options */}
      <div className="flex flex-wrap gap-3 items-center">
        <Select value={category} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-48 bg-gray-800 border-gray-700 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            {categories.map((cat) => (
              <SelectItem key={cat.value} value={cat.value} className="text-white hover:bg-gray-700">
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
          Sort
        </Button>

        <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
          Filter
        </Button>

        {(search || (category && category !== "all")) && (
          <Button
            variant="outline"
            onClick={clearFilters}
            className="border-red-700 text-red-400 hover:bg-red-900/20 bg-transparent"
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Active Filters Display */}
      {(search || (category && category !== "all")) && (
        <div className="flex flex-wrap gap-2">
          {search && <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full">Search: "{search}"</span>}
          {category && category !== "all" && (
            <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
              Category: {categories.find((c) => c.value === category)?.label}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
