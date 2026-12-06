// worker/src/templates.ts
//
// Template block moved verbatim from the web worker's index.ts; the old switch is replaced by buildDocumentHTML below.

/** Doc types that have an HTML template in this file. Keep in sync with the switch. */
export const TEMPLATED_DOC_TYPES = ['invoice', 'quote', 'purchase_order', 'sick_note', 'jobcard', 'waybill'];

export function buildDocumentHTML(docType: string, docNumber: string, data: Record<string, any>): string {
  switch (docType) {
    case 'invoice':        return buildInvoiceHTML(docNumber, data);
    case 'quote':          return buildQuoteHTML(docNumber, data);
    case 'purchase_order': return buildPurchaseOrderHTML(docNumber, data);
    case 'sick_note':      return buildSickNoteHTML(docNumber, data);
    case 'jobcard':        return buildJobcardHTML(docNumber, data);
    case 'waybill':        return buildWaybillHTML(docNumber, data);
    default: throw new Error(`No template for docType "${docType}"`);
  }
}



// ─────────────────────────────────────────────────────────────────────────────
// Shared helpers
// ─────────────────────────────────────────────────────────────────────────────
function fmtCurrency(n: number): string {
	return 'R ' + Number(n).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtDate(d?: string): string {
	if (!d) return '';
	const dt = new Date(d);
	return isNaN(dt.getTime()) ? String(d) : dt.toLocaleDateString('en-ZA');
}

// ── Shared CSS — amber/carpentry theme matching ProfessionalTemplate ──────────
// Uses the same amber-600 (#d97706), amber-50 (#fffbeb), amber-800 (#92400e)
// colour palette as the React component so the PDF looks identical to the preview.
const BASE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Arial, sans-serif; font-size: 12px; color: #1a1a1a;
         padding: 5mm 10mm; background: #fff; }

  /* ── Header bar ── */
  .top-bar { display: flex; justify-content: space-between; align-items: flex-start;
             border-bottom: 2px solid #d97706; padding-bottom: 14px; margin-bottom: 14px; }
  .logo { width: 56px; height: 56px; object-fit: contain; }
  .logo-placeholder { width: 48px; height: 48px; background: #fef3c7; border-radius: 4px;
                      display: flex; align-items: center; justify-content: center;
                      font-size: 22px; }
  .company-name { font-size: 18px; font-weight: 700; color: #b45309; }
  .company-tagline { font-size: 11px; font-weight: 600; color: #6b7280; margin-top: 2px; }
  .company-sub { font-size: 10px; color: #6b7280; margin-top: 6px; line-height: 1.7; }
  .doc-title { font-size: 28px; font-weight: 700; color: #92400e; margin-bottom: 10px; }
  .meta-row { display: flex; justify-content: space-between; gap: 24px;
              font-size: 10px; margin-bottom: 2px; }
  .meta-label { font-weight: 600; color: #6b7280; }
  .meta-val   { color: #92400e; }

  /* ── Info cards (client + project) ── */
  .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .info-card { background: #fffbeb; padding: 12px; border-radius: 4px; }
  .info-card-title { font-size: 10px; font-weight: 700; color: #92400e;
                     text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
  .info-card p { font-size: 10px; color: #374151; line-height: 1.8; }
  .info-card .name { font-weight: 600; }
  .info-row { display: flex; justify-content: space-between; font-size: 10px;
              color: #374151; margin-top: 4px; }
  .info-row span:first-child { font-weight: 600; }

  /* ── Items table ── */
  table { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 10px; }
  thead tr { background: #d97706; }
  thead th { padding: 8px 10px; text-align: left; font-weight: 700; color: #ffffff; }
  thead th.center { text-align: center; }
  thead th.right  { text-align: right; }
  tbody tr { border-bottom: 1px solid #e5e7eb; }
  tbody td { padding: 8px 10px; color: #1a1a1a; }
  tbody td.center { text-align: center; }
  tbody td.right  { text-align: right; font-weight: 600; }

  /* ── Totals ── */
  .totals-wrap { display: flex; justify-content: flex-end; margin-bottom: 14px; }
  .totals { width: 220px; font-size: 11px; }
  .totals tr td { padding: 3px 0; }
  .totals tr td:last-child { text-align: right; }
  .totals .grand td { font-weight: 700; font-size: 12px;
                      border-top: 2px solid #d97706; padding-top: 6px; }

  /* ── Banking / payment / guarantee strip ── */
  .bottom-strip { display: grid; grid-template-columns: 1fr 1fr 1fr;
                  gap: 12px; margin-top: 12px; }
  .strip-card { background: #fffbeb; padding: 10px; border-radius: 4px; }
  .strip-title { font-size: 9px; font-weight: 700; color: #92400e;
                 text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px; }
  .strip-body  { font-size: 9px; color: #374151; line-height: 1.8; }

  /* ── Stamp ── */
  .stamp-wrap { display: flex; justify-content: flex-end; margin-top: 6px; }
  .stamp { display: inline-block; padding: 4px 14px; border-radius: 4px;
           font-size: 16px; font-weight: 700; letter-spacing: 2px;
           transform: rotate(-8deg); opacity: 0.75; }

  /* ── Notes / terms ── */
  .notes { padding: 10px 12px; background: #fffbeb; border-left: 4px solid #d97706;
           border-radius: 2px; font-size: 10px; color: #6b7280; margin-top: 12px; }

  /* ── Signature area (job card) ── */
  .sig-row { display: flex; justify-content: space-between; margin-top: 32px; }
  .sig-line { border-top: 1px solid #374151; width: 170px;
              padding-top: 4px; font-size: 9px; color: #6b7280; }

  /* ── Footer ── */
  .footer { margin-top: 28px; text-align: center; font-size: 9px; color: #9ca3af; }

  /* ── Non-invoice shared ── */
  .field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 20px; margin-bottom: 16px; }
  .field { display: flex; flex-direction: column; }
  .field label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.5px;
                 color: #9ca3af; margin-bottom: 2px; }
  .field span { font-size: 11px; }
`;

// ── Shell used by invoice + quote (full amber header) ─────────────────────────
function carpentryShell(docType: string, docNumber: string, d: Record<string, any>, body: string): string {
	const isInvoice = docType === 'invoice';
	const label = isInvoice ? 'INVOICE' : 'QUOTE';
	const numLabel = isInvoice ? 'Invoice No.' : 'Quote No.';
	const numVal = isInvoice ? `Inv-${docNumber}` : `QT-${docNumber}`;
	const b = d.businessInfo ?? d.company ?? {};
	const logoHtml = b.logoUrl ? `<img class="logo" src="${b.logoUrl}" alt="logo"/>` : `<div class="logo-placeholder">🪵</div>`;

	return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>
<style>${BASE_CSS}</style></head><body>

<div class="top-bar">
  <div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
      ${logoHtml}
      <div>
        <div class="company-name">${b.businessName ?? b.companyName ?? b.name ?? ''}</div>
        ${b.tagline ? `<div class="company-tagline">${b.tagline}</div>` : ''}
      </div>
    </div>
    <div class="company-sub">
      ${b.addressLine1 ?? b.address ?? ''}<br/>
      ${b.addressLine2 ? b.addressLine2 + '<br/>' : ''}
      ${b.city ?? ''} ${b.postalCode ?? ''}<br/>
      Tel: ${b.primaryPhone ?? b.phone ?? ''}${b.secondaryPhone ? ' | ' + b.secondaryPhone : ''}<br/>
      ${b.registrationNumber ? 'Reg: ' + b.registrationNumber + '<br/>' : ''}
      ${b.vatNumber ? 'VAT: ' + b.vatNumber : ''}
    </div>
  </div>

  <div style="text-align:right">
    <div class="doc-title">${label}</div>
    <div class="meta-row"><span class="meta-label">${numLabel}</span><span class="meta-val">${numVal}</span></div>
    <div class="meta-row"><span class="meta-label">Date</span><span class="meta-val">${fmtDate(d.date)}</span></div>
    ${d.woodType ? `<div class="meta-row"><span class="meta-label">Wood Type</span><span class="meta-val">${d.woodType}</span></div>` : ''}
    ${d.finishType ? `<div class="meta-row"><span class="meta-label">Finish</span><span class="meta-val">${d.finishType}</span></div>` : ''}
    ${isInvoice && d.dueDate ? `<div class="meta-row"><span class="meta-label">Due</span><span class="meta-val">${fmtDate(d.dueDate)}</span></div>` : ''}
    ${!isInvoice && d.validUntil ? `<div class="meta-row"><span class="meta-label">Valid until</span><span class="meta-val">${fmtDate(d.validUntil)}</span></div>` : ''}
  </div>
</div>

${body}
</body></html>`;
}

// ── Items table matching ProfessionalTemplate columns ─────────────────────────
// item fields: description, workCategory | type, qty, rate, amount
// Falls back to unitPrice if rate/amount not pre-calculated.
function carpentryItemsTable(items: any[]): string {
	const rows = items
		.map((item: any) => {
			const rate = item.rate ?? item.unitPrice ?? 0;
			const qty = item.qty ?? 1;
			const amount = item.amount ?? rate * qty;
			return `<tr>
      <td>${item.description ?? ''}</td>
      <td class="center">${item.workCategory ?? item.type ?? 'Custom Work'}</td>
      <td class="center">${qty}</td>
      <td class="right">R ${Number(rate).toFixed(2)}</td>
      <td class="right">R ${Number(amount).toFixed(2)}</td>
    </tr>`;
		})
		.join('');
	return `<table>
    <thead><tr>
      <th>Description</th>
      <th class="center">Category</th>
      <th class="center">Qty</th>
      <th class="right">Rate</th>
      <th class="right">Amount</th>
    </tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

// Totals block — accepts pre-calculated subtotal/vat/total OR recalculates from items
function carpentryTotals(d: Record<string, any>): string {
	const items = d.items ?? d.lineItems ?? [];
	const subtotal =
		d.subtotal ??
		items.reduce((s: number, i: any) => {
			const rate = i.rate ?? i.unitPrice ?? 0;
			return s + (i.amount ?? rate * (i.qty ?? 1));
		}, 0);
	const vatAmt = d.vat ?? subtotal * ((d.taxRate ?? 0) / 100);
	const total = d.total ?? subtotal + vatAmt;
	return `<div class="totals-wrap"><table class="totals">
    <tr><td>Subtotal</td><td>${fmtCurrency(subtotal)}</td></tr>
    ${vatAmt > 0 ? `<tr><td>VAT (${d.taxRate ?? ''}%)</td><td>${fmtCurrency(vatAmt)}</td></tr>` : ''}
    <tr class="grand"><td>Total</td><td>${fmtCurrency(total)}</td></tr>
  </table></div>`;
}

// Banking / payment / guarantee strip shown at the bottom of invoice + quote
function bottomStrip(d: Record<string, any>): string {
	const b = d.businessInfo ?? d.company ?? {};
	const banking = b.banking ?? {};
	return `<div class="bottom-strip">
    <div class="strip-card">
      <div class="strip-title">Banking Details</div>
      <div class="strip-body">
        ${banking.bankName ? `Bank: ${banking.bankName}<br/>` : ''}
        ${banking.accountName ? `Name: ${banking.accountName}<br/>` : ''}
        ${banking.accountNumber ? `Acc: ${banking.accountNumber}<br/>` : ''}
        ${banking.branchCode ? `Branch: ${banking.branchCode}` : ''}
      </div>
    </div>
    <div class="strip-card">
      <div class="strip-title">Payment</div>
      <div class="strip-body">
        Method: ${d.paymentMethod ?? 'Bank Transfer/EFT'}<br/>
        Terms: ${d.paymentTerms ?? '50% Deposit, Balance on Completion'}
      </div>
    </div>
    <div class="strip-card">
      <div class="strip-title">Service Guarantee</div>
      <div class="strip-body">${d.serviceGuarantee ?? '12 Months Craftsmanship Warranty'}</div>
    </div>
  </div>`;
}

// ── INVOICE ───────────────────────────────────────────────────────────────────
// data mirrors ProfessionalTemplate props:
//   businessInfo, customerName, customerCompany, customerEmail, customerPhone,
//   customerAddress, projectName, projectAddress, projectType, projectSize,
//   woodType, finishType, items, subtotal, vat, total, taxRate,
//   paymentMethod, paymentTerms, serviceGuarantee,
//   showStamp, stampText, stampColor, showStampDate, date, dueDate, notes
function buildInvoiceHTML(docNumber: string, d: Record<string, any>): string {
	const items = d.items ?? d.lineItems ?? [];
	const body = `
    <div class="info-grid">
      <div class="info-card">
        <div class="info-card-title">Client Details</div>
        <p>
          <span class="name">${d.customerName ?? ''}</span><br/>
          ${d.customerCompany && d.customerCompany !== d.customerName ? d.customerCompany + '<br/>' : ''}
          ${d.customerAddress ? d.customerAddress + '<br/>' : ''}
          ${d.customerEmail ? d.customerEmail + '<br/>' : ''}
          ${d.customerPhone ?? ''}
        </p>
      </div>
      <div class="info-card">
        <div class="info-card-title">Project Information</div>
        <p>
          <span class="name">${d.projectName ?? ''}</span><br/>
          ${d.projectAddress ? d.projectAddress + '<br/>' : ''}
        </p>
        <div class="info-row"><span>Type:</span><span>${d.projectType ?? 'Custom Carpentry'}</span></div>
        <div class="info-row"><span>Units:</span><span>${d.projectSize ?? 'N/A'} pieces</span></div>
        <div class="info-row"><span>Payment Terms:</span><span>${d.paymentTerms ?? '50% Deposit, Balance on Completion'}</span></div>
      </div>
    </div>

    ${carpentryItemsTable(items)}
    ${carpentryTotals(d)}

    ${
			d.showStamp
				? `<div class="stamp-wrap">
      <div class="stamp" style="border:3px solid ${d.stampColor ?? '#92400e'};color:${d.stampColor ?? '#92400e'}">
        ${d.stampText ?? 'APPROVED'}${d.showStampDate !== false ? '<br/><span style="font-size:9px">' + fmtDate(d.date) + '</span>' : ''}
      </div>
    </div>`
				: ''
		}

    ${bottomStrip(d)}
    ${d.notes ? `<div class="notes"><strong>Notes:</strong> ${d.notes}</div>` : ''}
    <div class="footer">Thank you for your business — ${(d.businessInfo ?? d.company ?? {}).businessName ?? ''}</div>`;
	return carpentryShell('invoice', docNumber, d, body);
}

// ── QUOTE ─────────────────────────────────────────────────────────────────────
// Same props as invoice — documentType="quote" in ProfessionalTemplate.
function buildQuoteHTML(docNumber: string, d: Record<string, any>): string {
	const items = d.items ?? d.lineItems ?? [];
	const body = `
    <div class="info-grid">
      <div class="info-card">
        <div class="info-card-title">Prepared For</div>
        <p>
          <span class="name">${d.customerName ?? ''}</span><br/>
          ${d.customerCompany && d.customerCompany !== d.customerName ? d.customerCompany + '<br/>' : ''}
          ${d.customerAddress ? d.customerAddress + '<br/>' : ''}
          ${d.customerEmail ? d.customerEmail + '<br/>' : ''}
          ${d.customerPhone ?? ''}
        </p>
      </div>
      <div class="info-card">
        <div class="info-card-title">Project Information</div>
        <p>
          <span class="name">${d.projectName ?? ''}</span><br/>
          ${d.projectAddress ? d.projectAddress + '<br/>' : ''}
        </p>
        <div class="info-row"><span>Type:</span><span>${d.projectType ?? 'Custom Carpentry'}</span></div>
        <div class="info-row"><span>Units:</span><span>${d.projectSize ?? 'N/A'} pieces</span></div>
        <div class="info-row"><span>Payment Terms:</span><span>${d.paymentTerms ?? '50% Deposit, Balance on Completion'}</span></div>
      </div>
    </div>

    ${carpentryItemsTable(items)}
    ${carpentryTotals(d)}
    ${bottomStrip(d)}
    ${d.notes ? `<div class="notes"><strong>Terms &amp; Conditions:</strong> ${d.notes}</div>` : ''}
    <div class="footer">This quote is valid for 7 days from date of issue — ${(d.businessInfo ?? d.company ?? {}).businessName ?? ''}</div>`;
	return carpentryShell('quote', docNumber, d, body);
}

// ── PURCHASE ORDER ────────────────────────────────────────────────────────────
// data: { company, supplier, lineItems, taxRate, date, deliveryDate, deliveryAddress, notes }
// ── PURCHASE ORDER ────────────────────────────────────────────────────────────
// data: { businessInfo|company, supplier, items|lineItems, taxRate, date, deliveryDate, deliveryAddress, notes }
function buildPurchaseOrderHTML(docNumber: string, d: Record<string, any>): string {
	const b = d.businessInfo ?? d.company ?? {};
	const items = d.items ?? d.lineItems ?? [];
	return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>
<style>${BASE_CSS}
  .po-header { border-bottom: 2px solid #6e4c1a; padding-bottom: 14px; margin-bottom: 14px; }
  .po-badge  { font-size:22px; font-weight:700; color:#6e4c1a; }
  thead tr   { background:#6e4c1a !important; }
  .totals .grand td { border-top-color:#6e4c1a !important; }
</style></head><body>
<div class="top-bar po-header">
  <div>
    <div class="company-name">${b.businessName ?? b.companyName ?? b.name ?? ''}</div>
    <div class="company-sub">${b.addressLine1 ?? b.address ?? ''}<br/>
    Tel: ${b.primaryPhone ?? b.phone ?? ''}</div>
  </div>
  <div style="text-align:right">
    <div class="po-badge">PURCHASE ORDER</div>
    <div class="meta-row" style="margin-top:8px"><span class="meta-label">PO No.</span><span class="meta-val">PO-${docNumber}</span></div>
    <div class="meta-row"><span class="meta-label">Date</span><span class="meta-val">${fmtDate(d.date)}</span></div>
    ${d.deliveryDate ? `<div class="meta-row"><span class="meta-label">Delivery by</span><span class="meta-val">${fmtDate(d.deliveryDate)}</span></div>` : ''}
  </div>
</div>
<div class="info-grid">
  <div class="info-card">
    <div class="info-card-title">Supplier</div>
    <p><span class="name">${d.supplier?.name ?? ''}</span><br/>
    ${d.supplier?.address ?? ''}<br/>${d.supplier?.email ?? ''}</p>
  </div>
  <div class="info-card">
    <div class="info-card-title">Delivery Address</div>
    <p>${d.deliveryAddress ?? b.addressLine1 ?? b.address ?? ''}</p>
  </div>
</div>
${carpentryItemsTable(items)}
${carpentryTotals(d)}
${d.notes ? `<div class="notes"><strong>Notes:</strong> ${d.notes}</div>` : ''}
<div class="footer">${b.businessName ?? b.name ?? ''} — Authorised Purchase Order</div>
</body></html>`;
}

// ── SICK NOTE ─────────────────────────────────────────────────────────────────
// data: { doctor, patient, fromDate, toDate, diagnosis, date, notes }
function buildSickNoteHTML(docNumber: string, d: Record<string, any>): string {
	return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>
<style>${BASE_CSS}
  .sn-header { border-bottom: 2px solid #5b2c6f; padding-bottom: 14px; margin-bottom: 14px; }
  .sn-badge  { font-size:22px; font-weight:700; color:#5b2c6f; }
  .cert-text { font-size:11px; line-height:1.9; margin-bottom:16px; }
  .stamp-sn  { display:inline-block; border:3px solid #c00; color:#c00;
               padding:4px 14px; border-radius:4px; font-size:16px; font-weight:700;
               letter-spacing:2px; transform:rotate(-8deg); opacity:0.75; }
</style></head><body>
<div class="top-bar sn-header">
  <div>
    <div class="company-name">${d.doctor?.name ?? 'Medical Practice'}</div>
    <div class="company-sub">${d.doctor?.address ?? ''}<br/>
    Tel: ${d.doctor?.phone ?? ''} | Practice no: ${d.doctor?.practiceNumber ?? ''}</div>
  </div>
  <div style="text-align:right">
    <div class="sn-badge">SICK NOTE</div>
    <div class="meta-row" style="margin-top:8px"><span class="meta-label">Ref</span><span class="meta-val">SN-${docNumber}</span></div>
    <div class="meta-row"><span class="meta-label">Date issued</span><span class="meta-val">${fmtDate(d.date)}</span></div>
  </div>
</div>
<div class="field-grid">
  <div class="field"><label>Patient name</label><span>${d.patient?.name ?? ''}</span></div>
  <div class="field"><label>ID / Passport</label><span>${d.patient?.idNumber ?? ''}</span></div>
  <div class="field"><label>Date of birth</label><span>${fmtDate(d.patient?.dob)}</span></div>
  <div class="field"><label>Employer</label><span>${d.patient?.employer ?? ''}</span></div>
  <div class="field"><label>Unfit from</label><span>${fmtDate(d.fromDate)}</span></div>
  <div class="field"><label>Unfit until</label><span>${fmtDate(d.toDate)}</span></div>
</div>
<div class="field" style="margin-bottom:14px">
  <label>Diagnosis / Reason</label>
  <span style="font-size:12px">${d.diagnosis ?? ''}</span>
</div>
<p class="cert-text">
  This is to certify that the above-named patient was examined and found medically unfit for duty
  from <strong>${fmtDate(d.fromDate)}</strong> to <strong>${fmtDate(d.toDate)}</strong> inclusive.
</p>
${d.notes ? `<div class="notes">${d.notes}</div>` : ''}
<div style="margin-top:40px;display:flex;justify-content:space-between;align-items:flex-end">
  <div class="sig-line" style="width:200px">Signature of attending doctor</div>
  <div><div class="stamp-sn">ORIGINAL</div></div>
</div>
<div class="footer">${d.doctor?.name ?? ''} — ${d.doctor?.address ?? ''}</div>
</body></html>`;
}

// ── JOB CARD ──────────────────────────────────────────────────────────────────
// data: { businessInfo|company, customerName, customerCompany, customerPhone, customerEmail,
//         customerAddress, projectName, projectAddress, projectType, projectSize,
//         woodType, finishType, items|lineItems, subtotal, vat, total, taxRate,
//         technician, status, complaint, paymentMethod, paymentTerms,
//         serviceGuarantee, showStamp, stampText, stampColor, date, notes }
function buildJobcardHTML(docNumber: string, d: Record<string, any>): string {
	const items = d.items ?? d.lineItems ?? [];
	const b = d.businessInfo ?? d.company ?? {};
	const body = `
    <div class="info-grid" style="grid-template-columns:1fr 1fr 1fr">
      <div class="info-card">
        <div class="info-card-title">Customer</div>
        <p>
          <span class="name">${d.customerName ?? ''}</span><br/>
          ${d.customerCompany && d.customerCompany !== d.customerName ? d.customerCompany + '<br/>' : ''}
          ${d.customerPhone ? 'Tel: ' + d.customerPhone + '<br/>' : ''}
          ${d.customerEmail ?? ''}
        </p>
      </div>
      <div class="info-card">
        <div class="info-card-title">Project</div>
        <p>
          <span class="name">${d.projectName ?? ''}</span><br/>
          ${d.projectAddress ? d.projectAddress + '<br/>' : ''}
        </p>
        <div class="info-row"><span>Type:</span><span>${d.projectType ?? 'Custom Carpentry'}</span></div>
        <div class="info-row"><span>Units:</span><span>${d.projectSize ?? 'N/A'} pieces</span></div>
      </div>
      <div class="info-card">
        <div class="info-card-title">Details</div>
        <div class="info-row"><span>Technician:</span><span>${d.technician ?? ''}</span></div>
        <div class="info-row"><span>Status:</span><span>${d.status ?? 'Open'}</span></div>
        <div class="info-row"><span>Wood:</span><span>${d.woodType ?? ''}</span></div>
        <div class="info-row"><span>Finish:</span><span>${d.finishType ?? ''}</span></div>
      </div>
    </div>

    ${d.complaint ? `<div class="notes" style="margin-bottom:12px"><strong>Customer complaint / description:</strong> ${d.complaint}</div>` : ''}

    ${carpentryItemsTable(items)}
    ${carpentryTotals(d)}

    ${
			d.showStamp
				? `<div class="stamp-wrap">
      <div class="stamp" style="border:3px solid ${d.stampColor ?? '#92400e'};color:${d.stampColor ?? '#92400e'}">
        ${d.stampText ?? 'APPROVED'}${d.showStampDate !== false ? '<br/><span style="font-size:9px">' + fmtDate(d.date) + '</span>' : ''}
      </div>
    </div>`
				: ''
		}

    ${bottomStrip(d)}
    ${d.notes ? `<div class="notes"><strong>Workshop notes:</strong> ${d.notes}</div>` : ''}

    <div class="sig-row">
      <div class="sig-line">Customer signature &amp; date</div>
      <div class="sig-line">Technician signature &amp; date</div>
    </div>
    <div class="footer">JC-${docNumber} — ${b.businessName ?? b.name ?? ''}</div>`;
	return carpentryShell('jobcard', docNumber, d, body);
}

// ── WAYBILL ───────────────────────────────────────────────────────────────────
// data: { businessInfo|company, sender, receiver, items, date, driver, vehicleReg, instructions, notes }
function buildWaybillHTML(docNumber: string, d: Record<string, any>): string {
	const b = d.businessInfo ?? d.company ?? {};
	const itemRows = (d.items ?? [])
		.map(
			(item: any) => `
    <tr>
      <td>${item.description ?? ''}</td>
      <td class="center">${item.qty ?? 1}</td>
      <td class="center">${item.weight ?? ''}</td>
      <td>${item.dimensions ?? ''}</td>
    </tr>`,
		)
		.join('');

	return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>
<style>${BASE_CSS}
  .wb-header { border-bottom:2px solid #145a32; padding-bottom:14px; margin-bottom:14px; }
  .wb-badge  { font-size:22px; font-weight:700; color:#145a32; }
  thead tr   { background:#145a32 !important; }
</style></head><body>
<div class="top-bar wb-header">
  <div>
    <div class="company-name">${b.businessName ?? b.companyName ?? b.name ?? ''}</div>
    <div class="company-sub">${b.addressLine1 ?? b.address ?? ''}<br/>Tel: ${b.primaryPhone ?? b.phone ?? ''}</div>
  </div>
  <div style="text-align:right">
    <div class="wb-badge">WAYBILL</div>
    <div class="meta-row" style="margin-top:8px"><span class="meta-label">WB No.</span><span class="meta-val">WB-${docNumber}</span></div>
    <div class="meta-row"><span class="meta-label">Date</span><span class="meta-val">${fmtDate(d.date)}</span></div>
  </div>
</div>
<div class="info-grid" style="grid-template-columns:1fr 1fr 1fr">
  <div class="info-card">
    <div class="info-card-title">Sender</div>
    <p><span class="name">${d.sender?.name ?? ''}</span><br/>
    ${d.sender?.address ?? ''}<br/>${d.sender?.phone ?? ''}</p>
  </div>
  <div class="info-card">
    <div class="info-card-title">Receiver</div>
    <p><span class="name">${d.receiver?.name ?? ''}</span><br/>
    ${d.receiver?.address ?? ''}<br/>${d.receiver?.phone ?? ''}</p>
  </div>
  <div class="info-card">
    <div class="info-card-title">Driver / Vehicle</div>
    <p>${d.driver ?? ''}<br/>Reg: ${d.vehicleReg ?? ''}</p>
  </div>
</div>
<table>
  <thead><tr>
    <th>Description</th>
    <th class="center">Qty</th>
    <th class="center">Weight (kg)</th>
    <th>Dimensions</th>
  </tr></thead>
  <tbody>${itemRows}</tbody>
</table>
${d.instructions ? `<div class="notes"><strong>Delivery instructions:</strong> ${d.instructions}</div>` : ''}
${d.notes ? `<div class="notes" style="margin-top:8px"><strong>Notes:</strong> ${d.notes}</div>` : ''}
<div class="sig-row" style="margin-top:32px">
  <div class="sig-line">Sender signature &amp; date</div>
  <div class="sig-line">Receiver signature &amp; date</div>
  <div class="sig-line">Driver signature &amp; date</div>
</div>
<div class="footer">WB-${docNumber} — ${b.businessName ?? b.name ?? ''}</div>
</body></html>`;
}
