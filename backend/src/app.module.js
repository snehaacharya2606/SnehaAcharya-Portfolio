import { Controller, Get, Module } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { PortfolioModule } from "./modules/portfolio/portfolio.module";
import { ProfileModule } from "./modules/profile/profile.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { ExperienceModule } from "./modules/experience/experience.module";

@ApiTags("Health")
@Controller()
class HealthController {
  @Get("health")
  @ApiOperation({ summary: "Check backend API health status" })
  @ApiResponse({
    status: 200,
    description: "Service is healthy and responding.",
  })
  getHealth() {
    return { status: "ok", service: "sneha-portfolio-api" };
  }
}

/**
 * Root NestJS module that connects all portfolio domain modules together.
 */
@Module({
  imports: [PortfolioModule, ProfileModule, ProjectsModule, ExperienceModule],
  controllers: [HealthController],
})
export class AppModule {}
