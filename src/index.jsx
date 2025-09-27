import Main from "./components/Main";
import { createRoot } from 'react-dom/client';
import React, { createRef } from "react";

let c = document.getElementById("contentView");
const cr = createRoot(c);
cr.render(<Main/>);