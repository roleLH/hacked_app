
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

		this.paper = new Paper();
	}

	getChapters() {
		return this.paper.chapters();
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

GCore.on("run_code", (code) => {
	
	GCore.emit("clear_processbar")

	let str = code;
	let id = _malloc(str.length + 1);
	stringToUTF8(str, id, str.length + 1);
	_do_string(id, str.length + 1);
	_free(id);

})

GCore.on("run_entry", () => {
	let str = "main.lua";
	let id = _malloc(str.length + 1);
	stringToUTF8(str, id, str.length + 1);
	_run_entry(id, str.length + 1);
	_free(id);

})

GCore.on("update", (dt) => {
	if(_call_lua_update) {
		_call_lua_update(dt);
	}
})
GCore.on("init", () => {
	if(_call_lua_init) {
		_call_lua_init();
	}
})
GCore.on("draw", () => {
	if(_call_lua_draw) {
		_call_lua_draw();
	}
})

const LUA_CORE_LIBS = [
	"libs/lua/class.lua",
	"libs/lua/core.lua",
];

GCore.on("luavm", (flag) => {
	if(flag != "success") {
		return;
	}
	LUA_CORE_LIBS.forEach((url) => {
		fetch(url).then((rsp) => {
			return rsp.text();
		}).then((str) => {
			GCore.emit("run_code", str);
		}).catch((e) => {
			console.log(e);
		})
	})
})

GCore.on("load_chapter", (chapter) => {
	let lastChapter = GCore.paper.currentChapter;
	let cb = (flag, data) => {
		if(!flag) {
			data = "<h2>NOT FOUND....</h2>";
			GCore.emit("md_load", data);
			return;
		}
		GCore.paper.unloadResources(lastChapter);
		GCore.emit("md_load", data);
		GCore.paper.loadResouces();
	}
	GCore.paper.loadStory(chapter, cb)
})

export default GCore;