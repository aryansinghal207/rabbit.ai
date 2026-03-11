from fastapi import FastAPI, File, UploadFile, Form, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional
import pandas as pd
import io
import os
import requests
import smtplib
from email.message import EmailMessage

app = FastAPI(title="Sales Insight Automator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class SummaryRequest(BaseModel):
    email: EmailStr

@app.post("/process")
async def process_file(email: EmailStr = Form(...), file: UploadFile = File(...)):
    # basic validation
    if file.content_type not in [
        "text/csv",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ]:
        raise HTTPException(status_code=400, detail="Unsupported file type")
    
    contents = await file.read()
    try:
        if file.filename.endswith(".csv"):
            df = pd.read_csv(io.BytesIO(contents))
        else:
            df = pd.read_excel(io.BytesIO(contents))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to parse file: {e}")

    # generate a summary via AI
    summary = await generate_summary(df)

    # send email
    try:
        await send_email(email, summary)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to send email: {e}")

    return {"message": "Summary generated and emailed."}

async def generate_summary(df):
    # convert DataFrame to a prompt payload
    csv_data = df.to_csv(index=False)

    # calling external LLM service (OpenAI shown here)
    headers = {"Authorization": f"Bearer {os.getenv('LLM_API_KEY')}"}
    payload = {
        "model": "gpt-4.1-mini",           # example
        "input": f"Summarize this sales data:\n\n{csv_data}"
    }
    try:
        resp = requests.post("https://api.openai.com/v1/responses",
                             headers=headers, json=payload, timeout=30)
        resp.raise_for_status()
        return resp.json()["output"][0]["content"][0]["text"]
    except Exception as e:
        # log failure and fall back to a simple summary
        print("LLM call failed, falling back:", e)
        return f"<AI SERVICE ERROR: {e}>\nRows: {len(df)}\nColumns: {list(df.columns)}"

async def send_email(to_email: str, body: str):
    msg = EmailMessage()
    msg["Subject"] = "Sales Summary"
    msg["From"] = os.getenv("SMTP_USER")
    msg["To"] = to_email
    msg.set_content(body)

    with smtplib.SMTP(os.getenv("SMTP_HOST"), int(os.getenv("SMTP_PORT"))) as smtp:
        smtp.starttls()
        smtp.login(os.getenv("SMTP_USER"), os.getenv("SMTP_PASSWORD"))
        smtp.send_message(msg)
