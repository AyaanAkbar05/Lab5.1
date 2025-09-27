Reflection Questions:

Dynamically creating/appending elements: Used document.createElement to build li, span, and button, then appendChild to add them into the cart ul.

Accurate total price updates: Kept a running totalPrice variable, updated it with each add/remove, and refreshed the display with toFixed(2).

Handling invalid input: Checked if name was empty or price was invalid/≤0, and returned early without adding.

Remove functionality challenges: Needed to link each button to its parent li, retrieve the stored price from dataset, subtract it, then remove the element.
