"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const App_1 = __importDefault(require("./App"));
const port = "5000";
const application = new App_1.default();
application.routes();
application.app.listen(port, () => {
    console.log(`Server is running in port ${port}`);
});
