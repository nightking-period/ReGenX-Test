/**
 * Receipt Generation Module
 *
 * Generates PDF receipts for paid bills using jsPDF.
 */

import jsPDF from 'jspdf';
import type { Bill } from '../types/database.types';
import { getCurrentUser } from './auth';

export interface ReceiptData {
  bill: Bill;
  transactionId: string;
  paymentMethod: string;
  userName: string;
  userEmail: string;
}

export async function generateReceipt(data: ReceiptData): Promise<void> {
  try {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPos = 20;

    const addText = (text: string, x: number, y: number, options?: any) => doc.text(text, x, y, options);
    const addLine = (y: number) => {
      doc.setDrawColor(251, 191, 36);
      doc.setLineWidth(0.5);
      doc.line(margin, y, pageWidth - margin, y);
    };

    // ===== HEADER =====
    doc.setFontSize(24);
    doc.setTextColor(251, 191, 36);
    addText('ReGenX', margin, yPos);
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    addText('PAYMENT RECEIPT', pageWidth - margin, yPos, { align: 'right' });
    yPos += 3;
    addLine(yPos);
    yPos += 8;

    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    addText('Powering the Future, One City at a Time', margin, yPos);
    yPos += 10;

    // ===== RECEIPT INFO =====
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'bold');
    addText('Receipt ID:', margin, yPos);
    doc.setFont('helvetica', 'normal');
    addText(data.transactionId, margin + 30, yPos);

    doc.setFont('helvetica', 'bold');
    addText('Date:', pageWidth - margin - 60, yPos);
    doc.setFont('helvetica', 'normal');
    addText(new Date().toLocaleDateString('en-IN'), pageWidth - margin, yPos, { align: 'right' });
    yPos += 6;

    doc.setFont('helvetica', 'bold');
    addText('Bill ID:', margin, yPos);
    doc.setFont('helvetica', 'normal');
    addText(data.bill.id.substring(0, 8), margin + 30, yPos);

    doc.setFont('helvetica', 'bold');
    addText('Time:', pageWidth - margin - 60, yPos);
    doc.setFont('helvetica', 'normal');
    addText(new Date().toLocaleTimeString('en-IN'), pageWidth - margin, yPos, { align: 'right' });
    yPos += 10;

    addLine(yPos);
    yPos += 8;

    // ===== CUSTOMER INFO =====
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    addText('Customer Information', margin, yPos);
    yPos += 6;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    addText(`Name: ${data.userName}`, margin, yPos);
    yPos += 5;
    addText(`Email: ${data.userEmail}`, margin, yPos);
    yPos += 10;

    addLine(yPos);
    yPos += 8;

    // ===== BILL DETAILS =====
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    addText('Bill Details', margin, yPos);
    yPos += 6;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');

    // Use Firebase-compatible Bill fields
    addText(`Resource Type: ${data.bill.bill_type || 'Resource'}`, margin, yPos);
    yPos += 5;
    addText(`Billing Period: ${data.bill.period_start || ''} – ${data.bill.period_end || data.bill.due_date}`, margin, yPos);
    yPos += 5;
    if (data.bill.units_consumed) {
      addText(`Units Consumed: ${data.bill.units_consumed}`, margin, yPos);
      yPos += 5;
    }
    if (data.bill.provider) {
      addText(`Provider: ${data.bill.provider}`, margin, yPos);
      yPos += 5;
    }
    yPos += 5;

    addLine(yPos);
    yPos += 8;

    // ===== PAYMENT DETAILS =====
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    addText('Payment Details', margin, yPos);
    yPos += 6;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    addText(`Payment Method: ${data.paymentMethod}`, margin, yPos);
    yPos += 5;
    addText(`Payment Date: ${new Date(data.bill.paid_at || data.bill.updated_at).toLocaleDateString('en-IN')}`, margin, yPos);
    yPos += 10;

    // ===== AMOUNT BREAKDOWN =====
    addLine(yPos);
    yPos += 8;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    addText('Subtotal:', margin, yPos);
    addText(`₹${data.bill.amount.toFixed(2)}`, pageWidth - margin, yPos, { align: 'right' });
    yPos += 6;

    addText('Taxes & Fees:', margin, yPos);
    addText('₹0.00', pageWidth - margin, yPos, { align: 'right' });
    yPos += 8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    addText('Total Amount Paid:', margin, yPos);

    doc.setFillColor(251, 191, 36);
    doc.roundedRect(pageWidth - margin - 45, yPos - 5, 43, 8, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    addText(`₹${data.bill.amount.toFixed(2)}`, pageWidth - margin, yPos, { align: 'right' });
    doc.setTextColor(0, 0, 0);

    yPos += 15;
    addLine(yPos);
    yPos += 8;

    // ===== STATUS =====
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(34, 197, 94);
    addText('✓ PAID', pageWidth / 2, yPos, { align: 'center' });
    doc.setTextColor(0, 0, 0);

    // ===== FOOTER =====
    const footerY = doc.internal.pageSize.getHeight() - 30;
    addLine(footerY - 5);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    addText('Thank you for using ReGenX!', pageWidth / 2, footerY, { align: 'center' });
    addText('For support, email: support@regenx.com | Phone: +91-1800-REGEN-X', pageWidth / 2, footerY + 4, { align: 'center' });
    addText('This is a computer-generated receipt and does not require a signature.', pageWidth / 2, footerY + 8, { align: 'center' });

    // QR code placeholder
    doc.setDrawColor(200, 200, 200);
    doc.rect(pageWidth - margin - 20, footerY - 20, 18, 18);
    doc.setFontSize(6);
    addText('QR', pageWidth - margin - 11, footerY - 10, { align: 'center' });

    const fileName = `ReGenX_Receipt_${data.bill.id.substring(0, 8)}.pdf`;
    doc.save(fileName);
  } catch (error) {
    console.error('Error generating receipt:', error);
    throw new Error('Failed to generate receipt');
  }
}

