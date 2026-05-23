import spacy

print("Loading English NLP Model...")
# Load the small English AI model we downloaded earlier
nlp = spacy.load("en_core_web_sm")

# A fake, highly sensitive document
sample_text = """
Confidential Memo:
On October 12th, 2023, Tim Cook traveled to San Francisco to meet with Apple Inc. executives. 
He authorized a wire transfer of $45,000 to John Doe at the Bank of America. 
Do not share this information with the press.
"""

print("\n--- ORIGINAL TEXT ---")
print(sample_text)

print("--- AI ENTITY ANALYSIS ---\n")

# Feed the text to the AI. It processes it instantly.
# 'doc' is now a mathematically rich object containing the AI's understanding.
doc = nlp(sample_text)

# We ask the AI: "What named entities did you find?"
for entity in doc.ents:
    # entity.text is the word itself (e.g., "Tim Cook")
    # entity.label_ is the category the AI assigned to it (e.g., "PERSON")
    print(f"Found: [{entity.text}] --> Classified as: [{entity.label_}]")

print("\nFinished reading.")