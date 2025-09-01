import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User, UserDocument } from '../../user/schemas/user.schema';

@Injectable()
export class UserSeeder {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async seed() {
    const users = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
      },
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
      },
    ];

    for (const userData of users) {
      const existingUser = await this.userModel.findOne({ email: userData.email });
      
      if (!existingUser) {
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(userData.password, saltRounds);
        
        const user = new this.userModel({
          name: userData.name,
          email: userData.email,
          password: hashedPassword,
        });
        
        await user.save();
        console.log(`✅ Created user: ${userData.email}`);
      } else {
        console.log(`⏭️  User already exists: ${userData.email}`);
      }
    }
    
    console.log('🎉 User seeding completed!');
  }

  async clear() {
    await this.userModel.deleteMany({});
    console.log('🗑️  All users cleared from database');
  }
}
