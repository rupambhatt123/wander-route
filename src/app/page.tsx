import Banner from "@/components/Banner";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Destinations from "@/components/Destinations";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import Blog from "@/components/Blog";
import Faq from "@/components/Faq";
import Testimonials from "@/components/Testimonials";
import Quote from "@/components/Quote";
import websiteData from "@/data/websiteData.json";

const sectionMap: Record<string, () => React.JSX.Element> = {
  Banner: () => <Banner />,
  About: () => <About />,
  Stats: () => <Stats />,
  Destinations: () => <Destinations />,
  WhyChooseUs: () => <WhyChooseUs />,
  Gallery: () => <Gallery />,
  Blog: () => <Blog limit={6} />,
  FAQ: () => <Faq />,
  Testimonials: () => <Testimonials />,
  Quote: () => <Quote />,
};

export default function HomePage() {
  const homeConfig =
    websiteData.categories.TravelBlog.templateComponents["template-1"].pages
      .home.components;

  return (
    <>
      {homeConfig.map((item) => {
        const renderSection = sectionMap[item.key];
        return renderSection ? (
          <div key={`${item.key}-${item.component}`}>{renderSection()}</div>
        ) : null;
      })}
    </>
  );
}
