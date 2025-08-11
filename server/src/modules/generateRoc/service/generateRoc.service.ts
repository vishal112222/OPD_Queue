import * as fs from "fs";
import * as path from "path";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import { Injectable, NotFoundException } from "@nestjs/common";
import { AppendixService } from "src/modules/appendix/service/appendix.service";
import { RocDataPartOneService } from "src/modules/part-I-assessment-overview/service/roc-data-part-one.service";
import { RocControlFindingService } from "src/modules/RocControlFinding/service/rocControlFinding.service";
import { RocControlDataResponse } from "src/modules/RocControlFinding/dtos/RocControlFinding.dto";
import { EvidenceDto } from "src/modules/assessmentTask/dtos/assessmentTask.dto";

// ==================== TYPE DEFINITIONS ====================

type FlatMapping = string;

interface RepeatMapping {
  repeat: true;
  source: string;
  fields: Record<string, string>;
}

type MappingEntry = FlatMapping | RepeatMapping;

interface RocData {
  projectId: string;
  partOneData: any;
  controlFindings: RocControlDataResponse[];
  appendixData: any[];
}

interface TemplateContext {
  [key: string]: any;
}

interface GroupedEvidence {
  document: string[];
  interview: string[];
  others: string[];
}

// ==================== CONSTANTS ====================

const DOCUMENT_COMPRESSION_LEVEL = 9;
const CHECKBOX_CHECKED = "☑";
const CHECKBOX_UNCHECKED = "☐";
const DEFAULT_PLACEHOLDER = "To be filled";

const ASSESSMENT_FINDINGS = {
  IN_PLACE: "In Place",
  NOT_APPLICABLE: "Not Applicable",
  NOT_TESTED: "Not Tested",
  NOT_IN_PLACE: "Not in Place",
} as const;

const EVIDENCE_CATEGORIES = {
  DOCUMENT: "document",
  INTERVIEW: "interview",
  OTHERS: "others",
} as const;

// ==================== SERVICE CLASS ====================

@Injectable()
export class GenerateRocService {
  private readonly mappingPath = path.resolve(
    process.cwd(),
    "src/modules/generateRoc/wordTemplateMapping.json"
  );

  private readonly templatePath = path.resolve(
    process.cwd(),
    "src/modules/generateRoc/templates/roc_template.docx"
  );

  constructor(
    private readonly partOneService: RocDataPartOneService,
    private readonly controlFindingService: RocControlFindingService,
    private readonly appendixService: AppendixService
  ) {}

  // ==================== PUBLIC API ====================

  /**
   * Main orchestration method that generates a complete ROC Word document
   */
  async generateRocDocument(projectId: string): Promise<Buffer> {
    const rocData = await this.fetchRocDataFromDatabase(projectId);
    const templateContext = await this.createFlatTemplateContext(rocData);
    return await this.generateWordDocument(templateContext);
  }

  // ==================== CORE WORKFLOW METHODS ====================

  /**
   * Step 1: Aggregates all ROC-related data from various services
   */
  async fetchRocDataFromDatabase(projectId: string): Promise<RocData> {
    try {
      const [partOne, findings, appendix] = await Promise.all([
        this.partOneService.getByProjectId(projectId),
        this.controlFindingService.getAllControlData(projectId),
        this.appendixService.getAppendixByProjectId(projectId),
      ]);

      this.validateRocData(partOne, findings, appendix, projectId);

      return {
        projectId,
        partOneData: partOne || null,
        controlFindings: findings || [],
        appendixData: appendix || [],
      };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new Error(
        `Failed to fetch ROC data for project ${projectId}: ${error.message}`
      );
    }
  }

