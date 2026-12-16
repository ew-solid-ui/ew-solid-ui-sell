export interface Support {
  type: number;
  description: string;
}

export interface Seller {
  name: string;
  description: string;
  deliveryTime: number;
  score: number;
  serviceScore: number;
  foodScore: number;
  rankRate: number;
  minPrice: number;
  deliveryPrice: number;
  ratingCount: number;
  sellCount: number;
  bulletin: string;
  supports: Support[];
  avatar: string;
  pics: string[];
  infos: string[];
}

export interface FoodRating {
  username: string;
  rateTime: number;
  rateType: number;
  text: string;
  avatar?: string;
}

export interface Food {
  name: string;
  price: number;
  oldPrice: string;
  description: string;
  sellCount: number;
  rating: number;
  info: string;
  ratings: FoodRating[];
  icon: string;
  image: string;
  count: number;
}

export interface GoodsGroup {
  name: string;
  type: number;
  foods: Food[];
}

export interface Rating {
  username: string;
  rateTime: number;
  deliveryTime?: number;
  score: number;
  rateType: number;
  text: string;
  avatar?: string;
  recommend?: string[];
}

export interface ShopData {
  seller: Seller;
  goods: GoodsGroup[];
  ratings: Rating[];
}