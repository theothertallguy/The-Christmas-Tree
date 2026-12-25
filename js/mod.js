let modInfo = {
	name: "The Christmas Tree",
	author: "theothertallguy",
	pointsName: "Christmas cheer",
	modFiles: ["layers.js", "tree.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal (10), // Used for hard resets and new players
	offlineLimit: 0,  // In hours
}

// Set your version in num and name
let VERSION = {
	num: "0.25",
	name: "December 25th: Neatly Wrapped PresentsS",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v0.25</h3><br>
		- Added neatly wrapped presents<br>
		- Added the twenty-fourth fireplace<br>
		- Everyone should be able to get past the first Strange Dream.<br>
		- Added the final endgame screen<br>
	<h3>v0.24.1</h3><br>
		- Fixed ornaments time traveling to cause spirited joy explosions.<br>
		- You actually have to watch the requisite number of Christmas movies.<br>
	<h3>v0.24</h3><br>
		- Added dream zones<br>
		- Added the twenty-third fireplace<br>
		- Balanced movies and the later essences to be stronger initially and more flavourful<br>
		- Removed Christmas spirit NaN explosion<br>
	<h3>v0.23</h3><br>
		- Added Christmas movies<br>
		- Added the twenty-second fireplace<br>
		- Made trees autobuy much more efficient (actual buy max)<br>
		- Added Christmas movies<br>
	<h3>v0.22.1</h3><br>
		- Ornament fix has been balanced to ensure progression is smooth without it.<br>
		- Should prevent softlocks or egregious timewalls.<br>
		- Added North Pole automation.<br>
	<h3>v0.22</h3><br>
		- Added feast provisions<br>
		- Added the twenty-first fireplace<br>
		- Added caps for ornaments and removed access to sequence breaks through ornament respecs.<br>
		- Reduced wrapping paper roll unlock slightly to compensate for this(e205k->e200k).<br>
		- Fixed the issue where all minigames unlocked at once v.s. in sequence.<br>
	<h3>v0.21</h3><br>
		- Added extra space<br>
		- Added the twentieth fireplace<br>
	<h3>v0.20</h3><br>
		- Added wrapping paper rolls<br>
		- Added the nineteenth fireplace<br>
		- Fixed the browser refresh bug, which plagued me for hours.<br>
		- Added button to clear workshop<br>
	<h3>v0.19.1</h3><br>
		- Reduced quality assurances multiplier if you have the requisite Quality Checks.<br>
		- Changed the sled symbol SL->SD to properly reflect the hotkey.<br>
	<h3>v0.19</h3><br>
		- Added quality assurances<br>
		- Added the eighteenth fireplace<br>
		- You can now import and export saves from text files.<br>
		- Fixed a couple of typos<br>
	<h3>v0.18.2</h3><br>
		- Rubberbanding should hopefully no longer happen, as I reduced max tickrate.<br>
	<h3>v0.18.1</h3><br>
		- Players can unlock workshop spaces before the reindeer again.<br>
	<h3>v0.18</h3><br>
		- Added reindeer food<br>
		- Added reindeer<br>
		- Added the seventeenth fireplace<br>
		- Buffed research adjacency bonus 3x->7x<br>
	<h3>v0.17</h3><br>
		- Added elf researchers<br>
		- Added researches<br>
		- Added the sixteenth fireplace<br>
	<h3>v0.16.1</h3><br>
		- Lowered blueprint requirement significantly<br>
	<h3>v0.16</h3><br>
		- Added toy blueprints<br>
		- Added the workshop<br>
		- Added the fifteenth fireplace<br>
	<h3>v0.15.1</h3><br>
		- Fixed save export issue due to the presence of the Irish in the save data.<br>
		- Saves were storing non-Base64-encodable characters.<br>
		- Saves and exporting should work now.<br>
	<h3>v0.15</h3><br>
		- Added letters and Christmas spirit<br>
		- Added letter sorting<br>
		- Added an option for smaller cookies for matching<br>
		- Added the fourteenth fireplace<br>
		- Added better explainer text for the gingerbread game<br>
		- Added click highlight and some animations for the gingerbread game<br>
	<h3>v0.14</h3><br>
		- Added gingerbread<br>
		- Added the cookie game<br>
		- Added the thirteenth fireplace<br>
	<h3>v0.13.1</h3><br>
		- Updated endgame for Day 13 to avoid abruptness.<br>
	<h3>v0.13</h3><br>
		- Added a sled<br>
		- Added the sledding courses<br>
		- Added the twelfth fireplace<br>
		- Tweaked the colour of ornaments node to make it a touch more green.<br>
	<h3>v0.12.1</h3><br>
		- Added a reset button to try different things or just in general play again.<br>
		- Added some more remider/informational text.<br>
	<h3>v0.12</h3><br>
		- Added joy.<br>
		- Added the eleventh fireplace.<br>
		- Added some clarifying text to reset buttons in row 5.<br>
	<h3>v0.11.3</h3><br>
		- Updated endgame for Day 11 to account for learning new things.<br>
	<h3>v0.11.2</h3><br>
		- Fixed completion tracking for the optional puzzle challenge. <br>
	<h3>v0.11.1</h3><br>
		- Fixed quests being out of order <br>
		- Updated endgame for Day 11 to account for balancing being hard.<br>
	<h3>v0.11</h3><br>
		- Added curiosity.<br>
		- Added the tenth fireplace for an optional puzzle challenge. <br>
		- Fixed even more terrible spelling. <br>
	<h3>v0.10.2</h3><br>
		- Removed shoplifting (fixed a bug where bought currency while Christmas Shopping would retain).<br>
		- Also ensured that a full layer still occurs when owning the last cyan light upgrade.
		- Updated endgame for Day 10 to account for residual upgrade growth.<br>
		- Fixed a very minor typo.
	<h3>v0.10.1</h3><br>
		- Fixed endgame screen not triggering due to 1 coming before 9.<br>
	<h3>v0.10</h3><br>
		- Added wreaths.<br>
		- Added the ninth fireplace. <br>
		- Fixed my terrible spelling. <br>
	<h3>v0.9.1</h3><br>
		- Added Christmas and XmasPlaid themes.<br>
		- Fixed Essence of ???.<br>
	<h3>v0.9</h3><br>
		- Added light strings.<br>
		- Added the eighth fireplace. <br>
		- Added a ghost node to make the newest layer look more like a tree. <br>
		- Learned how to spell Christmas (fixed typos). <br>
	<h3>v0.8.1</h3><br>
		- Fixed two Hot Cocoa Mixes typos.<br>
	<h3>v0.8</h3><br>
		- Added stockings.<br>
		- Added Christmas Shopping. <br>
		- Added the seventh Fireplace.<br>
		- Fixed a bug where some hotkeys were not working.<br>
		- Fixed some typos.<br>
	<h3>v0.7.3</h3><br>
		- Changed Day 7 endgame from 7e1475->7e1500 due to cash upgrade fix.<br>
	<h3>v0.7.2</h3><br>
		- Fixed yule log 'no effect' text sticking around too long.<br>
		- Actually made 'Essence of Saplings' buyable with no timewall (140 trees->135 trees) .<br>
		- Respec Essences button does not go away when buying 'Essence of Legacy'.<br>
		- 'Contract out Lumberjacking' now has its effect properly applied always.<br>
	<h3>v0.7.1</h3><br>
		- Made 'Essence of Saplings' buyable with no timewall (140 trees->135 trees) .<br>
	<h3>v0.7</h3><br>
		- Added ornament boxes.<br>
		- Added the sixth Fireplace.<br>
		- Fixed a bug where the third and fourth sapling plots had no effect.<br>
		- Tweaked several values to compensate.<br>
		- Reworked 'Buy saplings from the nursery' from 100x->10x.<br>
		- Increased the cost multiplier of outer snowflakes from 1e5->1e6.<br>
		- Buffed 'Clear the sidewalks': Cost reduction 0.1x-> 0.03x.<br>
		- 'Become an influencer' Side Hustle is easier: Reduces outer cost scaling inside by 10x.<br>
		- Reduced price of 'Subscribe to Weather Insiders' from 50 cash->25 cash.<br>
		- Increased price of 'Build Snow fences' from 1e5 cash->5e6 cash.<br>
		- Changed cash unlock from 4e175 Christmas cheer->4e212 Christmas cheer.<br>
		- Changed legacy essence unlock from 1e290 Christmas cheer->5e380 Christmas cheer.<br>
		- Each Side Hustle now unlocks the next in the series<br>.
		- Changed 'Snowplow Driver' Side Hustle goal from 1e170->1e270.<br>
		- Increased price of 'Acquire premium kindling' from 1e20 cash->1e24 cash.<br>
		- Changed the 'Essence of Legacy' to boost the Legacy Boost based on the Legacy Boost.<br>
	<h3>v0.6.1</h3><br>
		- Fixed endgame day 6 text and a myriad of typos.<br>
	<h3>v0.6</h3><br>
		- Added legacy essences.<br>
		- Added Essence Upgrades. <br>
		- Added the fifth Fireplace.<br>
	<h3>v0.5.1</h3><br>
		- Fixed broken snowflake upgrade.<br>
	<h3>v0.5</h3><br>
		- Added cash.<br>
		- Added Side Hustles<br>
		- Added the fourth Fireplace.<br>
		- Affordable fireplaces now notify you.<br>
	<h3>v0.4.1</h3><br>
		- Fixed outer snowflake upgrade unlock requirement.<br>
		- Added Yule Log warning.<br>
		- Fixed several effect text errors.<br>
	<h3>v0.4</h3><br>
		- Added yule logs.<br>
		- Added Fireplaces and Hearth Flames.<br>
		- Snowflakes no longer give a bonus when you have zero of them.<br>
		- Added lore to each layer.<br>
		- Added snowstorms to snowflakes.<br>
	<h3>v0.3</h3><br>
		- Added snowflakes.<br>
	<h3>v0.2.1</h3><br>
		- Fixed Buy max trees not working.<br>
	<h3>v0.2</h3><br>
		- Added trees.<br>
		- Added date tracker on 'Check the calendar.' <br>
	<h3>v0.1.1</h3><br>
		- Fixed typo.<br>
		- Fixed 'Stand at the window and look outside.' having no effect.<br>
	<h3>v0.1</h3><br>
		- Added Christmas cheer.<br>
		- Added Christmas magic.`

let winText = `Congratulations! You have reached the goal for Day 25. You have completed The Christmas Tree! Thank you so much for playing!`

// If you add new functions anywhere inside of a layer, and those functions have an effect when called, add them here.
// (The ones here are examples, all official functions are already taken care of)
var doNotCallTheseFunctionsEveryTick = ["blowUpEverything","bulbGain","colourCycle"]

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)	
}

// Determines if it should show points/sec
function canGenPoints(){
	return true
}

// Calculate points/sec!
function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)

	let gain = new Decimal(0)
	if (hasUpgrade('m',11)) gain = upgradeEffect('m',11)
	if (hasUpgrade('m',12)) gain = gain.times(2)
	if (hasUpgrade('m',13)) gain = gain.times(upgradeEffect('m',13))
	if (hasUpgrade('m',14)) gain = gain.times(upgradeEffect('m',14))
	if (hasUpgrade('m',24)) gain = gain.times(upgradeEffect('m',24))
	if (hasUpgrade('m',41)) gain = gain.times(upgradeEffect('m',41))
	if (hasUpgrade('m',43)) gain = gain.times(upgradeEffect('m',43))
	if (hasUpgrade('m',22)) gain = gain.times(upgradeEffect('m',22))
	if (hasUpgrade('m',33)) gain = gain.times(upgradeEffect('m',33))
	if (hasUpgrade('mv',31)) gain = gain.times(upgradeEffect('mv',31))
	if (hasUpgrade('mv',41)) gain = gain.times(upgradeEffect('mv',41))
	if (hasUpgrade('li',27)) gain = gain.times(upgradeEffect('li',27))
	if (hasUpgrade('n',31)) gain = gain.times(upgradeEffect('n',31))
	if (hasUpgrade('toy',32)) gain = gain.times(upgradeEffect('toy',32))
	if (hasMilestone('cu',1)) gain = gain.times(1000)
    if (hasUpgrade('n',33)) gain = gain.times(new Decimal(1000).pow(upgradeEffect('n',33)))
	if (hasChallenge('c',21) ) gain = gain.times(upgradeEffect('m',32).add(1))
	gain = gain.times(buyableEffect('t',11))
	gain = gain.times(buyableEffect('t',12))
	gain = gain.times(buyableEffect('t',13))
	gain = gain.times(buyableEffect('t',14))
	gain = gain.times(buyableEffect('o',31))
	gain = gain.times(tmp.s.effect)
	gain = gain.times(tmp.le.effect)
	sqk = new Decimal(1)
	if (hasUpgrade('n',34)) sqk = (upgradeEffect('n',34))
	if (hasMilestone('j',10) && !hasUpgrade('mv',23))gain = gain.times(bonusJoy().pow(0.5).add(1))
	if (hasMilestone('j',10) && hasUpgrade('mv',23))gain = gain.times(bonusJoy().pow(0.5).add(1).pow(upgradeEffect('mv',23)).pow(sqk))
	
	if (hasUpgrade('w',32)) gain = gain.pow(upgradeEffect('w',32))
	if (hasUpgrade('w',33)) gain = gain.pow(upgradeEffect('w',33))
	if (hasUpgrade('q',31)) gain = gain.pow(1.02)
	if (hasUpgrade('n',32)) gain = gain.pow(upgradeEffect('n',32))
	if (hasUpgrade('l',65)) gain = gain.pow(upgradeEffect('l',65))

	if (player.st.shoppingMode) {
		gain = gain.pow(SHOPPING_MODE_EFFECT)
	}

	gain = gain.times(tmp.st.effect)
	gain = gain.times(buyableEffect('st', 21))
	if (hasUpgrade('l',33)) gain = gain.times(upgradeEffect('l',33))
	if (getBuyableAmount('y',34).gte(1)) gain = gain.times(25)
	
	return gain
}

// You can add non-layer related variables that should to into "player" and be saved here, along with default values
function addedPlayerData() { return {
}}

// Display extra things at the top of the page
var displayThings = [
]

// Determines when the game "ends"
function isEndgame() {
	return player.points.gte("1e25000000")
}



// Less important things beyond this point!

// Style for the background, can be a function
var backgroundStyle = function() { return themeBackground() }

// You can change this if you have things that can be messed up by long tick lengths
function maxTickLength() {
	return(0.1) // Default is 1 hour which is just arbitrarily large
}

const CLEANUP_LAYERS = ["m", "t", "s", "y", "c", "l", "o", "st", "li", "w"]

function cleanupSave022() {
	if (player.st.shoppingMode) exitShoppingMode() // restore the real state first

	layers.o.buyables[11].buy() // take every ornament off the tree

	player.points = getStartPoints()
	for (let id of CLEANUP_LAYERS) player[id].points = new Decimal(0)

	for (let colour of ["white", "red", "green", "blue", "yellow", "cyan", "magenta"]) {
		player.li[colour + "Light"] = new Decimal(0)
	}

	for (let id of [11, 12, 13, 14, 21, 22, 23, 24]) setBuyableAmount("st", id, new Decimal(0))
	
	player.t.pinecones = new Decimal(0)
}

function oldSaveNeedsCleanup(oldVersion) {
	let [major, minor] = String(oldVersion).split(".").map(Number)
	return major === 0 && (minor || 0) <= 21
}

// Use this if you need to undo inflation from an older version. If the version is older than the version that fixed the issue,
// you can cap their current resources with this.
function fixOldSave(oldVersion){
	player.keepGoing = false
	player.time = Date.now()
	player.offTime = undefined
	delete player.le.sortedLetters
		if (oldSaveNeedsCleanup(oldVersion)) cleanupSave022()
    if (String(oldVersion) === "0.19" || String(oldVersion) === "0.19.1") {
		player.points = player.points.min(new Decimal("2e206000"))
    }
    if (String(oldVersion) === "0.3") {
        const upgradeIdMap = {
            11: 22,
            12: 23,
            21: 31,
            23: 33,
            31: 42,
            32: 43,
        }

        player.s.upgrades = player.s.upgrades.map(
            id => upgradeIdMap[id] ?? id
        )
    }
}

window.addEventListener("beforeunload", function() {
	if (player) save()
})