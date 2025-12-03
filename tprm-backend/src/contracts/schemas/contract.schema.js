"use strict";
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
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContractSchema = exports.Contract = void 0;
var mongoose_1 = require("@nestjs/mongoose");
var mongoose_2 = require("mongoose");
var Contract = function () {
    var _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _name_decorators;
    var _name_initializers = [];
    var _name_extraInitializers = [];
    var _contractType_decorators;
    var _contractType_initializers = [];
    var _contractType_extraInitializers = [];
    var _vendorId_decorators;
    var _vendorId_initializers = [];
    var _vendorId_extraInitializers = [];
    var _engagementId_decorators;
    var _engagementId_initializers = [];
    var _engagementId_extraInitializers = [];
    var _status_decorators;
    var _status_initializers = [];
    var _status_extraInitializers = [];
    var _agreementSummary_decorators;
    var _agreementSummary_initializers = [];
    var _agreementSummary_extraInitializers = [];
    var _expiryDate_decorators;
    var _expiryDate_initializers = [];
    var _expiryDate_extraInitializers = [];
    var _contractUrl_decorators;
    var _contractUrl_initializers = [];
    var _contractUrl_extraInitializers = [];
    var _attachmentUrls_decorators;
    var _attachmentUrls_initializers = [];
    var _attachmentUrls_extraInitializers = [];
    var Contract = _classThis = /** @class */ (function () {
        function Contract_1() {
            this.name = __runInitializers(this, _name_initializers, void 0); // Contract name
            this.contractType = (__runInitializers(this, _name_extraInitializers), __runInitializers(this, _contractType_initializers, void 0)); // Contract type
            this.vendorId = (__runInitializers(this, _contractType_extraInitializers), __runInitializers(this, _vendorId_initializers, void 0)); // Primary vendor
            this.engagementId = (__runInitializers(this, _vendorId_extraInitializers), __runInitializers(this, _engagementId_initializers, void 0)); // Linked engagement
            this.status = (__runInitializers(this, _engagementId_extraInitializers), __runInitializers(this, _status_initializers, void 0)); // Contract status
            this.agreementSummary = (__runInitializers(this, _status_extraInitializers), __runInitializers(this, _agreementSummary_initializers, void 0)); // Short description / key points
            this.expiryDate = (__runInitializers(this, _agreementSummary_extraInitializers), __runInitializers(this, _expiryDate_initializers, void 0)); // Contract expiration date
            this.contractUrl = (__runInitializers(this, _expiryDate_extraInitializers), __runInitializers(this, _contractUrl_initializers, void 0)); // URL to contract in DMS / SharePoint / S3
            // If you want multiple attachments (e.g. S3 links)
            this.attachmentUrls = (__runInitializers(this, _contractUrl_extraInitializers), __runInitializers(this, _attachmentUrls_initializers, void 0));
            __runInitializers(this, _attachmentUrls_extraInitializers);
        }
        return Contract_1;
    }());
    __setFunctionName(_classThis, "Contract");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _name_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _contractType_decorators = [(0, mongoose_1.Prop)({
                required: true,
                enum: ['MSA', 'DPA', 'NDA', 'SLA', 'ORDER_FORM', 'OTHER'],
                default: 'OTHER',
            })];
        _vendorId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Vendor', required: true })];
        _engagementId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Engagement', required: true })];
        _status_decorators = [(0, mongoose_1.Prop)({
                required: true,
                enum: ['DRAFT', 'ACTIVE', 'EXPIRED', 'TERMINATED'],
                default: 'DRAFT',
            })];
        _agreementSummary_decorators = [(0, mongoose_1.Prop)()];
        _expiryDate_decorators = [(0, mongoose_1.Prop)({ type: Date })];
        _contractUrl_decorators = [(0, mongoose_1.Prop)()];
        _attachmentUrls_decorators = [(0, mongoose_1.Prop)({ type: [String], default: [] })];
        __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: function (obj) { return "name" in obj; }, get: function (obj) { return obj.name; }, set: function (obj, value) { obj.name = value; } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
        __esDecorate(null, null, _contractType_decorators, { kind: "field", name: "contractType", static: false, private: false, access: { has: function (obj) { return "contractType" in obj; }, get: function (obj) { return obj.contractType; }, set: function (obj, value) { obj.contractType = value; } }, metadata: _metadata }, _contractType_initializers, _contractType_extraInitializers);
        __esDecorate(null, null, _vendorId_decorators, { kind: "field", name: "vendorId", static: false, private: false, access: { has: function (obj) { return "vendorId" in obj; }, get: function (obj) { return obj.vendorId; }, set: function (obj, value) { obj.vendorId = value; } }, metadata: _metadata }, _vendorId_initializers, _vendorId_extraInitializers);
        __esDecorate(null, null, _engagementId_decorators, { kind: "field", name: "engagementId", static: false, private: false, access: { has: function (obj) { return "engagementId" in obj; }, get: function (obj) { return obj.engagementId; }, set: function (obj, value) { obj.engagementId = value; } }, metadata: _metadata }, _engagementId_initializers, _engagementId_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: function (obj) { return "status" in obj; }, get: function (obj) { return obj.status; }, set: function (obj, value) { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, null, _agreementSummary_decorators, { kind: "field", name: "agreementSummary", static: false, private: false, access: { has: function (obj) { return "agreementSummary" in obj; }, get: function (obj) { return obj.agreementSummary; }, set: function (obj, value) { obj.agreementSummary = value; } }, metadata: _metadata }, _agreementSummary_initializers, _agreementSummary_extraInitializers);
        __esDecorate(null, null, _expiryDate_decorators, { kind: "field", name: "expiryDate", static: false, private: false, access: { has: function (obj) { return "expiryDate" in obj; }, get: function (obj) { return obj.expiryDate; }, set: function (obj, value) { obj.expiryDate = value; } }, metadata: _metadata }, _expiryDate_initializers, _expiryDate_extraInitializers);
        __esDecorate(null, null, _contractUrl_decorators, { kind: "field", name: "contractUrl", static: false, private: false, access: { has: function (obj) { return "contractUrl" in obj; }, get: function (obj) { return obj.contractUrl; }, set: function (obj, value) { obj.contractUrl = value; } }, metadata: _metadata }, _contractUrl_initializers, _contractUrl_extraInitializers);
        __esDecorate(null, null, _attachmentUrls_decorators, { kind: "field", name: "attachmentUrls", static: false, private: false, access: { has: function (obj) { return "attachmentUrls" in obj; }, get: function (obj) { return obj.attachmentUrls; }, set: function (obj, value) { obj.attachmentUrls = value; } }, metadata: _metadata }, _attachmentUrls_initializers, _attachmentUrls_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Contract = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Contract = _classThis;
}();
exports.Contract = Contract;
exports.ContractSchema = mongoose_1.SchemaFactory.createForClass(Contract);
