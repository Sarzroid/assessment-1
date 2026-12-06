// Here i Define the variables names , the costs and sizes for the Two Bundles for clear and better understanding
const bundle1Cost = 2500;
const bundle1Size = 5;

const bundle2Cost = 4000;
const bundle2Size = 10;

//  then i calculate cost per GB for each by diving their cost and sizes
const costPerGb1 = bundle1Cost / bundle1Size;
const costPerGb2 = bundle2Cost / bundle2Size;

console.log(`5GB bundle cost per GB: ₦${costPerGb1}`);
console.log(`10GB bundle cost per GB: ₦${costPerGb2}`);

// i use control statement to compare and print the cheaper one
if (costPerGb1 < costPerGb2) {
    console.log("The 5GB bundle is cheaper per GB.");
} else if (costPerGb2 < costPerGb1) {
    console.log("The 10GB bundle is cheaper per GB.");
} else {
    console.log("Both bundles cost the same per GB.");
}  
