import express from 'express';
import path from 'path';
import multer from 'multer';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import fs from 'fs';

dotenv.config();

const app = express();
const PORT = 3000;

// Setup memory storage for multer file uploads (limits at 20MB per file)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 20 * 1024 * 1024,
  }
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom API Endpoint to handle automatic briefing submission without manual client setup
app.post('/api/submit-brief', upload.array('pdfs', 10), async (req: express.Request, res: express.Response) => {
  try {
    const { companyName, companyEmail, description } = req.body;
    const files = req.files as Express.Multer.File[] | undefined;

    if (!companyName || !companyEmail || !description) {
      return res.status(400).json({ error: 'Missing required field(s)' });
    }

    const targetEmail = process.env.RECEIVER_EMAIL || 'commission@komutual.com';

    // Format secure and clean text body for administrative review
    const emailSubject = `[Komutual Brief] Project inquiry for ${companyName}`;
    const emailText = `
SYSTEM AUTO-NOTIFICATION: NEW PROJECT INQUIRY FORWARDED BY BACKEND SERVICE

==========================================
1. BRIEF INFORMATION
==========================================
Company Name:       ${companyName}
Contact Email:      ${companyEmail}
Submission Date:    ${new Date().toLocaleString()}

==========================================
2. PROJECT MISSION / SPECIFICATIONS
==========================================
${description}

==========================================
3. ATTACHMENT REPORT
==========================================
Attached Files:     ${files ? files.length : 0} PDF(s) listed below:
${files && files.length > 0 ? files.map(f => `  - ${f.originalname} (${(f.size / 1024 / 1024).toFixed(2)} MB)`).join('\n') : '  - None'}

--
This message was compiled and transferred securely from the server backend of Komutual.
`;

    // Construct nodemailer attachment arrays
    const mailAttachments = (files || []).map(file => ({
      filename: file.originalname,
      content: file.buffer,
    }));

    let transporter;
    let fallbackMode = false;
    let testMailUrl = '';

    // Check if real SMTP configurations are fully configured in user environment secrets
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_PORT === '465',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      // High-fidelity fallback simulated email system via testAccount
      fallbackMode = true;
      try {
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass,
          },
        });
      } catch (e) {
        // If offline or ethereal rate limits, transporter stays null and we rely on pure logs
        transporter = null;
      }
    }

    const mailOptions = {
      from: `"${companyName}" <${companyEmail}>`,
      to: targetEmail,
      replyTo: companyEmail,
      subject: emailSubject,
      text: emailText,
      attachments: mailAttachments,
    };

    // Save offline persistent log directory to secure details are NEVER lost in transit
    const logDir = path.join(process.cwd(), 'submissions');
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir);
    }
    const logFileName = `brief_${Date.now()}_${companyName.replace(/[^a-zA-Z0-9]/g, '_')}.json`;
    const logFilePath = path.join(logDir, logFileName);
    fs.writeFileSync(logFilePath, JSON.stringify({
      companyName,
      companyEmail,
      description,
      attachments: (files || []).map(f => ({ name: f.originalname, bytes: f.size })),
      timestamp: new Date().toISOString()
    }, null, 2));

    if (transporter) {
      const info = await transporter.sendMail(mailOptions);
      if (fallbackMode) {
        testMailUrl = nodemailer.getTestMessageUrl(info) || '';
        console.log(`[Email Service] Simulated dispatch complete. Preview rendered mail here: ${testMailUrl}`);
      } else {
        console.log(`[Email Service] Live email successfully dispatched to ${targetEmail} via configured SMTP.`);
      }
    } else {
      console.log(`[Email Service] Local simulation written to disk backup since no SMTP servers are declared.`);
    }

    return res.status(200).json({
      success: true,
      message: 'Brief automated submission complete',
      method: fallbackMode ? 'Simulation Mode' : 'SMTP Server Integration',
      previewUrl: testMailUrl || null,
      logged: true
    });

  } catch (err: any) {
    console.error('[API ERROR] Failed auto-dispatching brief of project:', err);
    return res.status(500).json({ error: err.message || 'Briefing submission exception' });
  }
});

// Start unified Express/Vite full-stack system
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched on port ${PORT}`);
  });
}

startServer();
