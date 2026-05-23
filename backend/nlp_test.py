from redactor import redact_document

sample_text = """
Confidential Memo:
On October 12th, 2023, Tim Cook traveled to San Francisco to meet with Apple Inc. executives. 
He authorized a wire transfer of $45,000 to John Doe at the Bank of America. 
Do not share this information with the press.
"""

print("\n--- ORIGINAL DOCUMENT ---")
print(sample_text)

print("\n--- REDACTED DOCUMENT ---")
# Pass the text into our new engine
safe_text = redact_document(sample_text)
print(safe_text)