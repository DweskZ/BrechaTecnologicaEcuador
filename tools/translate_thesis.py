"""Generate English Markdown counterparts while preserving the Spanish sources."""

from pathlib import Path
import re
import time

import requests

ROOT = Path(__file__).resolve().parents[1]
THESIS = ROOT / "tesis"

GLOSSARY = {
    "brecha digital": "digital divide",
    "brecha urbano-rural": "urban-rural gap",
    "hogares": "households",
    "acceso a internet": "internet access",
    "factor de expansión": "expansion factor",
    "pobreza por ingresos": "income poverty",
    "analfabetismo digital": "digital illiteracy",
    "Banco Mundial": "World Bank",
    "Instituto Nacional de Estadística y Censos": "National Institute of Statistics and Census",
    "regresión logística": "logistic regression",
    "bosque aleatorio": "random forest",
}


def protect_markdown(value):
    protected = {}

    def save(match):
        token = f"ZXQPROTECTED{len(protected)}ZXQ"
        protected[token] = match.group(0)
        return token

    value = re.sub(r"!\[[^\]]*\]\([^)]*\)|\[[^\]]*\]\([^)]*\)|`[^`]+`", save, value)
    return value, protected


def restore(value, protected):
    for token, original in protected.items():
        value = value.replace(token, original)
    for spanish, english in GLOSSARY.items():
        value = re.sub(rf"\b{re.escape(spanish)}\b", english, value, flags=re.IGNORECASE)
    return value


def should_keep(line):
    stripped = line.strip()
    return (
        not stripped
        or stripped.startswith("```")
        or stripped.startswith("<")
        or re.fullmatch(r"[-|: ]+", stripped) is not None
        or re.fullmatch(r"https?://\S+", stripped) is not None
    )


def translate_text(value):
    try:
        response = requests.get(
            "https://translate.googleapis.com/translate_a/single",
            params={"client": "gtx", "sl": "es", "tl": "en", "dt": "t", "q": value},
            timeout=30,
        )
        response.raise_for_status()
        return "".join(part[0] for part in response.json()[0] if part[0])
    except Exception:
        return value


def translate_file(source):
    target = source.with_name(f"{source.stem}-en.md")
    lines = source.read_text(encoding="utf-8").splitlines()
    output = []
    in_code = False
    batch = []

    def flush():
        if not batch:
            return
        source_text = "\n".join(batch)
        translated = translate_text(source_text)
        output.extend(restore(translated, {}).splitlines())
        batch.clear()
        time.sleep(0.05)

    for line in lines:
        if line.strip().startswith("```"):
            flush()
            output.append(line)
            in_code = not in_code
        elif in_code or should_keep(line):
            flush()
            output.append(line)
        else:
            batch.append(line)
            if len("\n".join(batch)) > 3500:
                flush()
    flush()
    target.write_text("\n".join(output) + "\n", encoding="utf-8")
    return target


def main():
    sources = sorted(p for p in THESIS.glob("*.md") if not p.name.endswith("-en.md"))
    for source in sources:
        print(f"Translating {source.name}", flush=True)
        print(f"  -> {translate_file(source).name}", flush=True)


if __name__ == "__main__":
    main()
