import { CreationAttributes } from "@sequelize/core/_non-semver-use-at-your-own-risk_/model.js";
import { Categories } from "../../models/Categories";
import { ServiceInterface } from "./ServiceInterface";

export interface CategoriesServiceInterface 
extends ServiceInterface<Categories, CreationAttributes<Categories>> {
    findByName(name: string): Promise<Categories>;
}
