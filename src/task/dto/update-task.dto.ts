import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty } from '@nestjs/swagger';
import { CreateTaskDto } from './create-task.dto';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {
  @ApiProperty({
    description: 'The title of the task',
    example: 'Updated task title',
    required: false,
  })
  title?: string;

  @ApiProperty({
    description: 'Whether the task is completed',
    example: true,
    required: false,
  })
  completed?: boolean;
}
