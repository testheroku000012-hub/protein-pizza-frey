import { mkdirSync, writeFileSync } from "node:fs";

// Ingredient weights in the pitch sum to exactly 1000 g:
// 250 (yogurt) + 200 (flour) + 120 (sauce) + 150 (mozzarella)
// + 150 (chicken) + 80 (pepperoni) + 50 (parmesan).
const line = `This is a full kilo of pizza with over 120g protein — no sad diet slice. A chewy crust of 250g Greek yogurt and 200g flour, 120g tomato sauce, 150g molten low-fat mozzarella, 150g garlicky chicken, 80g turkey pepperoni and a 50g parmesan snow. Shop-bought ingredients, one tray, twenty minutes in a hot home oven: crisp edges, bubbling cheese, and a whole pizza you can finish tonight and feel good about.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
