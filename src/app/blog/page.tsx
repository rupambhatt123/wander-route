import PageBanner from "@/components/PageBanner";
import Blog from "@/components/Blog";

export default function BlogPage() {
  return (
    <>
      <PageBanner pageKey="blog" />
      <Blog showFilter={true} />
    </>
  );
}
