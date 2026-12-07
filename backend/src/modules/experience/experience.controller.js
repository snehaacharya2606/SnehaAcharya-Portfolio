import { Controller, Dependencies, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ExperienceService } from "./experience.service";

/**
 * Exposes experience & skills endpoints:
 * - GET /api/experience        -> full timeline, roles, and skill pillars
 * - GET /api/experience/skills -> skill pillar breakdown only
 */
@ApiTags("Experience")
@Controller("experience")
@Dependencies(ExperienceService)
export class ExperienceController {
  constructor(experienceService) {
    this.experienceService = experienceService;
  }

  @Get()
  @ApiOperation({ summary: "Get full experience timeline and skill pillars" })
  @ApiResponse({
    status: 200,
    description: "Returns role history, summary, and skill pillars.",
  })
  getExperience() {
    return this.experienceService.getExperience();
  }

  @Get("skills")
  @ApiOperation({ summary: "Get skill pillars breakdown" })
  @ApiResponse({
    status: 200,
    description: "Returns Full-Stack, Engineering & Delivery, and Testing skill pillars.",
  })
  getSkillPillars() {
    return this.experienceService.getSkillPillars();
  }
}
