import { featureService } from "@/services/apiService";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;

    console.log(123456789);
    
    console.log(slug);
    
    
    let features: any[] = [];
    try {
      const res = await featureService.getFeatureById(slug, { populate: '*' });
      if (res.data) features = [res.data];

      console.log(987654321);
      console.log(res.data);
      
    } catch (e) {
      const response = await featureService.getFeatures({
        filters: { documentId: { $eq: slug } },
        populate: '*' 
      });
      features = response.data || [];
    }
    
    if (features.length === 0) {
      return notFound();
    }
    
    const feature = features[0];
    
    return (
      <article className="min-h-screen pb-20 bg-background">
        {/* Header Section */}
        <header className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background border-b border-primary/20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,255,65,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,255,65,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
          <div className="container mx-auto px-4 py-16 max-w-screen-md relative z-10">
            <Link href="/" className="inline-flex items-center text-sm font-medium text-primary/70 hover:text-primary hover:drop-shadow-[0_0_8px_rgba(0,255,65,0.5)] transition-all mb-8 group">
              <div className="mr-2 flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 bg-primary/5 group-hover:bg-primary/20 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </div>
              Back to all features
            </Link>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                Article
              </span>
              <span className="text-sm text-muted-foreground flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                {new Date(feature.publishedAt || feature.attributes?.publishedAt || feature.createdAt || new Date()).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1] text-foreground drop-shadow-[0_0_15px_rgba(0,255,65,0.2)]">
              {feature.topic || feature.title || feature.name || "Untitled Feature"}
            </h1>
            
            {feature.description && (
              <p className="text-xl text-primary/80 leading-relaxed max-w-2xl">
                {feature.description}
              </p>
            )}
          </div>
        </header>
        
        {/* Content Section */}
        <div className="container mx-auto px-4 py-12 max-w-screen-md relative z-10">
          <div className="bg-card/50 backdrop-blur-md rounded-2xl border border-primary/30 shadow-[0_0_40px_rgba(0,255,65,0.05)] overflow-hidden">
            {/* Terminal-like Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-primary/10 border-b border-primary/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_5px_rgba(234,179,8,0.5)]"></div>
                <div className="w-3 h-3 rounded-full bg-primary/80 shadow-[0_0_5px_rgba(0,255,65,0.5)]"></div>
              </div>
              <span className="text-xs font-mono text-primary/60 tracking-widest uppercase">sys.log_read // {feature.documentId || "anon"}</span>
              <div className="w-4 h-4 text-primary/60">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m8 17 4 4 4-4"/></svg>
              </div>
            </div>

            <div className="p-8 md:p-12">
              {/* Featured Image */}
              {(feature.contentimage?.url || feature.contentimage?.data?.attributes?.url || feature.image?.url || feature.image?.data?.attributes?.url) && (
                <div className="mb-12 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,255,65,0.15)] border border-primary/30 relative group bg-black/50 backdrop-blur-sm p-4">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-20"></div>
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none mix-blend-overlay"></div>
                  <img 
                    src={`${process.env.NEXT_PUBLIC_STRAPI_URL || ''}${feature.contentimage?.url || feature.contentimage?.data?.attributes?.url || feature.image?.url || feature.image?.data?.attributes?.url}`} 
                    alt={feature.topic || feature.title || "Article Cover Image"} 
                    className="w-full h-auto object-contain max-h-[500px] rounded-lg grayscale-[20%] contrast-[1.1] group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] pointer-events-none rounded-xl"></div>
                </div>
              )}
              
              <div className="prose prose-lg md:prose-xl dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-primary prose-headings:drop-shadow-[0_0_8px_rgba(0,255,65,0.3)] prose-p:text-primary/80 prose-p:leading-loose prose-a:text-primary hover:prose-a:text-primary/80 prose-a:drop-shadow-[0_0_5px_rgba(0,255,65,0.5)] prose-img:rounded-xl prose-img:border prose-img:border-primary/30 prose-strong:text-primary prose-strong:drop-shadow-[0_0_5px_rgba(0,255,65,0.3)]">
                <div dangerouslySetInnerHTML={{ 
                  __html: (feature.contents || feature.content || feature.description || '<p>No data found in current block.</p>').replace(
                    /src="\/uploads\//g, 
                    `src="${process.env.NEXT_PUBLIC_STRAPI_URL || ''}/uploads/`
                  ) 
                }} />
              </div>
            </div>
            
            <div className="bg-primary/5 border-t border-primary/20 p-6 md:p-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(0,255,65,0.8)]"></div>
                <h3 className="text-sm font-mono tracking-wider font-semibold text-primary/80 uppercase">Share_Packet</h3>
              </div>
              <div className="flex gap-4">
                <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-background/50 backdrop-blur-sm text-primary hover:bg-primary hover:text-background hover:shadow-[0_0_20px_rgba(0,255,65,0.6)] transition-all group">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-background/50 backdrop-blur-sm text-primary hover:bg-primary hover:text-background hover:shadow-[0_0_20px_rgba(0,255,65,0.6)] transition-all group">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-background/50 backdrop-blur-sm text-primary hover:bg-primary hover:text-background hover:shadow-[0_0_20px_rgba(0,255,65,0.6)] transition-all group">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  } catch (error) {
    console.error("Failed to fetch feature:", error);
    return notFound();
  }
}
