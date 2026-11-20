import { IMAGES } from "@/constants/images";
import { Product } from "@/lib/productTypes";

const PRICES = { leftCurrent: "$452.00 USD", leftOriginal: "$520.00 USD", rightCurrent: "", rightOriginal: "" };

/** Stand-in product for skeletons: real components render it under phantom-ui, which shimmers over the shapes. */
export const PLACEHOLDER_PRODUCT: Product = {
  key: "placeholder-0",
  id: 0,
  imgPath: IMAGES.products.placeholder,
  brand: "Make",
  modelName: "A turbocharger model name",
  subTitle: "Engine and fitment details",
  leftPartNumber: "00000000000",
  prices: { usd: PRICES, cad: PRICES },
  description: "A short description of the part, its fitment and what the rebuild covers, two lines or so.",
  category: "Model",
  year: "2010-2016",
  tag: "",
};

/** `count` placeholder products with distinct ids, for skeleton grids. */
export const placeholderProducts = (count: number): Product[] =>
  Array.from({ length: count }, (_, index) => ({ ...PLACEHOLDER_PRODUCT, id: index, key: `placeholder-${index}` }));
