# Counter App - Lab 10.1


### Project Requirements

Build a React application that features an advanced counter. The specific features are outlined below.

## Core Counter Functionality
1)Display Current Count: Show the current count, initialized to 0.

2)Increment Button: A button to increase the count by 1.

3)Decrement Button: A button to decrease the count by 1.



## Overview
I used the useState hook and the setTimeout function. I set saved to a state of being false using the hook useState. After 1.5 seconds, the timer will trigger the arrow function () => setSaved(false) which will update the saved(variable) state back to false.

Function Flow:
1.Initializes a state variable called saved with a default value of false.
2.Sets a timer using setTimeout.
3.After 1.5 seconds, the setTimeout's callback function is executed, which in turn calls setSaved(false). This will set the saved state back to false and trigger a re-render of the component. 

My updateCount function does not need the "loading" and/or "error" state as the user's action should triger a reponse confirmation that the changes saved. Which makes these actions synchronous. It will not re-run on subsequent renders, regardless of state changes. This should only happen once.



### Built with

- [React](https://reactjs.org/) - JS library
- [Next.js](https://nextjs.org/) - React framework


### Issues:
 Unclear if the SetTimeout component will clear or unmount.
Not sure if window event listener will stop. Should not be an issue because the addEventListener and removeEventListener match their listeners by the exact same function reference which is handleKey(function object).



### Links

- [StackOverFlow](https://stackoverflow.com/questions/71189879/why-he-does-not-write-react-fc-on-each-function#:~:text=4-,React.,FC%20.)
  
- [Add ](https://your-live-site-url.com)

## Acknowledgments

