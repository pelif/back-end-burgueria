export interface RepositoryInterface<T, C = T> {
    create(entity: C): Promise<void>;
    update(entity: T): Promise<void>;
    find(id: number): Promise<T>;
    findAll(): Promise<T[]>;
}