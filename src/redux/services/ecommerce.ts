

import { createApi ,fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export const ecommerceApi = createApi({
  reducerPath: 'ecommerceApi',
  baseQuery: fetchBaseQuery({baseUrl: 'https://dummyjson.com'}),
  endpoints: (builder) => ({
    // get,post,put,delete
    // get all products 
    getAllProducts: builder.query<[],
    {limit:number,skip:number }>(
     {
       query: ({limit, skip}) => ({
        url: `/products?limit=${limit}&skip=${skip}`
       })
     } 
    ),
    // get single product by id
    getSingleProductById: builder.query({
      query: (id) => ({
       url: `/products/${id}`
      })
    }),
    // add new product
    addNewProduct: builder.mutation<undefined, {title: string}>({
      query: ({title}) => ({
        url: `/products/add`,
        method: 'POST',
        // headers: {
        //   'Content-Type': 'application/json',
        //   // 'Authorization': `bearer token`
        // },
        body: title
      })
    }),
    // update exisiting product by id
    updateExisitingProductById: builder.mutation<undefined,{id:number, title:string}>({
      query: ({id, title}) => ({
        url: `/products/${id}`,
        method: 'PUT',
        // headers: {
        //   'Content-Type': 'application/json',
        //   // 'Authorization': `bearer token`
        // },
        body: title
      })
    }),
    // delete exisiting product by id
    deleteExisitingProductById: builder.mutation<undefined,{id:number}>({
      query: ({id}) => ({
        url: `/products/${id}`,
        method: 'DELETE',
        // headers: {
        //   'Content-Type': 'application/json',
        //   // 'Authorization': `bearer token`
        // }
      })
    })

  })
})

export const {
  useGetAllProductsQuery,
  useGetSingleProductByIdQuery,
  useAddNewProductMutation,
  useUpdateExisitingProductByIdMutation,
  useDeleteExisitingProductByIdMutation
}= ecommerceApi;