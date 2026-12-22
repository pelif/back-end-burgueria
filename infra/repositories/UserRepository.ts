import { CreationAttributes } from "@sequelize/core/_non-semver-use-at-your-own-risk_/model.js";
import { User } from "../../models/User"; 
import { UserRepositoryInterface } from "./UserRepositoryInterface"; 

export class UserRepository implements UserRepositoryInterface {
    
    async create(entity: CreationAttributes<User>): Promise<void> {
        await User.create({
            name: entity.name,
            email: entity.email, 
            passwordHash: entity.passwordHash, 
            role: entity.role
        });
    }

    async update(entity: User): Promise<void> {
        const user = await User.findByPk(entity.id);

        if (!user) throw new Error("User not found");

        await user.update({
            name: entity.name,
            email: entity.email,
            passwordHash: entity.passwordHash
        });
    }

    async find(id: number): Promise<User> {
        const user = await User.findByPk(id);

        if (!user) throw new Error("User not found!");

        return user;
    }

    async findByName(name: string): Promise<User> {
        const user = await User.findOne({
            where: {name}
        });

        if (!user)
            throw new Error("User not found!");

        return user;
    }

    async findAll(): Promise<User[]> {
        return User.findAll({
            order: [['name','ASC']]
        });
    }

    async destroy(id: number): Promise<void> {
        const deleted = User.destroy({ where: {id} });

        if (!deleted) throw new Error("User not found!");
    }
}