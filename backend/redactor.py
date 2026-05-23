import spacy

print("Initializing AI Redaction Engine...")
nlp = spacy.load("en_core_web_sm")

# Define exactly what categories we consider "Top Secret"
SENSITIVE_LABELS = ["PERSON", "ORG", "GPE", "MONEY", "LOC"]

def redact_document(raw_text: str) -> str:
    """
    Takes in raw text, uses AI to find sensitive entities, 
    and replaces them with [REDACTED].
    """
    # 1. Let the AI read the text
    doc = nlp(raw_text)
    
    # 2. Create a copy of the text that we will aggressively modify
    censored_text = raw_text
    
    # 3. Loop through every entity the AI found
    for ent in doc.ents:
        # If the AI says this entity is in our Top Secret list...
        if ent.label_ in SENSITIVE_LABELS:
            # Replace the actual word with a redacted block in our text copy
            censored_text = censored_text.replace(ent.text, "[REDACTED]")
            
    return censored_text