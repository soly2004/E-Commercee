

import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Exclusive",
      credentials: {
        email: { label: "User Email", placeholder: "example@domain.com", type: "email" },
        password: { label: "User password", placeholder: "*******", type: "password" }
      },
      async authorize(credentials: Record<string, string> | undefined, _req) {
        // call api signin
        // credentials => values from form
        // success => User data (obj)
        // error => false / null

         try {
            const resp = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signin', {
              method: 'POST',
              body: JSON.stringify({
                email:credentials?.email,
                password:credentials?.password
              }),
              headers: { 'Content-Type': 'application/json' }
            })
            const data = await resp.json()
           
           console.log('authorize',data)


            return {
                email:data.user.email,
                name:data.user.name,
                id:''
            }
          } catch (error) {
           throw new Error((error as Error).message) 
          }
        
      }
    ,
      
    })
  ],
  pages:{
    signIn:'/login'
  }
}