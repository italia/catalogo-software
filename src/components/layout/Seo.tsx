import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";

type MetaTag = { attr: "name" | "property"; key: string; content: string };
type LinkTag = { rel: string; href: string };

const SITE_URL = "https://catalogo-software.developers.italia.it";
const SITE_TITLE = "Catalogo software open source | Developers Italia";
const SITE_DESCRIPTION = "Esplora il catalogo del software open source e a riuso della pubblica amministrazione Italiana. ";

export interface SeoProps {
  title?: string;
  description?: string;
}

export default function Seo({ title: pageTitle, description = SITE_DESCRIPTION }: SeoProps) {
  const { pathname } = useLocation();
  const title = pageTitle ? `${pageTitle} | ${SITE_TITLE}` : SITE_TITLE;
  const url = `${SITE_URL}${pathname}`;
  const iconPath = "/assets/icons/logo-it.png";
  // Social networks need an absolute URL
  const imageUrl = `${SITE_URL}${iconPath}`;

  const metaTags: MetaTag[] = [
    { attr: "name", key: "description", content: description },
    { attr: "property", key: "og:title", content: title },
    { attr: "property", key: "og:description", content: description },
    { attr: "property", key: "og:url", content: url },
    { attr: "property", key: "og:image", content: imageUrl },
    { attr: "property", key: "og:type", content: "website" },
    { attr: "name", key: "twitter:card", content: "summary" },
    { attr: "name", key: "twitter:title", content: title },
    { attr: "name", key: "twitter:description", content: description },
    { attr: "name", key: "twitter:image", content: imageUrl },
  ];

  const linkTags: LinkTag[] = [
    { rel: "canonical", href: url },
    { rel: "icon", href: iconPath },
  ];

  return (
    <Helmet>
      <title>{title}</title>
      {metaTags.map((tag) => (
        <meta key={tag.key} {...{ [tag.attr]: tag.key }} content={tag.content} />
      ))}
      {linkTags.map((tag) => (
        <link key={tag.rel} rel={tag.rel} href={tag.href} />
      ))}
    </Helmet>
  )
}
