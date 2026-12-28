
const express = require("express");

const {
    uploadDocument,
    getAllDocuments,
    searchDocuments,
    filterDocuments,
    deleteDocument,
    previewDocument,
    downloadDocument,
    getDocumentStats
} = require("../controllers/document.controller");

const verifyToken = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

const router = express.Router();

router.post(
    "/upload",
    verifyToken,
    upload.single("file"),
    uploadDocument
);

router.get("/search", verifyToken, searchDocuments);

router.get("/filter", verifyToken, filterDocuments);

router.get("/stats", verifyToken, getDocumentStats);

router.get("/:id/preview", verifyToken, previewDocument);

router.get("/:id/download", verifyToken, downloadDocument);

router.delete("/:id", verifyToken, deleteDocument);

router.get("/", verifyToken, getAllDocuments);

module.exports = router;
