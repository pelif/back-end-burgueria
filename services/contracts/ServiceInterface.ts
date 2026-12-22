import Result from "../../infra/Result";

export interface ServiceInterface<T, C=T> {
    create(entity: C): Promise<void>;
    update(entity: T): Promise<void>;
    find(id: number): Promise<T>;
    findAll(page: number, quantity: number): Promise<Result<T>>;
    destroy(id: number): Promise<void>; 
}