export async function generateBillReceipt(bill: Bill, transactionId: string, paymentMethod: string): Promise<void> {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error('User not authenticated');

    const receiptData: ReceiptData = {
      bill,
      transactionId: transactionId || 'N/A',
      paymentMethod,
      userName: user.displayName || user.email?.split('@')[0] || 'ReGenX User',
      userEmail: user.email || 'No email',
    };

    await generateReceipt(receiptData);
  } catch (error) {
    console.error('Error generating bill receipt:', error);
    throw error;
  }
}

/**
 * Generate a PDF receipt for a marketplace buy/sell transaction
 */
export async function generateMarketplaceReceipt(payment: {
  id: string;
  type: string;
  resource_type: string;
  quantity: number;
  unit: string;
  price_per_unit: number;
  amount: number;
  credits_earned: number;
  description: string;
  transaction_id: string;
  created_at: string;
}): Promise<void> {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error('User not authenticated');

    const pdfdoc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageWidth = pdfdoc.internal.pageSize.getWidth();
    const margin = 20;
    let yPos = 20;

    const addT = (text: string, x: number, y: number, opts?: any) => pdfdoc.text(text, x, y, opts);
    const addL = (y: number) => { pdfdoc.setDrawColor(251,191,36); pdfdoc.setLineWidth(0.5); pdfdoc.line(margin, y, pageWidth - margin, y); };

    pdfdoc.setFontSize(24); pdfdoc.setTextColor(251,191,36);
    addT('ReGenX', margin, yPos);
    pdfdoc.setFontSize(12); pdfdoc.setTextColor(100,100,100);
    addT('MARKETPLACE RECEIPT', pageWidth - margin, yPos, { align: 'right' });
    yPos += 3; addL(yPos); yPos += 8;
    pdfdoc.setFontSize(9); addT('Powering the Future, One City at a Time', margin, yPos); yPos += 10;

    pdfdoc.setFontSize(10); pdfdoc.setTextColor(0,0,0);
    pdfdoc.setFont('helvetica','bold'); addT('Transaction ID:', margin, yPos);
    pdfdoc.setFont('helvetica','normal'); addT(payment.transaction_id || payment.id, margin+35, yPos);
    pdfdoc.setFont('helvetica','bold'); addT('Date:', pageWidth-margin-60, yPos);
    pdfdoc.setFont('helvetica','normal'); addT(new Date(payment.created_at).toLocaleDateString('en-IN'), pageWidth-margin, yPos, { align:'right' });
    yPos += 10; addL(yPos); yPos += 8;

    pdfdoc.setFontSize(12); pdfdoc.setFont('helvetica','bold'); addT('Customer', margin, yPos); yPos += 6;
    pdfdoc.setFontSize(10); pdfdoc.setFont('helvetica','normal');
    addT('Name: ' + (user.displayName || (user.email || '').split('@')[0] || 'ReGenX User'), margin, yPos); yPos += 5;
    addT('Email: ' + (user.email || ''), margin, yPos); yPos += 10;
    addL(yPos); yPos += 8;

    pdfdoc.setFontSize(12); pdfdoc.setFont('helvetica','bold');
    addT('Marketplace ' + (payment.type === 'purchase' ? 'Purchase' : 'Sale'), margin, yPos); yPos += 6;
    pdfdoc.setFontSize(10); pdfdoc.setFont('helvetica','normal');
    addT('Resource: ' + payment.resource_type.charAt(0).toUpperCase() + payment.resource_type.slice(1), margin, yPos); yPos += 5;
    addT('Source: ' + payment.description, margin, yPos); yPos += 5;
    addT('Quantity: ' + payment.quantity + ' ' + payment.unit, margin, yPos); yPos += 5;
    addT('Price/unit: RS ' + payment.price_per_unit, margin, yPos); yPos += 5;
    addT('ReGenCredits Earned: +' + payment.credits_earned, margin, yPos); yPos += 10;
    addL(yPos); yPos += 8;

    pdfdoc.setFontSize(11); pdfdoc.setFont('helvetica','normal');
    addT('Subtotal:', margin, yPos); addT('RS ' + payment.amount.toFixed(2), pageWidth-margin, yPos, { align:'right' }); yPos += 6;
    addT('Taxes & Fees:', margin, yPos); addT('RS 0.00', pageWidth-margin, yPos, { align:'right' }); yPos += 8;

    pdfdoc.setFont('helvetica','bold'); pdfdoc.setFontSize(14);
    addT(payment.type === 'purchase' ? 'Total Paid:' : 'Total Earned:', margin, yPos);
    pdfdoc.setFillColor(251,191,36); pdfdoc.roundedRect(pageWidth-margin-45, yPos-5, 43, 8, 2, 2, 'F');
    pdfdoc.setTextColor(255,255,255); addT('RS ' + payment.amount.toFixed(2), pageWidth-margin, yPos, { align:'right' });
    pdfdoc.setTextColor(0,0,0); yPos += 15; addL(yPos); yPos += 8;

    pdfdoc.setFontSize(16); pdfdoc.setFont('helvetica','bold'); pdfdoc.setTextColor(34,197,94);
    addT('COMPLETED', pageWidth/2, yPos, { align:'center' });

    const footerY = pdfdoc.internal.pageSize.getHeight() - 30;
    addL(footerY-5);
    pdfdoc.setFontSize(8); pdfdoc.setFont('helvetica','normal'); pdfdoc.setTextColor(100,100,100);
    addT('Thank you for using ReGenX Marketplace!', pageWidth/2, footerY, { align:'center' });
    addT('support@regenx.com', pageWidth/2, footerY+4, { align:'center' });

    pdfdoc.save('ReGenX_Marketplace_' + payment.id.substring(0,8) + '.pdf');
  } catch (error) {
    console.error('Error generating marketplace receipt:', error);
    throw new Error('Failed to generate marketplace receipt');
  }
}
