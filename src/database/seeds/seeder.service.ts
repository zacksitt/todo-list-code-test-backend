import { Injectable } from '@nestjs/common';
import { UserSeeder } from './user.seeder';
import { TaskSeeder } from './task.seeder';

@Injectable()
export class SeederService {
  constructor(
    private readonly userSeeder: UserSeeder,
    private readonly taskSeeder: TaskSeeder,
  ) {}

  async seedAll() {
    console.log('🌱 Starting database seeding...\n');
    
    try {
      await this.userSeeder.seed();
      console.log('');
      await this.taskSeeder.seed();
      console.log('\n✅ All seeding completed successfully!');
    } catch (error) {
      console.error('❌ Seeding failed:', error.message);
      throw error;
    }
  }

  async clearAll() {
    console.log('🗑️  Starting database cleanup...\n');
    
    try {
      await this.taskSeeder.clear();
      console.log('');
      await this.userSeeder.clear();
      console.log('\n✅ All data cleared successfully!');
    } catch (error) {
      console.error('❌ Cleanup failed:', error.message);
      throw error;
    }
  }

  async seedUsers() {
    console.log('👥 Seeding users...\n');
    await this.userSeeder.seed();
  }

  async seedTasks() {
    console.log('📝 Seeding tasks...\n');
    await this.taskSeeder.seed();
  }
}
