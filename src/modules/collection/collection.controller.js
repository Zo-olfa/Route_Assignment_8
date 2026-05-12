import { Router } from "express";
import * as collectionService from "./collection.service.js";

const router = Router();

router.post("/books", collectionService.createExplicitBooksCollection);
router.post("/authors", collectionService.createImplicitAuthorsCollection);
router.post("/logs/capped", collectionService.createCappedLogsCollection);
router.post("/books/index", collectionService.createIndexOnBooksCollectionService);

export default router;
