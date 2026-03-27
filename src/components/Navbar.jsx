import { Bell, ShoppingCart } from "lucide-react"
import Image from "next/image"
import njz from "@/app/Image/njz01.webp" 

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white px-6 py-3">
      <div className="flex items-center justify-end gap-4">
        <button className="relative p-2 hover:bg-gray-100 rounded-full">
          <Bell size={20} className="text-gray-600" />
        </button>
        <button className="relative p-2 hover:bg-gray-100 rounded-full">
          <ShoppingCart size={20} className="text-gray-600" />
        </button>
        <div className="h-8 w-px bg-gray-200" />
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden">
            <Image
              src={njz}
              alt=""
              width={36}
              height={36}
              className="rounded-full object-cover w-full h-full"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold text-gray-800">Admin User</span>
            <span className="text-xs text-gray-400">KSHRD</span>
          </div>
        </div>

      </div>
    </nav>
  )
}