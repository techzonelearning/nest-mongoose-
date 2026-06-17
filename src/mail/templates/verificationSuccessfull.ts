export function sendVerificationSuccess(name: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Verification Successful</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f4; font-family:Arial, sans-serif;">

  <div style="max-width:600px; margin:30px auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.1);">

    <div style="background:#ff7a00; color:#ffffff; text-align:center; padding:20px; font-size:24px; font-weight:bold;">
      Verification Successful
    </div>

    <div style="padding:30px; text-align:center; color:#333;">
      
      <div style="font-size:50px; color:#28a745; margin-bottom:15px;">
        ✔
      </div>

      <p style="font-size:16px; line-height:1.6;">
        Hello ${name},<br><br>
        Your account has been successfully verified. You can now access all features of our platform.
      </p>

      <p style="font-size:16px; line-height:1.6;">
        If you did not perform this action, please contact our support team immediately.
      </p>

      <a href="#" style="display:inline-block; margin-top:20px; padding:12px 25px; background:#ff7a00; color:#ffffff; text-decoration:none; border-radius:5px; font-size:14px;">
        Go to Dashboard
      </a>

    </div>

    <div style="text-align:center; font-size:12px; color:#888; padding:20px; background:#fafafa;">
      © 2026 Your Company Name<br>
      All rights reserved.
    </div>

  </div>

</body>
</html>`;
}
