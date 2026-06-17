export function sendOtpTemplate(otp: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>OTP Verification</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f4; font-family:Arial, sans-serif;">

  <div style="max-width:600px; margin:30px auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.1);">

    <div style="background:#ff7a00; color:#ffffff; text-align:center; padding:20px; font-size:24px; font-weight:bold;">
      Verify Your Account
    </div>

    <div style="padding:30px; text-align:center; color:#333;">
      <p style="font-size:16px; line-height:1.6;">
        Hello,<br><br>
        Use the following One-Time Password (OTP) to complete your verification process.
      </p>

      <div style="display:inline-block; background:#fff3e6; color:#ff7a00; font-size:32px; letter-spacing:8px; padding:15px 25px; border-radius:6px; margin:20px 0; font-weight:bold; border:2px dashed #ff7a00;">
        ${otp}
      </div>

      <p style="font-size:16px; line-height:1.6;">
        This OTP is valid for <strong>10 minutes</strong>. Do not share it with anyone.
      </p>

      <a href="#" style="display:inline-block; margin-top:20px; padding:12px 25px; background:#ff7a00; color:#ffffff; text-decoration:none; border-radius:5px; font-size:14px;">
        Verify Now
      </a>
    </div>

    <div style="text-align:center; font-size:12px; color:#888; padding:20px; background:#fafafa;">
      If you didn’t request this, please ignore this email.<br>
      © 2026 Your Company Name
    </div>

  </div>

</body>
</html>`;
}
