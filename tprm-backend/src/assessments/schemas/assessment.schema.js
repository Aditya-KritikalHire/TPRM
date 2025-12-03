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
exports.AssessmentSchema = exports.Assessment = void 0;
var mongoose_1 = require("@nestjs/mongoose");
var mongoose_2 = require("mongoose");
var Assessment = function () {
    var _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _scheduleId_decorators;
    var _scheduleId_initializers = [];
    var _scheduleId_extraInitializers = [];
    var _vendorId_decorators;
    var _vendorId_initializers = [];
    var _vendorId_extraInitializers = [];
    var _engagementId_decorators;
    var _engagementId_initializers = [];
    var _engagementId_extraInitializers = [];
    var _status_decorators;
    var _status_initializers = [];
    var _status_extraInitializers = [];
    var _overallScore_decorators;
    var _overallScore_initializers = [];
    var _overallScore_extraInitializers = [];
    var _riskRating_decorators;
    var _riskRating_initializers = [];
    var _riskRating_extraInitializers = [];
    var Assessment = _classThis = /** @class */ (function () {
        function Assessment_1() {
            this.scheduleId = __runInitializers(this, _scheduleId_initializers, void 0);
            this.vendorId = (__runInitializers(this, _scheduleId_extraInitializers), __runInitializers(this, _vendorId_initializers, void 0));
            this.engagementId = (__runInitializers(this, _vendorId_extraInitializers), __runInitializers(this, _engagementId_initializers, void 0));
            this.status = (__runInitializers(this, _engagementId_extraInitializers), __runInitializers(this, _status_initializers, void 0));
            this.overallScore = (__runInitializers(this, _status_extraInitializers), __runInitializers(this, _overallScore_initializers, void 0));
            this.riskRating = (__runInitializers(this, _overallScore_extraInitializers), __runInitializers(this, _riskRating_initializers, void 0));
            __runInitializers(this, _riskRating_extraInitializers);
        }
        return Assessment_1;
    }());
    __setFunctionName(_classThis, "Assessment");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _scheduleId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Schedule', required: true })];
        _vendorId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Vendor', required: true })];
        _engagementId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Engagement', required: true })];
        _status_decorators = [(0, mongoose_1.Prop)({
                enum: [
                    'NOT_STARTED',
                    'IN_PROGRESS',
                    'SUBMITTED',
                    'UNDER_REVIEW',
                    'COMPLETED',
                ],
                default: 'NOT_STARTED',
            })];
        _overallScore_decorators = [(0, mongoose_1.Prop)({ type: Number, default: 0 })];
        _riskRating_decorators = [(0, mongoose_1.Prop)({
                enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
                default: 'LOW',
            })];
        __esDecorate(null, null, _scheduleId_decorators, { kind: "field", name: "scheduleId", static: false, private: false, access: { has: function (obj) { return "scheduleId" in obj; }, get: function (obj) { return obj.scheduleId; }, set: function (obj, value) { obj.scheduleId = value; } }, metadata: _metadata }, _scheduleId_initializers, _scheduleId_extraInitializers);
        __esDecorate(null, null, _vendorId_decorators, { kind: "field", name: "vendorId", static: false, private: false, access: { has: function (obj) { return "vendorId" in obj; }, get: function (obj) { return obj.vendorId; }, set: function (obj, value) { obj.vendorId = value; } }, metadata: _metadata }, _vendorId_initializers, _vendorId_extraInitializers);
        __esDecorate(null, null, _engagementId_decorators, { kind: "field", name: "engagementId", static: false, private: false, access: { has: function (obj) { return "engagementId" in obj; }, get: function (obj) { return obj.engagementId; }, set: function (obj, value) { obj.engagementId = value; } }, metadata: _metadata }, _engagementId_initializers, _engagementId_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: function (obj) { return "status" in obj; }, get: function (obj) { return obj.status; }, set: function (obj, value) { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, null, _overallScore_decorators, { kind: "field", name: "overallScore", static: false, private: false, access: { has: function (obj) { return "overallScore" in obj; }, get: function (obj) { return obj.overallScore; }, set: function (obj, value) { obj.overallScore = value; } }, metadata: _metadata }, _overallScore_initializers, _overallScore_extraInitializers);
        __esDecorate(null, null, _riskRating_decorators, { kind: "field", name: "riskRating", static: false, private: false, access: { has: function (obj) { return "riskRating" in obj; }, get: function (obj) { return obj.riskRating; }, set: function (obj, value) { obj.riskRating = value; } }, metadata: _metadata }, _riskRating_initializers, _riskRating_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Assessment = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Assessment = _classThis;
}();
exports.Assessment = Assessment;
exports.AssessmentSchema = mongoose_1.SchemaFactory.createForClass(Assessment);
