import { Product } from "@/lib/productTypes";
import { VEHICLE_MAKES } from "./vehicleMakes";
import { PopularProductsData } from "./products-data/PopularProducts";

const UNIVERSAL = "universal";

/** Stable key stored in the database for a product: `<make>-<id>`, or `universal-<id>` for popular parts. */
export const productKeyOf = (product: Product): string =>
  `${product.brand ? product.brand.toLowerCase() : UNIVERSAL}-${product.id}`;

const ALL_PRODUCTS: Product[] = [...VEHICLE_MAKES.flatMap((make) => make.products), ...PopularProductsData];

const BY_KEY = new Map(ALL_PRODUCTS.map((product) => [productKeyOf(product), product]));

export const findProduct = (key: string): Product | undefined => BY_KEY.get(key);

export const productExists = (key: string): boolean => BY_KEY.has(key);
