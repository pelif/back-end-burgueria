import { sequelize } from "./db";
describe("conexao MySQL", () => {
    afterAll(async () => {
        await sequelize.close();
    });
    it("autentica no banco", async () => {
        await expect(sequelize.authenticate()).resolves.toBeUndefined();
    });
});
