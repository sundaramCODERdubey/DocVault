
const Document = require("../models/Document");
const uploadToCloudinary = require("../services/cloudinary.service");
const cloudinary = require("../config/cloudinary");

const uploadDocument = async (req, res) => {
    try {
        const { title, category } = req.body;

        if (!title || !category || !req.file) {
            return res.status(400).json({
                success: false,
                message: "Title, category and file are required"
            });
        }

        const fileTypes = {
            "application/pdf": "PDF",
            "image/jpeg": "JPG",
            "image/png": "PNG"
        };

        const fileType = fileTypes[req.file.mimetype];

        if (!fileType) {
            return res.status(400).json({
                success: false,
                message: "Unsupported file type"
            });
        }

        const result = await uploadToCloudinary(
            req.file.buffer,
            req.file.originalname,
            req.file.mimetype
        );

        console.log("Cloudinary Public ID:", result.public_id);
        console.log("Cloudinary Resource Type:", result.resource_type);

        const document = await Document.create({
            title,
            category,
            fileName: req.file.originalname,
            fileType,
            mimeType: req.file.mimetype,
            fileSize: req.file.size,
            storageKey: result.public_id,
            resourceType: result.resource_type,
            owner: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Document uploaded successfully",
            document
        });

    } catch (error) {
        console.error("Document upload error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getAllDocuments = async (req, res) => {
    try {
        const documents = await Document.find({
            owner: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Documents fetched successfully",
            totalDocuments: documents.length,
            documents
        });

    } catch (error) {
        console.error("Get documents error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch documents"
        });
    }
};

const searchDocuments = async (req, res) => {
    try {
        const { title } = req.query;

        const documents = await Document.find({
            owner: req.user.id,
            title: { $regex: title || "", $options: "i" }
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Documents searched successfully",
            totalDocuments: documents.length,
            documents
        });

    } catch (error) {
        console.error("Search documents error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to search documents"
        });
    }
};

const filterDocuments = async (req, res) => {
    try {
        const { category, fileType } = req.query;

        const filters = {
            owner: req.user.id
        };

        if (category) {
            filters.category = category;
        }

        if (fileType) {
            filters.fileType = fileType.toUpperCase();
        }

        const documents = await Document.find(filters)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Documents filtered successfully",
            totalDocuments: documents.length,
            documents
        });

    } catch (error) {
        console.error("Filter documents error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to filter documents"
        });
    }
};

const deleteDocument = async (req, res) => {
    try {
        const { id } = req.params;

        const document = await Document.findOne({
            _id: id,
            owner: req.user.id
        });

        if (!document) {
            return res.status(404).json({
                success: false,
                message: "Document not found"
            });
        }

        const resourceType =
            document.resourceType ||
            (document.mimeType === "application/pdf" ? "raw" : "image");

        const result = await cloudinary.uploader.destroy(
            document.storageKey,
            {
                resource_type: resourceType,
                type: "authenticated"
            }
        );

        if (result.result !== "ok") {
            return res.status(500).json({
                success: false,
                message: "Failed to delete file from Cloudinary"
            });
        }

        await Document.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Document deleted successfully"
        });

    } catch (error) {
        console.error("Delete document error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete document"
        });
    }
};

const previewDocument = async (req, res) => {
    try {
        const { id } = req.params;

        const document = await Document.findOne({
            _id: id,
            owner: req.user.id
        });

        if (!document) {
            return res.status(404).json({
                success: false,
                message: "Document not found"
            });
        }

        const resourceType =
            document.resourceType ||
            (document.mimeType === "application/pdf" ? "raw" : "image");

        const previewUrl = cloudinary.url(document.storageKey, {
            resource_type: resourceType,
            type: "authenticated",
            sign_url: true,
            secure: true,
            format: document.fileType === "PDF" && resourceType === "image"
                ? "pdf"
                : undefined
        });

        return res.status(200).json({
            success: true,
            message: "Document preview URL generated successfully",
            previewUrl
        });

    } catch (error) {
        console.error("Document preview error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate document preview"
        });
    }
};

const downloadDocument = async (req, res) => {
    try {
        const { id } = req.params;

        const document = await Document.findOne({
            _id: id,
            owner: req.user.id
        });

        if (!document) {
            return res.status(404).json({
                success: false,
                message: "Document not found"
            });
        }

        const resourceType =
            document.resourceType ||
            (document.mimeType === "application/pdf" ? "raw" : "image");

        const downloadUrl = cloudinary.url(document.storageKey, {
            resource_type: resourceType,
            type: "authenticated",
            sign_url: true,
            secure: true,
            flags: "attachment",
            format: document.fileType === "PDF" && resourceType === "image"
                ? "pdf"
                : undefined
        });

        return res.status(200).json({
            success: true,
            message: "Document download URL generated successfully",
            downloadUrl
        });

    } catch (error) {
        console.error("Document download error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate document download URL"
        });
    }
};

const getDocumentStats = async (req, res) => {
    try {
        const owner = req.user.id;

        const totalDocuments = await Document.countDocuments({ owner });

        const pdfDocuments = await Document.countDocuments({
            owner,
            fileType: "PDF"
        });

        const imageDocuments = await Document.countDocuments({
            owner,
            fileType: { $in: ["JPG", "PNG"] }
        });

        const categoryStats = await Document.aggregate([
            {
                $match: {
                    owner: new Document.base.Types.ObjectId(owner)
                }
            },
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 }
                }
            }
        ]);

        return res.status(200).json({
            success: true,
            message: "Document statistics fetched successfully",
            stats: {
                totalDocuments,
                pdfDocuments,
                imageDocuments,
                categoryStats
            }
        });

    } catch (error) {
        console.error("Document stats error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch document statistics"
        });
    }
};

module.exports = {
    uploadDocument,
    getAllDocuments,
    searchDocuments,
    filterDocuments,
    deleteDocument,
    previewDocument,
    downloadDocument,
    getDocumentStats
};
