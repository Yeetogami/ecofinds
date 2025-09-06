import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-full"></div>
            </div>
            <CardTitle className="text-2xl text-white">Thank you for signing up!</CardTitle>
            <CardDescription className="text-gray-400">Check your email to confirm your account</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-gray-300 mb-4">
              You've successfully signed up for EcoFinds. Please check your email to confirm your account before signing
              in.
            </p>
            <Link href="/auth/login" className="text-green-400 hover:text-green-300 underline">
              Return to Login
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
