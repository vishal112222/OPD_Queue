import * as fs from "fs";
import * as path from "path";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import { Injectable } from "@nestjs/common";

@Injectable()
export class WordDocumentRenderer {
  private readonly templatePath = path.join(__dirname, "../templates", "roc_template.docx");

  render(context: Record<string, any>): Buffer {
    try {
      const templateContent = fs.readFileSync(this.templatePath, "binary");
      const zip = new PizZip(templateContent);
      const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
      
      doc.render(context);

      return doc.getZip().generate({
        type: "nodebuffer",
        compression: "DEFLATE",
        compressionOptions: { level: 9 },
      });
    } catch (error: any) {
      console.error("❌ Error rendering Word document:", error);
      if (error.properties) {
        console.error("Template errors:", error.properties);
        // Log specific errors about missing variables
        if (error.properties.errors) {
          error.properties.errors.forEach((err: any) => {
            console.error(`  - ${err.name}: ${err.message}`);
            if (err.properties && err.properties.id) {
              console.error(`    Variable: ${err.properties.id}`);
            }
          });
        }
      }
      throw error;
    }
  }
}
