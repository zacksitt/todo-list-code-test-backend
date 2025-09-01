import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type TaskDocument = Task & Document;

@Schema({ timestamps: true })
export class Task {
  @ApiProperty({
    description: 'The unique identifier of the task',
    example: '507f1f77bcf86cd799439011',
  })
  _id: string;

  @ApiProperty({
    description: 'The title of the task',
    example: 'Complete project documentation',
  })
  @Prop({ required: true, trim: true })
  title: string;

  @ApiProperty({
    description: 'Whether the task is completed',
    example: false,
  })
  @Prop({ default: false })
  completed: boolean;

  @ApiProperty({
    description: 'The user who created the task',
    example: {
      _id: '507f1f77bcf86cd799439012',
      name: 'John Doe',
      email: 'john@example.com'
    },
  })
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @ApiProperty({
    description: 'The date when the task was created',
    example: '2023-01-01T00:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'The date when the task was last updated',
    example: '2023-01-01T00:00:00.000Z',
  })
  updatedAt: Date;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
