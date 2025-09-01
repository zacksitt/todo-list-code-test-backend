import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { SeederService } from './seeder.service';
import * as dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const seederService = app.get(SeederService);

  const command = process.argv[2];

  try {
    switch (command) {
      case 'seed':
        await seederService.seedAll();
        break;
      case 'clear':
        await seederService.clearAll();
        break;
      case 'seed:users':
        await seederService.seedUsers();
        break;
      case 'seed:tasks':
        await seederService.seedTasks();
        break;
      default:
        console.log('Available commands:');
        console.log('  npm run seed:all     - Seed all data');
        console.log('  npm run seed:users   - Seed users only');
        console.log('  npm run seed:tasks   - Seed tasks only');
        console.log('  npm run seed:clear   - Clear all data');
        break;
    }
  } catch (error) {
    console.error('❌ Command failed:', (error as Error).message || '');
    process.exit(1);
  } finally {
    await app.close();
    process.exit(0);
  }
}

bootstrap();
