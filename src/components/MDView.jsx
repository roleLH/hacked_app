import React, { createRef } from "react";
import GCore from "../core";
import "./mdstyle.css"

let properties = {
    bgColor: 'rgb(0, 0, 0)',
    fnColor: 'rgb(0, 168, 107)',
    dimColor: 'rgb(127, 127, 127)',
    selColor: 'rgb(40, 168, 107)',
    linkButton: true
};

class MDView extends React.Component {
    constructor(props) {
        super(props);
        this.ref = createRef();

        this.allParts = null;
        this.curPart = 0;
    }

    componentDidMount() {

        let dom = this.ref.current;

        GCore.on("md_load", (data) => {
            let dom = this.ref.current;
            let ret = md.render(data);

            let doc = new DocumentFragment();
            let div = document.createElement("div");
            div.innerHTML = ret;
            doc.appendChild(div);
            
            while(dom.children.length > 0) {
                dom.removeChild(dom.children[0]);
            }
            dom.appendChild(div);

           // dom.appendChild(doc);

            console.log("md_load...");
        })
        
    }

    render() {
      return  <div id="story" ref={this.ref}></div>
    }
}

export default MDView;