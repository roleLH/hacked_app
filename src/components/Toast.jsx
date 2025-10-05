import React, { useEffect, useState, createRef } from "react";


let toastTimer = null;
function Toast(props) {
  const [toastInfo, setToastInfo] = useState({show: false, message: null});

  useEffect(() => {
    GCore.on("toast", (message) => {
			if(toastTimer) {
				clearTimeout(toastTimer);
				toastTimer = null;
        setToastInfo({show:false, message:null});
			}

			toastTimer = setTimeout(() => {
				setToastInfo({show:false, message:null});
        toastTimer = null;
			}, 3000);

			setToastInfo({show: true, message: message});
		})
  }, []);


	return <div className={"toast-notification" + (toastInfo.show?" show" : "")}>{toastInfo.message}</div>
}


export default Toast;