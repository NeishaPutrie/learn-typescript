/**
 * A hotel calculates a guest's payment based on the following information.
 * | Information          | Value  |
 * | -------------------- | ------ |
 * | Room Price per Night | 650000 |
 * | Nights Stayed        | 4      |
 * | Service Charge       | 120000 |
 * | Tax                  | 11%    |
 * | VIP Member           | Yes    |
 * 
 * Business Rules
 * - VIP guests receive a 12% room discount.
 * - Tax is calculated after the discount.
 * - Service charge is not discounted.
 * - The hotel also offers free breakfast if the guest stays at least 3 nights or is a VIP member.
 * 
 * The system must calculate:
 * - Room subtotal
 * - Discount
 * - Tax
 * - Final payment
 * - Whether the guest is eligible for free breakfast
 */


const roomPrice = 650000;
const nightsStayed = 4;
const serviceCharge = 120000;
const taxRate = 0.11;
const isVIP = true;

// Menghitung subtotal kamar
const roomSubtotal = roomPrice * nightsStayed;

// Menghitung diskon VIP 12%
const discount = isVIP ? roomSubtotal * 0.12 : 0;

// Menghitung harga setelah diskon
const discountedPrice = roomSubtotal - discount;

// Menghitung pajak setelah diskon
const tax = discountedPrice * taxRate;

// Menghitung total pembayaran
const finalPayment = discountedPrice + serviceCharge + tax;

// Mengecek kelayakan sarapan gratis
const freeBreakfast = nightsStayed >= 3 || isVIP;

// Menampilkan hasil
console.log("Room Subtotal: Rp" + roomSubtotal);
console.log("Discount: Rp" + discount);
console.log("Tax: Rp" + tax);
console.log("Final Payment: Rp" + finalPayment);
console.log("Free Breakfast: " + freeBreakfast);
