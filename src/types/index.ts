export interface Pagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface StrapiMeta {
  pagination: Pagination;
}

export interface StrapiResponse<T> {
  data: T;
  meta: StrapiMeta;
}

export interface Category {
  id: number;
  documentId?: string;
  name: string;
  slug: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Article {
  attributes: any;
  id: number;
  documentId?: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  category?: Category;
}
export interface Feature {
  id: number;
  documentId?: string;
  title?: string;
  name?: string;
  description?: string;
  content?: string;
  slug?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  attributes?: any;
}
