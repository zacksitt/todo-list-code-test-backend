import { ApiProperty } from '@nestjs/swagger';

export class ApiResponseDto<T> {
  @ApiProperty({
    description: 'HTTP status code',
    example: 200,
  })
  status: number;

  @ApiProperty({
    description: 'Response message',
    example: 'Success',
  })
  message: string;

  @ApiProperty({
    description: 'Response data',
  })
  data: T;
}

export class TaskResponseDto extends ApiResponseDto<any> {
  @ApiProperty({
    description: 'Task data',
    example: {
      _id: '507f1f77bcf86cd799439011',
      title: 'Complete project documentation',
      completed: false,
      createdAt: '2023-01-01T00:00:00.000Z',
      updatedAt: '2023-01-01T00:00:00.000Z',
    },
  })
  declare data: any;
}

export class TaskListResponseDto extends ApiResponseDto<any[]> {
  @ApiProperty({
    description: 'Array of tasks',
    example: [
      {
        _id: '507f1f77bcf86cd799439011',
        title: 'Complete project documentation',
        completed: false,
        createdAt: '2023-01-01T00:00:00.000Z',
        updatedAt: '2023-01-01T00:00:00.000Z',
      },
    ],
  })
  declare data: any[];
}
