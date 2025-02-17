import { UserDto } from "../dtos/userdto";

export default class UserPolicy extends UserDto {

    public static create(userDto: UserDto): UserDto {
        
        const  {
            username,
            email,
            password,
            firstName,
            lastName
          } = userDto;

          const data : UserDto = {
            username,
            email,
            firstName,
            lastName,
            password,
          }
        return data;
      }

      public static update(userDto: UserDto): UserDto {
        
        const  {
            id,
            username,
            email,
            password,
            firstName,
            lastName
          } = userDto;

          const data : UserDto = {
            id,
            username,
            email,
            firstName,
            lastName,
            password,
          }
        return data;
      }

}