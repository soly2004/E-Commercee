"use client"
import { Heart } from "lucide-react"
import { useSession } from "next-auth/react"
import { useState } from "react"
import { addProductToWishlist, removeProductFromWishlist } from "@/services/wishlist.service"

export default function WishlistBtn({ productId }: { productId: string }) {
  const { data: session } = useSession()
  const [inWishlist, setInWishlist] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    const token = (session?.user as any)?.token
    if (!token) return
    setLoading(true)
    if (inWishlist) {
      await removeProductFromWishlist(productId, token)
      setInWishlist(false)
    } else {
      await addProductToWishlist(productId, token)
      setInWishlist(true)
    }
    setLoading(false)
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`p-2 rounded-full border shadow-sm transition-colors hover:shadow-md ${
        inWishlist
          ? "bg-red-500 text-white border-red-500"
          : "bg-white text-gray-500 border-gray-100 hover:bg-emerald-500 hover:text-white"
      }`}
    >
      <Heart size={18} className={inWishlist ? "fill-white" : ""} />
    </button>
  )
}