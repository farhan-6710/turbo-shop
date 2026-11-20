/** Seed-only view of the original static catalogue files. The app reads products from the database. */
import { audiProductsData } from "./products/audiProductsData";
import { bmwProductsData } from "./products/bmwProductsData";
import { cadillacProductsData } from "./products/cadillacProductsData";
import { chevroletProductsData } from "./products/chevroletProductsData";
import { fiatProductsData } from "./products/fiatProductsData";
import { fordProductsData } from "./products/fordProductsData";
import { gmcProductsData } from "./products/gmcProductsData";
import { lincolnProductsData } from "./products/lincolnProductsData";
import { miniProductsData } from "./products/miniProductsData";
import { subaruProductsData } from "./products/subaruProductsData";
import { tiguanProductsData } from "./products/tiguanProductsData";
import { volkswagenProductsData } from "./products/volkswagenProductsData";
import { PopularProductsData } from "./products/PopularProducts";

type SidePrices = { leftCurrent: string; leftOriginal: string; rightCurrent: string; rightOriginal: string };

export interface SeedProduct {
  id: number;
  imgPath: string | string[];
  modelName: string;
  subTitle?: string;
  leftPartNumber?: string;
  rightPartNumber?: string;
  prices: { usd: SidePrices; cad: SidePrices };
  description?: string;
  category?: string;
  year?: string;
  tag?: string;
}

export const MAKE_SEEDS: { slug: string; name: string; products: SeedProduct[] }[] = [
  { slug: "audi", name: "Audi", products: audiProductsData },
  { slug: "bmw", name: "BMW", products: bmwProductsData },
  { slug: "cadillac", name: "Cadillac", products: cadillacProductsData },
  { slug: "chevrolet", name: "Chevrolet", products: chevroletProductsData },
  { slug: "fiat", name: "Fiat", products: fiatProductsData },
  { slug: "ford", name: "Ford", products: fordProductsData },
  { slug: "gmc", name: "GMC", products: gmcProductsData },
  { slug: "lincoln", name: "Lincoln", products: lincolnProductsData },
  { slug: "mini", name: "Mini", products: miniProductsData },
  { slug: "subaru", name: "Subaru", products: subaruProductsData },
  { slug: "tiguan", name: "Tiguan", products: tiguanProductsData },
  { slug: "volkswagen", name: "Volkswagen", products: volkswagenProductsData },
];

export const POPULAR_SEED: SeedProduct[] = PopularProductsData;
