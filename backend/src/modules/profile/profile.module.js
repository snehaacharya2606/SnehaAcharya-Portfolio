import { Module } from "@nestjs/common";
import { PortfolioModule } from "../portfolio/portfolio.module";
import { ProfileController } from "./profile.controller";
import { ProfileService } from "./profile.service";

@Module({
  imports: [PortfolioModule],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}
