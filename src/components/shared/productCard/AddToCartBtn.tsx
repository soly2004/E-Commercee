"use client"
import { Plus } from "lucide-react"
import { useSession } from "next-auth/react"
import { useState } from "react"
import { addProductToCart } from "@/services/cart.service"

export default function AddToCartBtn({ productId }: { productId: string }) {
  const { data: session } = useSession()
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    const token = (session?.user as any)?.token
    if (!token) return
    setLoading(true)
    await addProductToCart(productId, token)
    setLoading(false)
    setDone(true)
    setTimeout(() => setDone(false), 2000)
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`absolute right-5 bottom-5 rounded-full text-white font-bold p-2 flex items-center justify-center transition-all ${
        done ? "bg-green-800" : "bg-green-600 hover:bg-emerald-700 hover:scale-110"
      }`}
    >
      {loading ? (
        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : done ? (
        <span className="text-xl font-bold px-1">✓</span>
      ) : (
        <Plus className="text-xl font-bold" />
      )}
    </button>
  )
}