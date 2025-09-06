import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-red-500 rounded-full"></div>
            </div>
            <CardTitle className="text-2xl text-white">Page Not Found</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-400">The page you're looking for doesn't exist.</p>
            <Link href="/">
              <Button className="bg-green-600 hover:bg-green-700 text-white">Return Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
