import { Product } from "@/lib/productTypes";
import { audiProductsData } from "./products-data/audiProductsData";
import { bmwProductsData } from "./products-data/bmwProductsData";
import { cadillacProductsData } from "./products-data/cadillacProductsData";
import { chevroletProductsData } from "./products-data/chevroletProductsData";
import { fiatProductsData } from "./products-data/fiatProductsData";
import { fordProductsData } from "./products-data/fordProductsData";
import { gmcProductsData } from "./products-data/gmcProductsData";
import { lincolnProductsData } from "./products-data/lincolnProductsData";
import { miniProductsData } from "./products-data/miniProductsData";
import { subaruProductsData } from "./products-data/subaruProductsData";
import { tiguanProductsData } from "./products-data/tiguanProductsData";
import { volkswagenProductsData } from "./products-data/volkswagenProductsData";

export interface VehicleMake {
  slug: string;
  name: string;
  path: string;
  products: Product[];
}

const make = (slug: string, name: string, products: Product[]): VehicleMake => ({
  slug,
  name,
  path: `/${slug}-products`,
  products,
});

/** Every make that has a listing page at `/<slug>-products`. The single list for menus, the make picker and the sitemap. */
export const VEHICLE_MAKES: VehicleMake[] = [
  make("audi", "Audi", audiProductsData),
  make("bmw", "BMW", bmwProductsData),
  make("cadillac", "Cadillac", cadillacProductsData),
  make("chevrolet", "Chevrolet", chevroletProductsData),
  make("fiat", "Fiat", fiatProductsData),
  make("ford", "Ford", fordProductsData),
  make("gmc", "GMC", gmcProductsData),
  make("lincoln", "Lincoln", lincolnProductsData),
  make("mini", "Mini", miniProductsData),
  make("subaru", "Subaru", subaruProductsData),
  make("tiguan", "Tiguan", tiguanProductsData),
  make("volkswagen", "Volkswagen", volkswagenProductsData),
];

/** Detail page of a make product, or null for products without one (e.g. popular universal parts). */
export const productPath = (product: Product): string | null =>
  product.brand ? `/${product.brand.toLowerCase()}-products/${product.id}` : null;
