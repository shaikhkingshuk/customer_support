- What is JSX, and why is it used?
  Ans. JSX is mainly the short form of JavaScript XML. We use it because it allows us to write HTML codes inside a JS file. For this, we don't need to manage two different files for HTML and JS. Using JSX we can do it inside a single file.
- What is the difference between State and Props?
  Ans. State: State is mainly used to store data. We can also change the stored data.
  Props: Props is the short form of properties. It is mainly used to send data from parent to child. Like state, we can not change it's data.
- What is the useState hook, and how does it work?
  Ans. useState hook is a hook, that used to set data and update data. Basic structure of useState hook is like "const [currentState, setCurrentState]=useState()". Here, inside the parentheses of useState we keep the default value for current data. From "currentState" we get the value of current data. Using "setCurrentState", we send the update value to store in currentState. For example, by calling setcurrentState(newValue), we updated the current value of currentState as newValue.
- How can you share state between components in React?
  Ans. As REACT is uni-directional, so generally we share state from parent to child, by calling the child component and put that state inside this component as a props. but we can also get state from child to parent. but in this case, first we need to send a function with parameters, as props to the child component. In child, for example using event, inside an arrow function, we call that props and send that perticular state along with the function/props. In parent through that parameter of the function we get the child's state value. Thus we share states between parent and child.
- How is event handling done in React?
  Ans. For event handling we generally create an arrow function. And inside an event we call the arrow function by writing only the name of that arrow function. But when we need to pass some value, then instead creating an arrow function, we create a normal function. And inside that event, we write an arrow function, and inside that arrow function, we call that normal function along with the value.
