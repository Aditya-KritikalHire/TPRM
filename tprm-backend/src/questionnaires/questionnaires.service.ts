import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  QuestionnaireQuestion,
  QuestionnaireTemplate,
  QuestionnaireTemplateDocument,
} from './schemas/questionnaire-template.schema';
import { CreateQuestionnaireDto } from './dto/create-questionnaire.dto';

@Injectable()
export class QuestionnairesService {
  constructor(
    @InjectModel(QuestionnaireTemplate.name)
    private readonly templateModel: Model<QuestionnaireTemplateDocument>,
  ) {}

  private normalizeQuestion(input: QuestionnaireQuestion): QuestionnaireQuestion {
    if (!input) {
      throw new BadRequestException('Each question entry is required');
    }

    const questionWeight = Number(input.questionWeight);
    if (
      Number.isNaN(questionWeight) ||
      questionWeight < 1 ||
      questionWeight > 3
    ) {
      throw new BadRequestException(
        'questionWeight must be a number between 1 and 3',
      );
    }

    return {
      category: `${input.category || ''}`.trim(),
      domain: `${input.domain || ''}`.trim(),
      questionId: `${input.questionId || ''}`.trim(),
      question: `${input.question || ''}`.trim(),
      questionWeight,
    };
  }

  private validateQuestions(questions: QuestionnaireQuestion[]) {
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new BadRequestException('At least one question is required');
    }

    const seen = new Set<string>();
    const normalized = questions.map((q, idx) => {
      const question = this.normalizeQuestion(q);
      if (!question.category || !question.questionId || !question.question) {
        throw new BadRequestException(
          `Question ${idx + 1} is missing required fields (category, questionId, question)`,
        );
      }
      if (seen.has(question.questionId)) {
        throw new BadRequestException('Each questionId in questionnaires must be unique');
      }
      seen.add(question.questionId);
      return question;
    });

    return normalized;
  }

  parseQuestionsFromUpload(file: { buffer?: Buffer; originalname?: string; mimetype?: string } | any) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const isXlsx =
      file?.originalname?.toLowerCase?.().endsWith('.xlsx') ||
      file?.mimetype ===
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
      file?.mimetype?.includes('spreadsheet');

    if (isXlsx) {
      const questions = this.parseXlsxQuestions(file);
      return this.validateQuestions(questions);
    }

    const content = file.buffer?.toString('utf8') || '';
    if (!content.trim()) {
      throw new BadRequestException('Uploaded file is empty');
    }

    // Try JSON first
    let parsed: any;
    let questions: any[] | null = null;
    try {
      parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        questions = parsed;
      } else if (Array.isArray(parsed?.questions)) {
        questions = parsed.questions;
      }
    } catch {
      // not JSON, fall through to CSV
    }

    if (!questions) {
      questions = this.parseCsvQuestions(content);
    }

    const normalized = this.validateQuestions(questions as QuestionnaireQuestion[]);
    return normalized;
  }

  private parseCsvQuestions(content: string): QuestionnaireQuestion[] {
    const lines = content
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) {
      throw new BadRequestException(
        'CSV must include a header and at least one row',
      );
    }

    const normalizeKey = (h: string) =>
      h.trim().toLowerCase().replace(/[\s_-]+/g, '');
    const headerParts = lines[0]
      .split(',')
      .map((h) => normalizeKey(h));

    const idx = (key: string) => headerParts.indexOf(normalizeKey(key));
    const requiredHeaders = [
      'category',
      'domain',
      'questionid',
      'question',
      'questionweight',
    ];
    requiredHeaders.forEach((h) => {
      if (!headerParts.includes(h)) {
        throw new BadRequestException(
          `CSV missing required column: ${h} (expected header: ${requiredHeaders.join(
            ', ',
          )})`,
        );
      }
    });

    const rows: QuestionnaireQuestion[] = [];
    for (let i = 1; i < lines.length; i++) {
      const row = lines[i].split(',').map((p) => p.trim());
      if (row.every((v) => v === '')) continue;
      const questionWeight = Number(row[idx('questionweight')]);
      rows.push({
        category: row[idx('category')],
        domain: row[idx('domain')],
        questionId: row[idx('questionid')],
        question: row[idx('question')],
        questionWeight,
      });
    }
    return rows;
  }

  private parseXlsxQuestions(file: { buffer?: Buffer }) {
    if (!file?.buffer?.length) {
      throw new BadRequestException('Uploaded Excel file is empty');
    }

    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const XLSX: any = require('xlsx');
    const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    const firstSheet = workbook.SheetNames?.[0];
    if (!firstSheet) {
      throw new BadRequestException('Excel file has no sheets to parse');
    }
    const rows: any[] = XLSX.utils.sheet_to_json(
      workbook.Sheets[firstSheet],
      { defval: '' },
    );
    if (!rows.length) {
      throw new BadRequestException('Excel file has no rows to parse');
    }

    const getVal = (row: any, keys: string[]) => {
      const lower: Record<string, any> = {};
      Object.keys(row || {}).forEach((k) => {
        lower[k.toLowerCase()] = row[k];
        lower[k.toLowerCase().replace(/[\s_-]+/g, '')] = row[k];
      });
      for (const key of keys) {
        const lc = key.toLowerCase();
        const compact = lc.replace(/[\s_-]+/g, '');
        if (lower[lc] !== undefined) return lower[lc];
        if (lower[compact] !== undefined) return lower[compact];
      }
      return '';
    };

    return rows.map((r, idx) => ({
      category: getVal(r, ['category']),
      domain: getVal(r, ['domain']),
      questionId:
        getVal(r, ['question id', 'questionid', 'question_id', 'id']) ||
        `Q${idx + 1}`,
      question: getVal(r, ['questions', 'question', 'text', 'questiontext']),
      questionWeight: Number(getVal(r, ['questionweight', 'weight'])) || 1,
    }));
  }

  async create(dto: CreateQuestionnaireDto) {
    if (!dto.questionnaireName?.trim() || !dto.questionnaireId?.trim()) {
      throw new BadRequestException('questionnaireName and questionnaireId are required');
    }

    const existing = await this.templateModel
      .findOne({ questionnaireId: dto.questionnaireId.trim() })
      .lean();

    if (existing) {
      throw new BadRequestException('questionnaireId already exists');
    }

    const normalizedQuestions = this.validateQuestions(dto.questionnaires);

    const created = await this.templateModel.create({
      questionnaireName: dto.questionnaireName.trim(),
      questionnaireId: dto.questionnaireId.trim(),
      questionnaires: normalizedQuestions,
    });

    return created.toObject();
  }

  findAll() {
    return this.templateModel.find().lean();
  }

  async findByIdOrKey(idOrKey: string) {
    if (!idOrKey) {
      throw new BadRequestException('questionnaire id is required');
    }

    let template: QuestionnaireTemplate | null = null;

    if (Types.ObjectId.isValid(idOrKey)) {
      template = await this.templateModel.findById(idOrKey).lean();
    }

    if (!template) {
      template = await this.templateModel
        .findOne({ questionnaireId: idOrKey })
        .lean();
    }

    if (!template) {
      throw new NotFoundException('Questionnaire template not found');
    }

    return template;
  }
}
