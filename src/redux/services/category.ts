import { ecommerceApi } from "./api";


export const categoryApi = ecommerceApi.injectEndpoints({

  endpoints: (builder) => ({
    getAllCatgory: builder.query({
      query: () => `/categories`
    }) 
  })
})

export const {
useGetAllCatgoryQuery
}= categoryApi;