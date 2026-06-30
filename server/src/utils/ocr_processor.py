import sys
import json
import re
import os

from paddleocr import PaddleOCR

# Load model once when process starts
# Note: we use use_textline_orientation=True instead of deprecated use_angle_cls=True,
# and remove show_log=False which is unsupported in newer versions.
OCR_ENGINE = PaddleOCR(
    use_textline_orientation=True,
    lang="en"
)


def normalize_digits(text: str) -> str:
    text = text.upper()

    replacements = {
        "O": "0",
        "I": "1",
        "L": "1",
        "B": "8",
        "S": "5",
    }

    for old, new in replacements.items():
        text = text.replace(old, new)

    return text


def process_ocr(image_path: str):

    if not os.path.exists(image_path):
        return {
            "success": False,
            "message": f"Image not found: {image_path}"
        }

    try:

        result = OCR_ENGINE.predict(
            image_path
        )

        if not result or not result[0]:
            return {
                "success": False,
                "message": "No text detected."
            }

        text_lines = []

        for line in result[0]:

            try:
                text = line[1][0].strip()
                conf = float(line[1][1])

                text_lines.append({
                    "text": text,
                    "confidence": conf
                })

            except Exception:
                continue

        if not text_lines:
            return {
                "success": False,
                "message": "Unable to extract OCR text."
            }

        raw_text = "\n".join(
            [line["text"] for line in text_lines]
        )

        extracted_name = None
        extracted_gender = None
        extracted_dob = None
        extracted_aadhaar = None

        gender_line_index = -1
        dob_line_index = -1

        aadhaar_pattern = re.compile(
            r"\b\d{4}\s?\d{4}\s?\d{4}\b"
        )

        dob_pattern = re.compile(
            r"\b(\d{2})[/-](\d{2})[/-](\d{4})\b"
        )

        yob_pattern = re.compile(
            r"(?:year\s*of\s*birth|yob|birth)\s*[:\-]?\s*(\d{4})",
            re.IGNORECASE
        )

        blacklist = {
            "government",
            "india",
            "unique",
            "identification",
            "authority",
            "address",
            "mobile",
            "phone",
            "male",
            "female",
            "dob",
            "birth",
            "yob",
            "aadhaar",
            "enrollment",
            "uidai"
        }

        # -----------------------------
        # Extract Gender / DOB / Aadhaar
        # -----------------------------

        for idx, line in enumerate(text_lines):

            text = line["text"]
            lower = text.lower()

            if extracted_gender is None:

                if "female" in lower:
                    extracted_gender = "Female"
                    gender_line_index = idx

                elif "male" in lower:
                    extracted_gender = "Male"
                    gender_line_index = idx

            if extracted_dob is None:

                match = dob_pattern.search(text)

                if match:

                    extracted_dob = (
                        f"{match.group(1)}-"
                        f"{match.group(2)}-"
                        f"{match.group(3)}"
                    )

                    dob_line_index = idx

                else:

                    yob_match = yob_pattern.search(text)

                    if yob_match:

                        extracted_dob = (
                            f"01-01-{yob_match.group(1)}"
                        )

                        dob_line_index = idx

            if extracted_aadhaar is None:

                normalized = normalize_digits(text)

                digits_only = re.sub(
                    r"\D",
                    "",
                    normalized
                )

                if len(digits_only) == 12:

                    extracted_aadhaar = (
                        f"XXXX XXXX {digits_only[-4:]}"
                    )

                else:

                    aadhaar_match = aadhaar_pattern.search(
                        normalized
                    )

                    if aadhaar_match:

                        number = re.sub(
                            r"\D",
                            "",
                            aadhaar_match.group()
                        )

                        if len(number) == 12:

                            extracted_aadhaar = (
                                f"XXXX XXXX {number[-4:]}"
                            )

        # -----------------------------
        # Name Extraction
        # -----------------------------

        for idx, line in enumerate(text_lines):

            text = line["text"].strip()

            lower = text.lower()

            if (
                "government of india" in lower
                or "government" in lower
            ):

                if idx + 1 < len(text_lines):

                    candidate = (
                        text_lines[idx + 1]["text"]
                    )

                    candidate_clean = re.sub(
                        r"[^A-Za-z\s]",
                        "",
                        candidate
                    ).strip()

                    if (
                        len(candidate_clean.split()) >= 2
                        and len(candidate_clean) > 4
                    ):

                        extracted_name = candidate_clean
                        break

        if extracted_name is None:

            limit_index = min(
                gender_line_index
                if gender_line_index != -1
                else len(text_lines),

                dob_line_index
                if dob_line_index != -1
                else len(text_lines)
            )

            candidates = []

            for idx in range(limit_index):

                text = text_lines[idx]["text"]
                conf = text_lines[idx]["confidence"]

                alpha_only = re.sub(
                    r"[^A-Za-z\s]",
                    "",
                    text
                ).strip()

                words = alpha_only.split()

                if len(words) < 2:
                    continue

                lower = alpha_only.lower()

                if any(
                    word in lower
                    for word in blacklist
                ):
                    continue

                candidates.append(
                    (alpha_only, conf)
                )

            if candidates:

                candidates.sort(
                    key=lambda x: x[1],
                    reverse=True
                )

                extracted_name = candidates[0][0]

        avg_conf = round(
            sum(
                x["confidence"]
                for x in text_lines
            ) / len(text_lines),
            2
        )

        is_valid = (
            extracted_name is not None
            and extracted_aadhaar is not None
        )

        return {
            "success": True,
            "confidence": avg_conf,
            "isValid": is_valid,
            "rawText": raw_text,
            "data": {
                "name": extracted_name,
                "gender": extracted_gender,
                "dob": extracted_dob,
                "aadhaarNumber": extracted_aadhaar
            }
        }

    except Exception as e:

        return {
            "success": False,
            "message": str(e)
        }


if __name__ == "__main__":

    if len(sys.argv) < 2:

        print(json.dumps({
            "success": False,
            "message": "Usage: python ocr_processor.py <image_path>"
        }))

        sys.exit(1)

    image_path = sys.argv[1]

    result = process_ocr(image_path)

    print(json.dumps(result))