Setup and run instructions for the FastAPI backend (Windows PowerShell)

Prerequisites
- Python 3.10+ recommended. If `python --version` fails, either install Python from https://www.python.org/downloads/ or use the `py` launcher which is often preinstalled on Windows.

Quick steps (PowerShell)
1. Check Python availability:
   - python --version
   - If that prints "Python was not found", try `py -3 --version`.

2. Install Python if missing:
   - Download and run the official installer from https://www.python.org/downloads/ and make sure to check "Add Python to PATH" during installation.

3. Create and activate a virtual environment:
   - py -3 -m venv .venv
   - .\.venv\Scripts\Activate.ps1
     - If PowerShell blocks scripts, run: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

4. Install dependencies:
   - pip install -r backend\requirements.txt

5. Run the server:
   - uvicorn backend.main:app --reload --port 8000

6. Test the endpoint (in PowerShell):
   - curl.exe -H "Content-Type: application/json" -d "{\"latitude\": 10, \"longitude\": 20}" http://127.0.0.1:8000/api/predict

Notes
- The backend currently returns a dummy prediction. Replace the placeholder logic in `backend/main.py` with your model when ready.
- If you prefer using WSL, the same steps apply in a Linux shell with `python3`.
