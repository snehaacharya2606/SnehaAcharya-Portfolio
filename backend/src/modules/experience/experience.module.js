import { Module } from "@nestjs/common";
import { PortfolioModule } from "../portfolio/portfolio.module";
import { ExperienceController } from "./experience.controller";
import { ExperienceService } from "./experience.service";

@Module({
  imports: [PortfolioModule],
  controllers: [ExperienceController],
  providers: [ExperienceService],
})
export class ExperienceModule {}
