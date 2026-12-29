# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): Gemini AI
- What I asked for: Step-by-step guide for lab works
- What I kept, changed or rejected, and why: i followed the setup guidance and used my friends' notes alongside the lab instructions to prepare the project.
- One thing the AI got wrong and how I fixed it: -

## Week 2

- Tool(s): Chatgpt
- What I asked for: help identify react code errors, understand component state and props, and align .jsx class names with the provided css starter.
- What I kept, changed or rejected, and why: i kept the suggested fixes for the missing state declarations in App.jsx, updated component class names to match index.css.
- One thing the AI got wrong and how I fixed it: the ai suggested class names that did not match the provided css starter. i corrected it to use the existing css classes, such as header, card, tag, and btn.

## Week 3

- Tool(s): Chatgpt
- What I asked for: help me understand lab 3 requirements, and assist when there's error.
- What I kept, changed or rejected, and why: modified the suggested code so it'll fit with my existing project requirements.
- One thing the AI got wrong and how I fixed it: verified the suggested code to match with the lab requirements.

## Week 4

- Tool(s): Chatgpt
- What I asked for: help me understand and complete Lab 4, understand react router navigation, vendor menu search and order history
- What I kept, changed or rejected, and why: i used the guidance to implement and connect the required features with my existing project. i also adjusted the css to improve the search bar and order history layout. i rejected suggestions for extra features that were not needed by the lab
- One thing the AI got wrong and how I fixed it: some suggested styling and additional functionality were not necessary for my lab requirements. i checked the changes against my project and kept only the parts that were relevant

## Week 5

- Tool(s): chatgpt
- What I asked for: help with firebase setup, authentication, auth context and protected routes
- What I kept, changed or rejected, and why: i followed the guidance to connect firebase and add login, registration and protected pages. i adjusted the code to fit my project
- One thing the AI got wrong and how I fixed it: the first firebase setup still showed an invalid api key. i checked my firebase settings and environment variables to fix it

## Week 6

- Tool(s): chatgpt
- What I asked for: help with firestore setup, loading live vendor and menu data and searching menu items
- What I kept, changed or rejected, and why: i followed the code in lab 6 and adjusted it to work with my existing pages, hooks and components
- One thing the AI got wrong and how I fixed it: the first order attempt failed because my old cart data did not have the required vendor details. i cleared the old cart and added the menu item again

## Week 7

- Tool(s): chatgpt
- What I asked for: help with implementing optional menu photos using image urls, displaying photos with a fallback placeholder, and allowing vendors to add, update and remove photos for existing menu items
- What I kept, changed or rejected, and why: i followed the suggested implementation and adapted it to my existing menumanager.jsx, menuitem.jsx and vendors.js files. i also added a photo placeholder and photo management controls for existing menu items as an additional enhancement beyond the lab 7 requirement
- One thing the AI got wrong and how I fixed it: the initial suggestion treated editing photos for existing menu items as part of the lab requirement, although lab 7 only required optional photo urls when adding menu items. i decided to implement the extra feature myself as an enhancement

## Week 8

- Tool(s): chatgpt
- What I asked for: help with performance optimisation using memo, usecallback and usememo, setting up vitest and react testing library, writing tests, deploying campuseats to firebase hosting and fixing issues after deployment
- What I kept, changed or rejected, and why: i followed the guidance to implement tests for checkout validation, menu items and protected routes, and deploy my application to firebase hosting. i also added a closed shop restriction to prevent customers from adding menu items when a vendor's shop is closed
- One thing the AI got wrong and how I fixed it: the first suggested firestore vendor ownership check did not fix the permission error on my vendor dashboard. i checked the rule again and changed it to compare the vendor document's ownerUid directly with request.auth.uid. after deploying the updated rules, the dashboard worked correctly

## Week 9

- Tool(s): chatgpt
- What I asked for: asked for simple explanations of how the app shell, manifest and service worker work, and examples of how to read url query parameters for the search focus feature
- What I kept, changed or rejected, and why: used the examples to learn and used them into my own code, keeping my own vendor id in the manifest and my own version name in sw.js
- One thing the AI got wrong and how I fixed it: an example used a fixed short timeout to focus the input, which can miss if data loads slowly. i learned why and changed it to retry until the input exist

## Week 10

- Tool(s): chatgpt
- What I asked for: explanations of how workbox works how to set up offline access and update notifications
- What I kept, changed or rejected, and why: used the examples to understand how to workbox, cache menu images and show an update message. i adjusted the code to match my project and followed the lab requirements
- One thing the AI got wrong and how I fixed it: suggested using automatic updates, but the lab required users to choose when to update. i changed the setting to prompt so users can click reload before switching to the new version

## Week 11

- Tool(s): chatgpt
- What I asked for: help me understand and debug offline order submission especially why the pending status and waiting to send message were not appearing on the orders page
- What I kept, changed or rejected, and why: checked my functions and adjust the order submission so that users can easily place orders offline order
- One thing the AI got wrong and how I fixed it: gave me the wrong condition to show the pending message so i checked and changed it
