import PortfolioSections from "@/components/sections/PortfolioSections";

/**
 * Home page of the portfolio.
 * Renders PortfolioSections, which fetches each section from its NestJS endpoint.
 */
export default function HomePage() {
  return <PortfolioSections />;
}
