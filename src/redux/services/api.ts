

// split code by create central of api slice 
import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

import { RootState } from "../store";

const baseQuery = fetchBaseQuery({
   baseUrl: process.env.NEXT_PUBLIC_DUMMY_BASE_URL,
   prepareHeaders: (headers, {getState})=> {
    // authentication and authorization logic
    const accessToken = (getState() as RootState).auth.token;
    if(accessToken){
      headers.set('authorization', `bearer ${accessToken}`)
    }
    return headers;
   }
})

export const ecommerceApi = createApi({
  reducerPath: 'ecommerceApi',
  baseQuery,
  endpoints: () => ({})
})