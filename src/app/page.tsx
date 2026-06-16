import Link from "next/link";
import { featureService } from "@/services/apiService";

export const revalidate = 0; // Disable caching for development, or configure as needed

export default async function Home() {
  let features: any[] = [];
  try {
    const response = await featureService.getFeatures({ populate: '*' });
    features = response?.data || [];
  } catch (error) {
    console.error("Failed to fetch features:", error);
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-screen-xl text-center relative z-10">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
            Tech Insights & Updates
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Welcome to the Future <br className="hidden md:block" /> of Technology
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover the latest trends, deep-dives, and tutorials from the bleeding edge of software development, AI, and cloud architecture.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12 max-w-screen-xl flex-grow">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" /><path d="M18 14h-8" /><path d="M15 18h-5" /><path d="M10 6h8v4h-8V6Z" /></svg>
            Latest Features
          </h2>
        </div>

        {features.length === 0 ? (
          <div className="bg-card border rounded-2xl p-12 text-center shadow-sm">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">No features found</h3>
            <p className="text-muted-foreground max-w-md mx-auto">Make sure to add some content in your Strapi backend and publish them to see them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature: any) => (
              <Link
                key={feature.documentId || feature.id}
                href={`/features/${feature.documentId || feature.slug || feature.id}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-primary/5 h-full"
              >
                <div className="p-6 flex flex-col flex-grow z-10">
                  <div className="flex justify-between items-start mb-5">
                    <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                      Feature
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold leading-tight tracking-tight mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {feature.topic || feature.title || feature.name || "Untitled Feature"}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
                    {feature.contents?.substring(0, 150) || feature.description || "No description provided. Click to read more about this feature."}
                  </p>
                  <div className="mt-auto flex items-center text-sm font-medium text-muted-foreground border-t pt-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                    {new Date(feature.publishedAt || feature.attributes?.publishedAt || feature.createdAt || new Date()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    <span className="ml-auto text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all flex items-center">
                      Read more <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </span>
                  </div>
                </div>
                {/* Subtle gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
