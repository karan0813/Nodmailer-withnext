import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export function formatContactInquiryEmail(data: any): EmailParams {
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1e3a8a;">New Contact Inquiry - THE PILLARS</h2>
      
      <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #374151; margin-top: 0;">Student Information</h3>
        <p><strong>Name:</strong> ${data.name}</p>
        ${data.school ? `<p><strong>School:</strong> ${data.school}</p>` : ''}
        ${data.standard ? `<p><strong>Standard:</strong> ${data.standard}</p>` : ''}
        ${data.stream ? `<p><strong>Stream:</strong> ${data.stream}</p>` : ''}
        ${data.course ? `<p><strong>Course Interested:</strong> ${data.course}</p>` : ''}
        <p><strong>Contact Number:</strong> ${data.contact}</p>
        ${data.address ? `<p><strong>Address:</strong> ${data.address}</p>` : ''}
      </div>
      
      <p style="color: #6b7280;">This inquiry was submitted through THE PILLARS website contact form.</p>
      <p style="color: #6b7280;">Submitted on: ${new Date().toLocaleString()}</p>
    </div>
  `;

  const textContent = `
    New Contact Inquiry - THE PILLARS
    
    Student Information:
    Name: ${data.name}
    ${data.school ? `School: ${data.school}` : ''}
    ${data.standard ? `Standard: ${data.standard}` : ''}
    ${data.stream ? `Stream: ${data.stream}` : ''}
    ${data.course ? `Course Interested: ${data.course}` : ''}
    Contact Number: ${data.contact}
    ${data.address ? `Address: ${data.address}` : ''}
    
    Submitted on: ${new Date().toLocaleString()}
  `;

  return {
    to: 'sejallgoyall@gmail.com',
    from: process.env.SENDGRID_FROM_EMAIL || 'noreply@thepillars.edu',
    subject: `New Inquiry from ${data.name} - THE PILLARS`,
    text: textContent,
    html: htmlContent,
  };
}
