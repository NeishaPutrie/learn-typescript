/**
 * An online marketplace wants to calculate the customer's final payment and reward points after checkout.
 * The customer purchases the following items:
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Monitor Stand       | 420000 |        1 |
 * 
 * Customer Information:
 * | Information       | Value                            |
 * | ----------------- | -------------------------------- |
 * | Voucher Value     | 100000                           |
 * | Premium Member    | Yes                              |
 * | Reward Point Rate | 1 point for every Rp50,000 spent |
 * 
 * Business Rules:
 * - Premium members receive 10% discount.
 * - Voucher is deducted after the membership discount.
 * - Reward points are calculated from the final payment before tax.
 * - VAT is 11%.
 * - Free shipping is available if:
 * - Premium member OR
 * - Final payment before tax exceeds Rp1,500,000.
 * 
 * The checkout system must calculate:
 * - Product subtotal
 * - Membership discount
 * - Voucher deduction
 * - Payment before tax
 * - VAT
 * - Final payment
 * - Reward points
 * - Free shipping eligibility

 */


const keyboard = 850000;
const mouse = 275000;
const monitorStand = 420000;

const voucher = 100000;
const isPremium = true;

const productSubtotal = keyboard + (mouse * 2) + monitorStand;

const membershipDiscount = isPremium ? productSubtotal * 0.10 : 0;

const afterDiscount = productSubtotal - membershipDiscount;

const paymentBeforeTax = afterDiscount - voucher;

const vat = paymentBeforeTax * 0.11;

const finalPayment = paymentBeforeTax + vat;

const rewardPoints = Math.floor(paymentBeforeTax / 50000);

const freeShipping = isPremium || paymentBeforeTax > 1500000;

console.log("Product Subtotal: Rp" + productSubtotal);
console.log("Membership Discount: Rp" + membershipDiscount);
console.log("Voucher Deduction: Rp" + voucher);
console.log("Payment Before Tax: Rp" + paymentBeforeTax);
console.log("VAT: Rp" + vat);
console.log("Final Payment: Rp" + finalPayment);
console.log("Reward Points: " + rewardPoints);
console.log("Free Shipping: " + freeShipping);
