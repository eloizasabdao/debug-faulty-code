/**
 * ==========================================
 * SECTION 1: ORIGINAL FAULTY CODE (Reference)
 * ==========================================
 * * function greetUser(name) {
 * console.log("Hello, " + name; // Error: Missing parenthesis
 * }
 * * const price = 500;
 * const tax = 0.12;
 * const total = price + tax; // Error: Reference typo
 * * function calculateDiscount(price) {
 * return price * 0.20; // Error: Returns amount instead of total
 * }
 */

/**
 * ==========================================
 * SECTION 2: ERROR IDENTIFICATION (Analysis)
 * ==========================================
 * * 1. Syntax Error: Missing ')' in console.log at greetUser.
 * 2. Runtime Error: 'tax' is not defined (Variable reference error).
 * 3. Logical Error: calculateDiscount only returns the 20% off value, 
 * not the final price (e.g., 100 becomes 20 instead of 80).
 */

/**
 * ==========================================
 * SECTION 3: CORRECTED CODE (Final Testing)
 * ==========================================
 */

// FIX 1: Syntax Correction
function greetUser(name) {
    console.log("Hello, " + name); 
}

// FIX 2: Runtime Correction (Fixed variable name and tax logic)
const itemPrice = 500;
const taxRate = 0.12;
const totalWithTax = itemPrice + (itemPrice * taxRate); 

// FIX 3: Logical Correction (Price - Discount)
function calculateDiscount(price) {
    const discount = price * 0.20;
    return price - discount; 
}

// EXECUTION & VERIFICATION
console.log("--- Debugging Lab Results ---");
greetUser("Tzuyu"); // Expected: Hello, Tzuyu
console.log("Total with Tax: ₱" + totalWithTax); // Expected: 560
console.log("Price after 20% Discount: ₱" + calculateDiscount(100)); // Expected: 80