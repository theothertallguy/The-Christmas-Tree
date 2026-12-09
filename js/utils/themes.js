// ************ Themes ************
var themes = ["default", "aqua","Christmas","XmasPlaid"]

var colors = {
	default: {
		1: "#ffffff",//Branch color 1
		2: "#bfbfbf",//Branch color 2
		3: "#7f7f7f",//Branch color 3
		color: "#dfdfdf",
		points: "#ffffff",
		locked: "#bf8f8f",
		background: "#0f0f0f",
		background_tooltip: "rgba(0, 0, 0, 0.75)",
	},
	aqua: {
		1: "#bfdfff",
		2: "#8fa7bf",
		3: "#5f6f7f",
		color: "#bfdfff",
		points: "#dfefff",
		locked: "#c4a7b3",
		background: "#001f3f",
		background_tooltip: "rgba(0, 15, 31, 0.75)",
	},
	Christmas: {
		1: "#00a316",
		2: "#77542b",
		3: "#a30000",
		color: "#bfdfff",
		points: "#ffd86b",
		locked: "#c48f8f",
		background: "#220000 ",
		background_tooltip: "rgba(5, 20, 10, 0.75)",
	},
	XmasPlaid: {
		1: "#00a316",
		2: "#77542b",
		3: "#a30000",
		color: "#bfdfff",
		points: "#ffd86b",
		locked: "#c48f8f",
		background: "#220000 ",
		background_tooltip: "rgba(5, 20, 10, 0.75)",
	},
}

var CHRISTMAS_BG_IMAGE = "images/plaid.jpg"
var CHRISTMAS_BG_TILE_SIZE = "256px"
var CHRISTMAS_BG_DIM = 0.7


function themeBackground() {
	if (options.theme == "XmasPlaid") {
		let dim = "rgba(11, 31, 20, " + CHRISTMAS_BG_DIM + ")"
		return {
			"background-image": "linear-gradient(" + dim + ", " + dim + "), url('" + CHRISTMAS_BG_IMAGE + "')",
			"background-size": "auto, " + CHRISTMAS_BG_TILE_SIZE + " " + CHRISTMAS_BG_TILE_SIZE,
			"background-repeat": "no-repeat, repeat",
		}
	}
	return {}
}

function changeTheme() {

	colors_theme = colors[options.theme || "default"];
	document.body.style.setProperty('--background', colors_theme["background"]);
	document.body.style.setProperty('--background_tooltip', colors_theme["background_tooltip"]);
	document.body.style.setProperty('--color', colors_theme["color"]);
	document.body.style.setProperty('--points', colors_theme["points"]);
	document.body.style.setProperty("--locked", colors_theme["locked"]);
}
function getThemeName() {
	return options.theme? options.theme : "default";
}

function switchTheme() {
	let index = themes.indexOf(options.theme)
	if (options.theme === null || index >= themes.length-1 || index < 0) {
		options.theme = themes[0];
	}
	else {
		options.theme = themes[index + 1];
	}
	changeTheme();
	resizeCanvas();
}