import {createApi,fetchBaseQuery} from '@reduxjs/toolkit/query/react'
const authApi=createApi({
  reducerPath:'authApi',
  baseQuery:fetchBaseQuery({
    baseUrl:"http://localhost:5000/api/user"
  }),
  endpoints:(builder)=>({
    signup:builder.mutation({
      query:(data)=>{
        return {
          url:'/signup',
          method:'POST',
          body:data
        }
      }
    }),
    login:builder.mutation({
      query:(data)=>{
        return {
          url:'/login',
          method:'POST',
          body:data
        }
      }
    }),
    logout:builder.mutation({
      query:()=>{
        return {  
          url:'/logout',
          method:'GET',
        }
      }   
  })
})
})
export const {useSignupMutation,useLoginMutation,useLogoutMutation}=authApi
export default authApi
