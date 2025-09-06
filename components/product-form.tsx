"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useState, useRef } from "react"
import { Upload, X, ImageIcon } from "lucide-react"

interface ProductFormProps {
  onSubmit: (productData: any) => Promise<void>
  initialData?: any
  isLoading?: boolean
  submitText?: string
}

const categories = [
  "Electronics",
  "Clothing",
  "Home & Garden",
  "Books",
  "Sports",
  "Toys",
  "Furniture",
  "Automotive",
  "Other",
]

const conditions = ["New", "Like New", "Good", "Fair", "Poor"]

export function ProductForm({
  onSubmit,
  initialData,
  isLoading = false,
  submitText = "Add Product",
}: ProductFormProps) {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    price: initialData?.price || "",
    category: initialData?.category || "",
    imageUrl: initialData?.imageUrl || "",
    quantity: initialData?.quantity || "1",
    condition: initialData?.condition || "",
    yearOfManufacture: initialData?.yearOfManufacture || "",
    brand: initialData?.brand || "",
    model: initialData?.model || "",
    dimensionsLength: initialData?.dimensionsLength || "",
    dimensionsWidth: initialData?.dimensionsWidth || "",
    dimensionsHeight: initialData?.dimensionsHeight || "",
    weight: initialData?.weight || "",
    material: initialData?.material || "",
    color: initialData?.color || "",
    originalPackaging: initialData?.originalPackaging || false,
    manualIncluded: initialData?.manualIncluded || false,
    workingConditionDescription: initialData?.workingConditionDescription || "",
  })

  const [uploadMode, setUploadMode] = useState<"url" | "file">("file")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialData?.imageUrl || null)
  const [uploadProgress, setUploadProgress] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    let finalImageUrl = formData.imageUrl

    if (uploadMode === "file" && selectedFile) {
      setUploadProgress(true)
      try {
        const uploadFormData = new FormData()
        uploadFormData.append("file", selectedFile)

        const response = await fetch("/api/upload", {
          method: "POST",
          body: uploadFormData,
        })

        if (!response.ok) {
          const error = await response.json()
          throw new Error(error.error || "Upload failed")
        }

        const { url } = await response.json()
        finalImageUrl = url
      } catch (error) {
        console.error("Upload error:", error)
        alert("Failed to upload image. Please try again.")
        setUploadProgress(false)
        return
      }
      setUploadProgress(false)
    }

    await onSubmit({ ...formData, imageUrl: finalImageUrl })
  }

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
      if (!allowedTypes.includes(file.type)) {
        alert("Invalid file type. Only JPEG, PNG, and WebP are allowed.")
        return
      }

      // Validate file size (5MB max)
      const maxSize = 5 * 1024 * 1024
      if (file.size > maxSize) {
        alert("File too large. Maximum size is 5MB.")
        return
      }

      setSelectedFile(file)

      // Create preview URL
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveFile = () => {
    setSelectedFile(null)
    setPreviewUrl(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleUrlChange = (url: string) => {
    handleChange("imageUrl", url)
    setPreviewUrl(url)
  }

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-white">Add a new Product</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Basic Product Information */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-gray-300">
              Product Title
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="Enter product title"
              required
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="text-gray-300">
              Product Category
            </Label>
            <Select value={formData.category} onValueChange={(value) => handleChange("category", value)}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                {categories.map((category) => (
                  <SelectItem key={category} value={category} className="text-white hover:bg-gray-700">
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-gray-300">
              Product Description
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="It should contains all the required field"
              required
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-500 min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="price" className="text-gray-300">
              Price (₹)
            </Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => handleChange("price", e.target.value)}
              placeholder="0.00"
              required
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-gray-300">
                Quantity
              </Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => handleChange("quantity", e.target.value)}
                placeholder="1"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="condition" className="text-gray-300">
                Condition
              </Label>
              <Select value={formData.condition} onValueChange={(value) => handleChange("condition", value)}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {conditions.map((condition) => (
                    <SelectItem key={condition} value={condition} className="text-white hover:bg-gray-700">
                      {condition}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="yearOfManufacture" className="text-gray-300">
                Year of Manufacture (if applicable)
              </Label>
              <Input
                id="yearOfManufacture"
                type="number"
                min="1900"
                max={new Date().getFullYear()}
                value={formData.yearOfManufacture}
                onChange={(e) => handleChange("yearOfManufacture", e.target.value)}
                placeholder="2020"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand" className="text-gray-300">
                Brand
              </Label>
              <Input
                id="brand"
                value={formData.brand}
                onChange={(e) => handleChange("brand", e.target.value)}
                placeholder="Enter brand name"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="model" className="text-gray-300">
              Model
            </Label>
            <Input
              id="model"
              value={formData.model}
              onChange={(e) => handleChange("model", e.target.value)}
              placeholder="Enter model name/number"
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-gray-300">Dimensions (Length, Width, Height)</Label>
            <div className="grid grid-cols-3 gap-2">
              <Input
                value={formData.dimensionsLength}
                onChange={(e) => handleChange("dimensionsLength", e.target.value)}
                placeholder="Length (cm)"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
              <Input
                value={formData.dimensionsWidth}
                onChange={(e) => handleChange("dimensionsWidth", e.target.value)}
                placeholder="Width (cm)"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
              <Input
                value={formData.dimensionsHeight}
                onChange={(e) => handleChange("dimensionsHeight", e.target.value)}
                placeholder="Height (cm)"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight" className="text-gray-300">
                Weight
              </Label>
              <Input
                id="weight"
                value={formData.weight}
                onChange={(e) => handleChange("weight", e.target.value)}
                placeholder="Weight (kg)"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="material" className="text-gray-300">
                Material
              </Label>
              <Input
                id="material"
                value={formData.material}
                onChange={(e) => handleChange("material", e.target.value)}
                placeholder="Primary material"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="color" className="text-gray-300">
              Color
            </Label>
            <Input
              id="color"
              value={formData.color}
              onChange={(e) => handleChange("color", e.target.value)}
              placeholder="Primary color"
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="originalPackaging"
                checked={formData.originalPackaging}
                onCheckedChange={(checked) => handleChange("originalPackaging", checked as boolean)}
                className="border-gray-700 data-[state=checked]:bg-gray-600"
              />
              <Label htmlFor="originalPackaging" className="text-gray-300">
                Original Packaging Available
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="manualIncluded"
                checked={formData.manualIncluded}
                onCheckedChange={(checked) => handleChange("manualIncluded", checked as boolean)}
                className="border-gray-700 data-[state=checked]:bg-gray-600"
              />
              <Label htmlFor="manualIncluded" className="text-gray-300">
                Manual/Instructions Included
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="workingConditionDescription" className="text-gray-300">
              Working Condition Description
            </Label>
            <Textarea
              id="workingConditionDescription"
              value={formData.workingConditionDescription}
              onChange={(e) => handleChange("workingConditionDescription", e.target.value)}
              placeholder="Describe the working condition and any issues"
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-500 min-h-[80px]"
            />
          </div>

          {/* Image Upload Section - keeping existing implementation */}
          <div className="space-y-2">
            <Label className="text-gray-300">Add product Image</Label>

            <div className="flex gap-2 mb-4">
              <Button
                type="button"
                variant={uploadMode === "file" ? "default" : "outline"}
                size="sm"
                onClick={() => setUploadMode("file")}
                className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload File
              </Button>
              <Button
                type="button"
                variant={uploadMode === "url" ? "default" : "outline"}
                size="sm"
                onClick={() => setUploadMode("url")}
                className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                Image URL
              </Button>
            </div>

            <div className="border-2 border-dashed border-gray-700 rounded-lg p-6">
              {uploadMode === "file" ? (
                <div className="space-y-4">
                  {!selectedFile ? (
                    <div className="text-center">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-2">
                        <Upload className="w-8 h-8 text-gray-500" />
                        <span className="text-gray-300">Click to upload an image</span>
                        <span className="text-gray-500 text-sm">PNG, JPG, WebP up to 5MB</span>
                      </label>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">{selectedFile.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={handleRemoveFile}
                          className="text-gray-400 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      {previewUrl && (
                        <div className="mt-2">
                          <img
                            src={previewUrl || "/placeholder.svg"}
                            alt="Preview"
                            className="w-32 h-32 object-cover rounded-lg border border-gray-700"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <Input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => handleUrlChange(e.target.value)}
                    placeholder="Enter image URL"
                    className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                  />
                  {previewUrl && (
                    <div className="mt-2">
                      <img
                        src={previewUrl || "/placeholder.svg"}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-lg border border-gray-700"
                        onError={() => setPreviewUrl(null)}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="text-sm text-green-400 bg-gray-800 p-3 rounded-lg border border-gray-700">
            Adding the product will make it visible in the My Listings section
          </div>

          <Button
            type="submit"
            className="w-full bg-gray-800 hover:bg-gray-700 text-white border border-gray-700"
            disabled={isLoading || uploadProgress}
          >
            {uploadProgress ? "Uploading..." : isLoading ? "Adding..." : submitText}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
