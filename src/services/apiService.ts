import api from '@/lib/axios';
import { Article, Category, StrapiResponse, Feature } from '@/types';

export const articleService = {
  async getArticles(params?: Record<string, any>): Promise<StrapiResponse<Article[]>> {
    const response = await api.get('/articles', { params });
    return response.data;
  },
  async getArticleBySlug(slug: string, params?: Record<string, any>): Promise<StrapiResponse<Article[]>> {
    const response = await api.get('/articles', {
      params: {
        filters: { slug: { $eq: slug } },
        ...params,
      },
    });
    return response.data;
  },
};

export const featureService = {
  async getFeatures(params?: Record<string, any>): Promise<StrapiResponse<Feature[]>> {
    const response = await api.get('/features', { params });
    return response.data;
  },
  async getFeatureById(id: string, params?: Record<string, any>): Promise<StrapiResponse<Feature>> {
    const response = await api.get(`/features/${id}`, { params });
    return response.data;
  },
};

export const categoryService = {
  async getCategories(params?: Record<string, any>): Promise<StrapiResponse<Category[]>> {
    const response = await api.get('/categories', { params });
    return response.data;
  },
  async getCategoryBySlug(slug: string, params?: Record<string, any>): Promise<StrapiResponse<Category[]>> {
    const response = await api.get('/categories', {
      params: {
        filters: { slug: { $eq: slug } },
        ...params,
      },
    });
    return response.data;
  },
};
 