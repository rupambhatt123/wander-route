import PageBanner from "@/components/PageBanner";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";

export default function AboutPage() {
  return (
    <>
      <PageBanner pageKey="about" />
      <About />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
