
// action: addToCart, removeFromCart
// state (items[], totalAmount, totalQuantity)
// reducer (cartSlice)

import { CartInfer } from "@/lib/cart/cart-type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ItemInfer extends CartInfer {
  quantity: number;
  totalPrice: number;
}

type CartItemType ={
  totalAmount: number;
  totalQuantity:number;
  items: ItemInfer[]
}

// initializeState
const initialState:CartItemType ={
   totalAmount: 0,
   totalQuantity: 0,
   items: []
}

export const cartSlice = createSlice({
  name:'cart',
  initialState,
  reducers: {
  //  contain actions 
     addToCart: (state,action: PayloadAction<CartInfer> ) =>   {
          //  logic to process the addToCart Action
          // newItem, exisitingItem
          const newItem = action.payload;
          const existItem = state.items.find(
            (item:CartInfer) => item.id === newItem.id
          ); //true/false

          state.totalQuantity ++;
          state.totalAmount += newItem.price;

          // check if the item is existing so we will increase only totalAmount and totalQuantity
          if(!existItem){
            // add newItem in items in state
              state.items.push({
                id: newItem.id,
                title: newItem.title,
                image: newItem.image,
                price: newItem.price,
                category: newItem.category,
                description: newItem.description,
                quantity: 1,
                totalPrice: newItem.price
              })
          }else{
             existItem.quantity++;
             existItem.totalPrice += state.totalAmount;
          }
     },
     removeFromCart: () => {
       
     }
  }
})
export const {
  addToCart,
  removeFromCart
}= cartSlice.actions;

export default cartSlice.reducer;


