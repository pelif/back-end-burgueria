import { CategoriesServiceInterface } from "./contracts/CategoriesServiceInterface";
import  { Result } from "../infra/Result";
import { Categories } from "../models/Categories";
import { CreationAttributes } from "@sequelize/core/_non-semver-use-at-your-own-risk_/model.js";
import CategoriesRepository from "../infra/repositories/CategoriesRepository";
import { inject, injectable } from "tsyringe";
import CategoriesRepositoryInterface from "../infra/repositories/CategoriesRepositoryInterface";

@injectable()
export class CategoriesService implements CategoriesServiceInterface {

    constructor(
        @inject("CategoriesRepository")
        private readonly repository: CategoriesRepositoryInterface
    ) {}

    async create(entity: CreationAttributes<Categories>): Promise<CreationAttributes<Categories>> {
        await this.repository.create(entity);
        return entity;
    }

    async update(entity: Categories): Promise<Categories> {
        await this.repository.update(entity); 
        return entity;
    }

    async find(id: number): Promise<Categories> {
        return this.repository.find(id); 
    }

    async findByName(name: string): Promise<Categories> {
        return this.repository.findByNane(name); 
    }

    async findAll(page: number, quantity: number): Promise<Result<Categories>> {
        const data = await this.repository.findAll();
        return {page, quantity, total: data.length, data };
    }

    async destroy(id: number): Promise<void> {
        await this.repository.destroy(id);
    }
}




