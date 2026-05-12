import { Router } from "express";
import * as bookService from "./book.service.js";
const router = Router();

router.get("/title", bookService.getSingleBookByTitleService);
router.get("/year", bookService.searchBooksByYearService);
router.get("/genre", bookService.searchBooksByGenresService);
router.get("/skip-limit", bookService.getBooksSortedByYearService);
router.get("/year-integer", bookService.getBooksWithIntegerYearService);
router.get("/exclude-genres", bookService.searchBooksByNotIncludedGenresService);
router.get("/aggregate1", bookService.aggregateBooksSortedByPublishedYearService);
router.get("/aggregate2", bookService.aggregateBooksProjectedAndFilteredService);
router.get("/aggregate3", bookService.aggregateBooksGroupByGenresService);
router.get("/aggregate4", bookService.aggregateBooksJoinedByLogsService);

router.post("/", bookService.createSingleBookService);
router.post("/batch", bookService.createMultipleBooksService);

router.patch("/:title", bookService.updateSingleBookByTitleService);

router.delete("/before-year", bookService.deleteBooksByPublishedYearService);

export default router;
