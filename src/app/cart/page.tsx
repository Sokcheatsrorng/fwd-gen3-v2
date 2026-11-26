import ProductCartComponent from "@/components/cart/ProductCartComponent";
import ProductCartListComponent from "@/components/cart/ProductCartListComponent";

export default function CartPage() {

  return (
    <div className="flex gap-3 mx-auto">
      
      {/* display all product which include with dispatch addToCartAction */}
      <ProductCartComponent/>

      {/* display the update state from store */}
      <ProductCartListComponent />
    </div>
  )
}
