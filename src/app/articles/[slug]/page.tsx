import { articleService } from "@/services/apiService";
import Link from "next/link";
import { notFound } from "next/navigation";

// Since it's a dynamic route, we might want to configure dynamic rendering
export const dynamic = 'force-dynamic';

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const response = await articleService.getArticleBySlug(slug, { populate: '*' });
    const articles = response.data || [];

    
    
    if (articles.length === 0) {
      return notFound();
    }
    
    const article = articles[0];
    
    return (
      <article className="container mx-auto px-4 py-12 max-w-screen-md">
        <div className="mb-8">
          <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="m15 18-6-6 6-6"/></svg>
            Back to articles
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
            {article.title || article.attributes?.title}
          </h1>
          
          <div className="flex items-center text-sm text-muted-foreground space-x-4 mb-8">
            <span>Published on {new Date(article.publishedAt || article.attributes?.publishedAt).toLocaleDateString()}</span>
            {/* Author info could go here */}
          </div>
        </div>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          {/* Fix relative image URLs from Strapi */}
          <div dangerouslySetInnerHTML={{ 
            __html: (article.content || article.attributes?.content || '').replace(
              /src="\/uploads\//g, 
              `src="${process.env.NEXT_PUBLIC_STRAPI_URL || ''}/uploads/`
            ) 
          }} />
        </div>
      </article>
    );
  } catch (error) {
    console.error("Failed to fetch article:", error);
    return notFound();
  }
}
