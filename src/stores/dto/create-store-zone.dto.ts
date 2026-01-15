import { IsString, IsNumber, IsOptional, IsEnum, Min, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStoreZoneDto {
  @ApiProperty({ example: 'Zone A', description: 'Zone name' })
  @IsString()
  name!: string;

  @ApiProperty({ example: 'Storage area for electronics', description: 'Zone description', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 100, description: 'Zone capacity' })
  @IsNumber()
  @Min(1)
  capacity!: number;

  @ApiProperty({ example: 0, description: 'Current occupancy', required: false })
  @IsNumber()
  @Min(0)
  @IsOptional()
  currentOccupancy?: number = 0;

  @ApiProperty({ 
    example: 'general', 
    description: 'Zone type',
    enum: ['general', 'hazardous', 'temperature_controlled', 'secure', 'bulk'],
    default: 'general'
  })
  @IsString()
  @IsEnum(['general', 'hazardous', 'temperature_controlled', 'secure', 'bulk'])
  @IsOptional()
  type?: string = 'general';

  @ApiProperty({ example: '2-8°C', description: 'Temperature range', required: false })
  @IsString()
  @IsOptional()
  temperatureRange?: string;

  @ApiProperty({ example: '30-60%', description: 'Humidity range', required: false })
  @IsString()
  @IsOptional()
  humidityRange?: string;

  @ApiProperty({ example: true, description: 'Is zone active', required: false })
  @IsOptional()
  isActive?: boolean = true;

  @ApiProperty({ example: 'store-uuid-here', description: 'Store ID' })
  @IsUUID()
  storeId!: string;
}