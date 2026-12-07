import { Injectable } from "@nestjs/common";
import { PORTFOLIO_DATA } from "./data/portfolio.data";

/**
 * Core data-access service for the portfolio.
 * Exporting this service from PortfolioModule lets every feature module
 * read from one single source of truth via Dependency Injection.
 */
@Injectable()
export class PortfolioService {
  getAllPortfolioData() {
    return PORTFOLIO_DATA;
  }

  getNavigation() {
    return PORTFOLIO_DATA.navigation;
  }

  getSection(sectionKey) {
    return PORTFOLIO_DATA[sectionKey];
  }
}
