import { IsNumber, IsString } from 'class-validator';
export class FoodDto {
  @IsNumber()
  calories: number;
  @IsNumber()
  protein: number;
  @IsNumber()
  fat: number;
  @IsNumber()
  carbs: number;
  @IsString()
  description: string;
  @IsNumber()
  weight: number;
}
export interface ParsedFoodsResponse {
  result: FoodDto[];
}