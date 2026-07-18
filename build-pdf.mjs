// Build a printable PDF of the guide named dont-get-hacked.pdf (not README.pdf).
import { mdToPdf } from 'md-to-pdf';

await mdToPdf(
  { path: 'README.md' },
  {
    dest: 'dont-get-hacked.pdf',
    pdf_options: { format: 'A4', margin: '20mm' },
  },
);

console.log('Built dont-get-hacked.pdf');
