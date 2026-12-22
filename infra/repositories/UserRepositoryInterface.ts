import { CreationAttributes } from "@sequelize/core/_non-semver-use-at-your-own-risk_/model.js";
import { User } from "../../models/User";
import { RepositoryInterface } from "./RepositoryInterface";

export interface UserRepositoryInterface extends RepositoryInterface<User, CreationAttributes<User>> {
    findByName(name: string): Promise<User>;
    destroy(id: number): Promise<void>; 
}