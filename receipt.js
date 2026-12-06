 // i declared the variables names and  item prices
const bread = 1200;
const milk = 850;
const eggs = 2500;

// i calculate subtotal by summing them up together
const subtotal = bread + milk + eggs;

// i calculate VAT (7.5%) is 0.075
const vat = subtotal * 0.075;

// Then i calculate the  total by adding subtotal and vat together
const total = subtotal + vat;

// i used template literal to print the sentence with the values
console.log(`Subtotal: ₦${subtotal}, VAT (7.5%): ₦${vat}, Total: ₦${total}`);  
