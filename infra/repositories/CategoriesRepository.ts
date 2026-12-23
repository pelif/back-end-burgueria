import { CreationAttributes } from "@sequelize/core/_non-semver-use-at-your-own-risk_/model.js";
import { Categories } from "../../models/Categories";
import { CategoriesRepositoryInterface } from "./CategoriesRepositoryInterface";
import { injectable } from "tsyringe";

@injectable()
export default class CategoriesRepository implements CategoriesRepositoryInterface {
    async create(entity: CreationAttributes<Categories>): Promise<void> {
        await Categories.create({
            name: entity.name, 
            description: entity.description, 
            image_url: entity.image_url
        });
    }

    async update(entity: Categories): Promise<void> {
        const category = await Categories.findByPk(entity.id); 

        if (!category) throw new Error("Category not found!");

        await category.update({
            name: entity.name, 
            description: entity.description, 
            image_url: entity.image_url
        }); 
    }

    async find(id: number): Promise<Categories> {
        const category = await Categories.findByPk(id); 

        if (!category) 
            throw new Error("Category not found!");

        return category;
    }

    async findByName(name: string): Promise<Categories> {
        const category = await Categories.findOne({
            where: {name}
        });

        if (!category)
            throw new Error("Category not found!");

        return category;
    }

    async findAll(): Promise<Categories[]> {
        return Categories.findAll({
            order: [['name', 'ASC']],
        });
    }

    async destroy(id: number): Promise<void> {
        const deleted = Categories.destroy({ where: {id} }); 

        if (!deleted)
            throw new Error("Category not foud!");
    }
}