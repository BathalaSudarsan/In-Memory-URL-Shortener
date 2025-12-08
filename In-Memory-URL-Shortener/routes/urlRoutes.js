const express = require("express");
const { shortenUrl, redirectUrl, viewAllUrls } = require("../controllers/urlController");

const router = express.Router();

router.post("/shorten", shortenUrl);
router.get("/debug/all", viewAllUrls); 
router.get("/:shortId", redirectUrl);

module.exports = router;
