import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { 
  IsString, 
  IsEnum, 
  IsNumber, 
  IsEmail, 
  IsBoolean, 
  IsOptional,
  Min,
  MinLength 
} from 'class-validator';

export class CreateStoreDto {
  @ApiProperty({ description: 'Store name', example: 'Main Warehouse' })
  @IsString()
  @MinLength(2)
  name!: string;

  @ApiProperty({ 
    description: 'Store type',
    enum: [
      'main_warehouse',
      'regional_warehouse',
      'distribution_center',
      'retail_store',
      'tool_room',
      'site_container',
      'cold_storage',
      'hazmat_storage'
    ],
    example: 'main_warehouse'
  })
  @IsString()
  @IsEnum([
    'main_warehouse',
    'regional_warehouse',
    'distribution_center',
    'retail_store',
    'tool_room',
    'site_container',
    'cold_storage',
    'hazmat_storage'
  ])
  type!: string;

  @ApiProperty({ description: 'Address line 1', example: '123 Main Street' })
  @IsString()
  @MinLength(5)
  addressLine1!: string;

  @ApiProperty({ description: 'City', example: 'New York' })
  @IsString()
  @MinLength(2)
  city!: string;

  @ApiProperty({ description: 'State/Province', example: 'NY' })
  @IsString()
  @MinLength(2)
  state!: string;

  @ApiProperty({ description: 'Country', example: 'USA' })
  @IsString()
  @MinLength(2)
  country!: string;

  @ApiProperty({ description: 'Total capacity in m²', example: 1000 })
  @IsNumber()
  @Min(1)
  totalCapacity!: number;

  @ApiProperty({ description: 'Contact phone number', example: '+1234567890' })
  @IsString()
  @MinLength(5)
  contactPhone!: string;

  @ApiPropertyOptional({ description: 'Contact email', example: 'store@example.com' })
  @IsOptional()
  @IsEmail()
  contactEmail?: string;

  @ApiPropertyOptional({ description: 'Store active status', default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ description: 'Store head user ID', example: 'uuid-here' })
  @IsString()
  storeHeadId!: string;
}