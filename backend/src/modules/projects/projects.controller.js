import {
  Bind,
  Controller,
  Dependencies,
  Get,
  Param,
  Query,
} from "@nestjs/common";
import {
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { ProjectsService } from "./projects.service";

/**
 * Exposes selected works & tools endpoints:
 * - GET /api/projects          -> all projects & metadata (supports ?tag=React)
 * - GET /api/projects/tools    -> reporting & deployment tools
 * - GET /api/projects/:id      -> single project lookup by id
 */
@ApiTags("Projects")
@Controller("projects")
@Dependencies(ProjectsService)
export class ProjectsController {
  constructor(projectsService) {
    this.projectsService = projectsService;
  }

  @Get()
  @Bind(Query("tag"))
  @ApiOperation({ summary: "Get all projects (optionally filtered by tag)" })
  @ApiQuery({
    name: "tag",
    required: false,
    type: String,
    description: "Filter projects by tech tag (e.g., React, NestJS, k6)",
    example: "React",
  })
  @ApiResponse({
    status: 200,
    description: "Returns selectedWorks metadata and matching projects.",
  })
  getProjects(tag) {
    return this.projectsService.getSelectedWorks(tag);
  }

  // Static route "tools" must come before dynamic ":id" so "tools" is not treated as an ID.
  @Get("tools")
  @ApiOperation({ summary: "Get reporting and deployment tools" })
  @ApiResponse({
    status: 200,
    description: "Returns Azure DevOps reporting and Jenkins/Docker deployment groups.",
  })
  getOtherTools() {
    return this.projectsService.getOtherTools();
  }

  @Get(":id")
  @Bind(Param("id"))
  @ApiOperation({ summary: "Get a single project by ID" })
  @ApiParam({
    name: "id",
    required: true,
    type: String,
    description: "Project slug ID (e.g., fullstack-commerce, custom-utm-tracker)",
    example: "fullstack-commerce",
  })
  @ApiResponse({ status: 200, description: "Returns the matching project." })
  @ApiResponse({
    status: 404,
    description: "Project with the specified ID was not found.",
  })
  getProjectById(id) {
    return this.projectsService.getProjectById(id);
  }
}
