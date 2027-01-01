/** Global site configuration: metadata, navigation, footer, contact. */

import { categories, categoryLabel } from "@/lib/taxonomy";
import { featuredProjects, projectCategories, projectHref, projects } from "@/lib/projects";
import { serviceFooterColumns, serviceHref, services } from "@/lib/services";
import { formatPostDate, postCategories, postHref, posts } from "@/lib/blog-content";
import { productGroup, productHref, productStatuses, products } from "@/lib/products";

export const siteConfig = {
  name: "Adpedia Neo",
  shortName: "adpedia",
  domain: "https://adpedia.in",
  tagline: "We design brands that demand attention",
  description:
    "Adpedia is a custom software development company building web, mobile app & AI solutions for enterprise teams across the USA, UAE, Malaysia & India.",
  /** Priority order for service-area targeting (schema, not physical offices — see `offices` for those). */
  targetMarkets: ["United States", "United Arab Emirates", "Malaysia", "India"],
  email: "info@adpedia.in",
  phone: "+91 9447768570",
  phoneHref: "tel:+919447768570",
  social: {
    facebook: "https://www.facebook.com/adpediaindia",
    instagram: "https://instagram.com/adpedia",
    linkedin: "https://www.linkedin.com/company/adpedia-digital/",
  },
} as const;

export type MegaKey = "service" | "portfolio" | "products" | "blog";

export type NavLink = {
  label: string;
  href: string;
  /** When set, this item opens a full-width mega menu instead of a simple dropdown. */
  mega?: MegaKey;
  children?: { label: string; href: string; description?: string }[];
};

/** Derived from the canonical list in `lib/services.ts`. */
export const serviceLinks = services.map((service) => ({
  label: service.label,
  href: serviceHref(service.slug),
}));

/**
 * Portfolio filters, derived from the categories that actually have work in
 * `lib/projects.ts`. Empty categories are hidden, so the list grows on its own
 * as projects are added instead of advertising filters that return nothing.
 */
/**
 * Blog categories, derived from the categories that actually have posts — the
 * same rule `portfolioLinks` follows, so the menu never advertises a filter
 * that returns nothing. `?category=` is read by `BlogBrowser` on mount.
 */
export const blogLinks = [
  { label: "All Posts", href: "/blog" },
  ...postCategories
    .filter((category) => posts.some((post) => post.category === category.id))
    .map((category) => ({ label: category.label, href: `/blog?category=${category.id}` })),
];

export const portfolioLinks = [
  { label: "All Projects", href: "/portfolio" },
  ...categories
    .filter((category) => projects.some((project) => projectCategories(project).includes(category.id)))
    .map((category) => ({ label: category.label, href: `/portfolio?filter=${category.id}` })),
];

export const mainNav: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio", mega: "portfolio", children: portfolioLinks },
  { label: "Service", href: "/services", mega: "service", children: serviceLinks },
  {
    label: "Our Products",
    href: "/products",
    mega: "products",
    children: [
      { label: "Business Software", href: "/products?tab=business" },
      { label: "MVP-Ready", href: "/products?tab=mvp" },
      { label: "All Products", href: "/products" },
    ],
  },
  { label: "Career", href: "/careers" },
  { label: "Blog", href: "/blog", mega: "blog", children: blogLinks },
  { label: "Contact", href: "/contact" },
];

/** Rich content for the Service mega menu (icon keys map to lucide-react icons). */
export const serviceMenu = {
  eyebrow: "Service",
  title: "What We Do Best",
  description: "End-to-end digital services designed to create impact and drive growth.",
  viewAll: { label: "View all services", href: "/services" },
  /**
   * Derived from the canonical list. `description` is only present on the
   * services that have real copy — the panel omits it otherwise rather than
   * showing an invented line.
   */
  items: services.map((service) => ({
    label: service.label,
    href: serviceHref(service.slug),
    icon: service.icon,
    description: service.description,
    thumb: service.thumb,
  })),
};

/** Rich content for the Portfolio mega menu. */
export const portfolioMenu = {
  eyebrow: "Selected work",
  title: "Stories We've Built",
  description: "Projects designed to solve problems, create impact, and elevate brands.",
  viewAll: { label: "View all projects", href: "/portfolio" },
  filters: portfolioLinks,
  /**
   * Derived from the canonical project list. Cards now deep-link to the
   * individual case study rather than all pointing at the index. Capped at 3
   * — matching the Our Products panel — so the grid is a single clean row
   * instead of a 3-then-2 ragged one.
   */
  featured: featuredProjects.slice(0, 3).map((project) => ({
    category: categoryLabel(project.category),
    title: project.name,
    href: projectHref(project.slug),
    image: project.thumb.src,
  })),
} as const;

