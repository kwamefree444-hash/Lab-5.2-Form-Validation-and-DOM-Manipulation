# Reflection Questions

## 1. How did event.preventDefault() help in handling form submission?
By default, submitting a form refreshes the page. `event.preventDefault()` stopped
that, so my code could validate all the fields, show error messages and save the username when everything is valid.

## 2. What is the difference between HTML5 and JavaScript validation? Why use both?
HTML5 validation uses attributes such as `pattern` and `minlength` to set the requirements.
JavaScript lets me control error messages and check things HTML can't, such as comparing two passwords to see if they match. I used both because HTML sets the rules while Javascript can read the results and send an error message in real time.

## 3. How did you use localStorage? What are its limitations for sensitive data?
After a successful registration, I saved the username with `localStorage.setItem`.
When the page loads, I read it with `localStorage.getItem` and put it in the username text box.
localStorage is not safe for sensitive data such as personal information because it isn't
encrypted,and it can be read by any script running on the page, or anyone using the same browser.

## 4. Describe a challenge with real-time validation and how you solved it.
A challenge I faced was checking for an empty field. At first, I used validity.empty, which caused the "Must have a username" message to never appear. I solved it by using the right code which was validity.valueMissing.
## 5. How did you make error messages user-friendly and show them at the right times?
My messages tell the user specifically what the problem is, for example "Email must follow this format name@example.com". They appear while the
user types because I used the `input` event, and again when the user submits.
They disappear when the user corrects the issue.