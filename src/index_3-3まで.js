//import React from 'react';
import ReactDOM from "react-dom/client";
import "./index.css";
//import App from './App';
import reportWebVitals from "./reportWebVitals";
//p.88
// import EventBasic from './chap03/EventBasic';
//p.89
// import StateBasic from "./chap03/StateBasic";
//p.97
//import books from './chap03/books';
//import ForList from './chap03/ForList';
//p.102
//import ForNest from './chap03/ForNest';
//p.104
//import ForFilter from './chap03/ForFilter';
//p.105
//import ForSort from './chap03/ForSort';
//p.110
//import SelectStyle from './chap03/SelectStyle';
//p.115
// import StyledPanel from "./chap03/StyledPanel";
//p.131
import StateParent from "./chap03/StateParent";

const root = ReactDOM.createRoot(document.getElementById("root"));

//p.88
// root.render(
//   <EventBasic type="" />
// );

//p.89
// root.render(<StateBasic init={0} />);

//p.97
// root.render(
//   <ForList src={books} />
// );

//p.102
// root.render(
//   <ForNest src={books} />
// );

//p.104
// root.render(
//   <ForFilter src={books} />
// );

//p.105
// root.render(
//   <ForSort src={books} />
// );

//p.110
// root.render(
//   <SelectStyle mode = "dark" />
// );

//p.115
// root.render(
//   <StyledPanel>
//     <p>メンバー募集中！</p>
//     <p>ようこそ、WINGSプロジェクトへ！！</p>
//   </StyledPanel>
// );

//p.128,129
// root.render(<StateBasic init={0} />);

//p.131
root.render(<StateParent />);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
