import { UniqueConstraintError } from "@sequelize/core";
import { sequelize } from "../infra/db";
import { Categories } from "./Categories";
import { createHeritageClause } from "typescript/unstable/ast/factory";

const names = ["Refrigerantes", "Cervejas", "Sucos"];

describe("Categories", () => {
    beforeAll(async () => {
        sequelize.addModels([Categories]);
        await sequelize.authenticate();
        await Categories.sync();
    });

    beforeEach(async () => {
        await Categories.destroy({ where: { name: names } });
    }); 

    afterAll(async () => {
        await Categories.destroy({ where: { name: names } });
        await sequelize.close();
    });

    it("record category with defaults fields", async() => {
        const category = await Categories.create({
            name: 'Regrigerantes', 
            description: 'Regrigerantes em geral',
            image_url: ''             
        });

        const founded = await Categories.findByPk(category.id);

        expect(founded?.name).toBe('Regrigerantes');
        expect(founded?.description).toBe('Regrigerantes em geral');
        expect(founded?.image_url).toBe(''); 
        expect(founded?.isActive).toBe(1);
        expect(founded?.createdAt).toBeInstanceOf(Date); 
        expect(founded?.updatedAt).toBeInstanceOf(Date);
    });

    it("desactive category record", async()  => {
        const category = await Categories.create({
            name: 'Cervejas', 
            description: 'Cervejas com alcoool',
            image_url: ''
        }); 

        const founded = await Categories.findByPk(category.id);
        
        await founded!.update( { isActive: 0 });

        const updated = await Categories.findByPk(category.id);

        expect(updated?.name).toBe('Cervejas');
        expect(updated?.description).toBe('Cervejas com alcoool');
        expect(updated?.image_url).toBe(''); 
        expect(updated?.isActive).toBe(0);
        expect(updated?.createdAt).toBeInstanceOf(Date); 
        expect(updated?.updatedAt).toBeInstanceOf(Date);

    });

    it("list categories", async() => {
        await Categories.create({
            name: "Refrigerantes",
            description: "Refrigerantes em Geral",
            image_url: ""
        });

        await Categories.create({
            name: "Cervejas", 
            description: "Cervejas em Geral", 
            image_url: ""
        });

        await Categories.create({
            name: "Sucos", 
            description: "Bebida não alcóolica (Suco)",
            image_url: ""
        });

        const names = ["Refrigerantes", "Cervejas", "Sucos"];

        const list = await Categories.findAll({
            where: { name: names }, 
            order: [["name", "ASC"]],
        });
        

        expect(list).toHaveLength(3); 
        expect(list.map((category) => category.name)).toEqual([
            "Cervejas",
            "Refrigerantes",            
            "Sucos"
        ]);
    }); 

    it("Find a category", async () => {
        const category = await Categories.create({
            name: 'Lanches Naturais',
            description: 'Lanches naturais sem ingreditentes undustrializados',
            image_url: ''
        });

        const finded = await Categories.findByPk(category.id);

        expect(finded?.id).toBe(category.id);
        expect(finded?.name).toBe(category.name);
        expect(finded?.description).toBe(category.description);
        expect(finded?.isActive).toBe(1);
        expect(finded?.createdAt).toBeInstanceOf(Date);
        expect(finded?.updatedAt).toBeInstanceOf(Date);
    });

    it("Remove a specific Category", async () => {
        const category = await Categories.create({
            name: 'Bolos',
            description: 'Bolos de Fabricação própria e de terceiros',
            image_url: ''
        });

        const deleted = await Categories.destroy({ where: {id: category.id} });
        const removed = await Categories.findByPk(category.id);

        expect(deleted).toBe(1);
        expect(removed).toBeNull();

    });
     
    it("Update a Category", async() => {
        const category = await Categories.create({
            name: 'Whisky', 
            description: 'Whisky - Bebida Alcóolica',
            image_url: ''        
        }); 

        const founded = await Categories.findByPk(category.id); 

        await founded!.update({
            name: 'Whisky Updated', 
            description: 'Whisky - Bebida Alcóolica Updated'            
        });

        expect(founded?.name).toBe('Whisky Updated');
        expect(founded?.description).toBe('Whisky - Bebida Alcóolica Updated');
    });

});