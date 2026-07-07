// Vercel Serverless Function: /api/contact
// Receives enquiry form submissions from the site.
//
// Right now this just validates the input and logs it (visible in your
// Vercel project's "Logs" tab). To actually receive emails, wire up an
// email service — see the "Connect real email" section in README.md.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, phone, email, interest, message } = req.body || {};

  if (!name || !phone || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Basic email sanity check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  const enquiry = {
    name,
    phone,
    email,
    interest: interest || 'Not specified',
    message,
    receivedAt: new Date().toISOString(),
  };

  // Logged to Vercel's function logs for now.
  console.log('New YX Bakery enquiry:', enquiry);

  // ---------------------------------------------------------------------
  // OPTION: send an email via Resend (https://resend.com) once you have
  // an API key. Uncomment below and add RESEND_API_KEY as an
  // Environment Variable in your Vercel project settings.
  // ---------------------------------------------------------------------
  //
  // const resendRes = await fetch('https://api.resend.com/emails', {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     from: 'YX Bakery Website <enquiries@yourdomain.com>',
  //     to: ['owner@yourdomain.com'],
  //     subject: `New enquiry from ${name}`,
  //     text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nInterest: ${interest}\n\n${message}`,
  //   }),
  // });
  // if (!resendRes.ok) {
  //   return res.status(502).json({ error: 'Failed to send email' });
  // }

  return res.status(200).json({ ok: true });
}
