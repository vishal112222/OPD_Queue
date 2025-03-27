import { IsString } from "class-validator";
import { BaseDAO } from "../dao/base-dao";

export class MainNavMenuDTO  {
  @IsString()
  id: string;

  @IsString()
  path: string;

  @IsString()
  icon: string;

  @IsString()
  label: string;

  @IsString()
  tooltip: string;
}
