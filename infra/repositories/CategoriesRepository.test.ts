import { sequelize } from "../db";
import { Categories } from "../../models/Categories";
import CategoriesRepository from "./CategoriesRepository";

const names = [
    "Refrigerantes",
    "Cerveja",
    "Category 01",
    "Category 02", 
    "Category 03"
];

describe("CategoriesRepository", () => {
    const repository = new CategoriesRepository();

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

    it("save a category", async () => {
        await repository.create({
            name: "Refrigerantes",
            description: "Refrigerantes em geral",
            image_url: ""
        });

        const founded = await Categories.findOne({
            where: {name: "Refrigerantes"}
        });

        expect(founded?.name).toBe("Refrigerantes");
    });

    it("update a category", async () => {
        await repository.create({
            name: "Cervejas", 
            description: "Bebida Alcóolica | Classificação cerveja",
            image_url: ""
        });
        
        const founded = await Categories.findOne({
            where: {name: "Cervejas"}
        });

        founded?.update({
            name: "Cerveja", 
            description: "Cerveja | Bebida Alcóolica",
            image_url: "https://e-commercewine.com.br/categories/cerveja/9079hlhlkhu0970987097.png"
        });

        expect(founded?.name).toBe("Cerveja");
        expect(founded?.description).toBe("Cerveja | Bebida Alcóolica");
        expect(founded?.image_url).toBe("https://e-commercewine.com.br/categories/cerveja/9079hlhlkhu0970987097.png");
    });

    it("list categories", async () => {
        await repository.create({
            name: "Category 01", 
            description: "Description of category 01",
            image_url: "https://e-commercewine.com.br/categories/cerveja/123131231231312.png"
        });

        await repository.create({
            name: "Category 02", 
            description: "Description of category 02",
            image_url: "https://e-commercewine.com.br/categories/cerveja/123131231231312.png"
        });

        await repository.create({
            name: "Category 03", 
            description: "Description of category 03",
            image_url: "https://e-commercewine.com.br/categories/cerveja/123131231231312.png"
        });

        const created = ["Category 01","Category 02","Category 03"];

        const list = (await repository.findAll()).filter((category) => 
            created.includes(category.name)
        );

        expect(list).toHaveLength(3);
        expect(list.map((category) => category.name)).toEqual([
            "Category 01",
            "Category 02",
            "Category 03",
        ]);

    });

    it("destroy a category", async () => {
        await repository.create({
            name: "Category 01",
            description: "Description of category 01",
            image_url: ""
        });

        const created = await Categories.findOne({ where: {name: "Category 01"} });

        expect(created).not.toBeNull();

        await repository.destroy(created!.id);

        const removed = await Categories.findByPk(created!.id);

        expect(removed).toBeNull();
    });
    
});