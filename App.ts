import "reflect-metadata";
import express, { Application, request, Request, Response } from "express";
import { sequelize } from "./infra/db";
import { Sequelize } from "@sequelize/core"; 

export default class App {

    public app: Application; 
    private _db: Sequelize; 

    constructor() {
        this.app = express();
        this._db = sequelize;
    }

    async connectDatabase(): Promise<void> {
        await this._db.authenticate();
    }

    routes(): void {
        this.app.route("/").get((req: Request, res: Response) => {
            res
            .status(200)
            .send({
                message: "Welcome to Burgueria API",
                version: "0.0.1"
            });                    
        });
    }
    

}





 