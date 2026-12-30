// Google Apps Script: emails website quote requests to the sales inbox.
// Runs in the Action Renovations Google Workspace account. Setup steps are in README.md ("Lead pipeline").
const SEND_TO = 'sales@actionrenovations.net';

function doPost(e) {
  try {
    const lead = JSON.parse(e.postData.contents);
    const name = `${lead.firstName} ${lead.lastName}`.replace(/\s+/g, ' ');
    MailApp.sendEmail({
      to: SEND_TO,
      replyTo: lead.email,
      name: 'Action Renovations Website',
      subject: `New quote request: ${name}`,
      body: [
        `Name: ${name}`,
        `Phone: ${lead.phone}`,
        `Email: ${lead.email}`,
        `Property address: ${lead.address || '-'}`,
        `Service: ${lead.service || '-'}`,
        '',
        'Project details:',
        lead.message || '-',
        '',
        `Sent: ${lead.submittedAt}`,
        `Page: ${lead.pageUrl || '-'}`,
      ].join('\n'),
    });
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false });
  }
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
