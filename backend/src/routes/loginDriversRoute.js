import exprees from "express";
import loginDriversController from "../controllers/loginDriversController.js";
 
 
const router = exprees.Router();
 
router.route("/").post(loginDriversController.login);
 
export default router;