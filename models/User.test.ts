import { UniqueConstraintError } from "@sequelize/core";
import { sequelize } from "../infra/db"; 
import { User } from "./User"; 

const emails = [
    "dev01@example.com",
    "staff@example.com",
    "duplicado@example.com"
];

describe("User", () => {
    beforeAll(async () => {
        sequelize.addModels([User]);
        await sequelize.authenticate();
        await User.sync();
    });

    beforeEach(async () => {
        await User.destroy({ where: { email: emails } });
    });

    afterAll(async () => {
        await User.destroy({ where: { email: emails } });
        await sequelize.close();
    });

    it("record the user with defaults of role and isActive", async() => {
        const user = await User.create({
            name: "Ana",
            email: "staff@example.com",
            passwordHash: "hash",
        });

        const found = await User.findByPk(user.id);

        expect(found?.name).toBe("Ana");
        expect(found?.passwordHash).toBe("hash");
        expect(found?.role).toBe("staff");
        expect(found?.isActive).toBe(true);
        expect(found?.createdAt).toBeInstanceOf(Date);
        expect(found?.updatedAt).toBeInstanceOf(Date);
    });

    it("list users", async () => {
        await User.create({
            name: "Felipe Oliveira", 
            email: "dev01@example.com", 
            passwordHash: "hash",
        });

        await User.create({
            name: "Ana Aly",
            email: "staff@example.com",
            passwordHash: "hash",
        });

        await User.create({
            name: "Fredy Cooper",
            email: "duplicado@example.com", 
            passwordHash: "hash",
        });

        const emails = [
            "dev01@example.com",
            "staff@example.com",
            "duplicado@example.com"
        ];

        const list = await User.findAll({
            where: { email: emails }, 
            order: [["name", "ASC"]],
        });

        expect(list).toHaveLength(3); 
        expect(list.map((user) => user.name)).toEqual([
            "Ana Aly",
            "Felipe Oliveira",
            "Fredy Cooper"
        ]);

        expect(list.map((user) => user.email)).toEqual([
            "staff@example.com",
            "dev01@example.com",
            "duplicado@example.com"
        ]);

    });

    it("find a user", async () => {
        const user = await User.create({
            name: "Anna Lisa", 
            email: "staff@example.com", 
            passwordHash: "hash"
        });

        const finded = await User.findByPk(user.id);

        expect(finded?.id).toBe(user.id);
        expect(finded?.name).toBe(user.name);
        expect(finded?.passwordHash).toBe(user.passwordHash);    
        
    });

    it("remove a user", async() => {
        const user = await User.create({
            name: "Arthur Novaes",
            email: "", 
            passwordHash: "Hash"
        });

        const deleted = await User.destroy({where: {id: user.id} }); 
        const removed = await User.findByPk(user.id);

        expect(deleted).toBe(1);
        expect(removed).toBeNull();
    });

    it("refusal duplicated email", async () => {
        await User.create({
            name: "Ana",
            email: "duplicado@example.com",
            passwordHash: "hash"
        });
        
        await expect(
            User.create({
                name: "Other",
                email: "duplicado@example.com",
                passwordHash: "Hash"
            })
        ).rejects.toBeInstanceOf(UniqueConstraintError);
        
    });

    it("update a user", async() => {
        const user = await User.create({
            name: 'Pelif Elnida',
            email: 'pelif.eln@gmail.com',
            passwordHash: 'Hash'
        });

        const founded = await User.findByPk(user.id);

        await founded!.update({
            name: 'Lippy Daniel',
            email: 'lippy.dann@outlook.com'
        });

        expect(founded?.name).toBe('Lippy Daniel');
        expect(founded?.email).toBe('lippy.dann@outlook.com');

    });


});