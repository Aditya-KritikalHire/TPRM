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
exports.AssessmentResponseSchema = exports.AssessmentResponse = void 0;
var mongoose_1 = require("@nestjs/mongoose");
var mongoose_2 = require("mongoose");
var AssessmentResponse = function () {
    var _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _assessmentId_decorators;
    var _assessmentId_initializers = [];
    var _assessmentId_extraInitializers = [];
    var _questionId_decorators;
    var _questionId_initializers = [];
    var _questionId_extraInitializers = [];
    var _questionText_decorators;
    var _questionText_initializers = [];
    var _questionText_extraInitializers = [];
    var _answerText_decorators;
    var _answerText_initializers = [];
    var _answerText_extraInitializers = [];
    var _evidenceUrl_decorators;
    var _evidenceUrl_initializers = [];
    var _evidenceUrl_extraInitializers = [];
    var _score_decorators;
    var _score_initializers = [];
    var _score_extraInitializers = [];
    var _internalComment_decorators;
    var _internalComment_initializers = [];
    var _internalComment_extraInitializers = [];
    var AssessmentResponse = _classThis = /** @class */ (function () {
        function AssessmentResponse_1() {
            this.assessmentId = __runInitializers(this, _assessmentId_initializers, void 0);
            this.questionId = (__runInitializers(this, _assessmentId_extraInitializers), __runInitializers(this, _questionId_initializers, void 0));
            this.questionText = (__runInitializers(this, _questionId_extraInitializers), __runInitializers(this, _questionText_initializers, void 0));
            this.answerText = (__runInitializers(this, _questionText_extraInitializers), __runInitializers(this, _answerText_initializers, void 0));
            this.evidenceUrl = (__runInitializers(this, _answerText_extraInitializers), __runInitializers(this, _evidenceUrl_initializers, void 0));
            this.score = (__runInitializers(this, _evidenceUrl_extraInitializers), __runInitializers(this, _score_initializers, void 0));
            this.internalComment = (__runInitializers(this, _score_extraInitializers), __runInitializers(this, _internalComment_initializers, void 0));
            __runInitializers(this, _internalComment_extraInitializers);
        }
        return AssessmentResponse_1;
    }());
    __setFunctionName(_classThis, "AssessmentResponse");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _assessmentId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Assessment', required: true })];
        _questionId_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _questionText_decorators = [(0, mongoose_1.Prop)()];
        _answerText_decorators = [(0, mongoose_1.Prop)()];
        _evidenceUrl_decorators = [(0, mongoose_1.Prop)()];
        _score_decorators = [(0, mongoose_1.Prop)({ type: Number, default: 0 })];
        _internalComment_decorators = [(0, mongoose_1.Prop)()];
        __esDecorate(null, null, _assessmentId_decorators, { kind: "field", name: "assessmentId", static: false, private: false, access: { has: function (obj) { return "assessmentId" in obj; }, get: function (obj) { return obj.assessmentId; }, set: function (obj, value) { obj.assessmentId = value; } }, metadata: _metadata }, _assessmentId_initializers, _assessmentId_extraInitializers);
        __esDecorate(null, null, _questionId_decorators, { kind: "field", name: "questionId", static: false, private: false, access: { has: function (obj) { return "questionId" in obj; }, get: function (obj) { return obj.questionId; }, set: function (obj, value) { obj.questionId = value; } }, metadata: _metadata }, _questionId_initializers, _questionId_extraInitializers);
        __esDecorate(null, null, _questionText_decorators, { kind: "field", name: "questionText", static: false, private: false, access: { has: function (obj) { return "questionText" in obj; }, get: function (obj) { return obj.questionText; }, set: function (obj, value) { obj.questionText = value; } }, metadata: _metadata }, _questionText_initializers, _questionText_extraInitializers);
        __esDecorate(null, null, _answerText_decorators, { kind: "field", name: "answerText", static: false, private: false, access: { has: function (obj) { return "answerText" in obj; }, get: function (obj) { return obj.answerText; }, set: function (obj, value) { obj.answerText = value; } }, metadata: _metadata }, _answerText_initializers, _answerText_extraInitializers);
        __esDecorate(null, null, _evidenceUrl_decorators, { kind: "field", name: "evidenceUrl", static: false, private: false, access: { has: function (obj) { return "evidenceUrl" in obj; }, get: function (obj) { return obj.evidenceUrl; }, set: function (obj, value) { obj.evidenceUrl = value; } }, metadata: _metadata }, _evidenceUrl_initializers, _evidenceUrl_extraInitializers);
        __esDecorate(null, null, _score_decorators, { kind: "field", name: "score", static: false, private: false, access: { has: function (obj) { return "score" in obj; }, get: function (obj) { return obj.score; }, set: function (obj, value) { obj.score = value; } }, metadata: _metadata }, _score_initializers, _score_extraInitializers);
        __esDecorate(null, null, _internalComment_decorators, { kind: "field", name: "internalComment", static: false, private: false, access: { has: function (obj) { return "internalComment" in obj; }, get: function (obj) { return obj.internalComment; }, set: function (obj, value) { obj.internalComment = value; } }, metadata: _metadata }, _internalComment_initializers, _internalComment_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AssessmentResponse = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AssessmentResponse = _classThis;
}();
exports.AssessmentResponse = AssessmentResponse;
exports.AssessmentResponseSchema = mongoose_1.SchemaFactory.createForClass(AssessmentResponse);
