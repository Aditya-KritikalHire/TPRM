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
exports.EngagementSchema = exports.Engagement = void 0;
var mongoose_1 = require("@nestjs/mongoose");
var mongoose_2 = require("mongoose");
var Engagement = function () {
    var _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _vendorId_decorators;
    var _vendorId_initializers = [];
    var _vendorId_extraInitializers = [];
    var _name_decorators;
    var _name_initializers = [];
    var _name_extraInitializers = [];
    var _scope_decorators;
    var _scope_initializers = [];
    var _scope_extraInitializers = [];
    var _security_decorators;
    var _security_initializers = [];
    var _security_extraInitializers = [];
    var _data_decorators;
    var _data_initializers = [];
    var _data_extraInitializers = [];
    var _inherentRiskLevel_decorators;
    var _inherentRiskLevel_initializers = [];
    var _inherentRiskLevel_extraInitializers = [];
    var _inherentRiskScore_decorators;
    var _inherentRiskScore_initializers = [];
    var _inherentRiskScore_extraInitializers = [];
    var _status_decorators;
    var _status_initializers = [];
    var _status_extraInitializers = [];
    var Engagement = _classThis = /** @class */ (function () {
        function Engagement_1() {
            this.vendorId = __runInitializers(this, _vendorId_initializers, void 0);
            this.name = (__runInitializers(this, _vendorId_extraInitializers), __runInitializers(this, _name_initializers, void 0));
            this.scope = (__runInitializers(this, _name_extraInitializers), __runInitializers(this, _scope_initializers, void 0));
            this.security = (__runInitializers(this, _scope_extraInitializers), __runInitializers(this, _security_initializers, void 0));
            this.data = (__runInitializers(this, _security_extraInitializers), __runInitializers(this, _data_initializers, void 0));
            this.inherentRiskLevel = (__runInitializers(this, _data_extraInitializers), __runInitializers(this, _inherentRiskLevel_initializers, void 0));
            this.inherentRiskScore = (__runInitializers(this, _inherentRiskLevel_extraInitializers), __runInitializers(this, _inherentRiskScore_initializers, void 0));
            this.status = (__runInitializers(this, _inherentRiskScore_extraInitializers), __runInitializers(this, _status_initializers, void 0));
            __runInitializers(this, _status_extraInitializers);
        }
        return Engagement_1;
    }());
    __setFunctionName(_classThis, "Engagement");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _vendorId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Vendor', required: true })];
        _name_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _scope_decorators = [(0, mongoose_1.Prop)()];
        _security_decorators = [(0, mongoose_1.Prop)()];
        _data_decorators = [(0, mongoose_1.Prop)()];
        _inherentRiskLevel_decorators = [(0, mongoose_1.Prop)({ enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'LOW' })];
        _inherentRiskScore_decorators = [(0, mongoose_1.Prop)({ type: Number, default: 0 })];
        _status_decorators = [(0, mongoose_1.Prop)({ enum: ['ACTIVE', 'INACTIVE'], default: 'ACTIVE' })];
        __esDecorate(null, null, _vendorId_decorators, { kind: "field", name: "vendorId", static: false, private: false, access: { has: function (obj) { return "vendorId" in obj; }, get: function (obj) { return obj.vendorId; }, set: function (obj, value) { obj.vendorId = value; } }, metadata: _metadata }, _vendorId_initializers, _vendorId_extraInitializers);
        __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: function (obj) { return "name" in obj; }, get: function (obj) { return obj.name; }, set: function (obj, value) { obj.name = value; } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
        __esDecorate(null, null, _scope_decorators, { kind: "field", name: "scope", static: false, private: false, access: { has: function (obj) { return "scope" in obj; }, get: function (obj) { return obj.scope; }, set: function (obj, value) { obj.scope = value; } }, metadata: _metadata }, _scope_initializers, _scope_extraInitializers);
        __esDecorate(null, null, _security_decorators, { kind: "field", name: "security", static: false, private: false, access: { has: function (obj) { return "security" in obj; }, get: function (obj) { return obj.security; }, set: function (obj, value) { obj.security = value; } }, metadata: _metadata }, _security_initializers, _security_extraInitializers);
        __esDecorate(null, null, _data_decorators, { kind: "field", name: "data", static: false, private: false, access: { has: function (obj) { return "data" in obj; }, get: function (obj) { return obj.data; }, set: function (obj, value) { obj.data = value; } }, metadata: _metadata }, _data_initializers, _data_extraInitializers);
        __esDecorate(null, null, _inherentRiskLevel_decorators, { kind: "field", name: "inherentRiskLevel", static: false, private: false, access: { has: function (obj) { return "inherentRiskLevel" in obj; }, get: function (obj) { return obj.inherentRiskLevel; }, set: function (obj, value) { obj.inherentRiskLevel = value; } }, metadata: _metadata }, _inherentRiskLevel_initializers, _inherentRiskLevel_extraInitializers);
        __esDecorate(null, null, _inherentRiskScore_decorators, { kind: "field", name: "inherentRiskScore", static: false, private: false, access: { has: function (obj) { return "inherentRiskScore" in obj; }, get: function (obj) { return obj.inherentRiskScore; }, set: function (obj, value) { obj.inherentRiskScore = value; } }, metadata: _metadata }, _inherentRiskScore_initializers, _inherentRiskScore_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: function (obj) { return "status" in obj; }, get: function (obj) { return obj.status; }, set: function (obj, value) { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Engagement = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Engagement = _classThis;
}();
exports.Engagement = Engagement;
exports.EngagementSchema = mongoose_1.SchemaFactory.createForClass(Engagement);
