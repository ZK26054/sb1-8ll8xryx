import nodemailer from 'nodemailer';
import { Order } from '@/lib/types';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST,
  port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
});

export async function sendOrderConfirmation(order: Order) {
  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Confirmation de commande - SCPNCQ</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #000; color: #fff; padding: 20px; text-align: center; }
        .logo { font-size: 24px; font-weight: bold; }
        .content { padding: 20px; background: #f9f9f9; }
        .order-details { background: #fff; padding: 15px; margin: 15px 0; border-radius: 5px; }
        .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
        .total { font-weight: bold; font-size: 18px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">SCPNCQ</div>
          <p>Si c'est pas nous c'est qui ?</p>
        </div>
        
        <div class="content">
          <h2>Merci pour votre commande !</h2>
          <p>Bonjour,</p>
          <p>Nous avons bien reçu votre commande n°<strong>${order.id}</strong> d'un montant de <strong>${order.total.toFixed(2)}€</strong>.</p>
          
          <div class="order-details">
            <h3>Détails de la commande</h3>
            ${order.items.map(item => `
              <div class="item">
                <span>${item.quantity}x ${(item as any).product?.name || 'Produit'}</span>
                <span>${(item.price * item.quantity).toFixed(2)}€</span>
              </div>
            `).join('')}
            <div class="item total">
              <span>Total</span>
              <span>${order.total.toFixed(2)}€</span>
            </div>
          </div>
          
          <div class="order-details">
            <h3>Adresse de livraison</h3>
            <p>
              ${order.shippingAddress.firstName} ${order.shippingAddress.lastName}<br>
              ${order.shippingAddress.line1}<br>
              ${order.shippingAddress.line2 ? order.shippingAddress.line2 + '<br>' : ''}
              ${order.shippingAddress.postalCode} ${order.shippingAddress.city}<br>
              ${order.shippingAddress.country}
            </p>
          </div>
          
          <p>Votre commande sera traitée dans les plus brefs délais. Vous recevrez un email de confirmation d'expédition avec le numéro de suivi.</p>
          
          <p>Merci de votre confiance !</p>
          <p><strong>L'équipe SCPNCQ</strong></p>
        </div>
        
        <div class="footer">
          <p>SCPNCQ - Streetwear de La Réunion</p>
          <p>contact@scpncq.re | Instagram: @scpncq</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: order.email,
    subject: `Confirmation de commande SCPNCQ - ${order.id}`,
    html: emailHtml,
  });
}

export async function sendShippingNotification(order: Order, trackingNumber: string) {
  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Commande expédiée - SCPNCQ</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #000; color: #fff; padding: 20px; text-align: center; }
        .logo { font-size: 24px; font-weight: bold; }
        .content { padding: 20px; background: #f9f9f9; }
        .tracking { background: #fff; padding: 15px; margin: 15px 0; border-radius: 5px; text-align: center; }
        .tracking-number { font-size: 18px; font-weight: bold; color: #000; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">SCPNCQ</div>
          <p>Si c'est pas nous c'est qui ?</p>
        </div>
        
        <div class="content">
          <h2>Votre commande a été expédiée !</h2>
          <p>Bonjour,</p>
          <p>Bonne nouvelle ! Votre commande n°<strong>${order.id}</strong> a été expédiée.</p>
          
          <div class="tracking">
            <h3>Numéro de suivi</h3>
            <div class="tracking-number">${trackingNumber}</div>
            <p>Vous pouvez suivre votre colis en utilisant ce numéro sur le site du transporteur.</p>
          </div>
          
          <p>Votre commande devrait arriver dans les délais annoncés lors de votre achat.</p>
          
          <p>Merci de votre confiance et à bientôt sur SCPNCQ !</p>
          <p><strong>L'équipe SCPNCQ</strong></p>
        </div>
        
        <div class="footer">
          <p>SCPNCQ - Streetwear de La Réunion</p>
          <p>contact@scpncq.re | Instagram: @scpncq</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: order.email,
    subject: `Commande expédiée SCPNCQ - ${order.id}`,
    html: emailHtml,
  });
}