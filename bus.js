// i declare the age and distance in variables
const age = 10;      // i used 10 since children below 12 years pays Half
const distance = 15; // since they used 10km as an example  to measure the distance in km i used 15km instead

let fare;

// to determine base fare based on distance i also used control statement
if (distance < 10) {
    fare = 500;
} else {
    fare = 800;
}

// to apply discount for age (under 12 OR over 60) i used logic Gate OR then divide fare by 2 
if (age < 12 || age > 60) {
    fare = fare / 2; // Half price
}

console.log(`The fare for a ${age}-year-old travelling ${distance}km is ₦${fare}`);  
