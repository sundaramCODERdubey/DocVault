
const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            enum: [
                "Identity",
                "Education",
                "Finance",
                "Career",
                "Other"
            ]
        },

        fileName: {
            type: String,
            required: true
        },

        fileType: {
            type: String,
            required: true,
            enum: ["PDF", "JPG", "PNG"]
        },

        mimeType: {
            type: String,
            required: true
        },

        fileSize: {
            type: Number,
            required: true
        },

        storageKey: {
            type: String,
            required: true
        },

        resourceType: {
            type: String,
            enum: ["raw", "image"],
            required: false
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Document = mongoose.model("Document", documentSchema);

module.exports = Document;
