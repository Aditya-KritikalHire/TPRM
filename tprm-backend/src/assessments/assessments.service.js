"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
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
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssessmentsService = void 0;
var common_1 = require("@nestjs/common");
var mongoose_1 = require("mongoose");
var AssessmentsService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var AssessmentsService = _classThis = /** @class */ (function () {
        function AssessmentsService_1(assessmentModel, responseModel) {
            this.assessmentModel = assessmentModel;
            this.responseModel = responseModel;
        }
        AssessmentsService_1.prototype.ensureObjectId = function (id, label) {
            if (!mongoose_1.Types.ObjectId.isValid(id)) {
                throw new common_1.BadRequestException("Invalid ".concat(label));
            }
            return new mongoose_1.Types.ObjectId(id);
        };
        AssessmentsService_1.prototype.create = function (dto) {
            return __awaiter(this, void 0, void 0, function () {
                var vendorId, engagementId, scheduleId, assessment;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            vendorId = this.ensureObjectId(dto.vendorId, 'vendorId');
                            engagementId = this.ensureObjectId(dto.engagementId, 'engagementId');
                            scheduleId = this.ensureObjectId(dto.scheduleId, 'scheduleId');
                            return [4 /*yield*/, this.assessmentModel.create({
                                    vendorId: vendorId,
                                    engagementId: engagementId,
                                    scheduleId: scheduleId,
                                    status: 'NOT_STARTED',
                                    overallScore: 0,
                                    riskRating: 'LOW',
                                })];
                        case 1:
                            assessment = _a.sent();
                            return [2 /*return*/, assessment.toObject()];
                    }
                });
            });
        };
        AssessmentsService_1.prototype.createForSchedule = function (payload) {
            return __awaiter(this, void 0, void 0, function () {
                var assessment;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.create(payload)];
                        case 1:
                            assessment = _a.sent();
                            return [4 /*yield*/, this.createInitialResponses(assessment._id.toString(), payload.questionnaireTemplateId)];
                        case 2:
                            _a.sent();
                            return [2 /*return*/, assessment];
                    }
                });
            });
        };
        AssessmentsService_1.prototype.findAll = function (params) {
            return __awaiter(this, void 0, void 0, function () {
                var filter;
                return __generator(this, function (_a) {
                    filter = {};
                    if (params.vendorId) {
                        filter.vendorId = this.ensureObjectId(params.vendorId, 'vendorId');
                    }
                    if (params.engagementId) {
                        filter.engagementId = this.ensureObjectId(params.engagementId, 'engagementId');
                    }
                    return [2 /*return*/, this.assessmentModel.find(filter).lean()];
                });
            });
        };
        AssessmentsService_1.prototype.findOneWithResponses = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var objectId, assessment, responses;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            objectId = this.ensureObjectId(id, 'assessment id');
                            return [4 /*yield*/, this.assessmentModel.findById(objectId).lean()];
                        case 1:
                            assessment = _a.sent();
                            if (!assessment) {
                                throw new common_1.NotFoundException('Assessment not found');
                            }
                            return [4 /*yield*/, this.responseModel
                                    .find({ assessmentId: assessment._id })
                                    .lean()];
                        case 2:
                            responses = _a.sent();
                            return [2 /*return*/, __assign(__assign({}, assessment), { responses: responses })];
                    }
                });
            });
        };
        AssessmentsService_1.prototype.createInitialResponses = function (assessmentId, questionnaireTemplateId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: 
                        // In absence of a question bank, seed a placeholder response so UI has something to render.
                        return [4 /*yield*/, this.responseModel.create({
                                assessmentId: this.ensureObjectId(assessmentId, 'assessment id'),
                                questionId: questionnaireTemplateId || 'TEMPLATE_PLACEHOLDER',
                                questionText: questionnaireTemplateId
                                    ? "Questionnaire ".concat(questionnaireTemplateId, " - placeholder question")
                                    : 'Placeholder question',
                                answerText: '',
                                evidenceUrl: '',
                                score: 0,
                                internalComment: '',
                            })];
                        case 1:
                            // In absence of a question bank, seed a placeholder response so UI has something to render.
                            _a.sent();
                            return [2 /*return*/];
                    }
                });
            });
        };
        AssessmentsService_1.prototype.submitAnswers = function (id, dto) {
            return __awaiter(this, void 0, void 0, function () {
                var objectId, _i, _a, resp;
                var _b;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            objectId = this.ensureObjectId(id, 'assessment id');
                            _i = 0, _a = dto.responses || [];
                            _c.label = 1;
                        case 1:
                            if (!(_i < _a.length)) return [3 /*break*/, 4];
                            resp = _a[_i];
                            return [4 /*yield*/, this.responseModel.findByIdAndUpdate(resp.responseId, {
                                    answerText: resp.answerText,
                                    evidenceUrl: (_b = resp.evidenceUrl) !== null && _b !== void 0 ? _b : null,
                                }, { new: true })];
                        case 2:
                            _c.sent();
                            _c.label = 3;
                        case 3:
                            _i++;
                            return [3 /*break*/, 1];
                        case 4: return [4 /*yield*/, this.assessmentModel.findByIdAndUpdate(objectId, {
                                status: 'SUBMITTED',
                            })];
                        case 5:
                            _c.sent();
                            return [2 /*return*/, this.findOneWithResponses(id)];
                    }
                });
            });
        };
        AssessmentsService_1.prototype.reviewAndScore = function (id, dto) {
            return __awaiter(this, void 0, void 0, function () {
                var objectId, _i, _a, resp;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            objectId = this.ensureObjectId(id, 'assessment id');
                            _i = 0, _a = dto.responses || [];
                            _b.label = 1;
                        case 1:
                            if (!(_i < _a.length)) return [3 /*break*/, 4];
                            resp = _a[_i];
                            return [4 /*yield*/, this.responseModel.findByIdAndUpdate(resp.responseId, {
                                    score: resp.score,
                                    internalComment: resp.internalComment,
                                }, { new: true })];
                        case 2:
                            _b.sent();
                            _b.label = 3;
                        case 3:
                            _i++;
                            return [3 /*break*/, 1];
                        case 4: return [4 /*yield*/, this.assessmentModel.findByIdAndUpdate(objectId, {
                                overallScore: dto.overallScore,
                                riskRating: dto.finalRiskRating,
                                status: 'UNDER_REVIEW',
                            })];
                        case 5:
                            _b.sent();
                            return [2 /*return*/, this.findOneWithResponses(id)];
                    }
                });
            });
        };
        AssessmentsService_1.prototype.update = function (id, dto) {
            return __awaiter(this, void 0, void 0, function () {
                var objectId, update, updated, responses;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            objectId = this.ensureObjectId(id, 'assessment id');
                            update = {};
                            if (dto.vendorId) {
                                update.vendorId = this.ensureObjectId(dto.vendorId, 'vendorId');
                            }
                            if (dto.engagementId) {
                                update.engagementId = this.ensureObjectId(dto.engagementId, 'engagementId');
                            }
                            if (dto.scheduleId) {
                                update.scheduleId = this.ensureObjectId(dto.scheduleId, 'scheduleId');
                            }
                            if (dto.status) {
                                update.status = dto.status;
                            }
                            if (typeof dto.overallScore === 'number') {
                                update.overallScore = dto.overallScore;
                            }
                            if (dto.finalRiskRating) {
                                update.riskRating = dto.finalRiskRating;
                            }
                            if (Object.keys(update).length === 0) {
                                throw new common_1.BadRequestException('No valid fields provided to update');
                            }
                            return [4 /*yield*/, this.assessmentModel
                                    .findByIdAndUpdate(objectId, { $set: update }, { new: true })
                                    .lean()
                                    .exec()];
                        case 1:
                            updated = _a.sent();
                            if (!updated) {
                                throw new common_1.NotFoundException('Assessment not found');
                            }
                            return [4 /*yield*/, this.responseModel
                                    .find({ assessmentId: updated._id })
                                    .lean()
                                    .exec()];
                        case 2:
                            responses = _a.sent();
                            return [2 /*return*/, __assign(__assign({}, updated), { responses: responses })];
                    }
                });
            });
        };
        AssessmentsService_1.prototype.delete = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var objectId, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            objectId = this.ensureObjectId(id, 'assessment id');
                            return [4 /*yield*/, this.responseModel.deleteMany({ assessmentId: objectId }).exec()];
                        case 1:
                            _a.sent();
                            return [4 /*yield*/, this.assessmentModel.deleteOne({ _id: objectId }).exec()];
                        case 2:
                            result = _a.sent();
                            if (result.deletedCount === 0) {
                                throw new common_1.NotFoundException('Assessment not found');
                            }
                            return [2 /*return*/, { message: 'Assessment deleted successfully' }];
                    }
                });
            });
        };
        return AssessmentsService_1;
    }());
    __setFunctionName(_classThis, "AssessmentsService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AssessmentsService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AssessmentsService = _classThis;
}();
exports.AssessmentsService = AssessmentsService;
