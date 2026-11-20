import React from "react";
import Image from "next/image";
import { Product } from "@/lib/productTypes";
import useCartStore from "@/store/useCartStore"; // Import the cart store
import { Trash2 } from "lucide-react";
import ConfirmationModal from "@/components/shared/ConfirmationModal";
import { useCartActions } from "@/hooks/useCartActions";
import QuantityManagement from "./QuantityManegement"; // Import the QuantityManagement child component
import Link from "next/link";
import { IMAGES } from "@/constants/images";

interface CartItemProps {
  cartItem: { product: Product; part: "left" | "right" }; // Accept item with product and side
  prices: {
    leftCurrent: string;
    leftOriginal: string;
    rightCurrent: string;
    rightOriginal: string;
  };
  sideLabel: string; // Accept sideLabel prop ("Left Part" or "Right Part")
}

const CartItem: React.FC<CartItemProps> = ({ cartItem, prices, sideLabel }) => {
  const { product } = cartItem;
  const { getProductQuantity } = useCartStore();
  const { remove } = useCartActions();


  let partNumber = "";
  let currentPrice = "";
  let originalPrice = "";

  if (sideLabel === "OEM Left Part Number : ") {
    partNumber = product.leftPartNumber ?? "";
    currentPrice = prices.leftCurrent;
    originalPrice = prices.leftOriginal;
  }
  if (sideLabel === "OEM Right Part Number : ") {
    partNumber = product.rightPartNumber ?? "";
    currentPrice = prices.rightCurrent;
    originalPrice = prices.rightOriginal;
  }
  if (sideLabel === "OEM Right Part Number : ") {
    partNumber = product.rightPartNumber ?? "";
    currentPrice = prices.rightCurrent;
    originalPrice = prices.rightOriginal;
  }

  // Get quantity of product in cart
  const quantity = getProductQuantity(product, cartItem.part);

  return (
    <>
      <div className="flex flex-col xl:flex-row items-center justify-between px-4 py-4 border-t border-gray-200 dark:border-neutral-800">
        <div className="relative flex justify-center items-center w-28 xl:w-24 h-24">
          <Image
            src={
              Array.isArray(product.imgPath)
                ? product.imgPath[0]
                : product.imgPath || IMAGES.products.cartPlaceholder
            }
            alt={product.modelName}
            width={1000}
            height={800}
            style={{ objectFit: "cover" }}
            className="rounded"
          />
        </div>
        <div className="flex flex-col justify-center items-center xl:items-start w-full xl:w-8/12 xl:pl-4 mt-4 xl:mt-0">
          {product.brand ? (
            <Link
              href={`/${product.brand.toLowerCase()}-products/${product.id}`}
            >
              <h2 className="text-center xl:text-left text-lg font-semibold text-gray-800 dark:text-gray-200">
                <span className="text-xl text-primary block">
                  {product.brand}{" "}
                </span>{" "}
                {product.modelName}
              </h2>
            </Link>
          ) : (
            <h2 className="text-center xl:text-left text-lg font-semibold text-gray-800 dark:text-gray-200">
              <span className="text-xl text-primary block">
                {product.brand}{" "}
              </span>{" "}
              {product.modelName}
            </h2> // Fallback content if `product.brand` is missing
          )}

          <p className="text-sm text-gray-600 dark:text-gray-400">
            {partNumber ? `${sideLabel} ${partNumber}` : "Part Number : N/A"}
          </p>
          <div className="flex items-center justify-between gap-2 text-lg font-semibold">
            <p className="text-gray-600 dark:text-gray-400">
              {currentPrice || "N/A"}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 line-through">
              {originalPrice || "N/A"}
            </p>
          </div>
        </div>
        <div className="flex flex-col xs:flex-row items-center xl:space-x-4 xl:w-auto mt-4 xl:mt-0 xs:gap-4 xl:gap-0">
          <QuantityManagement
            product={product}
            part={cartItem.part}
            quantity={quantity}
          />
          <ConfirmationModal
            title="Remove this item?"
            description={`${product.modelName} will be removed from your cart. You can add it again from the product page.`}
            confirmLabel="Remove"
            onConfirm={() => void remove(product, cartItem.part)}
            trigger={
              <button
                className="mt-5 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 xs:mt-0"
                aria-label={`Remove ${product.modelName} from cart`}
              >
                <Trash2 className="size-5" />
              </button>
            }
          />
        </div>
      </div>
    </>
  );
};

export default CartItem;
