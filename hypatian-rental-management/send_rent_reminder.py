import os
import sys
import boto3
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.image import MIMEImage

# Define paths
LOGO_PATH = '/home/kube/git/hypatian_logo_light.png'
QR_PATH = '/home/kube/git/hypatia-io-web/zelle_qr.png'

SENDER = 'saad@hypatian.io'
RECIPIENT = 'saadrana219@gmail.com'
SUBJECT = 'Rent Due Notice - August 1st, 2026 (2630 Fort Farnsworth Rd)'

def check_files():
    for path in [LOGO_PATH, QR_PATH]:
        if not os.path.exists(path):
            print(f"Error: Required file not found at '{path}'")
            return False
    return True

def create_mime_message():
    # Create a related multipart message to support inline images
    msg = MIMEMultipart('related')
    msg['Subject'] = SUBJECT
    msg['From'] = SENDER
    msg['To'] = RECIPIENT

    # HTML content defining layout, typography, and logo/QR references
    html_content = """
    <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          body {
            font-family: 'Poppins', 'Helvetica Neue', Helvetica, Arial, sans-serif;
            background-color: #f8f9fa;
            color: #173458;
            margin: 0;
            padding: 20px;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            border: 1px solid #e3eaf3;
          }
          .header {
            background-color: #173458;
            padding: 30px;
            text-align: center;
          }
          .logo {
            max-height: 70px;
            width: auto;
          }
          .body-content {
            padding: 40px 30px;
          }
          .title {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 20px;
            color: #173458;
            border-bottom: 2px solid #94d1ee;
            padding-bottom: 10px;
          }
          .greeting {
            font-size: 16px;
            line-height: 1.6;
            margin-bottom: 25px;
          }
          .invoice-card {
            background-color: #f0f4f8;
            border-left: 4px solid #173458;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
          }
          .invoice-row {
            margin-bottom: 10px;
            font-size: 15px;
            display: table;
            width: 100%;
          }
          .invoice-label {
            display: table-cell;
            width: 40%;
            color: #667085;
            font-weight: 600;
          }
          .invoice-value {
            display: table-cell;
            width: 60%;
            font-weight: bold;
            color: #173458;
          }
          .invoice-row-total {
            border-top: 1px solid #d0dbe5;
            padding-top: 10px;
            margin-top: 10px;
            font-size: 17px;
          }
          .invoice-row-total .invoice-value {
            color: #0b3e70;
          }
          .payment-section {
            text-align: center;
            border-top: 1px solid #e3eaf3;
            padding-top: 30px;
            margin-top: 30px;
          }
          .payment-title {
            font-size: 18px;
            font-weight: 700;
            margin-bottom: 15px;
            color: #173458;
          }
          .zelle-tag {
            font-size: 18px;
            font-weight: 700;
            color: #173458;
            background-color: #e3eaf3;
            padding: 8px 20px;
            border-radius: 6px;
            display: inline-block;
            margin-bottom: 20px;
            letter-spacing: 0.5px;
          }
          .qr-container {
            margin: 20px 0;
          }
          .qr-image {
            max-width: 280px;
            height: auto;
            border: 1px solid #e3eaf3;
            padding: 10px;
            border-radius: 8px;
            background: white;
          }
          .footer {
            background-color: #f0f4f8;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #667085;
            border-top: 1px solid #e3eaf3;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <img src="cid:logo" alt="Hypatian Systems LLC" class="logo" />
          </div>
          <div class="body-content">
            <div class="title">Rent Due Reminder</div>
            <div class="greeting">
              Dear <strong>Saad Rana</strong>,<br/><br/>
              This is a friendly reminder that your upcoming rent payment for the property listed below is due on <strong>August 1st, 2026</strong>.
            </div>
            
            <div class="invoice-card">
              <div class="invoice-row">
                <span class="invoice-label">Property:</span>
                <span class="invoice-value">2630 Fort Farnsworth Rd</span>
              </div>
              <div class="invoice-row">
                <span class="invoice-label">Due Date:</span>
                <span class="invoice-value">August 1, 2026</span>
              </div>
              <div class="invoice-row invoice-row-total">
                <span class="invoice-label">Amount Due:</span>
                <span class="invoice-value">$1,800.00</span>
              </div>
            </div>

            <div class="payment-section">
              <div class="payment-title">Payment Options</div>
              <p>You can pay your rent instantly using Zelle. Please scan the QR code below or pay using our Zelle tag:</p>
              <div class="zelle-tag">@hypatiansystemsllc</div>
              
              <div class="qr-container">
                <img src="cid:zelle_qr" alt="Zelle QR Code" class="qr-image" />
              </div>
              <p style="font-size: 13px; color: #667085; margin-top: 15px;">
                Please ensure payments are initiated by the due date to avoid late processing fees.
              </p>
            </div>
          </div>
          <div class="footer">
            &copy; 2026 Hypatian Systems LLC. All rights reserved.<br/>
            Contact us at saad@hypatian.io for any questions or support.
          </div>
        </div>
      </body>
    </html>
    """

    # Attach the HTML message body
    msg_alternative = MIMEMultipart('alternative')
    msg.attach(msg_alternative)
    msg_alternative.attach(MIMEText(html_content, 'html'))

    # Attach the Logo Image inline (CID: logo)
    with open(LOGO_PATH, 'rb') as f:
        logo_data = f.read()
    logo_part = MIMEImage(logo_data)
    logo_part.add_header('Content-ID', '<logo>')
    logo_part.add_header('Content-Disposition', 'inline', filename=os.path.basename(LOGO_PATH))
    msg.attach(logo_part)

    # Attach the Zelle QR Code Image inline (CID: zelle_qr)
    with open(QR_PATH, 'rb') as f:
        qr_data = f.read()
    qr_part = MIMEImage(qr_data)
    qr_part.add_header('Content-ID', '<zelle_qr>')
    qr_part.add_header('Content-Disposition', 'inline', filename=os.path.basename(QR_PATH))
    msg.attach(qr_part)

    return msg

def send_email():
    if not check_files():
        sys.exit(1)

    print("Creating message structure...")
    msg = create_mime_message()
    
    print("Connecting to AWS SES...")
    # Initialize boto3 client (will automatically use local credentials from environment/CLI setup)
    ses_client = boto3.client('ses', region_name='us-east-1')
    
    print(f"Sending email from '{SENDER}' to '{RECIPIENT}'...")
    try:
        response = ses_client.send_raw_email(
            Source=SENDER,
            Destinations=[RECIPIENT],
            RawMessage={
                'Data': msg.as_string()
            }
        )
        print("Success! Email sent.")
        print(f"Message ID: {response['MessageId']}")
    except Exception as e:
        print(f"Error sending email: {e}")
        sys.exit(1)

if __name__ == '__main__':
    send_email()
