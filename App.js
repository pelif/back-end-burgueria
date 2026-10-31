import "reflect-metadata";
import express from "express";
import { sequelize } from "./infra/db";
export default class App {
    app;
    _db;
    constructor() {
        this.app = express();
        this._db = sequelize;
    }
    async connectDatabase() {
        await this._db.authenticate();
    }
    routes() {
        this
            .app
            .route("/")
            .get((req, res) => {
            res
                .status(200)
                .send({
                message: "Welcome to Burgueria API",
                version: "0.0.1"
            });
        });
    }
}
