import { Module } from "@nestjs/common";
import { PortfolioModule } from "../portfolio/portfolio.module";
import { ProjectsController } from "./projects.controller";
import { ProjectsService } from "./projects.service";

@Module({
  imports: [PortfolioModule],
  controllers: [ProjectsController],
  providers: [ProjectsService],
})
export class ProjectsModule {}
