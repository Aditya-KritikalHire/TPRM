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
exports.ScheduleSchema = exports.Schedule = void 0;
var mongoose_1 = require("@nestjs/mongoose");
var mongoose_2 = require("mongoose");
var Schedule = function () {
    var _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _vendorId_decorators;
    var _vendorId_initializers = [];
    var _vendorId_extraInitializers = [];
    var _engagementId_decorators;
    var _engagementId_initializers = [];
    var _engagementId_extraInitializers = [];
    var _questionnaireTemplateId_decorators;
    var _questionnaireTemplateId_initializers = [];
    var _questionnaireTemplateId_extraInitializers = [];
    var _frequency_decorators;
    var _frequency_initializers = [];
    var _frequency_extraInitializers = [];
    var _startDate_decorators;
    var _startDate_initializers = [];
    var _startDate_extraInitializers = [];
    var _nextRunDate_decorators;
    var _nextRunDate_initializers = [];
    var _nextRunDate_extraInitializers = [];
    var _ownerUserId_decorators;
    var _ownerUserId_initializers = [];
    var _ownerUserId_extraInitializers = [];
    var _scheduleType_decorators;
    var _scheduleType_initializers = [];
    var _scheduleType_extraInitializers = [];
    var _active_decorators;
    var _active_initializers = [];
    var _active_extraInitializers = [];
    var Schedule = _classThis = /** @class */ (function () {
        function Schedule_1() {
            this.vendorId = __runInitializers(this, _vendorId_initializers, void 0);
            this.engagementId = (__runInitializers(this, _vendorId_extraInitializers), __runInitializers(this, _engagementId_initializers, void 0));
            this.questionnaireTemplateId = (__runInitializers(this, _engagementId_extraInitializers), __runInitializers(this, _questionnaireTemplateId_initializers, void 0));
            this.frequency = (__runInitializers(this, _questionnaireTemplateId_extraInitializers), __runInitializers(this, _frequency_initializers, void 0));
            this.startDate = (__runInitializers(this, _frequency_extraInitializers), __runInitializers(this, _startDate_initializers, void 0));
            this.nextRunDate = (__runInitializers(this, _startDate_extraInitializers), __runInitializers(this, _nextRunDate_initializers, void 0));
            this.ownerUserId = (__runInitializers(this, _nextRunDate_extraInitializers), __runInitializers(this, _ownerUserId_initializers, void 0));
            this.scheduleType = (__runInitializers(this, _ownerUserId_extraInitializers), __runInitializers(this, _scheduleType_initializers, void 0));
            this.active = (__runInitializers(this, _scheduleType_extraInitializers), __runInitializers(this, _active_initializers, void 0));
            __runInitializers(this, _active_extraInitializers);
        }
        return Schedule_1;
    }());
    __setFunctionName(_classThis, "Schedule");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _vendorId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Vendor', required: true })];
        _engagementId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Engagement', required: true })];
        _questionnaireTemplateId_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _frequency_decorators = [(0, mongoose_1.Prop)({
                enum: ['ANNUAL', 'QUARTERLY', 'MONTHLY', 'AD_HOC'],
                default: 'ANNUAL',
            })];
        _startDate_decorators = [(0, mongoose_1.Prop)({ type: Date, required: true })];
        _nextRunDate_decorators = [(0, mongoose_1.Prop)({ type: Date, required: true })];
        _ownerUserId_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _scheduleType_decorators = [(0, mongoose_1.Prop)({ enum: ['VENDOR', 'INTERNAL'], default: 'VENDOR' })];
        _active_decorators = [(0, mongoose_1.Prop)({ default: true })];
        __esDecorate(null, null, _vendorId_decorators, { kind: "field", name: "vendorId", static: false, private: false, access: { has: function (obj) { return "vendorId" in obj; }, get: function (obj) { return obj.vendorId; }, set: function (obj, value) { obj.vendorId = value; } }, metadata: _metadata }, _vendorId_initializers, _vendorId_extraInitializers);
        __esDecorate(null, null, _engagementId_decorators, { kind: "field", name: "engagementId", static: false, private: false, access: { has: function (obj) { return "engagementId" in obj; }, get: function (obj) { return obj.engagementId; }, set: function (obj, value) { obj.engagementId = value; } }, metadata: _metadata }, _engagementId_initializers, _engagementId_extraInitializers);
        __esDecorate(null, null, _questionnaireTemplateId_decorators, { kind: "field", name: "questionnaireTemplateId", static: false, private: false, access: { has: function (obj) { return "questionnaireTemplateId" in obj; }, get: function (obj) { return obj.questionnaireTemplateId; }, set: function (obj, value) { obj.questionnaireTemplateId = value; } }, metadata: _metadata }, _questionnaireTemplateId_initializers, _questionnaireTemplateId_extraInitializers);
        __esDecorate(null, null, _frequency_decorators, { kind: "field", name: "frequency", static: false, private: false, access: { has: function (obj) { return "frequency" in obj; }, get: function (obj) { return obj.frequency; }, set: function (obj, value) { obj.frequency = value; } }, metadata: _metadata }, _frequency_initializers, _frequency_extraInitializers);
        __esDecorate(null, null, _startDate_decorators, { kind: "field", name: "startDate", static: false, private: false, access: { has: function (obj) { return "startDate" in obj; }, get: function (obj) { return obj.startDate; }, set: function (obj, value) { obj.startDate = value; } }, metadata: _metadata }, _startDate_initializers, _startDate_extraInitializers);
        __esDecorate(null, null, _nextRunDate_decorators, { kind: "field", name: "nextRunDate", static: false, private: false, access: { has: function (obj) { return "nextRunDate" in obj; }, get: function (obj) { return obj.nextRunDate; }, set: function (obj, value) { obj.nextRunDate = value; } }, metadata: _metadata }, _nextRunDate_initializers, _nextRunDate_extraInitializers);
        __esDecorate(null, null, _ownerUserId_decorators, { kind: "field", name: "ownerUserId", static: false, private: false, access: { has: function (obj) { return "ownerUserId" in obj; }, get: function (obj) { return obj.ownerUserId; }, set: function (obj, value) { obj.ownerUserId = value; } }, metadata: _metadata }, _ownerUserId_initializers, _ownerUserId_extraInitializers);
        __esDecorate(null, null, _scheduleType_decorators, { kind: "field", name: "scheduleType", static: false, private: false, access: { has: function (obj) { return "scheduleType" in obj; }, get: function (obj) { return obj.scheduleType; }, set: function (obj, value) { obj.scheduleType = value; } }, metadata: _metadata }, _scheduleType_initializers, _scheduleType_extraInitializers);
        __esDecorate(null, null, _active_decorators, { kind: "field", name: "active", static: false, private: false, access: { has: function (obj) { return "active" in obj; }, get: function (obj) { return obj.active; }, set: function (obj, value) { obj.active = value; } }, metadata: _metadata }, _active_initializers, _active_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Schedule = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Schedule = _classThis;
}();
exports.Schedule = Schedule;
exports.ScheduleSchema = mongoose_1.SchemaFactory.createForClass(Schedule);
