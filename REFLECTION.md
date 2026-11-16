# Week 1 Reflection

## 1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

imperative programming means telling the browser what to do step by step, while react lets us describe how the UI should look

## 2. Why must a component name start with a capital letter?

react uses capitalized names to differentiate custom components from built-in html elements

## 3. What does a fragment `<>...</>` do, and why not just use a `<div>`?

fragment groups elements without adding an extra element to the page

## 4. Name one benefit of splitting the UI into small components.

it makes the code easier to understand, and maintain

# Week 6 Reflection

## 1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

1. when i click Place order, placeOrders() in orders.js groups the cart items by vendor

2. it creates a new order with the student's details, items and total price

3. batch.commit() saves the order to Firestore

4. subscribeToMyOrders() listens for changes in the orders collection and gets the latest orders

5. the Orders page displays the new order

= i dont call `setOrders` myself because `onSnapshot` detects changes and updates the orders automatically

## 2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

= orders is a top-level collection so i can find orders using the student's UID. i also save the vendor name, item names and prices so the order details stay the same even if the menu changes later

## 3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

= my feature is searching menu items by name. the data is stored in vendors/{vendorId}/menu. each menu item has a keywords field. this line in vendors.js reads the matching keywords :
where("keywords", "array-contains", word.toLowerCase())
