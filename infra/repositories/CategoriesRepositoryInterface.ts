import { CreationAttributes } from "@sequelize/core/_non-semver-use-at-your-own-risk_/model.js";
import { Categories } from "../../models/Categories";
import { RepositoryInterface } from "./RepositoryInterface";

export default interface CategoriesRepositoryInterface 
extends RepositoryInterface<Categories, CreationAttributes<Categories>> {
    findByNane(name: string): Promise<Categories>;
    destroy(id: number): Promise<void>;
}