  /**
   * Step 2: Transforms aggregated ROC data into flat template context
   */
  async createFlatTemplateContext(rocData: RocData): Promise<TemplateContext> {
    try {
      const mapping = this.loadMappingConfiguration();
      const context: TemplateContext = {};

      // Process mapping entries
      for (const [templateVariable, mappingEntry] of Object.entries(mapping)) {
        context[templateVariable] = this.processMappingEntry(
          rocData,
          mappingEntry,
          templateVariable
        );
      }

      // Add special context data
      this.enrichContextWithSpecialData(context, rocData);

      return context;
    } catch (error) {
      throw new Error(`Failed to create template context: ${error.message}`);
    }
  }

  /**
   * Step 3: Generates Word document using docxtemplater
   */
  async generateWordDocument(
    templateContext: TemplateContext
  ): Promise<Buffer> {
    try {
      const templateContent = fs.readFileSync(this.templatePath, "binary");
      const zip = new PizZip(templateContent);
      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
      });

      doc.render(templateContext);

      return doc.getZip().generate({
        type: "nodebuffer",
        compression: "DEFLATE",
        compressionOptions: {
          level: DOCUMENT_COMPRESSION_LEVEL,
        },
      });
    } catch (error) {
      throw new Error(`Failed to generate Word document: ${error.message}`);
    }
  }

  // ==================== VALIDATION METHODS ====================

  private validateRocData(
    partOne: any,
    findings: any,
    appendix: any,
    projectId: string
  ): void {
    if (!partOne && !findings && !appendix) {
      throw new NotFoundException(
        `No ROC data found for project: ${projectId}`
      );
    }
  }

  // ==================== MAPPING PROCESSING METHODS ====================

  private processMappingEntry(
    rocData: RocData,
    mappingEntry: MappingEntry,
    templateVariable: string
  ): any {
    if (this.isFlatMapping(mappingEntry)) {
      return this.processFlatMapping(rocData, mappingEntry, templateVariable);
    }

    if (this.isRepeatMapping(mappingEntry)) {
      return this.processRepeatMapping(rocData, mappingEntry);
    }

    return DEFAULT_PLACEHOLDER;
  }

  private processFlatMapping(
    rocData: RocData,
    mappingPath: string,
    templateVariable: string
  ): any {
    const value = this.resolvePath(rocData, mappingPath);

    return this.isCheckboxField(templateVariable)
      ? this.renderCheckbox(value)
      : (value ?? DEFAULT_PLACEHOLDER);
  }

  private processRepeatMapping(
    rocData: RocData,
    mapping: RepeatMapping
  ): any[] {
    const sourceArray = this.resolvePath(rocData, mapping.source);

    if (!Array.isArray(sourceArray)) {
      return [];
    }

    return sourceArray.map((item) => this.mapArrayItem(item, mapping.fields));
  }

  private mapArrayItem(
    item: any,
    fields: Record<string, string>
  ): Record<string, any> {
    const row: Record<string, any> = {};

    for (const [fieldKey, fieldPath] of Object.entries(fields)) {
      let value = item[fieldPath] ?? DEFAULT_PLACEHOLDER;

      if (this.isCheckboxField(fieldKey)) {
        value = this.renderCheckbox(value);
      }

      row[fieldKey] = value;
    }

    return row;
  }

  // ==================== CONTEXT ENRICHMENT METHODS ====================

  private enrichContextWithSpecialData(
    context: TemplateContext,
    rocData: RocData
  ): void {
    this.addAssessmentFindingsToContext(context, rocData);
    this.addControlFindingsToContext(context, rocData);
  }

  private addControlFindingsToContext(
    context: TemplateContext,
    rocData: RocData
  ): void {
    if (!rocData.controlFindings?.length) {
      return;
    }

    rocData.controlFindings.forEach((control) => {
      this.processControlFinding(context, control);
    });
  }

  private processControlFinding(
    context: TemplateContext,
    control: RocControlDataResponse
  ): void {
    const controlNumber = this.extractControlNumber(control.controlNo);

    if (!controlNumber) {
      console.warn(
        `Unable to extract control number from: ${control.controlNo}`
      );
      return;
    }

    const baseVar = `C-${controlNumber}`;

    this.addControlAssessmentCheckboxes(context, baseVar, control);
    this.addControlTypeCheckboxes(context, baseVar, control);
    this.addControlDetails(context, baseVar, control);
    this.addControlEvidence(context, baseVar, control);
  }

  private addControlAssessmentCheckboxes(
    context: TemplateContext,
    baseVar: string,
    control: RocControlDataResponse
  ): void {
    const finding = control.controlAssessmentFinding;

    context[`${baseVar}-InPlace`] = this.renderCheckbox(
      finding === ASSESSMENT_FINDINGS.IN_PLACE
    );
    context[`${baseVar}-NA`] = this.renderCheckbox(
      finding === ASSESSMENT_FINDINGS.NOT_APPLICABLE
    );
    context[`${baseVar}-NotTested`] = this.renderCheckbox(
      finding === ASSESSMENT_FINDINGS.NOT_TESTED
    );
    context[`${baseVar}-NotInPlace`] = this.renderCheckbox(
      finding === ASSESSMENT_FINDINGS.NOT_IN_PLACE
    );
  }

  private addControlTypeCheckboxes(
    context: TemplateContext,
    baseVar: string,
    control: RocControlDataResponse
  ): void {
    context[`${baseVar}-compensatingControl`] = this.renderCheckbox(
      control.compensatingControl
    );
    context[`${baseVar}-customizedApproach`] = this.renderCheckbox(
      control.customizedApproach
    );
  }

  private addControlDetails(
    context: TemplateContext,
    baseVar: string,
    control: RocControlDataResponse
  ): void {
    context[`${baseVar}-detailed_finding`] = control.detailed_finding || "";
  }

  private addControlEvidence(
    context: TemplateContext,
    baseVar: string,
    control: RocControlDataResponse
  ): void {
    // Group evidences by testing procedure
    const evidencesByTestingProcedure = this.groupEvidencesByTestingProcedure(
      control.evidences || []
    );

    // Create template variables for each testing procedure
    for (const [testingProcedure, evidencesByCategory] of Object.entries(
      evidencesByTestingProcedure
    )) {
      const templateVar = `T-${testingProcedure}`;

      context[`${templateVar}-evidence-document`] =
        evidencesByCategory.document.join(", ");
      context[`${templateVar}-evidence-interview`] =
        evidencesByCategory.interview.join(", ");
      context[`${templateVar}-evidence-other`] =
        evidencesByCategory.others.join(", "); 
    }
  }

  private groupEvidencesByTestingProcedure(
    evidences: EvidenceDto[]
  ): Record<string, GroupedEvidence> {
    const groupedByProcedure: Record<string, GroupedEvidence> = {};

    if (!evidences?.length) {
      return groupedByProcedure;
    }

    evidences.forEach((evidence) => {
      const testingProcedure = evidence.testingProcedure;
      const refName = evidence.refName || evidence.name || "Unnamed Evidence";
      const category = evidence.evidenceCategory?.toLowerCase();

      // Skip if no testing procedure is defined
      if (!testingProcedure) {
        console.warn(`Evidence ${refName} has no testing procedure defined`);
        return;
      }

      // Initialize the testing procedure group if it doesn't exist
      if (!groupedByProcedure[testingProcedure]) {
        groupedByProcedure[testingProcedure] = {
          document: [],
          interview: [],
          others: [],
        };
      }

      // Add evidence to the appropriate category within the testing procedure
      switch (category) {
        case EVIDENCE_CATEGORIES.DOCUMENT:
          groupedByProcedure[testingProcedure].document.push(refName);
          break;
        case EVIDENCE_CATEGORIES.INTERVIEW:
          groupedByProcedure[testingProcedure].interview.push(refName);
          break;
        default:
          groupedByProcedure[testingProcedure].others.push(refName);
          break;
      }
    });

    return groupedByProcedure;
  }

  // ==================== LEGACY ASSESSMENT FINDINGS METHODS ====================

  private addAssessmentFindingsToContext(
    context: TemplateContext,
    rocData: RocData
  ): void {
    const findingsData =
      rocData.partOneData?.contactInfoData?.assessmentFindings || {};

    for (const [requirement, findingData] of Object.entries(findingsData)) {
      const keyPrefix = this.extractRequirementPrefix(requirement);

      if (!keyPrefix) continue;

      this.addStatusCheckboxes(context, keyPrefix, findingData);
      this.addLegacyControlTypeCheckboxes(context, keyPrefix, findingData);
    }
  }

  private addStatusCheckboxes(
    context: TemplateContext,
    keyPrefix: string,
    findingData: any
  ): void {
    const statuses = ["InPlace", "NA", "NotTested", "NotInPlace"];

    statuses.forEach((status) => {
      context[`${keyPrefix}_${status}_Yes`] = this.renderCheckbox(
        findingData.finding === status
      );
    });
  }

  private addLegacyControlTypeCheckboxes(
    context: TemplateContext,
    keyPrefix: string,
    findingData: any
  ): void {
    context[`${keyPrefix}_Compensating_Yes`] = this.renderCheckbox(
      findingData.compensatingControl
    );
    context[`${keyPrefix}_Customized_Yes`] = this.renderCheckbox(
      findingData.customizedApproach
    );
  }

  // ==================== UTILITY METHODS ====================

  private loadMappingConfiguration(): Record<string, MappingEntry> {
    try {
      const mappingContent = fs.readFileSync(this.mappingPath, "utf-8");
      return JSON.parse(mappingContent);
    } catch (error) {
      throw new Error(`Failed to load mapping configuration: ${error.message}`);
    }
  }

  private extractControlNumber(controlNo: string): string | null {
    const match = controlNo.match(/^Control-(.+)$/);
    return match ? match[1] : null;
  }

  private extractRequirementPrefix(requirement: string): string | null {
    if (requirement.startsWith("Requirement ")) {
      const reqNum = requirement.split(" ")[1];
      return `R${reqNum}`;
    }

    if (requirement.startsWith("Appendix ")) {
      const reqNum = requirement.split(" ")[1];
      return `A${reqNum}`;
    }

    return null;
  }

  private groupEvidencesByCategory(evidences: EvidenceDto[]): GroupedEvidence {
    const grouped: GroupedEvidence = {
      document: [],
      interview: [],
      others: [],
    };

    if (!evidences?.length) {
      return grouped;
    }

    evidences.forEach((evidence) => {
      const refName = evidence.refName || evidence.name || "Unnamed Evidence";
      const category = evidence.evidenceCategory?.toLowerCase();

      switch (category) {
        case EVIDENCE_CATEGORIES.DOCUMENT:
          grouped.document.push(refName);
          break;
        case EVIDENCE_CATEGORIES.INTERVIEW:
          grouped.interview.push(refName);
          break;
        default:
          grouped.others.push(refName);
          break;
      }
    });

    return grouped;
  }

  private resolvePath(data: any, path: string): any {
    return path
      .split(".")
      .reduce(
        (acc, key) => (acc?.[key] !== undefined ? acc[key] : undefined),
        data
      );
  }

  private isCheckboxField(fieldName: string): boolean {
    return fieldName.endsWith("Yes") || fieldName.endsWith("No");
  }

  private renderCheckbox(value: any): string {
    return value ? CHECKBOX_CHECKED : CHECKBOX_UNCHECKED;
  }

  private isFlatMapping(entry: MappingEntry): entry is FlatMapping {
    return typeof entry === "string";
  }

  private isRepeatMapping(entry: MappingEntry): entry is RepeatMapping {
    return typeof entry === "object" && entry.repeat === true;
  }
}
