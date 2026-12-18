import PageBanner from "@/components/PageBanner";
import Blog from "@/components/Blog";
import Quote from "@/components/Quote";

export default function BlogPage() {
  return (
    <>
      <PageBanner pageKey="blog" />
      <Blog showFilter={true} />
      <Quote />
    </>
  );
}
