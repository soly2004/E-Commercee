// "use client"
// import * as React from "react"
// import Link from "next/link"
// import {
//   NavigationMenu,
//   NavigationMenuContent,
//   NavigationMenuItem,
//   NavigationMenuLink,
//   NavigationMenuList,
//   NavigationMenuTrigger,
//   navigationMenuTriggerStyle,
// } from "@/components/ui/navigation-menu"
// import { Headphones, Heart, Search, ShoppingCart, User } from "lucide-react"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"


// export default function Navbar() {
//   return (
//     <div className="container mx-auto">
//       <div className="nav flex items-center justify-around">
       
//       <div className="flex bg-white px-4 rounded-lg w-50 justify-center items-center my-4 gap-2">
//           <ShoppingCart className='text-green-600 w-10 h-10 '/> 
//          <h1 className=' w-50 font-bold text-3xl  text-gray-800  '>
//             FreshCart</h1>
//            </div>


//   <div className="relative flex items-center w-80 max-w-md ml-4 group mr-2">
//   <Input
//     type="search"
//     placeholder="Search for products, brands..."
//     className="w-full h-11 pl-4 pr-12 rounded-full border-green-200 focus-visible:ring-green-500 focus-visible:border-green-500 bg-white"
//   />
//   <div className="absolute right-1 top-1 bottom-1 flex items-center justify-center aspect-square bg-green-600 rounded-full cursor-pointer hover:bg-green-700 transition-colors">
//     <Search className="h-5 w-5 text-white" />
//   </div>
// </div>

//     <NavigationMenu>
//       <NavigationMenuList>
//         <NavigationMenuItem>
//           <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
//             <Link href="/docs" className="text-xl hover:text-green-700 hover:bg-transparent mx-2 text-gray-700">Home</Link>
//           </NavigationMenuLink>
//         </NavigationMenuItem>
//         <NavigationMenuItem>
//           <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
//             <Link href="/docs" className="text-xl font-bold hover:text-green-700 hover:bg-transparent text-gray-700">Shop</Link>
//           </NavigationMenuLink>
//         </NavigationMenuItem>
//         <NavigationMenuItem>
//           <NavigationMenuTrigger className="text-xl font-bold hover:text-green-700 hover:bg-transparent text-gray-700">Categories</NavigationMenuTrigger>
//           <NavigationMenuContent>
//             <ul className="w-40 ">
//               <ListItem href="/docs" title="All Categories" className="hover:bg-green-50">
                
//               </ListItem>
//               <ListItem href="/docs/installation" title="Electronics">
                
//               </ListItem>
//               <ListItem href="/docs/primitives/typography" title="Women's Fashion">
                
//               </ListItem>
//               <ListItem href="/docs/primitives/typography" title="Mens's Fashion">
              
//               </ListItem>
//               <ListItem href="/docs/primitives/typography" title="Beauty & Health">
                
//               </ListItem>
//             </ul>
//           </NavigationMenuContent>
//         </NavigationMenuItem>
        
//         <NavigationMenuItem className="">
//           <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
//             <Link href="/docs" className="text-xl font-bold hover:text-green-700 hover:bg-transparent text-gray-700">Brands</Link>
//           </NavigationMenuLink>
//         </NavigationMenuItem>
        
//       </NavigationMenuList>
//     </NavigationMenu>


   
//    <div className="flex items-center gap-6 ml-auto">
//   <div className="hidden lg:flex items-center gap-2">
//     <div className="bg-green-50 p-2 rounded-full">
//       <Headphones className="h-5 w-5 text-green-600" />
//     </div>
//     <div className="flex flex-col leading-tight">
//       <span className="text-xs text-gray-500">Support</span>
//       <span className="text-sm font-bold text-gray-800 whitespace-nowrap">24/7 Help</span>
//     </div>
//   </div>

  
//   <div className="flex items-center gap-4">
//     <Heart className="h-6 w-6 text-gray-600 cursor-pointer hover:text-green-600 transition-colors" />
//     <div className="relative cursor-pointer group">
//       <ShoppingCart className="h-6 w-6 text-gray-600 group-hover:text-green-600 transition-colors" />
//       <span className="absolute -top-2 -right-2 bg-green-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
//         1
//       </span>
//     </div>
//   </div>

//   <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-5 gap-2 font-bold">
//     <User className="h-5 w-5" />
//     <Link href='/login'>  Sign In</Link> 
//   </Button>
// </div>

