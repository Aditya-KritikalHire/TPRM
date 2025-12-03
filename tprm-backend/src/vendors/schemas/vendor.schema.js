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
exports.VendorSchema = exports.Vendor = void 0;
var mongoose_1 = require("@nestjs/mongoose");
var Vendor = function () {
    var _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _name_decorators;
    var _name_initializers = [];
    var _name_extraInitializers = [];
    var _description_decorators;
    var _description_initializers = [];
    var _description_extraInitializers = [];
    var _inherentRiskLevel_decorators;
    var _inherentRiskLevel_initializers = [];
    var _inherentRiskLevel_extraInitializers = [];
    var _inherentRiskScore_decorators;
    var _inherentRiskScore_initializers = [];
    var _inherentRiskScore_extraInitializers = [];
    var _tier_decorators;
    var _tier_initializers = [];
    var _tier_extraInitializers = [];
    var _loginEmail_decorators;
    var _loginEmail_initializers = [];
    var _loginEmail_extraInitializers = [];
    var Vendor = _classThis = /** @class */ (function () {
        function Vendor_1() {
            this.name = __runInitializers(this, _name_initializers, void 0);
            this.description = (__runInitializers(this, _name_extraInitializers), __runInitializers(this, _description_initializers, void 0));
            // Inherent risk and tiering
            this.inherentRiskLevel = (__runInitializers(this, _description_extraInitializers), __runInitializers(this, _inherentRiskLevel_initializers, void 0));
            this.inherentRiskScore = (__runInitializers(this, _inherentRiskLevel_extraInitializers), __runInitializers(this, _inherentRiskScore_initializers, void 0));
            this.tier = (__runInitializers(this, _inherentRiskScore_extraInitializers), __runInitializers(this, _tier_initializers, void 0));
            this.loginEmail = (__runInitializers(this, _tier_extraInitializers), __runInitializers(this, _loginEmail_initializers, void 0));
            __runInitializers(this, _loginEmail_extraInitializers);
        }
        return Vendor_1;
    }());
    __setFunctionName(_classThis, "Vendor");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _name_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _description_decorators = [(0, mongoose_1.Prop)()];
        _inherentRiskLevel_decorators = [(0, mongoose_1.Prop)({ enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'LOW' })];
        _inherentRiskScore_decorators = [(0, mongoose_1.Prop)({ type: Number, default: 0 })];
        _tier_decorators = [(0, mongoose_1.Prop)({ enum: ['TIER_1', 'TIER_2', 'TIER_3'], default: 'TIER_3' })];
        _loginEmail_decorators = [(0, mongoose_1.Prop)({ lowercase: true, trim: true })];
        __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: function (obj) { return "name" in obj; }, get: function (obj) { return obj.name; }, set: function (obj, value) { obj.name = value; } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
        __esDecorate(null, null, _description_decorators, { kind: "field", name: "description", static: false, private: false, access: { has: function (obj) { return "description" in obj; }, get: function (obj) { return obj.description; }, set: function (obj, value) { obj.description = value; } }, metadata: _metadata }, _description_initializers, _description_extraInitializers);
        __esDecorate(null, null, _inherentRiskLevel_decorators, { kind: "field", name: "inherentRiskLevel", static: false, private: false, access: { has: function (obj) { return "inherentRiskLevel" in obj; }, get: function (obj) { return obj.inherentRiskLevel; }, set: function (obj, value) { obj.inherentRiskLevel = value; } }, metadata: _metadata }, _inherentRiskLevel_initializers, _inherentRiskLevel_extraInitializers);
        __esDecorate(null, null, _inherentRiskScore_decorators, { kind: "field", name: "inherentRiskScore", static: false, private: false, access: { has: function (obj) { return "inherentRiskScore" in obj; }, get: function (obj) { return obj.inherentRiskScore; }, set: function (obj, value) { obj.inherentRiskScore = value; } }, metadata: _metadata }, _inherentRiskScore_initializers, _inherentRiskScore_extraInitializers);
        __esDecorate(null, null, _tier_decorators, { kind: "field", name: "tier", static: false, private: false, access: { has: function (obj) { return "tier" in obj; }, get: function (obj) { return obj.tier; }, set: function (obj, value) { obj.tier = value; } }, metadata: _metadata }, _tier_initializers, _tier_extraInitializers);
        __esDecorate(null, null, _loginEmail_decorators, { kind: "field", name: "loginEmail", static: false, private: false, access: { has: function (obj) { return "loginEmail" in obj; }, get: function (obj) { return obj.loginEmail; }, set: function (obj, value) { obj.loginEmail = value; } }, metadata: _metadata }, _loginEmail_initializers, _loginEmail_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Vendor = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Vendor = _classThis;
}();
exports.Vendor = Vendor;
exports.VendorSchema = mongoose_1.SchemaFactory.createForClass(Vendor);
