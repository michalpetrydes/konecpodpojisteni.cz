import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from "nodemailer";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Allow only POST requests for security
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { name, phone, email, propertyType, actualValue, insuranceSum, damageSum, payout, gap, underinsurancePercent, jmeno, prijmeni, telefon, typ_nemovitosti } = req.body || {};

  const finalName = name || `${jmeno || ''} ${prijmeni || ''}`.trim() || 'Neuvedeno';
  const finalPhone = phone || telefon || 'Neuvedeno';
  const finalPropertyType = typ_nemovitosti || (propertyType === 'home' || propertyType === 'Rodinný dům' ? 'Rodinný dům' : propertyType === 'flat' || propertyType === 'Byt' ? 'Byt' : 'Jiná stavba');

  console.log("----------------------------------------");
  console.log("Nové podání kontaktního formuláře (Vercel Serverless Function):");
  console.log(`Jméno: ${jmeno || name || 'Neuvedeno'}`);
  console.log(`Příjmení: ${prijmeni || ''}`);
  console.log(`Telefon: ${finalPhone}`);
  console.log(`E-mail: ${email}`);
  console.log(`Typ nemovitosti: ${finalPropertyType}`);
  if (actualValue) {
    console.log(`Hodnota nemovitosti: ${actualValue.toLocaleString()} Kč`);
    console.log(`Pojistná částka: ${insuranceSum.toLocaleString()} Kč`);
    console.log(`Výše škody: ${damageSum.toLocaleString()} Kč`);
    console.log(`Vyplacená částka: ${payout.toLocaleString()} Kč`);
    console.log(`Ztráta klienta: ${gap.toLocaleString()} Kč`);
    console.log(`Podpojištění: ${underinsurancePercent}%`);
  }
  console.log("----------------------------------------");

  let gasSuccess = false;
  let emailSuccess = false;
  let gasErrorStr = "";
  let emailErrorStr = "";

  // 1. Send data to Google Apps Script
  const appsScriptUrl = "https://script.google.com/macros/s/AKfycbxmTD0R1qtSMiUF7VimGHB-uDYOjYdGCssaKwscZKe_QuLnqqVp4RIJlSSE6rsbfAAq/exec";
  try {
    const gasPayload = {
      name: finalName,
      phone: finalPhone,
      email,
      propertyType: finalPropertyType,
      typ_nemovitosti: finalPropertyType,
      jmeno: jmeno || name || 'Neuvedeno',
      prijmeni: prijmeni || '',
      telefon: telefon || phone || 'Neuvedeno',
      actualValue,
      insuranceSum,
      damageSum,
      payout,
      gap,
      underinsurancePercent,
      typ_majetku: finalPropertyType,
      realna_hodnota: actualValue,
      pojistna_castka: insuranceSum,
      vyse_skody: damageSum,
      vyplaceno: payout,
      ztrata_klienta: gap,
      procento_podpojisteni: underinsurancePercent,
      timestamp: new Date().toISOString()
    };

    console.log("Odesílám do Google Apps Script na pozadí...");
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 seconds timeout for serverless Google Sheets

    const gasResponse = await fetch(appsScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(gasPayload),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (gasResponse.ok) {
      console.log("Google Apps Script úspěšně dokončeno.");
      gasSuccess = true;
    } else {
      const textErr = await gasResponse.text().catch(() => "");
      gasErrorStr = `Status ${gasResponse.status}: ${textErr}`;
      console.error("Vercel: Google Apps Script error: " + gasErrorStr);
    }
  } catch (err: any) {
    gasErrorStr = err?.message || String(err);
    console.error("Vercel: Google Apps Script exception:", err);
  }

  // 2. Send email notification via SMTP using dev environment variable configs
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.warn("Vercel: SMTP host/user/pass is not defined in environment variables. Skipped email forwarding.");
    emailErrorStr = "SMTP credentials not defined in environment.";
  } else {
    try {
      console.log(`Připojování k SMTP serveru ${host}:${port}...`);
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user,
          pass,
        },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000,
      });

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #f8fafc;">
          <h2 style="color: #1ebd85; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-top: 0;">Nová poptávka o telefonický kontakt</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #475569; width: 40%;">Jméno a příjmení:</td>
              <td style="padding: 8px 0; color: #0f172a;">${finalName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #475569;">Telefon:</td>
              <td style="padding: 8px 0; color: #0f172a;"><a href="tel:${finalPhone}" style="color: #1ebd85; font-weight: bold; text-decoration: none;">${finalPhone}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #475569;">E-mail:</td>
              <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${email}" style="color: #1ebd85; text-decoration: none;">${email || 'Neuvedeno'}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #475569;">Typ nemovitosti:</td>
              <td style="padding: 8px 0; color: #0f172a;">${finalPropertyType}</td>
            </tr>
          </table>

          ${actualValue ? `
          <div style="margin-top: 25px; padding: 15px; background-color: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px;">
            <h3 style="margin-top: 0; color: #0f172a;">Výsledky z kalkulačky krácení plnění:</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 6px 0; color: #475569;">Reálná cena nemovitosti:</td>
                <td style="padding: 6px 0; text-align: right; font-weight: bold; color: #0f172a;">${actualValue.toLocaleString()} Kč</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #475569;">Nynější pojistná částka:</td>
                <td style="padding: 6px 0; text-align: right; font-weight: bold; color: #0f172a;">${insuranceSum.toLocaleString()} Kč</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #475569;">Očekávaná výše škody:</td>
                <td style="padding: 6px 0; text-align: right; font-weight: bold; color: #0f172a;">${damageSum.toLocaleString()} Kč</td>
              </tr>
              <tr style="border-top: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1;">
                <td style="padding: 8px 0; color: #15803d; font-weight: bold;">Pojišťovna vyplatí:</td>
                <td style="padding: 8px 0; text-align: right; font-weight: bold; color: #15803d; font-size: 1.1em;">${payout.toLocaleString()} Kč</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #b91c1c; font-weight: bold;">Klient doplatí ze svého (ztráta):</td>
                <td style="padding: 8px 0; text-align: right; font-weight: bold; color: #b91c1c; font-size: 1.1em;">${gap.toLocaleString()} Kč</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #475569;">Procento podpojištění:</td>
                <td style="padding: 6px 0; text-align: right; font-weight: bold; color: #b91c1c;">${underinsurancePercent}%</td>
              </tr>
            </table>
          </div>
          ` : ''}

          <div style="margin-top: 25px; font-size: 0.85em; color: #64748b; text-align: center; border-top: 1px solid #e1e8f0; padding-top: 15px;">
            Tento e-mail byl automaticky odeslán z vašeho pojistného kalkulátoru.
          </div>
        </div>
      `;

      console.log(`Odesílám e-mail na adresu michal@michalpetrydes.cz...`);
      await transporter.sendMail({
        from: `"${finalName} (Poptávka)" <${user}>`,
        replyTo: email,
        to: "michal@michalpetrydes.cz",
        subject: `Nová poptávka z webu - ${finalName}`,
        html: htmlContent,
      });

      console.log(`E-mail úspěšně odeslán.`);
      emailSuccess = true;
    } catch (error: any) {
      emailErrorStr = error?.message || String(error);
      console.error("Vercel: SMTP email sending exception:", error);
    }
  }

  // Check if at least one target delivery completed successfully (for maximum reliability resilience)
  if (gasSuccess || emailSuccess) {
    return res.status(200).json({ 
      success: true, 
      message: "Lead processed successfully.",
      gasSuccess,
      emailSuccess
    });
  } else {
    return res.status(500).json({
      success: false,
      message: "Both submission paths failed.",
      errors: {
        gas: gasErrorStr,
        email: emailErrorStr
      }
    });
  }
}
