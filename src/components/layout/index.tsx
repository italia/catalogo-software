import Banner from "./Banner";
import Footer from "./Footer";
import Header from "./Header";
import Seo, { type SeoProps } from "./Seo";

export default function Layout({ children, seo }: React.PropsWithChildren<{ seo?: SeoProps }>) {

  return (
    <>
      <Seo {...seo} />
      <Banner />
      <Header />
      {children}
      <Footer />
    </>
  )

}
