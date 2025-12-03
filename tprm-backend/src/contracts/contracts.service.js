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
exports.ContractsService = void 0;
var common_1 = require("@nestjs/common");
var mongoose_1 = require("mongoose");
var fs_1 = require("fs");
var path = require("path");
var ContractsService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var ContractsService = _classThis = /** @class */ (function () {
        function ContractsService_1(contractModel) {
            this.contractModel = contractModel;
        }
        ContractsService_1.prototype.applyExpiryStatus = function (contracts) {
            return __awaiter(this, void 0, void 0, function () {
                var now, updates, normalized;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            now = new Date();
                            updates = [];
                            normalized = contracts.map(function (c) {
                                if (c.expiryDate &&
                                    new Date(c.expiryDate) < now &&
                                    c.status !== 'EXPIRED' &&
                                    c.status !== 'TERMINATED') {
                                    updates.push(_this.contractModel
                                        .findByIdAndUpdate(c._id, { $set: { status: 'EXPIRED' } }, { new: true })
                                        .lean()
                                        .exec());
                                    return __assign(__assign({}, c), { status: 'EXPIRED' });
                                }
                                return c;
                            });
                            if (!updates.length) return [3 /*break*/, 2];
                            return [4 /*yield*/, Promise.allSettled(updates)];
                        case 1:
                            _a.sent();
                            _a.label = 2;
                        case 2: return [2 /*return*/, normalized];
                    }
                });
            });
        };
        // Create new contract
        ContractsService_1.prototype.create = function (dto) {
            return __awaiter(this, void 0, void 0, function () {
                var contract;
                var _a, _b, _c, _d, _e;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            if (!mongoose_1.Types.ObjectId.isValid(dto.vendorId)) {
                                throw new common_1.BadRequestException('Invalid vendorId');
                            }
                            if (!mongoose_1.Types.ObjectId.isValid(dto.engagementId)) {
                                throw new common_1.BadRequestException('Invalid engagementId');
                            }
                            return [4 /*yield*/, this.contractModel.create({
                                    name: dto.name,
                                    contractType: (_a = dto.contractType) !== null && _a !== void 0 ? _a : 'OTHER',
                                    vendorId: new mongoose_1.Types.ObjectId(dto.vendorId),
                                    engagementId: new mongoose_1.Types.ObjectId(dto.engagementId),
                                    status: (_b = dto.status) !== null && _b !== void 0 ? _b : 'DRAFT',
                                    agreementSummary: (_c = dto.agreementSummary) !== null && _c !== void 0 ? _c : null,
                                    expiryDate: dto.expiryDate ? new Date(dto.expiryDate) : null,
                                    contractUrl: (_d = dto.contractUrl) !== null && _d !== void 0 ? _d : null,
                                    attachmentUrls: ((_e = dto.attachmentUrls) === null || _e === void 0 ? void 0 : _e.filter(function (a) { return typeof a === 'string' && a.trim(); })) || [],
                                })];
                        case 1:
                            contract = _f.sent();
                            return [2 /*return*/, contract.toObject()];
                    }
                });
            });
        };
        // List contracts (optionally filter by vendor or engagement)
        ContractsService_1.prototype.findAll = function (params) {
            return __awaiter(this, void 0, void 0, function () {
                var filter, results;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            filter = {};
                            if (params.vendorId) {
                                if (!mongoose_1.Types.ObjectId.isValid(params.vendorId)) {
                                    throw new common_1.BadRequestException('Invalid vendorId');
                                }
                                filter.vendorId = new mongoose_1.Types.ObjectId(params.vendorId);
                            }
                            if (params.engagementId) {
                                if (!mongoose_1.Types.ObjectId.isValid(params.engagementId)) {
                                    throw new common_1.BadRequestException('Invalid engagementId');
                                }
                                filter.engagementId = new mongoose_1.Types.ObjectId(params.engagementId);
                            }
                            return [4 /*yield*/, this.contractModel.find(filter).lean().exec()];
                        case 1:
                            results = _a.sent();
                            return [2 /*return*/, this.applyExpiryStatus(results)];
                    }
                });
            });
        };
        // Get one by id
        ContractsService_1.prototype.findOne = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var contract, normalized;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!mongoose_1.Types.ObjectId.isValid(id)) {
                                throw new common_1.BadRequestException('Invalid contract id');
                            }
                            return [4 /*yield*/, this.contractModel.findById(id).lean().exec()];
                        case 1:
                            contract = _a.sent();
                            if (!contract) {
                                throw new common_1.NotFoundException('Contract not found');
                            }
                            return [4 /*yield*/, this.applyExpiryStatus([contract])];
                        case 2:
                            normalized = (_a.sent())[0];
                            return [2 /*return*/, normalized];
                    }
                });
            });
        };
        // Update contract
        ContractsService_1.prototype.update = function (id, dto) {
            return __awaiter(this, void 0, void 0, function () {
                var update, updated;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!mongoose_1.Types.ObjectId.isValid(id)) {
                                throw new common_1.BadRequestException('Invalid contract id');
                            }
                            update = {};
                            if (dto.name)
                                update.name = dto.name;
                            if (dto.contractType)
                                update.contractType = dto.contractType;
                            if (dto.status)
                                update.status = dto.status;
                            if (dto.agreementSummary !== undefined)
                                update.agreementSummary = dto.agreementSummary;
                            if (dto.expiryDate)
                                update.expiryDate = new Date(dto.expiryDate);
                            if (dto.contractUrl !== undefined)
                                update.contractUrl = dto.contractUrl;
                            if (dto.attachmentUrls)
                                update.attachmentUrls = dto.attachmentUrls;
                            if (dto.vendorId) {
                                if (!mongoose_1.Types.ObjectId.isValid(dto.vendorId)) {
                                    throw new common_1.BadRequestException('Invalid vendorId');
                                }
                                update.vendorId = new mongoose_1.Types.ObjectId(dto.vendorId);
                            }
                            if (dto.engagementId) {
                                if (!mongoose_1.Types.ObjectId.isValid(dto.engagementId)) {
                                    throw new common_1.BadRequestException('Invalid engagementId');
                                }
                                update.engagementId = new mongoose_1.Types.ObjectId(dto.engagementId);
                            }
                            if (Object.keys(update).length === 0) {
                                throw new common_1.BadRequestException('No valid fields provided to update');
                            }
                            if (dto.attachmentUrls !== undefined) {
                                update.attachmentUrls = dto.attachmentUrls.filter(function (a) { return typeof a === 'string' && a.trim(); });
                            }
                            if (dto.contractUrl !== undefined) {
                                update.contractUrl = dto.contractUrl;
                            }
                            return [4 /*yield*/, this.contractModel
                                    .findByIdAndUpdate(id, { $set: update }, { new: true })
                                    .lean()
                                    .exec()];
                        case 1:
                            updated = _a.sent();
                            return [2 /*return*/, updated];
                    }
                });
            });
        };
        // Attach a file to a contract (accept any format)
        ContractsService_1.prototype.addAttachment = function (id, file) {
            return __awaiter(this, void 0, void 0, function () {
                var publicPath, updated;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!mongoose_1.Types.ObjectId.isValid(id)) {
                                throw new common_1.BadRequestException('Invalid contract id');
                            }
                            if (!file) {
                                throw new common_1.BadRequestException('No file uploaded');
                            }
                            publicPath = "/contracts/files/".concat(file.filename);
                            return [4 /*yield*/, this.contractModel
                                    .findByIdAndUpdate(id, { $push: { attachmentUrls: publicPath } }, { new: true })
                                    .lean()
                                    .exec()];
                        case 1:
                            updated = _a.sent();
                            if (!updated) {
                                throw new common_1.NotFoundException('Contract not found');
                            }
                            return [2 /*return*/, updated];
                    }
                });
            });
        };
        // Stream an attachment back to the client
        ContractsService_1.prototype.streamAttachment = function (fileName, res) {
            var filePath = path.join(process.cwd(), 'uploads', 'contracts', fileName);
            if (!(0, fs_1.existsSync)(filePath)) {
                throw new common_1.NotFoundException('File not found');
            }
            return res.sendFile(filePath);
        };
        // Delete contract
        ContractsService_1.prototype.delete = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!mongoose_1.Types.ObjectId.isValid(id)) {
                                throw new common_1.BadRequestException('Invalid contract id');
                            }
                            return [4 /*yield*/, this.contractModel
                                    .deleteOne({ _id: new mongoose_1.Types.ObjectId(id) })
                                    .exec()];
                        case 1:
                            result = _a.sent();
                            if (result.deletedCount === 0) {
                                throw new common_1.NotFoundException('Contract not found');
                            }
                            return [2 /*return*/, { message: 'Contract deleted successfully' }];
                    }
                });
            });
        };
        return ContractsService_1;
    }());
    __setFunctionName(_classThis, "ContractsService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ContractsService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ContractsService = _classThis;
}();
exports.ContractsService = ContractsService;
