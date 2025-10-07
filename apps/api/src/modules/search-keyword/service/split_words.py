import sys
import json
import langid
import pycld2 as cld2
from polyglot.text import Text
from polyglot.detect import Detector
from morfessor import BaselineModel

morfessor_model = BaselineModel()

def detect_language(text: str) -> str:
    try:
        detector = Detector(text, quiet=True)
        return detector.language.code
    except Exception:
        try:
            lang, _ = langid.classify(text)
            return lang
        except Exception:
            try:
                isReliable, _, details = cld2.detect(text)
                return details[0][1]
            except Exception:
                return "unknown"

def detect_language_per_word(word: str) -> str:
    try:
        lang, _ = langid.classify(word)
        return lang.upper()
    except Exception:
        return "UNKNOWN"

def split_words(text: str, lang: str = None):
    try:
        poly_text = Text(text, hint_language_code=lang) if lang else Text(text)
        return [str(word) for word in poly_text.words]
    except Exception:
        try:
            segmented = morfessor_model.viterbi_segment(text)[0]
            return segmented
        except Exception:
            return text.split()

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps([]))
        sys.exit(1)

    text = sys.argv[1]
    lang = detect_language(text)
    words = split_words(text, lang)

    output = []
    for w in words:
        lang_code = detect_language_per_word(w)
        output.append({
            "word": w,
            "lang": lang_code
        })

    print(json.dumps(output, ensure_ascii=False))
