
const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = (fileBuffer, fileName, mimeType) => {
    return new Promise((resolve, reject) => {
        const resourceType = "image";

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "docvault",
                resource_type: resourceType,
                type: "authenticated",
                public_id: fileName.replace(/\.[^/.]+$/, ""),
                format: mimeType === "application/pdf" ? "pdf" : undefined
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        uploadStream.end(fileBuffer);
    });
};

module.exports = uploadToCloudinary;
