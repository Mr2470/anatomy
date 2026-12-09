import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv

def send_verification_email(
    recipient_email: str,
    verification_code: str
):
    load_dotenv()
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", 587))
    smtp_username = os.getenv("SMTP_USERNAME")
    smtp_password = os.getenv("SMTP_PASSWORD")

    message = EmailMessage()


    message["Subject"] = "Verify your Telo account"
    message["From"] = smtp_username
    message["To"] = recipient_email

    message.set_content(
    f"""
    Hello!

    Your Telo verification code is:

    {verification_code}

    This code will expire soon.

    If you didn't create a Telo account, you can ignore this email.
    
    Telo
    """)

    with smtplib.SMTP(smtp_host, smtp_port) as server:
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(message)


def send_forget_password_verification_code_email(
    recipient_email: str,
    verification_code: str
):
    load_dotenv()
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", 587))
    smtp_username = os.getenv("SMTP_USERNAME")
    smtp_password = os.getenv("SMTP_PASSWORD")

    message = EmailMessage()


    message["Subject"] = "Forgotten Password Verification Code"
    message["From"] = smtp_username
    message["To"] = recipient_email

    message.set_content(
    f"""
    Hello!

    Your forgotten password's verification code is:

    {verification_code}

    This code will expire soon.

    If you didn't loose your Telo password, you can ignore this email.
    
    Telo
    """)

    with smtplib.SMTP(smtp_host, smtp_port) as server:
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(message)

