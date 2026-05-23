# BlindSight | Automated PII Redaction Engine

BlindSight is an enterprise-grade Natural Language Processing (NLP) application designed to automate data sanitization for legal, medical, and corporate compliance (GDPR/HIPAA). The engine ingests raw text, utilizes Named Entity Recognition (NER) to detect Personally Identifiable Information (PII), and generates a redacted, safe-for-distribution document.

Built on a decoupled microservice architecture featuring a **Python (FastAPI + spaCy) NLP API** and a **React (Vite + Tailwind CSS) Security Dashboard**.

---

## System Architecture

1. **The NLP Core:** Powered by `spaCy` (`en_core_web_sm`), the backend algorithm processes unstructured text via mathematical tokenization, part-of-speech tagging, and dependency parsing.
2. **Entity Extraction:** The NER pipeline isolates high-risk classifications, specifically targeting `PERSON`, `ORG` (Organizations), `GPE`/`LOC` (Geopolitcal Entities), and `MONEY`.
3. **The API Layer:** FastAPI exposes a RESTful `/api/redact` endpoint, accepting raw string payloads and returning a sanitized string alongside a structured dictionary of neutralized threats.
4. **The Client Interface:** A React application utilizing Axios for asynchronous network requests, featuring dynamic state management to render color-coded threat telemetry in real-time.

---

## Technical Stack

*   **Natural Language Processing:** Python, `spaCy` (Industrial-Strength NLP)
*   **Backend Server:** FastAPI, Uvicorn, Pydantic (Data Validation)
*   **Frontend Dashboard:** React.js, Vite, Tailwind CSS, Lucide-React, Axios
*   **Version Control:** Git, GitHub 

---

## Installation & Local Execution

### Prerequisites
*   Python 3.10+
*   Node.js v18+

### 1. NLP Backend Setup

```bash
cd backend

# Initialize isolated Python environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn spacy python-multipart

# Download the English NLP Language Model
python -m spacy download en_core_web_sm

# Launch the FastAPI Server
python -m uvicorn main:app --reload
```
*   **API Live Server:** `http://127.0.0.1:8000`

---

### 2. React Dashboard Setup

Open a **new** terminal tab:

```bash
cd frontend

# Install UI and network libraries
npm install

# Start the Vite React development server
npm run dev
```
*   **Web Application URL:** `http://localhost:5173`

---