const enterpriseProducts = products.filter((p) => productGroup(p) === "enterprise");
const mvpProducts = products.filter((p) => productGroup(p) === "mvp");

function toFeaturedProducts(list: typeof products) {
  return list.map((product) => ({
    category: product.category,
    title: product.name,
    href: productHref(product.slug),
    image: product.thumb.src,
  }));
}

/**
 * Rich content for the Our Products mega menu. Tile counts are computed from
 * `lib/products.ts` rather than hard-coded, so a new product changes these
 * numbers without anyone having to remember to update copy here too.
 *
 * Business Software leads (both here and in `mainNav`'s children) — it's
 * Adpedia's real, in-production software line, not a sample concept, and with
 * only one tile of its own it was getting lost behind MVP-Ready's eight. No
 * "Live Products" tile: that's a sub-filter *inside* the MVP-Ready tab on
 * `/products`, not a peer category, so giving it a tile here misrepresented
 * the real hierarchy — it's reachable from the MVP-Ready tab itself.
 */
export const productsMenu = {
  eyebrow: "Our Products",
  title: "Real Products. Ready to Launch.",
  description: "Explore every product Adpedia has built, from live apps to MVPs ready for your brand.",
  viewAll: { label: "View all products", href: "/products" },
  tiles: [
    {
      id: "business",
      label: "Business Software",
      description: `${enterpriseProducts.length} real business software product${enterpriseProducts.length === 1 ? "" : "s"} — ERP, CRM and more.`,
      href: "/products?tab=business",
      icon: "Building2",
    },
    {
      id: "mvp",
      label: "MVP-Ready",
      description: `${products.filter((p) => productStatuses(p).includes("mvp-ready")).length} MVPs ready to launch.`,
      href: "/products?tab=mvp",
      icon: "BarChart3",
    },
    {
      id: "all",
      label: "All Products",
      description: `${products.length} product${products.length === 1 ? "" : "s"} in one place.`,
      href: "/products",
      icon: "LayoutGrid",
    },
  ] as const,
  /**
   * Keyed by tile id — hovering or focusing a tile swaps the featured row to
   * that category's own products, so "Business Software" never shows MVP
   * screenshots (or vice versa). "all" doubles as the default shown before
   * any tile has been hovered, and folds in a Business Software product
   * rather than only ever sampling MVP-Ready, so the category is never
   * invisible even to someone who never hovers.
   */
  featuredByTile: {
    business: toFeaturedProducts(enterpriseProducts),
    mvp: toFeaturedProducts(mvpProducts.slice(0, 3)),
    all: toFeaturedProducts([...enterpriseProducts, ...mvpProducts].slice(0, 3)),
  } as const,
} as const;

/**
 * Rich content for the Blog mega menu — the same shape as `portfolioMenu`, so
 * the two panels read as one family.
 *
 * Cards are the most recent posts by date rather than only those flagged
 * `featured`: a menu that shows one card because only one post is flagged looks
 * broken, and recency is the right signal for a blog anyway.
 */
export const blogMenu = {
  eyebrow: "Latest thinking",
  title: "Insights We Share",
  description: "Practical writing on design, engineering, and the decisions behind good digital work.",
  viewAll: { label: "View all posts", href: "/blog" },
  filters: blogLinks,
  featured: [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3)
    .map((post) => ({
      category: postCategories.find((c) => c.id === post.category)?.label ?? post.category,
      title: post.title,
      href: postHref(post.slug),
      image: post.cover.src,
      date: formatPostDate(post.date),
    })),
} as const;

export const footerColumns = [
  {
    title: "Navigation",
    links: [
      { label: "About us", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Service", href: "/services" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  // The comp splits services across two footer columns, both headed "Services".
  ...serviceFooterColumns().map((column) => ({
    title: "Services",
    links: column.map((service) => ({ label: service.label, href: serviceHref(service.slug) })),
  })),
];

/**
 * Regional offices. `address` is kept as discrete lines so the contact page can
 * render the three-line block from the Figma comp without hard-coded breaks.
 */
export const offices = [
  {
    country: "India",
    address: ["Chinnangath Complex", "Room No: VIII/318, Ground Floor,", "Thommana, Irinjalakuda, Thrissur"],
    email: "info@adpedia.in",
    phone: "+91 9447768570",
    phoneHref: "tel:+919447768570",
  },
  {
    country: "UAE",
    address: ["Alsuaidi Building", "Al Mararr, Deira,", "Dubai, UAE"],
    email: "info@adpedia.in",
    phone: "+971 54 407 4982",
    phoneHref: "tel:+971544074982",
  },
  {
    country: "Singapore",
    address: ["Block 681a, Unit 02-11 Woodlands", "Drive 62,", "Singapore -731681"],
    email: "info@adpedia.in",
    phone: "+65 91156075",
    phoneHref: "tel:+6591156075",
  },
] as const;
