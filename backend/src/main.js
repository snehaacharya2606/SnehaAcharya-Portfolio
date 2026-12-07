import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { appConfig } from "./config/app.config";
import { setupSwagger } from "./config/swagger.config";
import { ResponseInterceptor } from "./common/interceptors/response.interceptor";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefix all routes with /api (for example /api/portfolio, /api/projects)
  app.setGlobalPrefix(appConfig.apiPrefix);

  // Allow the Next.js frontend origin to make cross-origin requests
  app.enableCors({
    origin: appConfig.frontendOrigin,
    methods: ["GET", "POST", "OPTIONS"],
  });

  // Apply consistent response wrapping and error formatting globally
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());

  // Mount interactive Swagger UI at /api/docs
  setupSwagger(app);

  await app.listen(appConfig.port);
  console.log(
    `NestJS backend running at http://localhost:${appConfig.port}/${appConfig.apiPrefix}`
  );
  console.log(
    `Swagger docs available at http://localhost:${appConfig.port}/${appConfig.apiPrefix}/docs`
  );
}

bootstrap();
