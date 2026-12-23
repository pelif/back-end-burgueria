import "reflect-metadata";
import { container } from "tsyringe";
import CategoriesRepository from "../infra/repositories/CategoriesRepository";
import { CategoriesService } from "../services/CategoriesService";

//Repository Dependencies
container.register("CategoriesRepository", {
    useClass: CategoriesRepository,
});

//Services Dependencies
container.register("CategoriesService", {
    useClass: CategoriesService,
});

