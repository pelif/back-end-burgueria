"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
const core_1 = require("@sequelize/core");
const mysql_1 = require("@sequelize/mysql");
require("dotenv/config");
exports.sequelize = new core_1.Sequelize({
    dialect: mysql_1.MySqlDialect,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
});
