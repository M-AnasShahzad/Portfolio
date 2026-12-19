import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const { PORT = 5000, MONGODB_URI, SMTP_HOST, SMTP_PORT = 465, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: '20kb' }));

const Message = mongoose.model('Message', new mongoose.Schema({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 200 },
  type: { type: String, maxlength: 60 },
  message: { type: String, required: true, maxlength: 4000 },
}, { timestamps: true }));

let dbReady = false;
if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI).then(() => { dbReady = true; console.log('MongoDB connected'); }).catch((e) => console.error('MongoDB error:', e.message));
} else console.warn('MONGODB_URI not set: messages will not be stored.');

const mailer = SMTP_HOST && SMTP_USER && SMTP_PASS
  ? nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: Number(SMTP_PORT) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } })
  : null;
if (!mailer) console.warn('SMTP not configured: emails will not be sent.');

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many messages. Please try again later.' } });

app.get('/api/health', (_req, res) => res.json({ ok: true, db: dbReady, mail: !!mailer }));

app.post('/api/contact', limiter, async (req, res) => {
  const { name = '', email = '', type = '', message = '', website = '' } = req.body || {};
  if (website) return res.json({ ok: true }); // honeypot: bots only
  const clean = { name: String(name).trim(), email: String(email).trim(), type: String(type).trim(), message: String(message).trim() };
  if (!clean.name || !clean.message) return res.status(400).json({ error: 'Name and message are required.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) return res.status(400).json({ error: 'Please enter a valid email.' });
  if (!dbReady && !mailer) return res.status(503).json({ error: 'Contact service is not configured yet. Please email me directly.' });

  try {
    let delivered = false;
    if (dbReady) { await Message.create(clean); delivered = true; }
    if (mailer) {
      await mailer.sendMail({
        from: `"Portfolio" <${SMTP_USER}>`, to: CONTACT_TO || SMTP_USER, replyTo: clean.email,
        subject: `New ${clean.type || 'project'} enquiry from ${clean.name}`,
        text: `From: ${clean.name} <${clean.email}>\nType: ${clean.type}\n\n${clean.message}`,
      });
      delivered = true;
    }
    return delivered ? res.json({ ok: true }) : res.status(503).json({ error: 'Could not deliver your message.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Could not send your message. Please try again.' });
  }
});

// Production: serve the built React app
const dist = path.join(__dirname, '../client/dist');
app.use(express.static(dist));
app.get('*', (req, res, next) => (req.path.startsWith('/api') ? next() : res.sendFile(path.join(dist, 'index.html'), (err) => err && next())));

app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