//   </div>
//     </div>
//   )
// }


// function ListItem({
//   title,
//   children,
//   className,
//   href,
//   ...props
// }: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
//   return (
//     <li {...props}>
//       <NavigationMenuLink asChild>
//         <Link href={href} className={` ${className} block p-2  group`}>
//           <div className="flex flex-col gap-1 text-sm ">
//             <div className="leading-none font-medium text-gray-600 text-xl  group-hover:text-green-700 group-hover:bg-green-50">{title}</div>
//             <div className="line-clamp-2 text-muted-foreground">{children}</div>
//           </div>
//         </Link>
//       </NavigationMenuLink>
//     </li>
//   )
// }
"use client"
import * as React from "react"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Headphones, Heart, Search, ShoppingCart, User } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <div className="container mx-auto">
      <div className="nav flex items-center justify-around">

        <div className="flex bg-white px-4 rounded-lg w-50 justify-center items-center my-4 gap-2">
          <ShoppingCart className='text-green-600 w-10 h-10' />
          <Link href="/">
            <h1 className='w-50 font-bold text-3xl text-gray-800'>FreshCart</h1>
          </Link>
        </div>

        <div className="relative flex items-center w-80 max-w-md ml-4 group mr-2">
          <Input
            type="search"
            placeholder="Search for products, brands..."
            className="w-full h-11 pl-4 pr-12 rounded-full border-green-200 focus-visible:ring-green-500 focus-visible:border-green-500 bg-white"
          />
          <div className="absolute right-1 top-1 bottom-1 flex items-center justify-center aspect-square bg-green-600 rounded-full cursor-pointer hover:bg-green-700 transition-colors">
            <Search className="h-5 w-5 text-white" />
          </div>
        </div>

        <NavigationMenu>
          <NavigationMenuList>

            {/* Home */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/" className="text-xl hover:text-green-700 hover:bg-transparent mx-2 text-gray-700">
                  Home
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Shop → Products */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/products" className="text-xl font-bold hover:text-green-700 hover:bg-transparent text-gray-700">
                  Shop
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Categories dropdown */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-xl font-bold hover:text-green-700 hover:bg-transparent text-gray-700">
                Categories
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="w-40">
                  <ListItem href="/categories" title="All Categories" className="hover:bg-green-50" />
                  <ListItem href="/categories" title="Electronics" />
                  <ListItem href="/categories" title="Women's Fashion" />
                  <ListItem href="/categories" title="Men's Fashion" />
                  <ListItem href="/categories" title="Beauty & Health" />
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Brands */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/brands" className="text-xl font-bold hover:text-green-700 hover:bg-transparent text-gray-700">
                  Brands
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-6 ml-auto">
          <div className="hidden lg:flex items-center gap-2">
            <div className="bg-green-50 p-2 rounded-full">
              <Headphones className="h-5 w-5 text-green-600" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xs text-gray-500">Support</span>
              <span className="text-sm font-bold text-gray-800 whitespace-nowrap">24/7 Help</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Wishlist */}
            <Link href="/wishlist">
              <Heart className="h-6 w-6 text-gray-600 cursor-pointer hover:text-green-600 transition-colors" />
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative cursor-pointer group">
              <ShoppingCart className="h-6 w-6 text-gray-600 group-hover:text-green-600 transition-colors" />
              <span className="absolute -top-2 -right-2 bg-green-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                1
              </span>
            </Link>
          </div>

          {/* Sign In / Sign Out */}
          {session ? (
            <Button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="bg-red-500 hover:bg-red-600 text-white rounded-full px-6 py-5 gap-2 font-bold"
            >
              <User className="h-5 w-5" />
              Sign Out
            </Button>
          ) : (
            <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-5 gap-2 font-bold">
              <User className="h-5 w-5" />
              <Link href="/login">Sign In</Link>
            </Button>
          )}
        </div>

      </div>
    </div>
  )
}

function ListItem({
  title,
  children,
  className,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href} className={`${className} block p-2 group`}>
          <div className="flex flex-col gap-1 text-sm">
            <div className="leading-none font-medium text-gray-600 text-xl group-hover:text-green-700 group-hover:bg-green-50">
              {title}
            </div>
            <div className="line-clamp-2 text-muted-foreground">{children}</div>
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}