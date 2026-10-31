import { UniqueConstraintError } from "@sequelize/core";
import { sequelize } from "../infra/db"; 
import { User } from "./User"; 

const emails = [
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


});