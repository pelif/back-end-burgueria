import { sequelize } from "../db";
import { User } from "../../models/User";
import { UserRepository } from "./UserRepository";

const names = [
    "User 001",
    "User 002",
    "User 003",
    "Neo User 001"
]; 

describe("UserRepository", () => {
    const repository = new UserRepository();

    beforeAll(async () => {
        sequelize.addModels([User]);
        await sequelize.authenticate();
        await User.sync();
    });

    beforeEach(async () => {
        await User.destroy({ where: {name: names} });
    });

    afterAll(async () => {
        await User.destroy({ where: {name: names} });
        await sequelize.close();
    });

    it("save a user", async() => {
        await repository.create({
            name: "User 001",
            email: "user001@domain.com.br",
            passwordHash: "Hash",
            role: "admin"
        });

        const created = await User.findOne({
            where: { name: "User 001" }
        }); 

        expect(created?.name).toBe("User 001");
        expect(created?.email).toBe("user001@domain.com.br");
        expect(created?.passwordHash).toBe("Hash");
        expect(created?.role).toBe("admin");
    });

    it("update a user", async() => {
        await repository.create({
            name: "User 001",
            email: "user001@domain.com.br",
            passwordHash: "Hash", 
            role: "admin"
        });

        const created = await User.findOne({ where: {name: "User 001"} });

        await created?.update({
            name: "Neo User 001", 
            email: "neouser001@domain.com.br",
            passwordHash: "NeoHash",
            role: "staff"
        });

        expect(created?.name).toBe("Neo User 001");
        expect(created?.email).toBe("neouser001@domain.com.br");
        expect(created?.passwordHash).toBe("NeoHash");
        expect(created?.role).toBe("staff");

    });

    it("list users", async() => {
        await repository.create({
            name: "User 001",
            email: "user001@domain.com.br",
            passwordHash: "Hash", 
            role: "admin"
        });

        await repository.create({
            name: "User 002",
            email: "user002@domain.com.br",
            passwordHash: "Hash", 
            role: "staff"
        });

        await repository.create({
            name: "User 003",
            email: "user003@domain.com.br",
            passwordHash: "Hash", 
            role: "admin"
        });

        const namesCreated = ["User 001", "User 002", "User 003"];
        const list = (await repository
            .findAll())
            .filter((user) => namesCreated.includes(user.name));

        expect(list).toHaveLength(3);
        expect(list.map((user) => user.name)).toEqual([
            "User 001",
            "User 002",
            "User 003"
        ]);
    });

    it("destroy a user", async () => {
        await repository.create({
            name: "User 001",
            email: "user001@domain.com.br",
            passwordHash: "Hash",
            role: "admin"
        });

        const created = await User.findOne({ where: {name: "User 001"} });

        expect(created).not.toBeNull();

        await repository.destroy(created!.id);

        const removed = await User.findByPk(created!.id);

        expect(removed).toBeNull();
    });
});