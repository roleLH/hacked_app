
function save(obj) {
	let txt = JSON.stringify(obj);
	localStorage.setItem("luav2", txt);
}
function load() {
	let txt = localStorage.getItem("luav2");
	return JSON.parse(txt);
}



class Core {
	constructor() {
		this.editorCache = {
			lua_script: null,
			vert: null,
			frag: null,
		};
		this.events = {};
		this.editor = null;

	}

	emit(event, data) {
		let listeners = this.events[event];
		if(!listeners) {
			return;
		}
		for(let i = 0; i < listeners.length; i++) {
			let fn = listeners[i];
			fn(data);
		}
	}

	on(event, fn) {
		let listeners = this.events[event];
		if(listeners == null) {
			listeners = new Array();
		}
		listeners.push(fn);
		this.events[event] = listeners;
	}

	saveCode(code) {
		let o = {code}
		save(o);
	}
	loadCode() {
		let o = load()
		return o && o.code;
	}

}



const GCore = new Core();
window.GCore = GCore;


export default GCore;