# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): chatgpt
- What I asked for: I use A.I for my own guideline, somehow I cant understand what the task is about, with chatgpt I can proceed my lab, it teach me how to setup for everything.
- One thing the AI got wrong and how I fixed it: for somehow, A.I cant read my own folder from my laptop, and I didnt use dev as my course folder, so I correct it by my own.

## Week 2
- Tool(s): deepseek
- What I asked for: I asked for a guide, how to complete 2nd lab partB campuseats step by step, there a lot of things that I dont understand from the code tself, so I asked why the code is like that, also I cant do it alone for create a new feature for the campuseat, so I need A.I help how can I implement the feature that lab2 asking for like, also I learned a new thing when my link cant be run, I need to press f12 to ssee which file is still problem.
- One thing the AI got wrong and how I fixed it: I scan from your file (borderradius: 999px) should be (border-radius: 999px).

## Week 3
- Tool(s): deepseek
- What I asked for: I need some help to find my error after I tried my own coding for my adding feature in the lab3, because somehow I thought it will like my own expectation to have an countdown for speacial menu, so I cant found my own mistake, there where I ask deepseek to help me found it, clearly it fix my part where it need to fix another file which is App.jsx where my command was wrong.
- One thing the AI got wrong and how I fixed it: AI cant detect all our variable that we assign on each part, so somehow we cant copy paste all the code that AI give us directly, so I need to double check where the part that AI is not sync with my own code structure. Like somehow the "kafe" it change to "cafe".

## Week 4
- Tool(s): deepseek
- What I asked for: I asked for advice on how to arrange the features of week 4, namely how to place the cart within the Context Provider and how to implement the React Router pages. I also asked for assistance with an error that caused my application to display a blank page due to my failure to properly export a component.
- One thing the AI got wrong and how I fixed it:However, when the AI provided me with the code for the new pages, there was one mistake in it – the absence of an "export default" statement at the end of the CartPage.jsx file. As a result, a "500 Internal Server Error" was displayed on my screen. To solve the problem, I opened the browser console, understood what caused the error, and added the missing code.  

## Week 5
**Tool(s):** ChatGPT / Deepseek
**What I asked for:** I asked for help setting up Firebase Authentication in my CampusEats project and how the AuthProvider and useAuth pattern should fit together. I specifically needed to know what the login and logout functions should return, and how to correctly wrap the ProtectedRoute so that unauthenticated users are redirected to the login page without the app flashing the protected content.
**One thing the AI got wrong and how I fixed it** The AI initially provided a logout function without a return statement. Because of this, await logout() would finish immediately before Firebase actually completed the sign-out process, causing my navigate function to run too early. I fixed this by adding a proper return statement so the navigation only happens after the sign-out promise resolves. Additionally, the AI suggested checking the user state before the loading state in ProtectedRoute. I changed the order to check loading first, because checking user first caused the app to briefly flash the login page for a split second on refresh while Firebase was still restoring the auth session. Checking loading first fixed the flicker.

## Week 6
- **Tool(s):** ChatGPT
- **What I asked for:** I asked for assistance in correcting my CampusEats Lab 6 project, particularly improving the menu and cart interfaces and implementing my additional feature based on my matric number, which is the Daily Special with Countdown. I also asked how to connect the countdown to Firebase Firestore so that changes to the specialEndsAt field would update the countdown live without refreshing the page.
- **One thing the AI got wrong and how I fixed it:** Initially, the AI misunderstood my requirements and suggested creating a separate section to display multiple special food items on the VendorPage. However, I only have one special food item, and the lab does not require displaying special items in a separate section. I clarified that the main requirement was to store the special item information in Firestore and display a countdown that updates when specialEndsAt changes. Later, when I tested the application, a blank page appeared because the AI's suggested code imported subscribeToVendors, which was not exported from vendors.js. I checked the browser console and identified the import/export mismatch. The function names need to be corrected so that both files use the same export name.

## Week 7
**Tool(s):** ChatGPT
**What I asked for:** I asked for guidance on implementing user roles, vendor dashboards, admin approval and Firestore Security Rules. I also asked how to improve my personal feature, Daily Special with Countdown, by allowing vendors to set the ending time from their dashboard.
**What I kept or changed:** I used the suggested code and learned how to integrate it into my existing project. I learned how to manage user permissions, connect vendor orders to their owners and use the Firebase Rules Playground to test security rules. I also learned why hiding buttons in React is not enough to prevent unauthorised database access.
**One thing the AI got wrong and how I fixed it:** The initial code suggestion for the daily special feature was incomplete for replacing the entire vendors.js file. During integration, the missing subscribeToVendors function caused my application to display a blank page. I checked the browser console, identified the missing export and requested a complete version of the file. After replacing the code, I tested the application again and the menu was displayed successfully. From this, I learned the importance of preserving existing functions when adding new features.

## Week 8
**Tool(s):** ChatGPT
**What I asked for:** I asked for guidance on checking application performance using React DevTools Profiler, setting up Vitest and writing automated tests for checkout validation, MenuItemCard and ProtectedRoute. I also asked how to deploy my CampusEats application using Firebase Hosting and solve the Firebase CLI error during project setup.
**What I kept or changed:** I used the suggested code and made some changes to match my existing project. I separated the checkout validation into a different file to make testing easier. I also followed the Firebase Hosting configuration while keeping my existing Firestore Security Rules from Week 7. I learned how to check component performance, run automated tests and deploy my application online.
**One thing the AI got wrong and how I fixed it:** The initial test code provided by AI did not match the capitalisation of the button names in my existing MenuItemCard component, which caused two tests to fail. I checked the error messages and changed the test code to use case-insensitive matching instead of modifying the component. After running the tests again, all eight tests passed successfully. From this, I learned the importance of checking existing component code before writing test cases.