import { ApiPropertyOptional } from '@nestjs/swagger';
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

export class UpdateStoreDto {
  @ApiPropertyOptional({ description: 'Store name', example: 'Main Warehouse' })
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @ApiPropertyOptional({ 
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
    ]
  })
  @IsOptional()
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
  type?: string;

  @ApiPropertyOptional({ description: 'Address line 1', example: '123 Main Street' })
  @IsOptional()
  @IsString()
  @MinLength(5)
  addressLine1?: string;

  @ApiPropertyOptional({ description: 'City', example: 'New York' })
  @IsOptional()
  @IsString()
  @MinLength(2)
  city?: string;

  @ApiPropertyOptional({ description: 'State/Province', example: 'NY' })
  @IsOptional()
  @IsString()
  @MinLength(2)
  state?: string;

  @ApiPropertyOptional({ description: 'Country', example: 'USA' })
  @IsOptional()
  @IsString()
  @MinLength(2)
  country?: string;

  @ApiPropertyOptional({ description: 'Total capacity in m²', example: 1000 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  totalCapacity?: number;

  @ApiPropertyOptional({ description: 'Contact phone number', example: '+1234567890' })
  @IsOptional()
  @IsString()
  @MinLength(5)
  contactPhone?: string;

  @ApiPropertyOptional({ description: 'Contact email', example: 'store@example.com' })
  @IsOptional()
  @IsEmail()
  contactEmail?: string;

  @ApiPropertyOptional({ description: 'Store active status' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ description: 'Store head user ID', example: 'uuid-here' })
  @IsOptional()
  @IsString()
  storeHeadId?: string;
}