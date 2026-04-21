import express from "express";
import driversController from "../controllers/DriversControllers.js";

const router = express.Router();

router.route("/")
.get(driversController.getDrivers);

router
  .route("/:id")
  .put(driversController.updateDrivers)
  .delete(driversController.deleteDriver);

export default router;
