import "reflect-metadata";
import { CategoriesService } from "./CategoriesService";
import CategoriesRepositoryInterface from "../infra/repositories/CategoriesRepositoryInterface";
import { Categories } from "../models/Categories";

describe("CategoriesService Test", () => {
    let repository: jest.Mocked<CategoriesRepositoryInterface>;
    let service: CategoriesService;

    beforeEach(() => {
        repository = {
            create: jest.fn(),
            update: jest.fn(),
            find: jest.fn(),
            findAll: jest.fn(),
            findByName: jest.fn(),
            destroy: jest.fn(),
        }; 

        service = new CategoriesService(repository);
    });

    it("create a category", async () => {
        const entity = {
            name: "Refrigerantes",
            description: "Refrigerantes em geral",
            image_url: "",
        };

        repository.create.mockResolvedValue(undefined);

        const created = await service.create(entity); 

        expect(repository?.create).toHaveBeenCalledWith(entity);
        expect(created).toEqual(entity);
    });

    it("find a category", async () => {
        const category = { id: 1, name: "Refrigerantes" } as Categories; 
        repository.find.mockResolvedValue(category);

        const found = await service.find(1); 

        expect(repository.find).toHaveBeenCalledWith(1);
        expect(found).toBe(category);
    });

    it("list categories", async () => {
        const categories = [
            { name: "Refrigerantes", description: "Regrigerantes com gás", image_url: ""},
            { name: "Cerveja", description: "Cervejas | Bebida Alcóolica", image_url: ""},
            { name: "Category 01", description: "Category 01 to Tests", image_url: ""},
            { name: "Category 02", description: "Category 02 to Tests", image_url: ""},
            { name: "Category 03", description: "Category 03 to Tests", image_url: ""},
        ] as Categories[]; 

        repository.findAll.mockResolvedValue(categories); 

        const all = await service.findAll(1, 10); 
        expect(repository.findAll).toHaveBeenCalled();
        expect(all).toEqual({
            page: 1, 
            quantity: 10,
            total: 5, 
            data: categories
        });
    });


});