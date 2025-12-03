"use strict";
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContractsController = void 0;
var common_1 = require("@nestjs/common");
var platform_express_1 = require("@nestjs/platform-express");
var contract_attachments_storage_1 = require("./storage/contract-attachments.storage");
var ContractsController = function () {
    var _classDecorators = [(0, common_1.Controller)('contracts')];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _instanceExtraInitializers = [];
    var _uploadAttachment_decorators;
    var _downloadAttachment_decorators;
    var _create_decorators;
    var _findAll_decorators;
    var _findOne_decorators;
    var _update_decorators;
    var _remove_decorators;
    var ContractsController = _classThis = /** @class */ (function () {
        function ContractsController_1(contractsService) {
            this.contractsService = (__runInitializers(this, _instanceExtraInitializers), contractsService);
        }
        // POST /contracts/:id/attachments (multipart/form-data, field: file)
        ContractsController_1.prototype.uploadAttachment = function (id, file) {
            if (!file) {
                throw new common_1.NotFoundException('No file uploaded');
            }
            return this.contractsService.addAttachment(id, file);
        };
        // GET /contracts/files/:fileName - serve stored attachment
        ContractsController_1.prototype.downloadAttachment = function (fileName, res) {
            return this.contractsService.streamAttachment(fileName, res);
        };
        // POST /contracts
        ContractsController_1.prototype.create = function (dto) {
            return this.contractsService.create(dto);
        };
        // GET /contracts?vendorId=&engagementId=
        ContractsController_1.prototype.findAll = function (vendorId, engagementId) {
            return this.contractsService.findAll({ vendorId: vendorId, engagementId: engagementId });
        };
        // GET /contracts/:id
        ContractsController_1.prototype.findOne = function (id) {
            return this.contractsService.findOne(id);
        };
        // PATCH /contracts/:id
        ContractsController_1.prototype.update = function (id, dto) {
            return this.contractsService.update(id, dto);
        };
        // DELETE /contracts/:id
        ContractsController_1.prototype.remove = function (id) {
            return this.contractsService.delete(id);
        };
        return ContractsController_1;
    }());
    __setFunctionName(_classThis, "ContractsController");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _uploadAttachment_decorators = [(0, common_1.Post)(':id/attachments'), (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
                storage: contract_attachments_storage_1.attachmentStorage,
                fileFilter: function (_req, _file, cb) { return cb(null, true); }, // accept all formats
            }))];
        _downloadAttachment_decorators = [(0, common_1.Get)('files/:fileName')];
        _create_decorators = [(0, common_1.Post)()];
        _findAll_decorators = [(0, common_1.Get)()];
        _findOne_decorators = [(0, common_1.Get)(':id')];
        _update_decorators = [(0, common_1.Patch)(':id')];
        _remove_decorators = [(0, common_1.Delete)(':id')];
        __esDecorate(_classThis, null, _uploadAttachment_decorators, { kind: "method", name: "uploadAttachment", static: false, private: false, access: { has: function (obj) { return "uploadAttachment" in obj; }, get: function (obj) { return obj.uploadAttachment; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _downloadAttachment_decorators, { kind: "method", name: "downloadAttachment", static: false, private: false, access: { has: function (obj) { return "downloadAttachment" in obj; }, get: function (obj) { return obj.downloadAttachment; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _create_decorators, { kind: "method", name: "create", static: false, private: false, access: { has: function (obj) { return "create" in obj; }, get: function (obj) { return obj.create; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _findAll_decorators, { kind: "method", name: "findAll", static: false, private: false, access: { has: function (obj) { return "findAll" in obj; }, get: function (obj) { return obj.findAll; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _findOne_decorators, { kind: "method", name: "findOne", static: false, private: false, access: { has: function (obj) { return "findOne" in obj; }, get: function (obj) { return obj.findOne; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _update_decorators, { kind: "method", name: "update", static: false, private: false, access: { has: function (obj) { return "update" in obj; }, get: function (obj) { return obj.update; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _remove_decorators, { kind: "method", name: "remove", static: false, private: false, access: { has: function (obj) { return "remove" in obj; }, get: function (obj) { return obj.remove; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ContractsController = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ContractsController = _classThis;
}();
exports.ContractsController = ContractsController;
