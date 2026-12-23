import { CreationAttributes } from "sequelize";
import { User } from "../../models/User";
import { ServiceInterface } from "./ServiceInterface";

export interface UserServiceInterface extends ServiceInterface<User, CreationAttributes<User>> {
    findByName(name: string): Promise<User>;
}