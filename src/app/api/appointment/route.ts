import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, practiceArea, preferredDate, preferredTime, meetingType, description, kvkk } = body;

    // Validation
    if (!name || !phone || !email || !practiceArea || !preferredDate || !preferredTime || !meetingType || !kvkk) {
      return NextResponse.json(
        { error: "Tüm zorunlu alanları doldurun ve KVKK onayı verin" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Geçerli bir e-posta adresi girin" },
        { status: 400 }
      );
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10,11}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
      return NextResponse.json(
        { error: "Geçerli bir telefon numarası girin" },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_TO,
      subject: `Yeni Randevu Talebi: ${name}`,
      html: `
        <h2>Yeni Randevu Talebi</h2>
        <p><strong>Ad Soyad:</strong> ${name}</p>
        <p><strong>Telefon:</strong> ${phone}</p>
        <p><strong>E-posta:</strong> ${email}</p>
        <p><strong>Uzmanlık Alanı:</strong> ${practiceArea}</p>
        <p><strong>Tercih Edilen Tarih:</strong> ${preferredDate}</p>
        <p><strong>Tercih Edilen Saat:</strong> ${preferredTime}</p>
        <p><strong>Görüşme Türü:</strong> ${meetingType}</p>
        ${description ? `<p><strong>Açıklama:</strong></p><p>${description}</p>` : ''}
        <hr>
        <p><small>KVKK onayı alınmıştır.</small></p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Randevu talebiniz başarıyla alındı. En kısa sürede size dönüş yapacağız." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json(
      { error: "Randevu talebi gönderilirken bir hata oluştu" },
      { status: 500 }
    );
  }
}
