import { RegisterForm } from "@/components/auth/register-form"
import { GoogleAuthButton } from "@/components/auth/google-auth"
import Link from "next/link"
import { BRAND_NAME } from "@/lib/brand"
import { BrandMark } from "@/components/brand/brand-mark"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50 px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group mb-6">
            <BrandMark size={36} className="rounded-xl transition group-hover:scale-105" />
            <span className="text-[19px] font-[800] tracking-tight">{BRAND_NAME}</span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Create account</h1>
          <p className="text-gray-600 mt-1">Get started with {BRAND_NAME}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-navy/5 p-8 space-y-6">
          <RegisterForm />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">Or continue with</span>
            </div>
          </div>

          <GoogleAuthButton />
        </div>
      </div>
    </div>
  )
}