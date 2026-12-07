import { Dependencies, Injectable } from "@nestjs/common";
import { PortfolioService } from "../portfolio/portfolio.service";

/**
 * Handles Hero, Philosophy, and Contact profile data.
 */
@Injectable()
@Dependencies(PortfolioService)
export class ProfileService {
  constructor(portfolioService) {
    this.portfolioService = portfolioService;
  }

  getHero() {
    return this.portfolioService.getSection("hero");
  }

  getPhilosophy() {
    return this.portfolioService.getSection("philosophy");
  }

  getContact() {
    return this.portfolioService.getSection("contact");
  }
}
