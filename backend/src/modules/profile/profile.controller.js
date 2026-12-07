import { Controller, Dependencies, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ProfileService } from "./profile.service";

/**
 * Exposes profile-focused endpoints:
 * - GET /api/profile/hero
 * - GET /api/profile/philosophy
 * - GET /api/profile/contact
 */
@ApiTags("Profile")
@Controller("profile")
@Dependencies(ProfileService)
export class ProfileController {
  constructor(profileService) {
    this.profileService = profileService;
  }

  @Get("hero")
  @ApiOperation({ summary: "Get Hero section data" })
  @ApiResponse({
    status: 200,
    description: "Returns hero badges, headline, bio, stat text, and portrait.",
  })
  getHero() {
    return this.profileService.getHero();
  }

  @Get("philosophy")
  @ApiOperation({ summary: "Get Philosophy section data" })
  @ApiResponse({
    status: 200,
    description: "Returns philosophy quote and mindset pillars.",
  })
  getPhilosophy() {
    return this.profileService.getPhilosophy();
  }

  @Get("contact")
  @ApiOperation({ summary: "Get Contact section details" })
  @ApiResponse({
    status: 200,
    description: "Returns email, phone, and social links.",
  })
  getContact() {
    return this.profileService.getContact();
  }
}
