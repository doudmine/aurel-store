export type Money = {
  amount: number;
  currencyCode: string;
};

export type ProductImage = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
};

export type PageInfo = {
  hasNextPage: boolean;
  endCursor: string | null;
};

export type Paginated<T> = {
  items: T[];
  pageInfo: PageInfo;
};
