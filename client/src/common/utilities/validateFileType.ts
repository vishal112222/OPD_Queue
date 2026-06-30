import { fileTypeFromBuffer } from "file-type";

export const validateUploadFile = async (
  file: File
): Promise<string | null> => {

  const MAX_SIZE = 10 * 1024 * 1024;

  const allowedMime = [
    "application/pdf",
    "image/png",
    "image/jpeg",
    "text/plain",
  ];

  const allowedExt = [".pdf", ".png", ".jpg", ".jpeg", ".txt"];

  if (file.size === 0) return "File is empty";

  if (file.size > MAX_SIZE)
    return "File exceeds allowed size (10MB)";

  const ext = file.name
    .slice(file.name.lastIndexOf("."))
    .toLowerCase();

  if (!allowedExt.includes(ext))
    return "Invalid file extension";

  if (!allowedMime.includes(file.type))
    return "Invalid file type";

  if (/[<>:"/\\|?*]/.test(file.name) || file.name.includes("\0"))
    return "Unsafe filename";

  const buffer = await file.arrayBuffer();
  const detected = await fileTypeFromBuffer(
    new Uint8Array(buffer)
  );

  if (detected) {
    const realExt = "." + detected.ext;

    if (!allowedExt.includes(realExt))
      return `Actual file type not allowed (${detected.ext})`;

    if (realExt !== ext)
      return `File extension mismatch — file is actually ${detected.ext}`;
  }

  if (file.type === "text/plain") {
    const text = new TextDecoder().decode(buffer);

    const scriptPattern =
      /<script|javascript:|onerror=|onload=|eval\(|document\.cookie/i;

    if (scriptPattern.test(text))
      return "File contains suspicious script content";
  }

  return null;
};
