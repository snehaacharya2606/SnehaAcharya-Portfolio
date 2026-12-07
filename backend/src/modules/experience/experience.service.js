import { Dependencies, Injectable } from "@nestjs/common";
import { PortfolioService } from "../portfolio/portfolio.service";

/**
 * Handles career timeline, role history, and skill pillars.
 */
@Injectable()
@Dependencies(PortfolioService)
export class ExperienceService {
  constructor(portfolioService) {
    this.portfolioService = portfolioService;
  }

  getExperience() {
    return this.portfolioService.getSection("experience");
  }

  getSkillPillars() {
    const experience = this.portfolioService.getSection("experience");
    return experience.skillPillars;
  }
}
