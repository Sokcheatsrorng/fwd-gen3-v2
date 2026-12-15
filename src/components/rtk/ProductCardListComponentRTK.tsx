
"use client"

import { CartInfer } from "@/lib/cart/cart-type";
import { useAddNewProductMutation, useDeleteExisitingProductByIdMutation, useGetAllProductsQuery, useUpdateExisitingProductByIdMutation } from "@/redux/services/products"


// import { useAppSelector } from "@/redux/hooks"

export default function ProductCartListComponentRTK() {

  // const cart = useAppSelector(state => state.cart);
  // call the generatehook from rtk query
  // data, isloading, error 
  const { data, isLoading, isError } = useGetAllProductsQuery({
    limit: 5,
    skip: 1
  });

  // if(isLoading) return <h1>Loading...</h1>
  // if(isError && !data) return <h1>Error....</h1>

  // console.log(`===> data: `, data?.products)

  // Add New product 
  const [addNewProductRequest, { data: newProduct }] = useAddNewProductMutation();

  const handleAddNewProductRTK = () =>
    addNewProductRequest(
      { title: 'New Iphone Release' });

  // update Exisiting Product By Id
  const [updateExisitingProductRequest, { data: updatedProduct }] = useUpdateExisitingProductByIdMutation();

  const handleUpdateExisitingProductRTK = () =>
    updateExisitingProductRequest({
      id: 1,
      title: 'Release Iphone Updated'
    });


  // delete Exisiting Product By Id
  const [deleteExisitingProductRequest, { data: deletedProduct }] = useDeleteExisitingProductByIdMutation();

  const handleDeleteExisitingProductRTK = () =>
    deleteExisitingProductRequest({
      id: 1
    });
  return (

    <section
      className="container grid grid-cols-2 mx-auto gap-8 items-center">

      {/* get all products */}
      <div>

        {/* item */}
        {
          data?.products.map(({ images, title, quantity, price }: CartInfer) => (
            <div className="flex gap-2 mb-6 items-center">
              <img width={120} height={100} src={images} alt="" />
              <div>
                <h3 className="w-[216px]   text-[#9e8c8c] text-sm font-normal  leading-[21px]">
                  {title}
                </h3>
                <p>
                  <span className="relative justify-start text-[#7f7f7f] text-sm font-normal  leading-[21px]">
                    {quantity} x
                  </span>
                  <span className="relative justify-start text-[#191919] text-sm font-semibold  leading-[16.80px]">
                    {" "}
                    {price}
                  </span>
                </p>
              </div>
              <svg
                width={32}
                height={32}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_629_6652)">
                  <path
                    d="M12 23C18.0748 23 23 18.0748 23 12C23 5.92525 18.0748 1 12 1C5.92525 1 1 5.92525 1 12C1 18.0748 5.92525 23 12 23Z"
                    stroke="#CCCCCC"
                    strokeMiterlimit={10}
                  />
                  <path
                    d="M16 8L8 16"
                    stroke="#666666"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M16 16L8 8"
                    stroke="#666666"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </g>
                <defs>
                  <clipPath id="clip0_629_6652">
                    <rect width={24} height={24} fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          ))
        }
      </div>

      {/*button using mutation (create, update, delete) */}
      <section className="flex gap-5">

        {/* add New Product Button */}
        <button className="border bg-blue-500 text-2xl p-5 text-white"
          onClick={
            handleAddNewProductRTK
          }
        >Add Product</button>

        {/* update exisiting product  */}
        <button className="border bg-yellow-500 text-2xl p-5 text-white"
          onClick={handleUpdateExisitingProductRTK}
        >UpdateProduct</button>

        {/* delete exisiting product  */}
        <button className="border bg-red-500 text-2xl p-5 text-white"
          onClick={handleDeleteExisitingProductRTK}
        >Delete Product</button>

      </section>
    </section>

  )
}
