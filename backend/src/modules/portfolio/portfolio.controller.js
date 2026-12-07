import { Controller, Dependencies, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { PortfolioService } from "./portfolio.service";

/**
 * Exposes top-level portfolio endpoints:
 * - GET /api/portfolio            -> full portfolio payload for the frontend
 * - GET /api/portfolio/navigation -> header & footer navigation links
 */
@ApiTags("Portfolio")
@Controller("portfolio")
@Dependencies(PortfolioService)
export class PortfolioController {
  constructor(portfolioService) {
    this.portfolioService = portfolioService;
  }

  @Get()
  @ApiOperation({ summary: "Get complete portfolio payload" })
  @ApiResponse({
    status: 200,
    description:
      "Returns navigation, hero, philosophy, selectedWorks, experience, and contact data.",
  })
  getPortfolio() {
    return this.portfolioService.getAllPortfolioData();
  }

  @Get("navigation")
  @ApiOperation({ summary: "Get header and footer navigation links" })
  @ApiResponse({
    status: 200,
    description: "Returns brand name, CTA, header nav links, and footer links.",
  })
  getNavigation() {
    return this.portfolioService.getNavigation();
  }
}
