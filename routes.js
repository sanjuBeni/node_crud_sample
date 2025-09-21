import {Router} from "express";
import { addUser, getUsers } from "./userController.js";

const router = Router();

router.route("/user").post(addUser).get(getUsers);

export default router;