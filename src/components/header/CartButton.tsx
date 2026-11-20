import { ShoppingCart } from "lucide-react";
import useCartStore from "@/store/useCartStore";

/** Cart icon as a 3D outline square with a 3D primary count badge. */
const CartButton = () => {
  const count = useCartStore((state) => state.cart.length);

  return (
    <span className="btn-3d btn-3d-outline relative mr-1 grid size-9 place-items-center rounded-md text-foreground">
      <ShoppingCart strokeWidth={2.25} className="size-5" aria-hidden="true" />
      <span className="btn-3d-primary absolute -right-2.5 -top-2.5 grid h-5 min-w-5 place-items-center rounded-full border border-transparent px-1 font-sans text-xs font-bold [background-clip:padding-box,border-box] [background-origin:border-box]">
        {count}
      </span>
      <span className="sr-only">{count} items in cart</span>
    </span>
  );
};

export default CartButton;
