import { Router } from "express";
import userHandler from "./handlers/user-handler";

const routerUser = Router();

export default routerUser.get("/user", userHandler);
