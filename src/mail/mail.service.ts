import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { sendOtpTemplate } from './templates/sendOtpTemplate';
import { sendVerificationSuccess } from './templates/verificationSuccessfull';
@Injectable()
export class MailService {
  private transporter;
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  async sentOtp(to: string, otp: string) {
    return await this.transporter.sendMail({
      from: `"Nest Blog" <${process.env.SMTP_USER}>`,
      to,
      subject: 'Verification OTP',
      html: sendOtpTemplate(otp),
    });
  }

  async sentSuccessEmail(to: string, name: string) {
    return await this.transporter.sendMail({
      from: `"Nest Blog" <${process.env.SMTP_USER}>`,
      to,
      subject: 'Verification OTP',
      html: sendVerificationSuccess(name),
    });
  }
}
