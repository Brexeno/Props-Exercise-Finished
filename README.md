# Props Exercise – Spacecraft Inventory System

A small React app that lists spacecraft inventory items and shows alerts for low stock and high-value items.

## What’s in here

index.html: Entry point. Loads React, ReactDOM, and Babel via CDN, then the component scripts in the right order.

Message.js: Reusable component that renders whatever you pass as `children` (used for the alerts).

InventoryItem.js: Renders one item (name, type, quantity, price). Shows a “Low Stock!” message when quantity < 5, and a “High value consider extra protection!” message when total value (quantity × price) > $1000.

App.js: Holds the inventory array and renders an ordered list of `InventoryItem` components.

## How to run
Open `index.html` in a browser. No build step required Babel compiles JSX in the browser.
