import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-red-500 rounded-full"></div>
            </div>
            <CardTitle className="text-2xl text-white">Authentication Error</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            {params?.error ? (
              <p className="text-sm text-red-400 mb-4">Error: {params.error}</p>
            ) : (
              <p className="text-sm text-red-400 mb-4">An authentication error occurred.</p>
            )}
            <Link href="/auth/login" className="text-green-400 hover:text-green-300 underline">
              Return to Login
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
