import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

/**
 * Configures interactive OpenAPI / Swagger documentation at /api/docs
 * and raw OpenAPI JSON at /api/docs-json.
 */
export function setupSwagger(app) {
  const config = new DocumentBuilder()
    .setTitle("Sneha Acharya Portfolio API")
    .setDescription(
      "REST API serving portfolio sections (navigation, hero, philosophy, selected projects, experience timeline, skill pillars, and contact details). Successful responses are wrapped in { success, data, timestamp }."
    )
    .setVersion("1.0.0")
    .addTag("Health", "Service availability check")
    .addTag("Portfolio", "Aggregated portfolio payload and navigation links")
    .addTag("Profile", "Hero, philosophy, and contact details")
    .addTag("Projects", "Selected engineering works and workflow tools")
    .addTag("Experience", "Career timeline and skill pillars")
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup("docs", app, document, {
    useGlobalPrefix: true,
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}
