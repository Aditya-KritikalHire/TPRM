"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attachmentStorage = void 0;
var multer_1 = require("multer");
var fs_1 = require("fs");
var path = require("path");
// Configure disk storage for contract attachments, allowing any file format.
exports.attachmentStorage = (0, multer_1.diskStorage)({
    destination: function (_req, _file, cb) {
        var uploadPath = path.join(process.cwd(), 'uploads', 'contracts');
        if (!(0, fs_1.existsSync)(uploadPath)) {
            (0, fs_1.mkdirSync)(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: function (_req, file, cb) {
        var safeName = file.originalname.replace(/[^a-zA-Z0-9.\\-_]/g, '_');
        var unique = "".concat(Date.now(), "-").concat(Math.round(Math.random() * 1e6));
        cb(null, "".concat(unique, "-").concat(safeName));
    },
});
