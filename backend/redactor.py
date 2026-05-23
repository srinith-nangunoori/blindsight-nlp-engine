import spacy

print("Initializing AI Redaction Engine...")
nlp = spacy.load("en_core_web_sm")

SENSITIVE_LABELS = ["PERSON", "ORG", "GPE", "MONEY", "LOC"]

def process_document(raw_text: str) -> dict:
    """
    Reads text, redacts sensitive info, and returns the safe text 
    PLUS a list of exactly what was removed.
    """
    doc = nlp(raw_text)
    censored_text = raw_text
    
    # We will keep a log of everything we destroy to show the user
    destroyed_entities = []
    
    for ent in doc.ents:
        if ent.label_ in SENSITIVE_LABELS:
            # Replace in text
            censored_text = censored_text.replace(ent.text, "[REDACTED]")
            
            # Add to our log (only if we haven't logged it already)
            entity_log = {"text": ent.text, "label": ent.label_}
            if entity_log not in destroyed_entities:
                destroyed_entities.append(entity_log)
            
    return {
        "redacted_text": censored_text,
        "entities_found": destroyed_entities
    }