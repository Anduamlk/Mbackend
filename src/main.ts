// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path';

async function bootstrap() {
  console.log('🚀 Starting NestJS server...');
  
  const app = await NestFactory.create(AppModule);
  
 
  app.enableCors({
    origin: '*',  
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: false, 
    allowedHeaders: ['Content-Type', 'Accept', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Authorization'],
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });
  

  app.use((req: any, res: any, next: any) => {
    console.log(`Request: ${req.method} ${req.url} | Origin: ${req.headers.origin || 'None'}`);
    
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization, X-Requested-With');
    

    if (req.method === 'OPTIONS') {
      console.log('Preflight request handled');
      return res.status(200).end();
    }
    
    next();
  });
  
  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: false,
  }));
  
  
  const port = process.env.PORT || 5000;
  await app.listen(port);

  console.log(` SERVER STARTED: http://localhost:${port}`);
  console.log(` API BASE: http://localhost:${port}/api`);
  console.log(`CORS: ALL ORIGINS ENABLED (*)`);
  console.log(` CORS: ALL METHODS ALLOWED`);

}

bootstrap().catch((error) => {
  console.error('💥 Failed to start server:', error);
  process.exit(1);
});