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

# Week 7 Reflection

## 1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

menu rule from `firestore.rules`:

match /menu/{itemId} {
allow read: if vendorIsApproved(vendorId)
|| isVendorOwner(vendorId)
|| isAdmin();

allow create, update, delete: if isVendorOwner(vendorId)
|| isAdmin();
}

this rule controls who can view and manage the menu items in each vendor's shop. the `allow read` part means users can view the menu if the vendor is approved, if they are the owner of the shop, or if they are an admin. `vendorIsApproved(vendorId)` checks whether the vendor has been approved by the admin. `isVendorOwner(vendorId)` checks whether the logged-in user is the actual owner of that shop. `isAdmin()` checks whether the logged-in user has an admin role. for adding, updating and deleting menu items, only the shop owner and admin are allowed. this means students cannot change menu items or prices even if they try to do it outside the website

## 2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

1. users

- read: users can read their own account, while admins can read all user accounts
- write: users can create their own account with the student role and update their details without changing their role. admins can create, update and delete user accounts

2. vendors

- read: everyone can read approved shops. shop owners and admins can also read vendor documents
- write: logged-in users can submit vendor applications. shop owners can update their shop details but cant change their approval status or ownership. admins can manage vendor documents

3. menu

- read: users can read menus from approved shops. shop owners and admins can also read the menu
- write: only shop owners and admins can add, update and delete menu items

4. orders

- read: students can read their own orders. vendors can read orders assigned to them, while admins can read all orders
- write: students can create their own orders and change the pickup time while the order is still received. vendors can only change the order status, while admins can manage orders

in my firestore rules, each collection has different permissions depending on the user's role and ownership. users cannot change their own role because the rules check that the role stays the same when they update their account. students can only access their own orders, while vendors can only access orders assigned to them. vendors are also restricted to changing only the order status, and students can only change the pickup time when the order is still received. admins have more access because they are responsible for managing the system

## 3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

hiding the vendor buttons in react is not enough because it only hides the buttons from the user's screen. students might still try to change the menu price by using the browser console or sending a request directly to firebase. this means that hiding the buttons does not really protect the database. firestore security rules are needed to check whether the logged-in user has permission to make changes. in my project, only the shop owner and admin are allowed to update menu items. i tested this using my student account by trying to update a menu item's price. firebase rejected the request and returned `permission-denied`. this shows that firestore security rules protect the data even when someone tries to bypass the website interface.
