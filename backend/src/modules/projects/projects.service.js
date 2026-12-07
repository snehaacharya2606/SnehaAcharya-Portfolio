import { Dependencies, Injectable, NotFoundException } from "@nestjs/common";
import { PortfolioService } from "../portfolio/portfolio.service";

/**
 * Handles featured projects and extra workflow tools.
 */
@Injectable()
@Dependencies(PortfolioService)
export class ProjectsService {
  constructor(portfolioService) {
    this.portfolioService = portfolioService;
  }

  getSelectedWorks(tag) {
    const selectedWorks = this.portfolioService.getSection("selectedWorks");

    if (!tag) {
      return selectedWorks;
    }

    const normalizedTag = tag.trim().toLowerCase();
    const filteredProjects = selectedWorks.projects.filter((project) =>
      project.tags.some((item) => item.toLowerCase() === normalizedTag)
    );

    return {
      ...selectedWorks,
      projects: filteredProjects,
    };
  }

  getOtherTools() {
    const selectedWorks = this.portfolioService.getSection("selectedWorks");
    return selectedWorks.otherTools;
  }

  getProjectById(id) {
    const selectedWorks = this.portfolioService.getSection("selectedWorks");
    const project = selectedWorks.projects.find((item) => item.id === id);

    if (!project) {
      throw new NotFoundException(`Project with id "${id}" was not found`);
    }

    return project;
  }
}
