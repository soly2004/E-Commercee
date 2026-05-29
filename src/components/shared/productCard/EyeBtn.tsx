"use client"
import { Eye } from "lucide-react"
import { useRouter } from "next/navigation"

export default function EyeBtn({ productId }: { productId: string }) {
  const router = useRouter()

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        router.push(`/products/${productId}`)
      }}
      className="bg-white p-2 rounded-full border border-gray-100 shadow-sm hover:bg-emerald-500 hover:text-white transition-colors text-gray-500 hover:shadow-md"
    >
      <Eye size={18} />
    </button>
  )
}