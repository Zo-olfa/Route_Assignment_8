import { Router } from "express";
import * as logService from "./log.service.js";

const router = Router();

router.post("/", logService.createSingleLogService);

export default router;
