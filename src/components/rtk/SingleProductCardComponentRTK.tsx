'use client'

import { useGetSingleProductByIdQuery } from "@/redux/services/products"

type ProductIdType = {
  id: number;
}

export default function SingleProductCardComponentRTK({ id }: ProductIdType) {

  const { data, isLoading, isError } = useGetSingleProductByIdQuery(id);

  return (
    <div>
      ProductID: {id} <br />
      Product Title: {data?.title}
    </div>
  )
}
