// Search engines may read the public pages; signed-in and payment pages stay out of search results.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/profile", "/program", "/billing", "/auth", "/r/", "/stories/new", "/owner"] }],
    sitemap: "https://theassist.vercel.app/sitemap.xml"
  };
}
