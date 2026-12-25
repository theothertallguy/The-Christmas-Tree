function bonusJoy() {
    return hasUpgrade('mv',23) ? player.j.points.max("1.42e208") : player.j.points
}
function bonusCuriosity() {
    return hasUpgrade('mv',23) ? player.cu.points.max("3.99e170") : player.cu.points
}
function bonusSpirit() {
    return hasUpgrade('mv',33) ? player.le.spirit.max("1.28e42") : player.le.spirit
}

addLayer("m", {
    name: "magic", // This is so optional, only used in a few places, If absent it just uses the layer id.
    symbol: "M", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default, it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#cfc319",
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    resource: "Christmas magic", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    tabFormat: [
			["infobox","lore"],
            "blank", 
            "main-display",
			"prestige-button",
            "blank", 
            "upgrades",
            "blank", 
            "blank", 
            "blank", 
            "blank", 
            "blank", ],
    passiveGeneration() { 
    if (inChallenge('dz', 11) || (inChallenge('dz',31))) return 0
        if (inChallenge('c', 21)) return 0
        if (hasMilestone('s',1) && getBuyableAmount('y', 23).gte(1)) return 1   
        return hasMilestone('s',1) ? 0.1 : 0 
    },
    update(diff) {
        if (inChallenge('dz', 11) || (inChallenge('dz',31))) return
		if (hasUpgrade('m',32)) player[this.layer].points = player[this.layer].points.add(upgradeEffect('m',32).times(diff));
	},
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('m',21)) mult = mult.times(upgradeEffect('m',21))
        if (hasUpgrade('m',23)) mult = mult.times(upgradeEffect('m',23))
        if (hasUpgrade('m',14)) mult = mult.times(upgradeEffect('m',14))
        if (hasUpgrade('s',43)) mult = mult.times(upgradeEffect('s',43))
        if (hasUpgrade('l',21)) mult = mult.times(upgradeEffect('l',21))
        if (hasUpgrade('li',15)) mult = mult.times(upgradeEffect('li',15))
        if (hasUpgrade('toy',23)) mult = mult.times(upgradeEffect('toy',23))
	    if (hasMilestone('cu',1)) mult = mult.times(bonusCuriosity().add(1))
        mult = mult.times(researchEffect(41))
	    mult = mult.times(buyableEffect('o',31))
	    mult = mult.times(buyableEffect('g',11))
        
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        if (hasUpgrade('m',34)) exp = exp.times(upgradeEffect('m', 34))
        if (hasUpgrade('s',44)) exp = exp.times(upgradeEffect('s', 44))
        if (hasUpgrade('r',11)) exp = exp.times(tmp.r.effect)
        if (player.ex.unlocked) exp = exp.times(exMagicExponent())
        if (hasUpgrade('m',44)) exp = exp.times(upgradeEffect('m', 44))
        if (hasChallenge('dz',11)) exp = exp.times(1.01)
        return exp
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasMilestone('t', 2) && resettingLayer == 't') keep.push("upgrades")
            if (hasMilestone('s', 0) && resettingLayer == 's') keep.push("upgrades")
            if (hasMilestone('y', 0)) keep.push("upgrades")

            layerDataReset("m", keep)

            if (hasMilestone('t', 0) && !hasMilestone('t', 2) && resettingLayer == 't') player[this.layer].upgrades.push(32)
        }
    },
    getResetGain() {
        if (inChallenge('dz', 11) || (inChallenge('dz',31))) return new Decimal(0)
        bonus = upgradeEffect('l',21)
        if (inChallenge('c', 21) && hasUpgrade('l',21)) return tmp.l.effect
        if (inChallenge('c', 21)) return new Decimal(1)
        return getResetGain(this.layer, "normal")
    },
        row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "m", description: "M: Reset for Christmas magic", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true},
    infoboxes: {
        lore: {
            title: "The Christmas Season Begins",
            body() {
                return "There's something very special about this time of the year. It can be hard to capture the essence of that magic, especially when our world is so focused on numbers going up all the time. Perhaps you could find a way to combine the two...";
            },
        },
    },
        upgrades: {
        11: {
            title: "Check the calendar.",
            description: "Generate 1 Christmas cheer per layer unlocked.",
            effect() {
                if (player['n'].unlocked) return new Decimal(25)
                if (player['dz'].unlocked) return new Decimal(24)
                if (player['mv'].unlocked) return new Decimal(23)
                if (player['f'].unlocked) return new Decimal(22)
                if (player['ex'].unlocked) return new Decimal(21)
                if (player['wp'].unlocked) return new Decimal(20)
                if (player['q'].unlocked) return new Decimal(19)
                if (player['r'].unlocked) return new Decimal(18)
                if (player['e'].unlocked) return new Decimal(17)
                if (player['toy'].unlocked) return new Decimal(16)
                if (player['le'].unlocked) return new Decimal(15)
                if (player['g'].unlocked) return new Decimal(14)
                if (player['sled'].unlocked) return new Decimal(13)
                if (player['j'].unlocked) return new Decimal(12)
                if (player['cu'].unlocked) return new Decimal(11)
                if (player['w'].unlocked) return new Decimal(10)
                if (player['li'].unlocked) return new Decimal(9)
                if (player['st'].unlocked) return new Decimal(8)
                if (player['o'].unlocked) return new Decimal(7)
                if (player['l'].unlocked) return new Decimal(6)
                if (player['c'].unlocked) return new Decimal(5)
                if (player['y'].unlocked) return new Decimal(4)
                if (player['s'].unlocked) return new Decimal(3)
                if (player['t'].unlocked) return new Decimal(2)
                return new Decimal(1)
            },
            effectDisplay() { 
                if (player['n'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['dz'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['mv'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"rd"
                if (player['f'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"nd"
                if (player['ex'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"st"
                if (player['wp'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['q'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['r'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['e'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['toy'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['le'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['g'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['sled'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['j'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['cu'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['w'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['li'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['st'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['o'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['l'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['c'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['y'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"th"
                if (player['s'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"rd"
                if (player['t'].unlocked) return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"nd"
                return "Dec " + format(upgradeEffect(this.layer, this.id),0)+"st"
            },
            cost: new Decimal(1),
        },
        12: {
            title: "Realize what month it is.",
            description: "Double Christmas cheer production.",
            cost: new Decimal(2),
            unlocked() {
                return hasUpgrade('m',11)
            },
        },
        13: {
            title: "Make some hot cocoa.",
            description: "Christmas magic boosts Christmas cheer.",
            cost: new Decimal(3),
            effect() {
                return player[this.layer].points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasUpgrade('m',12)
            },
        },
        21: {
            title: "Dig out your Christmas wreath.",
            description: "Boost Christmas magic gain 1.25x for each magic upgrade.",
            cost: new Decimal(14),
            effect() {
                ups = player[this.layer].upgrades.length
                base = new Decimal(1.25)
                ups = base.pow(ups)
                if (hasUpgrade('m',42)) ups = ups.pow(ups.times(10))
                return ups
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasUpgrade('m',13)
            },
        },
        22: {
            title: "Message a loved one.",
            description: "Christmas cheer boosts itself.",
            cost: new Decimal(50),
            effect() {
                eff = player.points.add(1).pow(0.2)
                if (hasUpgrade('m',31)) eff = eff.pow(2)
                return eff
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasUpgrade('m',21)
            },
        },
        23: {
            title: "Stand at the window and look outside.",
            description: "Christmas cheer boosts Christmas magic gain.",
            cost: new Decimal(166),
            effect() {
                return player.points.add(1).pow(0.1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasUpgrade('m',22)
            },
        },
        31: {
            title: "Play some Christmas music.",
            description: "Square the effect of Message a loved one.",
            cost: new Decimal(567),
            unlocked() {
                return hasUpgrade('m',23)
            },
        },
        32: {
            title: "Plan your shopping list.",
            description: "Produce Christmas magic based on Christmas cheer.",
            cost: new Decimal(5678),
            effect() {
                if (inChallenge('c',21)) return new Decimal(0)
                prod = player.points.add(1).log(10).pow(2)
                if (getBuyableAmount('y', 21).gte(1)) prod = prod.pow(buyableEffect('y',21))
                if (hasUpgrade('c',33)) prod = prod.pow(upgradeEffect('c',33))
                return prod
            },
            effectDisplay() { 
                if (inChallenge('c',21)) return "DISABLED"
                return format(upgradeEffect(this.layer, this.id))+"/sec" 
            },
            unlocked() {
                return hasUpgrade('m',31) || (hasMilestone('t', 0) && !inChallenge('c',21))
            },
        },
        33: {
            title: "Prepare the tree topper.",
            description: "Christmas cheer boosts itself again at a reduced rate.",
            cost: new Decimal(49999),
            effect() {
                return player.points.add(1).pow(0.1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasUpgrade('m',32) && hasUpgrade('m',31)
            },
        },
        14: {
            title: "Admire your new tree.",
            description: "Your best trees boost Christmas cheer and Christmas magic gain.",
            cost: new Decimal(1e5),
            effect() {
                return player.t.best.add(1)
            },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id))+"x"
            },
            unlocked() {
                return getBuyableAmount('y', 21).gte(1)&& hasUpgrade('m',13)
            },
        },
        24: {
            title: "Shoo your cat out from the branches.",
            description: "Pinecones boost Christmas cheer at a reduced rate.",
            cost: new Decimal(1.1e10),
            effect() {
                return player.t.pinecones.add(1).log(2).add(1)
            },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id))+"x"
            },
            unlocked() {
                return getBuyableAmount('y', 21).gte(1)&& hasUpgrade('m',23)
            },
        },
        34: {
            title: "Inhale fresh tree scent.",
            description: "Raise Christmas magic gain based on your unlocked sapling plots.",
            cost: new Decimal(1.2e25),
            effect() {
                base = new Decimal(0.02)
                count = new Decimal(0)
                if (player.t.unlocked) count = count.add(1)
                if (hasMilestone('t',1)) count = count.add(1)
                if (getBuyableAmount('y', 22).gte(1)) count = count.add(1)
                return base.times(count).add(1)
            },
            effectDisplay() {
                return "^" + format(upgradeEffect(this.layer, this.id))
            },
            unlocked() {
                return getBuyableAmount('y', 21).gte(1) && hasUpgrade('m',33)
            },
        },
        41: {
            title: "Snuggle up next to your partner.",
            description: "Boost Christmas cheer based on your Christmas magic.",
            cost: new Decimal("1e305000"),
            effect() {
                base = player.m.points.max(1)
                base = base.pow(0.0025).max(1)
                return base
            },
            effectDisplay() {
                return "" + format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() {
                return hasMilestone('f',0)
            },
        },
        42: {
            title: "Wonder if that was all just a dream.",
            description: "Raise 'Dig out your Christmas Wreath' based on the base.",
            cost: new Decimal("1e330000"),
            effect() {
                ups = player[this.layer].upgrades.length
                base = new Decimal(1.25)
                ups = base.pow(ups).times(10)
                return ups
            },
            effectDisplay() {
                return "^" + format(upgradeEffect(this.layer, this.id)) + ""
            },
            unlocked() {
                return hasMilestone('f',0)
            },
        },
        43: {
            title: "Look at the calendar again.",
            description: "Boost Christmas cheer based on layers unlocked.",
            cost: new Decimal("1e340000"),
            effect() {
                ups = upgradeEffect('m',11)
                val = ups.pow(ups).pow(ups)
                if (hasUpgrade('n',11)) val = val.pow(upgradeEffect('n',11))
                return val
            },
            effectDisplay() {
                return "" + format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() {
                return hasMilestone('f',0)
            },
        },
        44: {
            title: "Get up to check on the house.",
            description: "Raise Christmas magic gain by ^1.0025.",
            cost: new Decimal("1e363000"),
            effect() {
                return new Decimal(1.0025)
            },
            unlocked() {
                return hasMilestone('f',0)
            },
        },
    },
})

function saplingBuyMax(id) {
    if (inChallenge('c', 11)) return

    let amount = getBuyableAmount('t', id)
    let buyable = layers.t.buyables[id]
    let base = buyable.cost(new Decimal(1)).div(buyable.cost(new Decimal(0)))
    let pine = player.t.pinecones

    if (pine.lt(1)) return

    if (hasUpgrade('c', 11)) {
        // buying is free: you can own as many as the next one is affordable for
        let target = pine.log(base).floor().add(1)
        if (buyable.cost(target.sub(1)).gt(pine)) target = target.sub(1)
        if (target.gt(amount)) setBuyableAmount('t', id, target)
        return
    }

    let first = buyable.cost(amount)
    let n = pine.times(base.sub(1)).div(first).add(1).log(base).floor()
    let total = first.times(base.pow(n).sub(1)).div(base.sub(1))

    if (total.gt(pine)) {
        n = n.sub(1)
        total = first.times(base.pow(n).sub(1)).div(base.sub(1))
    }
    if (n.lt(1)) return

    player.t.pinecones = pine.sub(total)
    setBuyableAmount('t', id, amount.add(n))
}

addLayer("t", {
    name: "trees", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "T", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    branches: ['m'],
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        pinecones: new Decimal(0),
    }},
    color: "#13911e",
    requires() {
        let req = new Decimal("1e9")
        if (hasUpgrade('c',21)) req = req.div(upgradeEffect('c',21))
        return req
    },
    resource: "trees", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: 10,
    exponent() {
        exp = new Decimal(1.2)
        if (hasUpgrade('t',12)) exp = exp.sub(upgradeEffect('t',12))
        return exp
    }, // Prestige currency exponent
    effect() {
        cones = player[this.layer].points
        if (getBuyableAmount('y', 22).gte(1)) cones = cones.pow(buyableEffect('y',22))
        exp = new Decimal(2)
        exp = exp.add(buyableEffect('o',32))
        cones = cones.pow(exp)
        pineBonus = new Decimal(1)
        if (hasUpgrade('s',31)) pineBonus = pineBonus.times(upgradeEffect('s', 31))
        if (hasMilestone('st',2)) pineBonus = pineBonus.times(layers.st.momReward())
        
        sparkBonus = player.y.sparks.add(1).log(2).pow(3).add(1)
        if (hasUpgrade('li',12)) sparkBonus = player.y.sparks.add(1).sqrt()
        if(hasUpgrade('c',31)) sparkBonus = sparkBonus.pow(upgradeEffect('c',31))
        if(hasUpgrade('y',21)) sparkBonus = sparkBonus.pow(upgradeEffect('y',21))
        
        if (getBuyableAmount('y', 24).gte(1)) pineBonus = pineBonus.times(sparkBonus)
            cones = cones.times(pineBonus)
        if (hasUpgrade('r',12)) cones = cones.pow(tmp.r.effect)
        return cones
    },
    effectDescription() {
        return "which are generating " + format(tmp.t.effect) + " pinecones per second"
    },
    update(diff) {
		if (player[this.layer].points.gte(new Decimal(1))) player[this.layer].pinecones = player[this.layer].pinecones.add(tmp.t.effect.times(diff));
	},
    automate() {
        if (!hasUpgrade('c', 11)) return
        for (let id of [11, 12, 13, 14]) {
            if (tmp.t.buyables[id].unlocked) saplingBuyMax(id)
        }
    },
    autoPrestige() { return hasUpgrade('c',21) },
    resetsNothing() { return hasUpgrade('c',21) }, 
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasMilestone('y', 1)) keep.push("milestones")
            if (hasMilestone('f', 1)) keep.push("upgrades")

            layerDataReset("t", keep)
        }
    },
    shouldNotify() {
        return canBuyBuyable('t',11) 
        || canBuyBuyable('t',12) 
        || canBuyBuyable('t',13) 
        || canBuyBuyable('t',14)
    },
    saplingMult() {
        eff = new Decimal(1)
        if (hasUpgrade('c',11)) eff = eff.times(upgradeEffect('c',11))
        if (hasUpgrade('l',22)) eff = eff.times(upgradeEffect('l',22))
        if (hasUpgrade('o',13)) eff = eff.times(upgradeEffect('o',13))
        if (hasUpgrade('li',26)) eff = eff.times(upgradeEffect('li',26))
        if (hasUpgrade('t',11)) eff = eff.times(upgradeEffect('t',11))
        eff = eff.times(layers.toy.woodenToyEffect())
        if (hasUpgrade('n',12)) eff = eff.pow(upgradeEffect('n',12))
        if (hasUpgrade('t',13)) eff = eff.pow(upgradeEffect('t',13))
        return eff
    },
	canBuyMax() { return hasMilestone('t',3) || hasUpgrade('c',21) },
    tabFormat: [["infobox","lore"],
            "main-display",
			"prestige-button",
			"blank",
			["display-text",
				function() {return 'You have ' + format(player.t.pinecones) + ' pinecones'},
					{}],
			"blank",
			["display-text",
				function() {return 'Your best Trees are ' + formatWhole(player.t.best) + '<br>You have made a total of '+formatWhole(player.t.total)+" Trees."},
					{}],
			"blank",
			"milestones", "blank", "blank", "buyables", "blank", "upgrades",
            "blank", 
            "blank", 
            "blank", 
            "blank", 
            "blank", ],
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "t", description: "T: Reset for trees", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true},
    infoboxes: {
        lore: {
            title: "Finding The Perfect Tree",
            body() {
                return "Your living room feels empty. You decide that you should start decorating for the holidays. You head to a Christmas tree farm, walk down the rows and rows of trees until you pick out the perfect one. You bring it home. Hey, it's full of pinecones! Perhaps you can do something with these. You look outside to your backyard...";
            },
        },
    },
    milestones: {
        0: {
            requirementDescription: "2 Trees",
            done() {
                return player.t.best.gte(2)
            },
            effectDescription: "Keep 'Plan your shopping list' on Tree resets.",
        },
        1: {
            requirementDescription: "4 Trees",
            done() {
                return player.t.best.gte(4)
            },
            effectDescription: "Unlock the second sapling plot.",

        },
        2: {
            requirementDescription: "6 Trees",
            done() {
                return player.t.best.gte(6)
            },
            effectDescription: "Keep all Christmas magic upgrades on Tree resets.",
        },
        3: {
            requirementDescription: "8 Trees",
            done() {
                return player.t.best.gte(8)
            },
            effectDescription: "You can buy max Trees.",
        },
    },
    buyables: {
        11: {
            title: "Plant new trees in your backyard",
            cost(x) { return new Decimal(9).pow(x) },
            canBuyMax: true,
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nPlant some pinecones willy-nilly to try and grow some more. Boost Christmas cheer by 1.7x.\n\n"
                txt = txt + formatWhole(getBuyableAmount(this.layer, this.id)) + " saplings\n"
                txt = txt + "Boosts Christmas cheer gain by " + format(data.effect) + "x\n"
                txt = txt + "Requires " + format(data.cost) + " pinecones"
                return txt
            },
            effect(x) {
                base = new Decimal(1.7)
                if (hasUpgrade('s',41)) base = base.add(upgradeEffect('s',41))
                eff = base.pow(x)
                eff = eff.times(layers.t.saplingMult())
                return eff
            },
            canAfford() { return !inChallenge('c', 11) && player[this.layer].pinecones.gte(this.cost()) },
            buy() {
                saplingBuyMax(this.id)
            },
        },
        12: {
            title: "Start seeding in an abandoned field",
            cost(x) { return new Decimal(7).pow(x) },
            unlocked() { return hasMilestone('t',1)},
            canBuyMax: true,
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nSurely nobody will mind. Best keep this to yourself though. Boosts Christmas cheer by 1.5x\n\n"
                txt = txt + formatWhole(getBuyableAmount(this.layer, this.id)) + " saplings\n"
                txt = txt + "Boosts Christmas cheer gain by " + format(data.effect) + "x\n"
                txt = txt + "Requires " + format(data.cost) + " pinecones"
                return txt
            },
            effect(x) {
                base = new Decimal(1.5)
                if (hasUpgrade('s',41)) base = base.add(upgradeEffect('s',41))
                eff = base.pow(x)
                eff = eff.times(layers.t.saplingMult())
                return eff
            },
            canAfford() { return !inChallenge('c', 11) && player[this.layer].pinecones.gte(this.cost()) },
            buy() {
                saplingBuyMax(this.id)
            },
        },
        13: {
            title: "Scatter cones in the woods.",
            cost(x) { return new Decimal(5).pow(x) },
            canBuyMax: true,
            unlocked() { return getBuyableAmount('y', 22).gte(1)},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nThere's so much space out here. Perfect for growing more trees. Boosts Christmas cheer by 1.3x\n\n"
                txt = txt + formatWhole(getBuyableAmount(this.layer, this.id)) + " saplings\n"
                txt = txt + "Boosts Christmas cheer gain by " + format(data.effect) + "x\n"
                txt = txt + "Requires " + format(data.cost) + " pinecones"
                return txt
            },
            effect(x) {
                base = new Decimal(1.3)
                if (hasUpgrade('s',41)) base = base.add(upgradeEffect('s',41))
                eff = base.pow(x)
                eff = eff.times(layers.t.saplingMult())
                return eff
            },
            canAfford() { return !inChallenge('c', 11) && player[this.layer].pinecones.gte(this.cost()) },
            buy() {
                saplingBuyMax(this.id)
            },
        },
        14: {
            title: "Start a Christmas tree farm of your own.",
            cost(x) { return new Decimal(3).pow(x) },
            canBuyMax: true,
            unlocked() { return hasChallenge('c',11) },
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\n Finally, you're in the big leagues. Boosts Christmas cheer by 1.1x\n\n"
                txt = txt + formatWhole(getBuyableAmount(this.layer, this.id)) + " saplings\n"
                txt = txt + "Boosts Christmas cheer gain by " + format(data.effect) + "x\n"
                txt = txt + "Requires " + format(data.cost) + " pinecones"
                return txt
            },
            effect(x) {
                base = new Decimal(1.1)
                if (hasUpgrade('s',41)) base = base.add(upgradeEffect('s',41))
                eff = base.pow(x)
                eff = eff.times(layers.t.saplingMult())
                return eff
            },
            canAfford() { return !inChallenge('c', 11) && player[this.layer].pinecones.gte(this.cost()) },
            buy() {
                saplingBuyMax(this.id)
            },
        },
    },
    upgrades: {
        11: {
            title: "Make sure the cat didn't take the tree down.",
            description: "Multiply the effect of all four sapling buyables.",
            cost: new Decimal("57000"),
            effect() {
                return new Decimal("1e100")
            },
            effectDisplay() {
                return "" + format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() {
                return hasMilestone('f',1)
            },
        },
        12: {
            title: "Check what you have in the fridge.",
            description: "Slightly lower the tree cost exponent.",
            cost: new Decimal("58500"),
            effect() {
                return new Decimal(0.01)
            },
            effectDisplay() {
                return "-" + format(upgradeEffect(this.layer, this.id)) + ""
            },
            unlocked() {
                return hasMilestone('f',1)
            },
        },
        13: {
            title: "Head to the grocery store.",
            description: "Square the sapling mult.",
            cost: new Decimal("72000"),
            effect() {
                return new Decimal(2)
            },
            effectDisplay() {
                return "^" + format(upgradeEffect(this.layer, this.id)) + ""
            },
            unlocked() {
                return hasMilestone('f',1)
            },
        },
    }
})

const SNOWFLAKE_UPGRADE_COST_SCALE = new Decimal(7)
const SNOWFLAKE_OUTER_UPGRADE_COST_SCALE = new Decimal(1e6)
const SNOWDRIFT_EFFECT = new Decimal(0.2)
const SNOWSTORM_EFFECT = new Decimal(0.01)
const SNOWFLAKE_COST_BASE = new Decimal(10)

function snowflakeUpgradeCost() {
    let innerCount = player.s.upgrades.filter(id => [22, 23, 31, 33, 42, 43].includes(id)).length
    let outerCount = player.s.upgrades.filter(id => [11, 21, 24, 41, 44, 51].includes(id)).length
    let cost = SNOWFLAKE_UPGRADE_COST_SCALE
    if (hasUpgrade('s',42)) cost = cost.sub(upgradeEffect('s',42))

    let outerCost = SNOWFLAKE_OUTER_UPGRADE_COST_SCALE
    if (hasUpgrade('s',51)) outerCost = outerCost.sub(upgradeEffect('s',51))
    if (inChallenge('c', 11)) outerCost = outerCost.times(0.1)
    outerCost = outerCost.div(buyableEffect('st',23))

    if (inChallenge('c', 11)) return outerCost.pow(player.s.upgrades.length).times(SNOWFLAKE_COST_BASE)
    return cost.pow(innerCount).times(outerCost.pow(outerCount)).times(SNOWFLAKE_COST_BASE)
}

addLayer("s", {
    name: "snowflakes", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "S", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        snowdrift: new Decimal(10),
        snowstorm: new Decimal("1e10"),
        snowflakesSpent: new Decimal(0),
    }},
    color: "#ffffff",
    branches: ['m'],
    requires() {
        let req = new Decimal("2e20")
        req = req.div(buyableEffect('st',22))
        return req
    }, // Can be a function that takes requirement increases into account
    resource: "snowflakes", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: 100,
    exponent: 0.1, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('s',23)) mult = mult.times(upgradeEffect(this.layer,23))
        if (hasUpgrade('s',11)) mult = mult.times(upgradeEffect(this.layer,11))
        if (hasUpgrade('c',12)) mult = mult.times(upgradeEffect('c',12))
        if (hasMilestone('st',0)) mult = mult.times(layers.st.siblingReward())
        if (hasMilestone('st',2)) mult = mult.times(layers.st.momReward())
        if (hasUpgrade('o',23)) mult = mult.times(upgradeEffect('o',23))
        if (hasUpgrade('li',14)) mult = mult.times(upgradeEffect('li',14))
        if (hasUpgrade('li',16)) mult = mult.times(upgradeEffect('li',16))
        if (hasUpgrade('toy',21)) mult = mult.times(upgradeEffect('toy',21))
        mult = mult.times(buyableEffect('st',24))
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        if (hasMilestone('cu',5)) return new Decimal(1.01) 
        if (hasUpgrade('r',13)) exp = exp.times(tmp.r.effect)
        return new Decimal(1)
    },
    passiveGeneration() { 
        return hasUpgrade('c',22) ? 1 : 0 
    },
    snowstormExponent() {
        exStormment = SNOWSTORM_EFFECT
        exStormment = exStormment.add(layers.li.blueEffect())
        if (hasUpgrade('s',24)) exStormment = exStormment.add(upgradeEffect('s',24))
        return exStormment
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasMilestone('y',2)) keep.push("milestones")
            if (hasUpgrade('c',12)) keep.push("upgrades")
            if (hasUpgrade('c',12)) player.s.snowflakesSpent = new Decimal(0)

            layerDataReset("s", keep)
        }
    },
    effect() {
        if (player[this.layer].points.lte(new Decimal(0))) return new Decimal(1)

        snowdrift = player.s.snowdrift
        if (hasUpgrade('s',22)) snowdrift = snowdrift.add(upgradeEffect(this.layer,22))
        if (hasUpgrade('s',21)) snowdrift = snowdrift.times(upgradeEffect(this.layer,21))
        snowdrift = snowdrift.times(buyableEffect('o',33))
        snowdrift = snowdrift.times(layers.toy.stuffedToyEffect())

        exSnownent = SNOWDRIFT_EFFECT
        if (hasUpgrade('s',33)) exSnownent = exSnownent.add(upgradeEffect(this.layer,33))
        
        snowstorm = player.s.snowstorm
        if (hasUpgrade('c',22)) snowstorm = snowstorm.times(upgradeEffect('c',22))
        if (hasUpgrade('l',23)) snowstorm = snowstorm.times(upgradeEffect('l',23))
        if (hasUpgrade('li',34)) snowstorm = snowstorm.times(upgradeEffect('li',34))
        snowstorm = snowstorm.times(buyableEffect('o',33))
        snowstorm = snowstorm.times(layers.toy.stuffedToyEffect())

        if (inChallenge('c', 12)) return Decimal.max(1, player[this.layer].points.pow(layers.s.snowstormExponent()))

        if (player[this.layer].points.lte(snowdrift)) return player[this.layer].points.add(new Decimal(2))
        if (player[this.layer].points.lte(snowstorm)) return player[this.layer].points.add(new Decimal(2)).sub(snowdrift).pow(exSnownent).add(snowdrift)
        return player[this.layer].points.add(new Decimal(2)).sub(snowstorm).pow(layers.s.snowstormExponent()).add(snowstorm).sub(snowdrift).pow(exSnownent).add(snowdrift)
    },
    effectDescription() {
        return "which are multiplying Christmas cheer by " + format(tmp.s.effect) + "x"
    },
    tabFormat: [
        ["infobox","lore"],
        "main-display",
		["display-text",
			function() {
                if (inChallenge('c', 12)) return 'The snowdrift is unnoticeable during the storm and has no effect.'

                snowBase = player.s.snowdrift
                if (hasUpgrade('s',22)) snowBase = player.s.snowdrift.add(upgradeEffect(this.layer,22))
                if (hasUpgrade('s',21)) snowBase = snowBase.times(upgradeEffect(this.layer,21))
                snowBase = snowBase.times(layers.toy.stuffedToyEffect())
                return 'A snowdrift starts forming at ' + format(snowBase) + ' snowflakes.'
            },
				{}],
		["display-text",
			function() {
                if (inChallenge('c', 12)) return ''

                snowBase = player.s.snowdrift
                if (hasUpgrade('s',22)) snowBase = player.s.snowdrift.add(upgradeEffect(this.layer,22))
                if (hasUpgrade('s',21)) snowBase = snowBase.times(upgradeEffect(this.layer,21))
                snowBase = snowBase.times(buyableEffect('o',33))
                snowBase = snowBase.times(layers.toy.stuffedToyEffect())
                exSnownent = SNOWDRIFT_EFFECT
                if (hasUpgrade('s',33)) exSnownent = exSnownent.add(upgradeEffect(this.layer,33))
                return 'Snowflakes above ' + format(snowBase) + ' have their bonus raised to the power of ' + format(exSnownent)
            },
				{}],
		"blank",
		["display-text",
			function() {
                if (inChallenge('c', 12)) return 'The snowstorm starts immediately.'

                snowBase = player.s.snowstorm
                if (hasUpgrade('c',22)) snowBase = snowBase .times(upgradeEffect('c',22))
                if (hasUpgrade('l',23)) snowBase = snowBase.times(upgradeEffect('l',23))
                if (hasUpgrade('li',34)) snowBase = snowBase.times(upgradeEffect('li',34))
                snowBase = snowBase.times(buyableEffect('o',33))
                snowBase = snowBase.times(layers.toy.stuffedToyEffect())
                return 'A snowstorm starts forming at ' + format(snowBase) + ' snowflakes.'
            },
				{}],
		["display-text",
			function() {
                snowBase = player.s.snowstorm
                if (hasUpgrade('c',22)) snowBase = snowBase.times(upgradeEffect('c',22))
                if (hasUpgrade('l',23)) snowBase = snowBase.times(upgradeEffect('l',23))
                if (hasUpgrade('li',34)) snowBase = snowBase.times(upgradeEffect('li',34))
                snowBase = snowBase.times(buyableEffect('o',33))
                snowBase = snowBase.times(layers.toy.stuffedToyEffect())
                if (inChallenge('c', 12)) return 'Snowflakes have their bonus raised to the power of ' + format(layers.s.snowstormExponent())
                return 'Snowflakes above ' + format(snowBase) + ' have their bonus raised to the power of ' + format(layers.s.snowstormExponent())
            },
				{}],
		"blank",
		"prestige-button",
		"milestones", 
        "blank", 
		["display-text",
			function() {
                if (inChallenge('c', 11)) return ''

                cost = SNOWFLAKE_UPGRADE_COST_SCALE
                if (hasUpgrade('s',42)) cost = cost.sub(upgradeEffect('s',42))
                if (hasMilestone('s',2)) return "Each snowflake upgrade bought muitiplies the cost of all snowflake upgrades by " + format(cost) + "x"
            },
				{}],
		["display-text",
			function() {
                let outerCost = SNOWFLAKE_OUTER_UPGRADE_COST_SCALE
                if (hasUpgrade('s',51)) outerCost = outerCost.sub(upgradeEffect('s',51))
                if (inChallenge('c', 11)) outerCost = outerCost.times(0.1)
                outerCost = outerCost.div(buyableEffect('st',23))

                if (inChallenge('c', 11) && hasMilestone('s',2)) return "Each snowflake upgrade bought multiplies the cost of all snowflake upgrades by " + format(outerCost) + "x"
                
                if (hasMilestone('s',2) && getBuyableAmount('y',23).gte(1)) return "Each outer snowflake upgrade bought muitiplies the cost of all snowflake upgrades by " + format(outerCost) + "x"
            },
				{}],
		["display-text",
			function() {
                if (inChallenge('c', 11) && hasMilestone('s',2)) return "Outer snowflake upgrades do not require an adjacent upgrade in this challenge."
                if (hasMilestone('s',2) && getBuyableAmount('y',23).gte(1)) return "Outer snowflake upgrades require at least one adjacent snowflake upgrade to be purchased first."
            },
				{}],
        "blank", 
        "upgrades",
        "blank", 
        "blank", 
        "blank", 
        "blank", 
        "blank", ],
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "s", description: "S: Reset for snowflakes", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    shouldNotify() {
        return [22,23,31,33,42,43].some(id =>
            !hasUpgrade('s', id) && tmp.s.upgrades[id].unlocked && canAffordUpgrade('s', id)
        )
    },
    layerShown(){return player.t.unlocked},
    infoboxes: {
        lore: {
            title: "Dreaming Of A White Christmas",
            body() {
                return "Look! A snowflake! How exciting. You're really getting in the mood now, what with your new tree and the wintry weather outside. You take a peek at your driveway. Oh no! A snowdrift is beginning to form. That's one way to dull your Christmas cheer. You hope that you can find some way to get your spirits up again.";
            },
        },
    },
    milestones: {
        0: {
            requirementDescription: "2 Snowflakes",
            done() {
                return player.s.best.gte(2)
            },
            effectDescription: "Keep all Christmas magic upgrades on Snowflake resets.",
        },
        1: {
            requirementDescription: "5 Snowflakes",
            done() {
                return player.s.best.gte(5)
            },
            effectDescription: "Gain 10% of Christmas magic gain per second.",

        },
        2: {
            requirementDescription: "15 Snowflakes",
            done() {
                return player.s.best.gte(15)
            },
            effectDescription: "Unlock the first 6 Snowflake upgrades.",
        },
    },
    upgrades: {
        22: {
            title: "Get out your snow shovel.",
            description: "Snowdrift starts later based on your Christmas cheer.",
            effect() {
                return player.points.add(1).log(10).times(new Decimal(3))
            },
            effectDisplay() { return "+" + format(upgradeEffect(this.layer, this.id)) },
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            unlocked() {
                return hasMilestone('s',2)
            },
        },
        23: {
            title: "Stay inside and read.",
            description: "Greatly boosts snowflake gain.",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                if (hasMilestone('f',5)) return new Decimal(10).pow(100)
                return new Decimal(10)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasMilestone('s',2)
            },
        },
        31: {
            title: "Go for a walk and enjoy the weather.",
            description: "The snowflake bonus applies to pinecone gain.",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                eff = tmp.s.effect
                if (hasUpgrade('n',13)) eff = eff.pow(upgradeEffect('n',13))
                if (hasMilestone('sled',0)) return eff.pow(2.1)
                return eff.pow(2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasMilestone('s',2)
            },
        },
        32: {
            fullDisplay() {
                return "<b>RESPEC UPGRADES</b><br>Does a snowflake reset for no gain."
            },
            notify: false,
            unlocked() {
                return hasMilestone('s',2)
            },
            style() {
                return {
                    transform: "scale(0.65)",
                    fontSize: "15px",
                }
            },
            branches: [[22],[23],[31],[33],[42],[43],],
            onPurchase() {
                player.s.points = player.s.points.plus(player.s.snowflakesSpent)
                player.s.snowflakesSpent = new Decimal(0)
                player.s.upgrades = []
                doReset(this.layer, true)
            }
        },
        33: {
            row:2,
            title: "Salt your driveway.",
            description: "Increase the snowdrift exponent.",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                return new Decimal(0.3)
            },
            effectDisplay() { return "+" + format(upgradeEffect(this.layer, this.id)) },
            unlocked() {
                return hasMilestone('s',2)
            },
        },
        42: {
            row:3,
            title: "Find your toque and mittens.",
            description: "Reduce the cost multiplier of snowflake upgrades.",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                return new Decimal(2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+" less" },
            unlocked() {
                return hasMilestone('s',2)
            },
        },
        43: {
            row:3,
            title: "Buy a snowblower.",
            description: "Christmas magic is boosted by your total snowflake upgrades.",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                ups = player[this.layer].upgrades.length
                base = new Decimal(6.25)
                ups = base.pow(ups)
                if (hasChallenge('c',12)) ups = ups.pow(2)
                if (hasMilestone('sled',1)) ups = ups.pow(2)
                return ups
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasMilestone('s',2)
            },
        },
        11: {
            title: "Research fancy shovels.",
            description: "The snowdrift boosts snowflake gain.",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                snowBase = player.s.snowdrift
                if (hasUpgrade('s',22)) snowBase = player.s.snowdrift.add(upgradeEffect(this.layer,22))
                if (hasUpgrade('s',21)) snowBase = snowBase.times(upgradeEffect(this.layer,21))
                return snowBase
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasMilestone('s',2) && getBuyableAmount('y', 23).gte(1)
            },
            canAfford() { return hasUpgrade('s',22) || hasUpgrade('s',23) || inChallenge('c',11) },
        },
        21: {
            title: "Clear your neighbour's walkway.",
            description: "Pinecones delay the snowdrift starting threshold",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                return Decimal.max(1, player.t.pinecones.add(1).log(10))
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasMilestone('s',2) && getBuyableAmount('y', 23).gte(1)
            },
            canAfford() { return hasUpgrade('s',22) || hasUpgrade('s',31) || inChallenge('c',11)  },
        },
        24: {
            title: "Switch to using sand.",
            description: "Total snowflake upgrades increase the snowstorm exponent.",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                ups = player[this.layer].upgrades.length
                base = new Decimal(0.007)
                return base.times(ups)
            },
            effectDisplay() { return "+"+format(upgradeEffect(this.layer, this.id)) },
            unlocked() {
                return hasMilestone('s',2) && getBuyableAmount('y', 23).gte(1)
            },
            canAfford() { return hasUpgrade('s',23) || hasUpgrade('s',33) || inChallenge('c',11)  },
        },
        41: {
            title: "Shake the snow off of a tree.",
            description: "Add to the sapling plot bases.",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                eff = new Decimal(0.1)
                if (hasMilestone('st',1)) eff = eff.add(layers.st.dadReward())
                if (hasMilestone('sled',2)) eff = eff.add(0.0018)
                return eff
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() {
                return hasMilestone('s',2) && getBuyableAmount('y', 23).gte(1)
            },
            canAfford() { return hasUpgrade('s',31) || hasUpgrade('s',42) || inChallenge('c',11)  },
        },
        44: {
            title: "Hire a local teen.",
            description: "Raise Christmas magic gain based on the snowstorm exponent.",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                return layers.s.snowstormExponent().add(new Decimal(1))
            },
            effectDisplay() { return "^"+format(upgradeEffect(this.layer, this.id)) },
            unlocked() {
                return hasMilestone('s',2) && getBuyableAmount('y', 23).gte(1)
            },
            canAfford() { return hasUpgrade('s',33) || hasUpgrade('s',43) || inChallenge('c',11)  },
        },
        51: {
            title: "Clear the sidewalks.",
            description: "Reduce cost scaling for the outer snowflake upgrades",
            cost() {
                return snowflakeUpgradeCost()
            },
            onPurchase() {
                player.s.snowflakesSpent = player.s.snowflakesSpent.plus(tmp.s.upgrades[this.id].cost)
            },
            effect() {
                outerCost = new Decimal(9.7e5)
                if (inChallenge('c', 11)) outerCost = outerCost.div(10)
                return outerCost
            },
            effectDisplay() { 
                return format(upgradeEffect(this.layer, this.id).div(buyableEffect('st',23)))+" less" 
            },
            unlocked() {
                return hasMilestone('s',2) && getBuyableAmount('y', 23).gte(1)
            },
            canAfford() { return hasUpgrade('s',42) || hasUpgrade('s',43) || inChallenge('c',11)  },
        },
    },
})

addLayer("y", {
    name: "yule logs", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "Y", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        hearthFlamesSpent: new Decimal(0),
        sparks: new Decimal(0)
    }},
    color: "#faa200",
    branches: ['t'],
    requires: new Decimal("25"), // Can be a function that takes requirement increases into account
    unlockRequires() {
        return player.points.gte(new Decimal("3e55"))
    },
	roundUpCost: true,
    resource: "yule logs", // Name of prestige currency
    baseResource: "trees", // Name of resource prestige is based on
    tooltipLocked() {
        return "Reach 3.00e55 Christmas cheer and 25 trees to unlock Yule Logs (You have " + format(player.points) + " and " + formatWhole(player.t.points) + ")"
    },
    baseAmount() {return player.t.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: 1.66,
    exponent: 0.55, // Prestige currency exponent
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            flames = new Decimal(0)
            if (hasMilestone('o',0)) keep.push("buyables")
            if (hasMilestone('o',0)) flames =  player.y.hearthFlamesSpent
            if (hasMilestone('o',0)) keep.push("milestones")
            if (hasMilestone('f',2)) keep.push("upgrades")

            layerDataReset("y", keep)
            player.y.hearthFlamesSpent = flames
        }
    },
    hearthFlames() {
        return player.y.points
    },
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    autoPrestige() { return hasUpgrade('o',11) },
    resetsNothing() { return hasUpgrade('o',11) }, 
    effect() {
        return player.y.points.sub (player.y.hearthFlamesSpent)
    },
    effectDescription() {
        return "which are providing you with <b>" + formatWhole(player.y.points) + "</b> Hearth Flames"
    },
    update(diff) {
		if (getBuyableAmount('y',24).gte(1)) player[this.layer].sparks = player[this.layer].sparks.add(buyableEffect('y',24).times(diff));
	},
    shouldNotify() {
        return canBuyBuyable('y',21) 
        || canBuyBuyable('y',22) 
        || canBuyBuyable('y',23) 
        || canBuyBuyable('y',24) 
        || canBuyBuyable('y',31)
        || canBuyBuyable('y',32)
        || canBuyBuyable('y',33)
        || canBuyBuyable('y',34)
        || canBuyBuyable('y',41)
        || canBuyBuyable('y',42)
        || canBuyBuyable('y',43)
        || canBuyBuyable('y',44)
        || canBuyBuyable('y',51)
        || canBuyBuyable('y',52)
        || canBuyBuyable('y',53)
        || canBuyBuyable('y',54)
        || canBuyBuyable('y',61)
        || canBuyBuyable('y',62)
        || canBuyBuyable('y',63) 
        || canBuyBuyable('y',64) 
        || canBuyBuyable('y',71) 
        || canBuyBuyable('y',72) 
        || canBuyBuyable('y',73) 
        || canBuyBuyable('y',74) 
    },
    row: 2, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "y", description: "Y: Reset for yule logs", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    tabFormat: {
        "Main Tab": {
            content: [
                ["infobox","lore"],
                "main-display",
                ["display-text",
                    function() { 
                        if (getBuyableAmount('y',24).lte(0)) return 'Yule Logs beyond your current fireplace count have no effect until the fourth Fireplace is unlocked.'
                    },
                        {}],
                "blank",
                "prestige-button",
                "blank",
                "milestones",
                "blank",
                "blank", 
                "blank", 
                "blank", 
                "blank", 
                "blank", 
            ]
        },
        "Fireplaces": {
            content: [
                ["infobox","lore"],
                "main-display",
                ["display-text",
                    function() { 
                        if (getBuyableAmount('y',24).lte(0)) return 'Yule Logs beyond your current fireplace count have no effect until the fourth Fireplace is unlocked.'
                    },
                        {}],
                "blank",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return 'You have ' + formatWhole(Decimal.max(0,layers.y.hearthFlames().sub(player.y.hearthFlamesSpent))) + ' Hearth Flames to spend'},
                        {}],
                "blank",
                ["display-text",
                    function() {return 'You have allocated ' + formatWhole(player.y.hearthFlamesSpent) + " Hearth Flames"},
                        {}],
                "blank",
                "buyables",
                "blank", 
                "blank", 
                "blank", 
                "blank", 
                "blank", 
            ]
        },
        "Sparks": {
            content: [
                ["infobox","lore"],
                "main-display",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return 'You have ' + formatWhole(player.y.sparks) + ' sparks'},
                        {}],
                "blank",
                ["display-text",
                    function() {return 'Your yule logs produce ' + formatWhole(buyableEffect('y',24)) + " sparks per second"},
                        {}],
                "blank",
                ["display-text",
                    function() {
                        sparkBonus = player.y.sparks.add(1).log(2).pow(3).add(1)
                        if (hasUpgrade('li',12)) sparkBonus = player.y.sparks.add(1).sqrt()
                        if(hasUpgrade('c',31)) sparkBonus = sparkBonus.pow(upgradeEffect('c',31))
                        if(hasUpgrade('y',21)) sparkBonus = sparkBonus.pow(upgradeEffect('y',21))
                        return 'Sparks multiply pinecone gain by ' + format(sparkBonus) + "x"
                    },
                        {}],
                "blank", "upgrades","blank", 
                "blank", 
                "blank", 
                "blank", 
                "blank", 
            ],
            unlocked() {
                return getBuyableAmount('y',24).gte(1)
            }
        }
    },
    infoboxes: {
        lore: {
            title: "The Ghost Of Christmas Past",
            body() {
                return "Wow. The past few days have been so great. You've tucked yourself into bed, and fall into a deep slumber. You're awoken to a gust of wind. A spirit stands above your bed. \"You have to remember! Remember your past... Sitting by the fire with your family...\" You decide that you should probably listen to the ghost. That was scary! Hopefully that was just a one off...";
            },
        },
    },
    milestones: {
        0: {
            requirementDescription: "1 Yule Log",
            done() {
                return player.y.best.gte(1)
            },
            effectDescription: "Keep Christmas Magic upgrades on all resets.",
        },
        1: {
            requirementDescription: "2 Yule Logs",
            done() {
                return player.y.best.gte(2)
            },
            effectDescription: "Keep the first 4 tree milestones on all resets.",

        },
        2: {
            requirementDescription: "3 Yule Logs",
            done() {
                return player.y.best.gte(3)
            },
            effectDescription: "Keep the first three snowflake milestones on all resets.",
        },
    },
    buyables: {
        11: {
            title: "Respec Hearth Flames",
            cost(x) { return new Decimal(0) },
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "Does a yule log reset for no gain."
                return txt
            },
            canAfford() { return true },
            buy() {
                player.y.hearthFlamesSpent = new Decimal(0)
                setBuyableAmount("y", 21, new Decimal(0))
                setBuyableAmount("y", 22, new Decimal(0))
                setBuyableAmount("y", 23, new Decimal(0))
                setBuyableAmount("y", 24, new Decimal(0))
                setBuyableAmount("y", 31, new Decimal(0))
                setBuyableAmount("y", 32, new Decimal(0))
                setBuyableAmount("y", 33, new Decimal(0))
                setBuyableAmount("y", 34, new Decimal(0))
                setBuyableAmount("y", 41, new Decimal(0))
                setBuyableAmount("y", 42, new Decimal(0))
                setBuyableAmount("y", 43, new Decimal(0))
                setBuyableAmount("y", 44, new Decimal(0))
                setBuyableAmount("y", 51, new Decimal(0))
                setBuyableAmount("y", 52, new Decimal(0))
                setBuyableAmount("y", 53, new Decimal(0))
                setBuyableAmount("y", 54, new Decimal(0))
                setBuyableAmount("y", 61, new Decimal(0))
                setBuyableAmount("y", 62, new Decimal(0))
                setBuyableAmount("y", 63, new Decimal(0))
                setBuyableAmount("y", 64, new Decimal(0))
                setBuyableAmount("y", 71, new Decimal(0))
                setBuyableAmount("y", 72, new Decimal(0))
                setBuyableAmount("y", 73, new Decimal(0))
                setBuyableAmount("y", 74, new Decimal(0))
                doReset(this.layer, true)
            },
            style() {
                return {
                    width: "180px",
                    height: "80px",
                    fontSize: "10px",
                    marginBottom: "10px",
                }
            },
        },
        21: {
            title: "Baby's First Christmas",
            cost() { return new Decimal(1) },
            unlocked() { return player.t.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nThe year that started it all. \n\nUnlocks three new Christmas magic upgrades and cubes the effect of 'Plan your shopping list.'\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            effect() {
                return new Decimal(3)
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        22: {
            title: "Steps Around The Christmas Tree",
            cost() { return new Decimal(1) },
            unlocked() { return player.s.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nAround and around. Look at me go. \n\nUnlock the third sapling plot and raise pinecone gain base based on trees.\n\n"
                txt = txt + "Boost: ^" + format(data.effect) + "\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            effect() {
                if (player.t.points.lte(0)) return new Decimal(1)
                return player.t.points.add(1).log(10).add(1)
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        23: {
            title: "We Built A Snowman",
            cost() { return new Decimal(1) },
            unlocked() { return player.y.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nIt was three times my size! \n\nUnlocks six new snowflake upgrades and improves the 5 snowflake milestone (10% -> 100%).\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            effect() {
                return getBuyableAmount(this.layer, this.id).gte(new Decimal (1))
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        24: {
            title: "We Needed A Fourth Stocking",
            cost() { return new Decimal(1) },
            unlocked() { return player.c.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nLife would never be the same. \n\nUnlocks sparks, produced based on your yule logs.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            effect() {
                sparkMult = new Decimal(1)
                if (hasUpgrade('y',11)) sparkMult = sparkMult.times(upgradeEffect('y',11))
                if (hasUpgrade('y',22)) sparkMult = sparkMult.times(upgradeEffect('y',22))
                if (hasUpgrade('l',24)) sparkMult = sparkMult.times(upgradeEffect('l',24))
                if (hasUpgrade('li',22)) sparkMult = sparkMult.times(upgradeEffect('li',22))
                if (hasUpgrade('li',25)) sparkMult = sparkMult.times(upgradeEffect('li',25))
                if (hasUpgrade('r',23)) sparkMult = sparkMult.pow(tmp.r.effect)
                if (hasUpgrade('y',12)) sparkMult = sparkMult.pow(upgradeEffect('y',12))
                return player.y.points.pow(3).times(sparkMult)
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        31: {
            title: "Holiday Break",
            cost() { return new Decimal(1) },
            unlocked() { return player.l.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nI made so many new friends that year! \n\nUnlocks a third Side Hustle.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        32: {
            title: "When I Grow Up",
            cost() { return new Decimal(1) },
            unlocked() { return player.o.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nThere were so many things I wanted to do! Fireman, astronaut, game developer... Well, sometimes dreams do come true. \n\nUnlocks the remaining Essence Upgrades.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        33: {
            title: "Wintry Wonderland",
            cost() { return new Decimal(1) },
            unlocked() { return player.st.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nThe ice and snow always looked so magical. \n\nIcicle ornaments now also boost orb ornaments, and unlock a new ornament box upgrade.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        34: {
            title: "A Treat Most Sweet",
            cost() { return new Decimal(1) },
            unlocked() { return player.li.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nAnd so began a lifelong enjoyment. The fruit-flavoured ones are the best. \n\nYou ALWAYS have a 'Box of candy canes' (x25 Christmas Cheer).\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        41: {
            title: "Helping Out",
            cost() { return new Decimal(1) },
            unlocked() { return player.w.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nDad finally let me put the wreaths up by myself! He was so proud. \n\nGain one free door hanger.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        42: {
            title: "The First Time We Met",
            cost() { return new Decimal(1) },
            unlocked() { return player.cu.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nWe were just kids back then. Oh, how life changes. \n\nReveal a door in the wreath tree, unlocking an optional stocking milestone. Gain +50 stocking storage.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        43: {
            title: "With My Own Money",
            cost() { return new Decimal(1) },
            unlocked() { return player.j.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nEveryone really liked their gifts that year. I was so proud of myself. \n\nAdd 6 new steps in the curiosity adventure.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        44: {
            title: "A New Song And Dance",
            cost() { return new Decimal(1) },
            unlocked() { return player.sled.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nI got the lead in the Christmas concert! It was so much fun. \n\nAdd slots for the other 5 carolers and other 2 songs once you reach Level 10.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        51: {
            title: "Snow Week!",
            cost() { return new Decimal(1) },
            unlocked() { return player.sled.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nWe had four snow days in a row! Mom even let us stay home on Friday. So much sledding. \n\nUnlock an endless mode for sledding, to see how far you can go.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        52: {
            title: "Cookie Club",
            cost() { return new Decimal(1) },
            unlocked() { return player.le.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nI only really joined because they were so excited for it. I'm glad I went that day. \n\nUnlock two powerups for the gingerbread game, the Basket Blast and the Seamless Sweep.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        53: {
            title: "Not A Kid Anymore",
            cost() { return new Decimal(1) },
            unlocked() { return player.toy.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nI didn't send a letter that year. \n\nUnlock a fifth row of letter upgrades, further boosting Christmas spirit gain.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        54: {
            title: "Working Over The Break",
            cost() { return new Decimal(1) },
            unlocked() { return player.e.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nMy very first job. Thankfully, they didn't make me work on Christmas. \n\nYou can now purchase new workshop slots with toy blueprints.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        61: {
            title: "Huge School Project",
            cost() { return new Decimal(1) },
            unlocked() { return player.r.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nI did get an A+. I think it was worth the hassle in the end. \n\n Unlock an infinite research that boosts Christmas magic gain.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        62: {
            title: "Out of Place",
            cost() { return new Decimal(1) },
            unlocked() { return player.q.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nI missed home, and I missed my partner. Trying to make all-new friends was quite difficult. I hoped that it would get better. \n\n Unlock Rudolph.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        63: {
            title: "Locked In",
            cost() { return new Decimal(1) },
            unlocked() { return player.wp.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nI knew what I wanted to do, it was just a matter of focusing and doing it. I did so well! I hope my professors noticed. \n\n Unlock an optional workshop milestone in quality assurances to make Santa proud of you.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        64: {
            title: "Blessed Recovery Time",
            cost() { return new Decimal(1) },
            unlocked() { return player.ex.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nThree exams in two days. I wish I was kidding. I was so glad to have someone else cook for a couple weeks. \n\n You can have all three wrapping stations active.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        71: {
            title: "Final Break",
            cost() { return new Decimal(1) },
            unlocked() { return player.f.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nThere was a bit of melancholy, knowing this was my last one. \n\n You can merge packed toys above level 35.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        72: {
            title: "Bringing Home The Good Stuff",
            cost() { return new Decimal(1) },
            unlocked() { return player.mv.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nLiving at your own means bringing something with you to the family Christmas party. Them's the rules. \n\n  Unlock a second dessert option for the Christmas feast.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        73: {
            title: "Movie Marathon",
            cost() { return new Decimal(1) },
            unlocked() { return player.dz.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nWe had our cousins over that year, and we finally fulfilled our childhood dream of watching all ten in a row. \n\n Unlock White Christmas, the final Christmas movie.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
        74: {
            title: "Downsizing",
            cost() { return new Decimal(1) },
            unlocked() { return player.n.unlocked},
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nOur parents are all moving into smaller homes. So it goes. The passage of time is quite strange. \n\n Unlock the final Strange Dream.\n\n"
                txt = txt + "Requires " + format(data.cost) + " Hearth Flames"
                return txt
            },
            canAfford() {
                return layers.y.hearthFlames().sub(player.y.hearthFlamesSpent).gte(this.cost()) &&
                    getBuyableAmount(this.layer, this.id).lt(1)
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].hearthFlamesSpent = player[this.layer].hearthFlamesSpent.add(this.cost())
            },
            style() {
                return {
                    backgroundColor: getBuyableAmount(this.layer, this.id).gte(1) ? "#eebe22":"#59452f",
                }
            },
        },
    },
    upgrades: {
        11: {
            title: "Pick out a Christmas ham.",
            description: "Greatly boost spark gain.",
            cost: new Decimal("1e83"),
            effect() {
                eff = new Decimal("1e1000")
                if (hasUpgrade('n',14)) eff = eff.pow(upgradeEffect('n',14))
                return eff
            },
            effectDisplay() {
                return "" + format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() {
                return hasMilestone('f',2)
            },
            currencyDisplayName: "sparks",
            currencyInternalName: "sparks",
            currencyLocation() { return player.y },
        },
        12: {
            title: "Grab two cans of cranberry sauce.",
            description: "Add an exponent to spark gain.",
            cost: new Decimal("1e1123"),
            effect() {
                return new Decimal(1.25)
            },
            effectDisplay() {
                return "^" + format(upgradeEffect(this.layer, this.id)) + ""
            },
            unlocked() {
                return hasMilestone('f',2)
            },
            currencyDisplayName: "sparks",
            currencyInternalName: "sparks",
            currencyLocation() { return player.y },
        },
        21: {
            title: "Pick up a massive turkey.",
            description: "Add an exponent to the spark effect.",
            cost: new Decimal("1e1402"),
            effect() {
                return new Decimal(1.5)
            },
            effectDisplay() {
                return "^" + format(upgradeEffect(this.layer, this.id)) + ""
            },
            unlocked() {
                return hasMilestone('f',2)
            },
            currencyDisplayName: "sparks",
            currencyInternalName: "sparks",
            currencyLocation() { return player.y },
        },
        22: {
            title: "Get stuffing ingredients.",
            description: "Multiply spark gain based on your yule logs.",
            cost: new Decimal("1e1403"),
            effect() {
                return player.y.points.pow(player.y.points)
            },
            effectDisplay() {
                return "" + format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() {
                return hasMilestone('f',2)
            },
            currencyDisplayName: "sparks",
            currencyInternalName: "sparks",
            currencyLocation() { return player.y },
        },
    },
    layerShown(){return player.s.unlocked},
})

addLayer("c", {
    name: "cash", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "C", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        partnerStockingComplete: false
    }},
    color: "#70e224",
    branches: [['t'],['s']],
    requires: new Decimal("4e212"), // Can be a function that takes requirement increases into account
	roundUpCost: true,
    resource: "cash", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: 2,
    exponent: 0.05, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('l',25)) mult = mult.times(upgradeEffect('l',25))
        if (hasUpgrade('o',22)) mult = mult.times(upgradeEffect('o',22))
        if (hasUpgrade('li',17)) mult = mult.times(upgradeEffect('li',17))
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        exp = exp.times(buyableEffect('g',12))
        if (hasUpgrade('r',33)) exp = exp.pow(tmp.r.effect)
        return exp
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasMilestone('o',1)) keep.push("challenges")
            if (hasMilestone('o',1)) keep.push("upgrades")

            layerDataReset("c", keep)

             if (hasMilestone('o', 0) && !hasMilestone('o', 1)) player[this.layer].upgrades.push(11)
             if (hasMilestone('o', 0) && !hasMilestone('o', 1)) player[this.layer].upgrades.push(12)
             if (hasMilestone('o', 0) && !hasMilestone('o', 1)) player[this.layer].upgrades.push(13)
        }
    },
    passiveGeneration() { 
        return (hasMilestone('o',1)) ? 0.1 : 0 
    },
    deactivated() { return (inChallenge('dz', 12) || (inChallenge('dz',31))) },
    row: 2, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "c", description: "C: Reset for cash", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    tabFormat: {
        "Main Tab": {
            content: [
                ["infobox","lore"],
                "main-display",
                "blank",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return 'Your best cash is ' + formatWhole(player.c.best) },
                        {}],
                "blank",
                "upgrades",
                "blank", 
                "blank", 
                "blank", 
                "blank", 
                "blank", 
            ]
        },
        "Side Hustles": {
            content: [
                ["infobox","lore"],
                "main-display",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return 'Side Hustles reset your snowflake upgrades.'},
                        {}],
                "blank",
                "challenges",
                "blank", 
                "blank", 
                "blank", 
                "blank", 
                "blank", 
            ],
            unlocked() {
                return hasUpgrade('c',13)
            }
        }
    },
    infoboxes: {
        lore: {
            title: "The Ghost Of Christmas Present",
            body() {
                return "You awake with a start, once again. Above you is another ghost, this time extending a hand and inviting you along. You accept, and are shown pictures of all the numbers you have going up. You feel like you should be doing more. It is almost Christmas. Perhaps you can work a little harder to make it better for your family.";
            },
        },
    },
    layerShown(){return player.y.unlocked},
    upgrades: {
        11: {
            title: "Buy saplings from the nursery.",
            description: "Autobuys sapling plots, and multiplies their effect.",
            cost() {
                return new Decimal(1)
            },
            effect() {
                if (hasUpgrade('c',23)) return new Decimal(1000).pow(upgradeEffect('c',23))
                if (hasUpgrade('w',51)) return new Decimal(1000)
                return new Decimal(10)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        12: {
            title: "Subscribe to Weather Insiders.",
            description: "Keep snowflake upgrades on all resets and boost snowflake gain.",
            cost() {
                return new Decimal(25)
            },
            effect() {
                if (hasUpgrade('c',32)) return new Decimal(2500).pow(1000)
                return new Decimal(2500)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
        },
        13: {
            title: "Pay a recruiter to pass around your resume.",
            description: "Unlocks Side Hustles.",
            cost() {
                return new Decimal(500)
            },
        },
        21: {
            title: "Contract out lumberjacking.",
            description: "Autobuy trees, and they reset nothing. Divide tree cost based on best cash.",
            cost() {
                return new Decimal(1000)
            },
            effect() {
                return player.c.best.add(1).pow(1.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() { return hasChallenge('c',11) },
        },
        22: {
            title: "Build snow fences.",
            description: "Produce 100% of snowflakes gain per second, and boost snowstorm start based on best cash.",
            cost() {
                return new Decimal("5e6")
            },
            effect() {
                if (hasUpgrade('w',52)) return Decimal.max(1, player.c.best.add(1).log(10)).pow(15)
                return Decimal.max(1, player.c.best.add(1).log(10)).pow(3)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() { return hasChallenge('c',12) },
        },
        31: {
            title: "Acquire premium kindling.",
            description: "Legacy essence adds an exponent to the sparks effect.",
            cost() {
                return new Decimal("1e20")
            },
            effect() {
                return Decimal.max(1, player.l.best.times(new Decimal(0.1)).add(1))
            },
            effectDisplay() { return "^"+format(upgradeEffect(this.layer, this.id)) },
            unlocked() { return hasChallenge('c',21) },
        },
        23: {
            title: "Pay for your groceries.",
            description: "Massively raise 'Buy saplings from the nursery'.",
            cost: new Decimal("1e45000"),
            effect() {
                eff = new Decimal(50)
                if(hasChallenge('dz',12)) eff = eff.pow(1.75)
                return eff
            },
            effectDisplay() {
                return "^" + format(upgradeEffect(this.layer, this.id)) + ""
            },
            unlocked() {
                return hasMilestone('f',3)
            },
        },
        32: {
            title: "Fill up your car on the way home.",
            description: "Exorbitantly raise 'Subscribe to Weather Insiders'.",
            cost: new Decimal("1e48000"),
            effect() {
                return new Decimal(1000)
            },
            effectDisplay() {
                return "^" + format(upgradeEffect(this.layer, this.id)) + ""
            },
            unlocked() {
                return hasMilestone('f',3)
            },
        },
        33: {
            title: "Start prepping the Christmas feast.",
            description: "Quite reasonably raise 'Plan your shopping list'.",
            cost: new Decimal("1e51000"),
            effect() {
                if (hasUpgrade('n',21))return new Decimal(56).times(upgradeEffect('n',21))
                return new Decimal(56)
            },
            effectDisplay() {
                return "^" + format(upgradeEffect(this.layer, this.id)) + ""
            },
            unlocked() {
                return hasMilestone('f',3)
            },
        },
    },
    challenges: {
        11: {
            name: "Become An Influencer",
            challengeDescription: "You can't buy saplings. Every snowflake upgrades scales by the outer snowflake scale, which is reduced 10x, but you can buy any snowflake upgrade.<br>",
            goalDescription: "Reach 1e95 Christmas cheer",
            rewardDescription: "Unlock the fourth sapling plot and a new cash upgrade.",
            onEnter() {
                player.s.upgrades = []
                player.s.snowflakesSpent = new Decimal(0)
            },
            canComplete: function() {return player.points.gte(1e95)},
            onComplete() {
                if (player.st.shoppingMode) player.c.partnerStockingComplete = true
            },
            completionLimit() {
                return (hasUpgrade('w', 42) && player.st.shoppingMode) ? 2 : 1
            },
        },
        12: {
            name: "Snowplow Driver",
            challengeDescription: "The snowstorm effect starts immediately. Snowdrifts still form, but do not affect the snowflake effect.<br>",
            onEnter() {
                player.s.upgrades = []
                player.s.snowflakesSpent = new Decimal(0)
            },
            goalDescription: "Reach 1e270 Christmas cheer",
            rewardDescription: "Square the effect of 'Buy a snowblower.', and unlock a new cash upgrade.",
            canComplete: function() {return player.points.gte("1e270")},
            unlocked() {
                return hasChallenge('c',11)
            },
            onComplete() {
                if (player.st.shoppingMode) player.c.partnerStockingComplete = true
            },
            completionLimit() {
                return (hasUpgrade('w', 42) && player.st.shoppingMode) ? 2 : 1
            },
        },
        21: {
            name: "Work Seasonal Retail",
            challengeDescription: "Lock Christmas magic gain at 1, only multiplied by 'Essence of Magic'. Disables ALL Christmas magic production, and resets magic upgrades.<br>",
            onEnter() {
                player.s.upgrades = []
                player.m.upgrades = []
                player.s.snowflakesSpent = new Decimal(0)
            },
            goalDescription: "Reach 1e72 Christmas cheer",
            rewardDescription: "Boosts Christmas cheer by the effect of 'Plan your shopping list.', and unlocks a new cash upgrade.",
            canComplete: function() {return player.points.gte("1e72")},
            unlocked() {
                return getBuyableAmount('y',31).gte(1) && hasChallenge('c',12)
            },
            onComplete() {
                if (player.st.shoppingMode) player.c.partnerStockingComplete = true
            },
            completionLimit() {
                return (hasUpgrade('w', 42) && player.st.shoppingMode) ? 2 : 1
            },
        },
    },
})

const LEGACY_REQUIRES = new Decimal("5e380")
const LEGACY_BASE = new Decimal("1e15")
const LEGACY_GROWTH = 2

function legacyCost(owned) {
    let steps = Decimal.pow(LEGACY_GROWTH, owned).sub(1)
    return LEGACY_REQUIRES.times(LEGACY_BASE.pow(steps))
}

function legacyTotalAt(cheer) {
    if (cheer.lt(LEGACY_REQUIRES)) return new Decimal(0)
    let orders = cheer.div(LEGACY_REQUIRES).max(1).log(LEGACY_BASE)
    return orders.add(1).log(LEGACY_GROWTH).floor().add(1)
}

addLayer("l", {
    name: "legacy essence",
    symbol: "L",
    position: 2,
    startData() { return { 
        unlocked: false, 
        points: new Decimal(0) 
    }},
    color: "#286b2e",
    branches: ['s'],
    requires: new Decimal("5e380"),
    roundUpCost: true,
    resource: "legacy essence",
    baseResource: "Christmas cheer",
    baseAmount() { return player.points },
    type: "static",
    base: new Decimal(2),
    exponent: 1,
    roundUpCost: true,
    hotkeys: [
        {key: "l", description: "L: Reset for legacy essence", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    gainMult() { 
        return new Decimal(1) },
    gainExp() { 
        return new Decimal(1) 
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasMilestone('o', 2)) keep.push("upgrades")

            layerDataReset("l", keep)
        }
    },
    row: 2,
    getNextAt(canMax) {
        let owned = player[this.layer].points
        return legacyCost(owned)
    },
    effect() {
        if (inChallenge('dz', 22) || (inChallenge('dz',31))) return new Decimal(0)
        base = new Decimal(10)
        if (hasUpgrade('l',31)) base = base.times(upgradeEffect('l',31))
        base = base.pow(player.l.points)
        if (hasUpgrade('l',53)) base = base.pow(upgradeEffect('l',53))
        if (hasUpgrade('l',62)) base = base.pow(upgradeEffect('l',62))
        if (hasUpgrade('l',63)) base = base.pow(upgradeEffect('l',63))
        if (hasUpgrade('l',64)) base = base.pow(upgradeEffect('l',64))
        if (hasChallenge('dz',22)) base = base.times(240000)
        return base
    },
    effectDescription() {
        return "which are providing a Legacy Boost of " + format(tmp.l.effect) + "x"
    },
    canBuyMax() { 
        return false 
    },
    autoPrestige() { return hasUpgrade('o',12) },
    resetsNothing() { return hasUpgrade('o',12) }, 
    tabFormat: [
        ["infobox","lore"],
        "main-display",
        "prestige-button",
        "blank",
        ["display-text", function() {
            return "Each of the first 5 legacy essence upgrade increase the cost of the other first 5 essences. "
        }],
        "blank",
        "upgrades",
        "blank", 
        "blank", 
        "blank", 
        "blank", 
        "blank", 
    ],
    getResetGain() {
        if (!this.canBuyMax()) return new Decimal(1)
        return legacyTotalAt(player.points).sub(player[this.layer].points).max(1)
    },
    infoboxes: {
        lore: {
            title: "The Ghost Of Christmas Yet To Come",
            body() {
                return "This time, you don't even try to fall asleep again. Sure enough, a third ghost appears. It tells you that you need to see what all these numbers going up lead to. What legacy will you leave behind? This worries you greatly. You will have to ensure that all that you do this year is thoughtful, purposeful, and kind.";
            },
        },
    },
    layerShown() { return player.c.unlocked },
    upgrades: {
        11: {
            fullDisplay() {
                return "<b>RESPEC ESSENCES</b><br>Does a legacy essence reset for no gain."
            },
            notify: false,
            style() {
                return {
                    transform: "scale(0.8)",
                    fontSize: "15px",
                }
            },
            onPurchase() {
                player.l.upgrades = []
                doReset(this.layer, true)
            }
        },
        21: {
            fullDisplay() { 
                base = new Decimal("1e280")
                scaleEm = new Decimal("1e30")
                scaleEm = Decimal.max(1,scaleEm.pow(player.l.upgrades.length))
                req = base.times(scaleEm)
                return "<b>Essence of Magic</b><br>Multiply Christmas Magic by the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.m.points)+"/"+formatWhole(req)+" Christmas magic" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.max(1)
            },
            canAfford() {
                base = new Decimal("1e280")
                scaleEm = new Decimal("1e30")
                scaleEm = Decimal.max(1,scaleEm.pow(player.l.upgrades.length))
                req = base.times(scaleEm)
                return player.m.points.gte(req) && player.l.unlocked
            },
        },
        22: {
            fullDisplay() { 
                base = new Decimal(135)
                scaleEm = new Decimal(10)
                scaleEm = scaleEm.times(player.l.upgrades.length)
                req = base.add(scaleEm)
                return "<b>Essence of Saplings</b><br>Multiply your sapling plots based on the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.t.points)+"/"+formatWhole(req)+" trees" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.sqrt().max(1)
            },
            canAfford() {
                base = new Decimal(135)
                scaleEm = new Decimal(10)
                scaleEm = scaleEm.times(player.l.upgrades.length)
                req = base.add(scaleEm)
                return player.t.points.gte(req)  && player.l.unlocked
            },
        },
        23: {
            fullDisplay() { 
                base = new Decimal("1e40")
                scaleEm = new Decimal("1e6")
                scaleEm = Decimal.max(1,scaleEm.pow(player.l.upgrades.length))
                req = base.times(scaleEm)
                return "<b>Essence of Snow</b><br>Multiply the snowstorm threshold by the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.s.points)+"/"+formatWhole(req)+" snowflakes" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.max(1)
            },
            canAfford() {
                base = new Decimal("1e40")
                scaleEm = new Decimal("1e6")
                scaleEm = Decimal.max(1,scaleEm.pow(player.l.upgrades.length))
                req = base.times(scaleEm)
                return player.s.points.gte(req)  && player.l.unlocked
            },
        },
        24: {
            fullDisplay() { 
                base = new Decimal(10)
                scaleEm = new Decimal(1)
                scaleEm = scaleEm.times(player.l.upgrades.length)
                req = base.add(scaleEm)
                return "<b>Essence of Sparks</b><br>Multiply sparks by the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.y.points)+"/"+formatWhole(req)+" yule logs" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.max(1)
            },
            canAfford() { 
                base = new Decimal(10)
                scaleEm = new Decimal(1)
                scaleEm = scaleEm.times(player.l.upgrades.length)
                req = base.add(scaleEm)
                return player.y.points.gte(req) && player.l.unlocked
            },
        },
        25: {
            fullDisplay() { 
                base = new Decimal("1e9")
                scaleEm = new Decimal("1e3")
                scaleEm = Decimal.max(1,scaleEm.pow(player.l.upgrades.length))
                req = base.times(scaleEm)
                return "<b>Essence of Cash</b><br>Multiply cash gain by the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.c.points)+"/"+formatWhole(req)+" cash" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.max(1)
            },
            canAfford() { 
                base = new Decimal("1e9")
                scaleEm = new Decimal("1e3")
                scaleEm = Decimal.max(1,scaleEm.pow(player.l.upgrades.length))
                req = base.times(scaleEm)
                return player.c.points.gte(req) && player.l.unlocked
            },
        },
        31: {
            fullDisplay() { 
                req = new Decimal(5)
                return "<b>Essence of Legacy</b><br>Multiply the Legacy Boost base based on the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.l.points)+"/"+formatWhole(req)+" legacy essence"
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.add(1).log(10).floor().times(0.02).add(1)
            },
            canAfford() { return player.l.points.gte(5) },
        },
        32: {
            fullDisplay() { 
                req = new Decimal(5)
                return "<b>Essence of Ornaments</b><br>Adds ornaments to each box based on the Legacy Boost.<br>Currently: +" + formatWhole(upgradeEffect(this.layer, this.id))+"<br><br>Requires "+formatWhole(player.o.points)+"/"+formatWhole(req)+" ornament boxes" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.add(1).log(100).floor()
            },
            canAfford() { return player.o.points.gte(5) },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        33: {
            fullDisplay() { 
                req = new Decimal(3)
                num = new Decimal(0)
                if (hasMilestone('st',0)) num = num.add(1)
                if (hasMilestone('st',1)) num = num.add(1)
                if (hasMilestone('st',2)) num = num.add(1)
                return "<b>Essence of Stockings</b><br>ALWAYS boosts Christmas cheer based on the Legacy Boost.<br>Currently: " + formatWhole(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(num)+"/"+formatWhole(req)+" stocking milestones" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.pow(0.5).max(1)
            },
            canAfford() { 
                return hasMilestone('st',0) && hasMilestone('st',1) && hasMilestone('st',2)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        34: {
            fullDisplay() { 
                req = new Decimal(10)
                return "<b>Essence of Lights</b><br>Boosts red, green, and blue light based on the Legacy Boost.<br>Currently: " + formatWhole(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.li.points)+"/"+formatWhole(req)+" light strings" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.add(1).log(10).max(1)
            },
            canAfford() { 
                return player.li.points.gte(10)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        35: {
            fullDisplay() { 
                req = new Decimal(8)
                return "<b>Essence of Wreaths</b><br><br>The Legacy Boost grants you a free door hanger.<br><br>Requires "+formatWhole(new Decimal(player.w.upgrades.length))+"/"+formatWhole(req)+" doors decorated." 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect
            },
            canAfford() { 
                return new Decimal(player.w.upgrades.length).gte(8)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        41: {
            fullDisplay() { 
                req = new Decimal(48)

                return "<b>Essence of Curiosity</b><br>Boosts curiosity by the Legacy Boost.<br><br>Requires "+formatWhole(new Decimal(player.cu.upgrades.length))+"/"+formatWhole(req)+" hometown activities" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect
            },
            canAfford() { 
                return player.cu.upgrades.length >= 48
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        42: {
            fullDisplay() { 
                req = new Decimal(1e18)
                return "<b>Essence of Joy</b><br>Boosts joy by the square root of the Legacy Boost.<br>Currently: " + formatWhole(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.j.points)+"/"+formatWhole(req)+" joy" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.pow(0.5).add(1)
            },
            canAfford() { 
                return player.j.points.gte(1e18)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        43: {
            fullDisplay() { 
                req = new Decimal(20)
                return "<b>Essence of Sledding</b><br>The legacy boost boosts sledding success chance by +10%. <br><br>Requires "+formatWhole(new Decimal(player.sled.bestEvents))+"/"+formatWhole(req)+" best sledding encounters." 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.add(1).log(10).div(100)
            },
            canAfford() { 
                return player.sled.bestEvents.gte(20)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        44: {
            fullDisplay() { 
                req = new Decimal(5000)
                return "<b>Essence of Gingerbread</b><br>The Legacy Boost adds to the cookie match base.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"<br><br>Requires "+formatWhole(player.g.points)+"/"+formatWhole(req)+" gingerbread" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.add(1).log(10000)
            },
            canAfford() { 
                return player.g.points.gte(5000)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        45: {
            fullDisplay() { 
                req = new Decimal(1e6)
                return "<b>Essence of Letters</b><br>Boosts Christmas spirit based on the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.le.spirit)+"/"+formatWhole(req)+" Christmas spirit" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.pow(0.25).max(1)
            },
            canAfford() { 
                return player.le.spirit.gte(1e6)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        51: {
            fullDisplay() { 
                req = new Decimal(5)
                return "<b>Essence of Toys</b><br>Unlock Hot Chocolate Stands, boosting toy makers in the workshop based on the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.toy.total)+"/"+formatWhole(req)+" total toys" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.max(1).log10().div(5).add(1)
            },
            canAfford() { 
                return player.toy.total.gte(5)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        52: {
            fullDisplay() { 
                req = new Decimal(1000)
                return "<b>Essence of Elves</b><br>Boosts insight gain based on the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(player.toy.electronicToys)+"/"+formatWhole(req)+" electronic toys" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.max(1).log10().div(9).add(1)
            },
            canAfford() { 
                return player.toy.electronicToys.gte(1000)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        53: {
            fullDisplay() { 
                req = new Decimal(8)
                return "<b>Essence of Reindeer</b><br>Boosts the Legacy Boost by the Reindeer Team effect.<br>Currently: ^" + format(upgradeEffect(this.layer, this.id))+"<br><br>Requires "+formatWhole(player.r.upgrades.length)+"/"+formatWhole(req)+" reindeer" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.r.effect
            },
            canAfford() { 
                return player.r.upgrades.length >= 8
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        54: {
            fullDisplay() { 
                req = new Decimal(1)
                return "<b>Essence of Quality</b><br>The Legacy Boost grants you a free Quality Milestone.<br><br>Requires "+formatWhole(new Decimal(player.q.upgrades.length))+"/"+formatWhole(req)+" quality upgrades" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect
            },
            canAfford() { 
                return player.q.upgrades.length >= 1
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        55: {
            fullDisplay() { 
                req = new Decimal(10)
                return "<b>Essence of Wrapping</b><br>Boosts wrapped toy gain based on the Legacy Boost.<br>Currently: " + format(upgradeEffect(this.layer, this.id))+"x<br><br>Requires "+formatWhole(new Decimal(player.wp.upgrades.length))+"/"+formatWhole(req)+" wrapping paper roll upgrades" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.add(1).log(10).floor().times(0.03).add(1)
            },
            canAfford() { 
                return player.wp.upgrades.length >= 10
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        61: {
            fullDisplay() { 
                req = new Decimal(10)
                return "<b>Essence of Space</b><br>The Legacy Boost makes presents spawn 3 levels higher.<br><br>Requires "+formatWhole(new Decimal(exHighestLevel()))+"/"+formatWhole(req)+" highest packed toys" 
            },
            cost: new Decimal(0),
            effect() {
                return new Decimal(3)
            },
            canAfford() { 
                return exHighestLevel() >= 10
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        62: {
            fullDisplay() { 
                req = new Decimal(5)
                return "<b>Essence of Feasts</b><br>Raises the Legacy Boost based on the Legacy Boost.<br>Currently: ^" + format(upgradeEffect(this.layer, this.id))+"<br><br>Requires "+formatWhole(player.f.points)+"/"+formatWhole(req)+" feast provisions" 
            },
            cost: new Decimal(0),
            effect() {
                return tmp.l.effect.max(1).log(10).max(1).div(3.5).div(100).add(1)
            },
            canAfford() { 
                return player.f.points.gte(5)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        63: {
            fullDisplay() { 
                req = new Decimal(9)
                return "<b>Essence of Movies</b><br>Raises the Legacy Boost based on your total watched movies.<br>Currently: ^" + format(upgradeEffect(this.layer, this.id))+"<br><br>Requires "+formatWhole(new Decimal(player.mv.upgrades.length))+"/"+formatWhole(req)+" Christmas movies." 
            },
            cost: new Decimal(0),
            effect() {
                return new Decimal(player.mv.upgrades.length).times(0.006).add(1)
            },
            canAfford() { 
                return new Decimal(player.mv.upgrades.length).gte(9)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        64: {
            fullDisplay() { 
                chal = Object.values(player.dz.challenges).reduce((total, completions) => total.add(completions), new Decimal(0))
                req = new Decimal(4)
                return "<b>Essence of Dreams</b><br>Raises the Legacy Boost based on your completed Strange Dreams.<br>Currently: ^" + format(upgradeEffect(this.layer, this.id))+"<br><br>Requires "+formatWhole(chal)+"/"+formatWhole(req)+" Strange Dreams." 
            },
            cost: new Decimal(0),
            effect() {
                chal = Object.values(player.dz.challenges).reduce((total, completions) => total.add(completions), new Decimal(0))
                return new Decimal(chal).times(0.01).add(1)
            },
            canAfford() {
                chal = Object.values(player.dz.challenges).reduce((total, completions) => total.add(completions), new Decimal(0))
                return chal.gte(4)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
        65: {
            fullDisplay() { 
                req = new Decimal(16)
                return "<b>Essence of Presents</b><br>The Legacy Boost provides a bonus to Christmas cheer.<br>Currently: ^" + format(upgradeEffect(this.layer, this.id))+"<br><br>Requires "+formatWhole(new Decimal(player.n.upgrades.length))+"/"+formatWhole(req)+" neatly wrapped presents." 
            },
            cost: new Decimal(0),
            effect() {
                return new Decimal(1.14)
            },
            canAfford() { 
                return new Decimal(player.n.upgrades.length).gte(16)
            },
            unlocked() { 
                return getBuyableAmount('y',32).gte(1)
            },
        },
    }
})

const ORNAMENT_MAX = {31: 60, 32: 130, 33: 370}

addLayer("o", {
    name: "ornament boxes", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "O", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        ornamentsSpent: new Decimal(0),
        prodOrnaments: new Decimal(0)
    }},
    color: "#5fdb7a",
    requires: new Decimal("6e675"), // Can be a function that takes requirement increases into account
    resource: "ornament boxes", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: new Decimal("1e5"),
    exponent: 3, // Prestige currency exponent
    tabFormat: [
			["infobox","lore"],
            "blank", 
            "main-display",
			"prestige-button",
            "blank",
            "milestones",
            "blank",
            ["display-text", function() {
                if (hasMilestone('o',2)) return "Orb ornaments boost pinecone ornaments effect by +" + format(layers.o.oneBoostsTwo()) + " each."
                return ""
            }],
            ["display-text", function() {
                if (hasUpgrade('o',21)) return "Pinecone ornaments boost icicle ornaments effect by +" + format(layers.o.twoBoostsThree()) + " each."
                return ""
            }],
            ["display-text", function() {
                if (getBuyableAmount('y',33).gte(1)) return "Icicle ornaments boost orb ornaments effect )by +" + format(layers.o.threeBoostsOne()) + " each."
                return ""
            }],
            "blank", 
            ["display-text", function() {
                if (hasMilestone('o',0)) return "Your boxes provide a total of " + formatWhole(tmp.o.effect) + " ornaments."
                return ""
            }],
            ["display-text", function() {
                if (hasMilestone('o',0)) return "You have  " + formatWhole(layers.o.ornaments()) + " ornaments to spend."
                return ""
            }],
            ["display-text", function() {
                if (hasMilestone('o',0)) return "You can have a max of 130 pinecone ornaments."
                return ""
            }],
            ["display-text", function() {
                if (hasMilestone('o',0)) return "You can have a max of 370 icicle ornaments."
                return ""
            }],
            "blank", 
            "buyables",
            "blank", 
            "upgrades",
            "blank", 
            "blank", 
            "blank", 
            "blank", 
            "blank", 
        ],
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        
        return exp
    },
    autoPrestige() {
        return hasUpgrade('li',35)
    },
    resetsNothing() { return hasUpgrade('li',37)},
    oneBoostsTwo() { return new Decimal(0.01)},
    twoBoostsThree() {return new Decimal(25)},
    threeBoostsOne() {return new Decimal(0.5)},
    branches: ['y'],
    row: 3, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "o", description: "O: Reset for ornament boxes", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasMilestone('toy', 0)) keep.push("milestones")
            if (hasMilestone('toy', 0)) keep.push("upgrades")

            layerDataReset("o", keep)
        }
    },
    layerShown(){return player.l.unlocked},
    automate() {
        if (!hasUpgrade('w', 11)) return
        for (let id of [33, 31, 32]) {
            if (tmp.o.buyables[id].unlocked && tmp.o.buyables[id].canBuy)
                for (let i = 0; i < 10 && tmp.o.buyables[id].canBuy; i++) buyBuyable('o', id)
        }
    },
    ornamentsBase() {
        base = new Decimal(5)
        if(hasUpgrade('l',32)) base = base.add(upgradeEffect('l',32))
        if(hasUpgrade('toy',11)) base = base.add(upgradeEffect('toy',11))
        if(hasUpgrade('toy',22)) base = base.add(upgradeEffect('toy',22))
        if(hasUpgrade('toy',33)) base = base.add(upgradeEffect('toy',33))
        return base
    },
    ornaments() {
        if (inChallenge('dz', 21) || (inChallenge('dz',31))) return new Decimal(0)
        base = layers.o.ornamentsBase()
        amt = base.times(player.o.points).sub(player.o.ornamentsSpent)
        if (hasUpgrade('li',13)) amt = amt.add(upgradeEffect('li',13).floor())
        if (hasUpgrade('mv',11)) amt = amt.add(upgradeEffect('mv',11).floor())
        if (hasMilestone('cu',4) && hasUpgrade('mv',22)) amt = amt.add(new Decimal(3).times(upgradeEffect('mv',22)))
        if (hasMilestone('cu',4) && !hasUpgrade('mv',22)) amt = amt.add(3)
        amt = amt.add(buyableEffect('g',13))
        amt = amt.add(player.o.prodOrnaments)
        if (hasChallenge('dz',21)) amt = amt.add(466)
        return amt
    },
    effect() {
        base = layers.o.ornamentsBase()
        amt = base.times(player.o.points)
        if (hasUpgrade('li',13)) amt = amt.add(upgradeEffect('li',13).floor())
        if (hasUpgrade('mv',11)) amt = amt.add(upgradeEffect('mv',11).floor())
        if (hasMilestone('cu',4) && hasUpgrade('mv',22)) amt = amt.add(new Decimal(3).times(upgradeEffect('mv',22)))
        if (hasMilestone('cu',4) && !hasUpgrade('mv',22)) amt = amt.add(3)
        amt = amt.add(player.o.prodOrnaments)
        if (hasChallenge('dz',21)) amt = amt.add(466)
        return amt
    },
    effectDescription() {
        return "which can store " + format(layers.o.ornamentsBase()) + " ornaments each."
    },
    shouldNotify() {
        return canBuyBuyable('o',31) 
        || canBuyBuyable('o',32) 
        || canBuyBuyable('o',33) 
    },
    update(diff) {
        if (!player.o.unlocked) return

        // If a bonus source shrank (respec, shopping mode, resets) and we're
        // now overspent, refund every ornament.
        if (layers.o.ornaments().lt(0)) {
            layers.o.buyables[11].buy()
        }
    },
    infoboxes: {
        lore: {
            title: "Time To Decorate",
            body() {
                return "You wake up in your bed, thoroughly exhausted but filled with new resolve. You're determined to fill your holiday season with Christmas cheer, and to help others do the same. Best to start with your own home, you decide. What better way to start than putting ornaments on your tree? You head into the basement and look around. You only have one box for now. You'll have to get more. Better get a move on.";
            },
        },
    },
    milestones: {
        0: {
            requirementDescription: "1 Ornament Box",
            done() {
                return player.o.best.gte(1)
            },
            effectDescription: "Unlock orb ornaments. Keep yule log milestones Fireplaces, and the first three cash upgrades on all resets.",
        },
        1: {
            requirementDescription: "2 Ornament Boxes",
            done() {
                return player.o.best.gte(2)
            },
            effectDescription: "Keep Side Hustle completions and cash upgrades on all resets, and produce 10% of cash gain per second.",
        },
        2: {
            requirementDescription: "3 Ornament Boxes",
            done() {
                return player.o.best.gte(3)
            },
            effectDescription: "Unlock pinecone ornaments and ornament upgrade. Keep legacy essence upgrades on all resets.",
        },
    },
    upgrades: {
        11: {
            fullDisplay() {
                return "<b>Fireproof ornaments</b><br>Yule logs are gained automatically and reset nothing.<br><br>Cost: " + formatWhole(player.y.points) + "/15 yule logs"
            },
            cost: new Decimal(15),
            currencyDisplayName: "yule logs",
            currencyInternalName: "points",
            currencyLayer: "y",
            unlocked() { 
                return hasMilestone('o',2) 
            },
        },
        12: {
            fullDisplay() {
                return "<b>Year 20xx ornaments</b><br>Legacy essences are gained automatically and reset nothing.<br><br>Cost: " + formatWhole(player.l.points) + "/6 legacy essences"
            },
            cost: new Decimal(6),
            currencyDisplayName: "legacy essences",
            currencyInternalName: "points",
            currencyLayer: "l",
            unlocked() { 
                return hasMilestone('o',2) 
            },
        },
        13: {
            fullDisplay() {
                return "<b>Pine needle ornaments</b><br>Boost sapling plots based on pinecones.<br>Currently: " + format(upgradeEffect(this.layer,this.id)) + "x<br><br>Cost: " + formatWhole(player.t.pinecones) + "/1e66 pinecones"
            },
            cost: new Decimal("1e66"),
            currencyDisplayName: "pinecones",
            currencyInternalName: "pinecones",
            currencyLayer: "t",
            effect() {
                eff = player.t.pinecones.add(1).log(10).add(1)
                if (hasUpgrade('n',22)) eff = eff.pow(upgradeEffect('n',22))
                if (hasUpgrade('w',41)) return eff
                return (eff.sqrt())
            },
            unlocked() { 
                return hasMilestone('o',2) 
            },
        },
        21: {
            fullDisplay() {
                return "<b>Dangly ornaments</b><br>Unlock icicle ornaments.<br><br>Cost: " + formatWhole(player.s.points) + "/1e104 snowflakes"
            },
            cost: new Decimal("1e104"),
            currencyDisplayName: "snowflakess",
            currencyInternalName: "points",
            currencyLayer: "s",
            unlocked() { 
                return hasMilestone('o',2) 
            },
        },
        22: {
            fullDisplay() {
                return "<b>Expensive ornaments</b><br>Ornaments multiply cash gain.<br>Currently: " + formatWhole(upgradeEffect(this.layer,this.id)) + "x<br><br>Cost: " + formatWhole(player.c.points) + "/1e68 cash"
            },
            cost: new Decimal("1e68"),
            currencyDisplayName: "cash",
            currencyInternalName: "points",
            currencyLayer: "c",
            effect() {
                eff = tmp.o.effect
                return (tmp.o.effect)
            },
            unlocked() { 
                return hasMilestone('o',2) 
            },
        },
        23: {
            fullDisplay() {
                return "<b>Wintry ornaments</b><br>Each ornament type multiplies snowflake gain.<br>Currently: " + formatWhole(upgradeEffect(this.layer,this.id)) + "x<br><br>Cost: " + formatWhole(player.t.points) + "/512 trees"
            },
            cost: new Decimal(512),
            currencyDisplayName: "trees",
            currencyInternalName: "points",
            currencyLayer: "t",
            effect() {
                eff = new Decimal(1)
                eff = eff.times(Decimal.max(1,getBuyableAmount('o',31)))
                eff = eff.times(Decimal.max(1,getBuyableAmount('o',32)))
                eff = eff.times(Decimal.max(1,getBuyableAmount('o',33)))
                return eff
            },
            unlocked() { 
                return getBuyableAmount('y',33).gte(1)
            },
        },
    },
    buyables: {
        11: {
            title: "Take ornaments off the tree",
            cost(x) { return new Decimal(0) },
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "Respecs your ornaments. Does NOT do an ornament box reset"
                return txt
            },
            canAfford() { return true },
            unlocked() { 
                return hasMilestone('o',0) && !hasUpgrade('w',11)
            },
            buy() {
                player.o.ornamentsSpent = new Decimal(0)
                setBuyableAmount("o", 31, new Decimal(0))
                setBuyableAmount("o", 32, new Decimal(0))
                setBuyableAmount("o", 33, new Decimal(0))
                setBuyableAmount("o", 34, new Decimal(0))
            },
            style() {
                return {
                    width: "180px",
                    height: "80px",
                    fontSize: "10px",
                    marginBottom: "10px",
                }
            },
        },
        31: {
            title: "Orb Ornaments",
            cost(x) { 
                baseCost = new Decimal(1)
                costScale = new Decimal("1e20")
                cost = baseCost.times(costScale.pow(x.pow(1.4)))
                cost = cost.div(layers.li.greenEffect())
                return cost
            },
            unlocked() { 
                return hasMilestone('o',0) 
            },
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nA true Christmas classic. \n\nBoosts Christmas cheer and Christmas magic gain by " + (formatWhole(data.effect)) + "x.\n\n"
                txt = txt + "You have " + formatWhole(getBuyableAmount('o',31)) + " orb ornaments\n\n"
                txt = txt + "Requires " + format(data.cost) + " Christmas magic"
                return txt
            },
            effect(x) {
                base = new Decimal(5)
                if ((getBuyableAmount('y',33).gte(1))) base = base.add(layers.o.threeBoostsOne().times(getBuyableAmount('o',33)))
                return base.pow(x)
            },
            canAfford() {
                let data = tmp[this.layer].buyables[this.id]
                return layers.o.ornaments().gte(new Decimal(1)) && player.m.points.gte(data.cost) && player.o.unlocked
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].ornamentsSpent = player[this.layer].ornamentsSpent.add(1)
            },
            canSellOne() {
                return !hasUpgrade('w',11)
            },
            sellOne() {
                if (hasUpgrade('w',11)) return
                if (getBuyableAmount(this.layer, this.id).lte(0)) return
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).sub(1))
                player[this.layer].ornamentsSpent = player[this.layer].ornamentsSpent.sub(1)
            },
            style() {
                return {
                    backgroundColor: this.canAfford() ? "#d61515":"#97170e",
                    width: "180px",
                }
            },
        },
        32: {
            title: "Pinecone Ornaments",
            cost(x) { 
                baseCost = new Decimal(20)
                costScale = new Decimal(10)
                cost = baseCost.add(costScale.times(x.pow(1.2)).floor())
                return cost
            },
            unlocked() { 
                return hasMilestone('o',2) 
            },
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nAll natural, baby! \n\nAdds " + (format(data.effect)) + " to the base pinecone gain exponent.\n\n"
                txt = txt + "You have " + formatWhole(getBuyableAmount('o',32)) + " pinecone ornaments\n\n"
                txt = txt + "Requires " + format(data.cost) + " trees"
                return txt
            },
            effect(x) {
                base = new Decimal(0.1)
                base = base.add(layers.o.oneBoostsTwo().times(getBuyableAmount('o',31)))
                return base.times(x)
            },
            canAfford() {
                let data = tmp[this.layer].buyables[this.id]
                return getBuyableAmount('o',32).lt(ORNAMENT_MAX[32]) && layers.o.ornaments().gte(new Decimal(1)) && player.t.points.gte(data.cost) && player.o.unlocked
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].ornamentsSpent = player[this.layer].ornamentsSpent.add(1)
            },
            canSellOne() {
                return !hasUpgrade('w',11)
            },
            sellOne() {
                if (hasUpgrade('w',11)) return
                if (getBuyableAmount(this.layer, this.id).lte(0)) return
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).sub(1))
                player[this.layer].ornamentsSpent = player[this.layer].ornamentsSpent.sub(1)
            },
            style() {
                return {
                    backgroundColor: this.canAfford() ? "#97c069":"#586e3d",
                    width: "180px",
                }
            },
        },
        33: {
            title: "Icicle Ornaments",
            cost(x) { 
                baseCost = new Decimal(1)
                costScale = new Decimal("1e20")
                cost = baseCost.times(costScale.pow(x.pow(1.395)))
                return cost
            },
            unlocked() { 
                return hasUpgrade('o',21)
            },
            display() {
                let data = tmp[this.layer].buyables[this.id]
                let txt = ""
                txt = txt + "\nOh so very cool. \n\nIncreases the snowdrift and snowstorm start by " + (formatWhole(data.effect)) + "x.\n\n"
                txt = txt + "You have " + formatWhole(getBuyableAmount('o',33)) + " icicle ornaments\n\n"
                txt = txt + "Requires " + format(data.cost) + " snowflakes"
                return txt
            },
            effect(x) {
                base = new Decimal(250)
                base = base.add(layers.o.twoBoostsThree().times(getBuyableAmount('o',32)))
                return base.pow(x)
            },
            canAfford() {
                let data = tmp[this.layer].buyables[this.id]
                return getBuyableAmount('o',33).lt(ORNAMENT_MAX[33]) && layers.o.ornaments().gte(new Decimal(1)) && player.s.points.gte(data.cost) && player.o.unlocked
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                player[this.layer].ornamentsSpent = player[this.layer].ornamentsSpent.add(1)
            },
            canSellOne() {
                return !hasUpgrade('w',11)
            },
            sellOne() {
                if (hasUpgrade('w',11)) return
                if (getBuyableAmount(this.layer, this.id).lte(0)) return
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).sub(1))
                player[this.layer].ornamentsSpent = player[this.layer].ornamentsSpent.sub(1)
            },
            style() {
                return {
                    backgroundColor: this.canAfford() ? "#eeeeee":"#888888",
                    width: "180px",
                }
            },
        },
    }
})

function giveCurrency(layer, amount) {
    amount = new Decimal(amount)
    player[layer].points = player[layer].points.add(amount)
    player[layer].best = player[layer].best.max(player[layer].points)
    player[layer].total = player[layer].total.add(amount)
}

function takeCurrency(layer, amount) {
    player[layer].points = player[layer].points.sub(amount).max(0)
}

function enterShoppingMode() {
    if (player.st.shoppingMode) return
    player.st.savedUpgrades = {
        m: [...player.m.upgrades],
        s: [...player.s.upgrades],
        c: [...player.c.upgrades],
        l: [...player.l.upgrades],
        o: [...player.o.upgrades],
    }
    player.st.savedSnowflakesSpent = player.s.snowflakesSpent

    let saved = {}
    for (let id of [31, 32, 33]) {
        saved[id] = getBuyableAmount('o', id).toString()
        setBuyableAmount('o', id, new Decimal(0))
    }
    player.st.savedOrnaments = saved
    player.o.ornamentsSpent = new Decimal(0)

    player.st.shoppingMode = true
    doReset('st', true)

    // the reset honours your keep rules, so clear the upgrades shopping mode should start without
    player.m.upgrades = []
    player.s.upgrades = []
    player.s.snowflakesSpent = new Decimal(0)
}

function exitShoppingMode() {
    if (!player.st.shoppingMode) return
    player.m.upgrades = [...player.st.savedUpgrades.m]
    player.s.upgrades = [...player.st.savedUpgrades.s]
    player.c.upgrades = [...player.st.savedUpgrades.c]
    player.l.upgrades = [...player.st.savedUpgrades.l]
    player.o.upgrades = [...player.st.savedUpgrades.o]
    player.s.snowflakesSpent = player.st.savedSnowflakesSpent

    let spent = new Decimal(0)
    for (let id of [31, 32, 33]) {
        let amt = new Decimal(player.st.savedOrnaments[id] || 0)
        setBuyableAmount('o', id, amt)
        spent = spent.add(amt)
    }
    player.o.ornamentsSpent = spent

    takeCurrency('t', getBuyableAmount('st', 11).times(1))
    takeCurrency('c', getBuyableAmount('st', 12).times(100))
    takeCurrency('l', getBuyableAmount('st', 13).times(1))
    takeCurrency('y', getBuyableAmount('st', 14).times(1))

    for (let id in layers.st.buyables) setBuyableAmount('st', id, new Decimal(0))
    player.st.shoppingMode = false
}

SHOPPING_MODE_EFFECT = new Decimal(0.1)
const STORAGE_PER_STOCKING = new Decimal(50)

function stockingStorageTotal() {
    let total = STORAGE_PER_STOCKING
    if (hasMilestone('st',0)) total = total.add(50)
    if (hasMilestone('st',1)) total = total.add(50)
    if (hasMilestone('st',2)) total = total.add(50)
    if (getBuyableAmount('y',42).gte(1)) total = total.add(50)
    return total
}

function stockingStorage() {
    let used = new Decimal(0)
    for (let id of [11, 12, 13, 14, 21, 22, 23, 24]) {
        used = used.add(getBuyableAmount('st', id).times(layers.st.buyables[id].storageCost))
    }
    return stockingStorageTotal().sub(used)
}

addLayer("st", {
    name: "stockings", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "ST", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        shoppingMode: false,
        savedSnowflakesSpent: new Decimal(0),
        savedOrnaments: {},
        savedUpgrades: {
            m: [],
            s: [],
            c: [],
            l: [],
            o: [],
        }
    }},
    color: "#16a716",
    requires: new Decimal("7e1500"), // Can be a function that takes requirement increases into account
    resource: "stockings", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: new Decimal("1e100"),
    exponent: 1.7, // Prestige currency exponent
    autoPrestige() { return hasUpgrade('li',36)},
    resetsNothing() { return hasUpgrade('li',37) && !player.st.shoppingMode },
    tabFormat: [
        ["infobox","lore"], 
        "blank", 
        "main-display", 
        "prestige-button", 
        "blank", 
        "milestones",
        "blank",
        ["clickable", 11],
        "blank",
        ["display-text",
            function() {
                if (!player.st.shoppingMode) return "Brave the Christmas rush and go Christmas Shopping to fill stockings for your loved ones."
                return "Stocking space left: " + formatWhole(stockingStorage()) + " / " + formatWhole( stockingStorageTotal())
            }],
        "blank", 
        "buyables",
        "blank", 
        "blank", 
        "blank", 
        "blank", 
        "blank", 
    ],
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        
        return exp
    },
    branches: [['y'],['c']],
    row: 3, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "k", description: "K: Reset for stockings", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    effect() {
        eff = new Decimal(888)
        if (hasResearch(33)) eff = eff.times(researchEffect(33))
        if (hasUpgrade('n',23)) eff = eff.times(upgradeEffect('n',23))
        if (hasUpgrade('mv',12)) eff = eff.pow(upgradeEffect('mv',12))
        if (hasUpgrade('r',32)) eff = eff.pow(tmp.r.effect)
        return eff.pow(player.st.points)
    },
    effectDescription() {
        return "which ALWAYS multiply Christmas cheer by " + format(tmp.st.effect) + "x"
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasMilestone('toy', 0)) keep.push("milestones")

            layerDataReset("st", keep)
        }
    },
    dadReward() {
        return new Decimal(0.022)
    },
    siblingReward() {
        return Decimal.max(player.t.points,1)
    },
    momReward() {
        return tmp.st.effect
    },
    soReward() {

    },
    layerShown(){return player.o.unlocked},
    infoboxes: {
        lore: {
            title: "On The Hearth And Filled With Care",
            body() {
                return "Christmas is such an important time for so many people. You make a decision. You're going to host Christmas this year. It will be quite the undertaking, so you decide not to dawdle. There's a Christmas market on today. You could go there and prepare stockings for everyone for Christmas morning. That does unfortunately mean braving the incredibly busy world of Christmas shopping. Best to make a list first.";
            },
        },
    },
    clickables: {
        11: {
            title() { return player.st.shoppingMode ? "Return Home" : "Go Christmas Shopping" },
            display() {
                return player.st.shoppingMode
                    ? "Restores your saved upgrades. Christmas cheer gain is currently raised to the power of " + format(SHOPPING_MODE_EFFECT)
                    : "Leave your magic upgrades, snowflake upgrades, and ornaments  at home and go Christmas Shopping."
            },
            canClick() { return true },
            onClick() {
                if (player.st.shoppingMode) exitShoppingMode()
                else enterShoppingMode()
            },
            style() {
                return {
                    width: "320px",
                    height: "130px",
                    fontSize: "16px",
                    backgroundColor: player.st.shoppingMode ? "#a71616" : "#16a716",
                }
            },
        },
    },

    buyables: {
        11: {
            title: "Wooden Christmas Trinket",
            storageCost: 5,
            cost() { return new Decimal(0) },
            unlocked() { return player.st.shoppingMode },
            display() {
                return "\nCosts " + layers.st.buyables[11].storageCost + " stocking space. Gives 1 tree.\n\n" +
                    formatWhole(getBuyableAmount('st', 11)) + " stuffed\n"
            },
            canAfford() { return stockingStorage().gte(layers.st.buyables[11].storageCost) },
            buy() {
                setBuyableAmount('st', 11, getBuyableAmount('st', 11).add(1))
                giveCurrency('t', 1)
            },
        },
        12: {
            title: "Gift Card",
            storageCost: 5,
            cost() { return new Decimal(0) },
            unlocked() { return player.st.shoppingMode },
            display() {
                return "\nCosts " + layers.st.buyables[this.id].storageCost + " stocking space. Gives 100 cash.\n\n" +
                    formatWhole(getBuyableAmount('st', this.id)) + " stuffed\n"
            },
            canAfford() { return stockingStorage().gte(layers.st.buyables[this.id].storageCost) },
            buy() {
                setBuyableAmount('st', this.id, getBuyableAmount('st', this.id).add(1))
                giveCurrency('c', 100)
            },
        },
        13: {
            title: "Cherished Memory Ornament",
            storageCost: 15,
            cost() { return new Decimal(0) },
            unlocked() { return player.st.shoppingMode },
            display() {
                return "\nCosts " + layers.st.buyables[this.id].storageCost + " stocking space. Gives 1 legacy essence.\n\n" +
                    formatWhole(getBuyableAmount('st', this.id)) + " stuffed\n"
            },
            canAfford() { return stockingStorage().gte(layers.st.buyables[this.id].storageCost) },
            buy() {
                setBuyableAmount('st', this.id, getBuyableAmount('st', this.id).add(1))
                giveCurrency('l', 1)
            },
        },
        14: {
            title: "Hand-Carved Statuettes",
            storageCost: 10,
            cost() { return new Decimal(0) },
            unlocked() { return player.st.shoppingMode },
            display() {
                return "\nCosts " + layers.st.buyables[this.id].storageCost + " stocking space. Gives 1 yule log.\n\n" +
                    formatWhole(getBuyableAmount('st', this.id)) + " stuffed\n"
            },
            canAfford() { return stockingStorage().gte(layers.st.buyables[this.id].storageCost) },
            buy() {
                setBuyableAmount('st', this.id, getBuyableAmount('st', this.id).add(1))
                giveCurrency('y', 1)
            },
        },
        21: {
            title: "Box of candy canes",
            storageCost: 15,
            cost() { return new Decimal(0) },
            unlocked() { return player.st.shoppingMode },
            effect(x) { return Decimal.pow(25, x) },
            display() {
                return "\nCosts " + layers.st.buyables[this.id].storageCost + " stocking space. ALWAYS multiplies Christmas cheer gain by " +
                    format(buyableEffect('st', this.id)) + "x (base 25x).\n\n" +
                    formatWhole(getBuyableAmount('st', this.id)) + " stuffed\n"
            },
            canAfford() { return stockingStorage().gte(layers.st.buyables[this.id].storageCost) },
            buy() {
                setBuyableAmount('st', this.id, getBuyableAmount('st', this.id).add(1))
            },
        },
        22: {
            title: "Hot Cocoa Mix",
            storageCost: 15,
            cost() { return new Decimal(0) },
            unlocked() { return player.st.shoppingMode },
            effect(x) { return Decimal.pow(100000, x) },
            display() {
                return "\nCosts " + layers.st.buyables[this.id].storageCost + " stocking space. Divides snowflake requirement by " +
                    format(buyableEffect('st', this.id)) + "x (base 1e5x).\n\n" +
                    formatWhole(getBuyableAmount('st', this.id)) + " stuffed\n"
            },
            canAfford() { return stockingStorage().gte(layers.st.buyables[this.id].storageCost) },
            buy() {
                setBuyableAmount('st', this.id, getBuyableAmount('st', this.id).add(1))
            },
        },
        23: {
            title: "Funky Wool Christmas Socks",
            storageCost: 30,
            cost() { return new Decimal(0) },
            unlocked() { return player.st.shoppingMode },
            effect(x) { return Decimal.pow(10, x) },
            display() {
                return "\nCosts " + layers.st.buyables[this.id].storageCost + " stocking space. Divides outer snowflake upgrade scaling by " +
                    format(buyableEffect('st', this.id)) + "x (base 10x).\n\n" +
                    formatWhole(getBuyableAmount('st', this.id)) + " stuffed\n"
            },
            canAfford() { return stockingStorage().gte(layers.st.buyables[this.id].storageCost) },
            buy() {
                setBuyableAmount('st', this.id, getBuyableAmount('st', this.id).add(1))
            },
        },
        24: {
            title: "Snow Globe",
            storageCost: 25,
            cost() { return new Decimal(0) },
            unlocked() { return player.st.shoppingMode },
            effect(x) { return Decimal.pow(1000, x) },
            display() {
                return "\nCosts " + layers.st.buyables[this.id].storageCost + " stocking space. Multiplies snowflake gain by " +
                    format(buyableEffect('st', this.id)) + "x.(base 1000x)\n\n" +
                    formatWhole(getBuyableAmount('st', this.id)) + " stuffed\n"
            },
            canAfford() { return stockingStorage().gte(layers.st.buyables[this.id].storageCost) },
            buy() {
                setBuyableAmount('st', this.id, getBuyableAmount('st', this.id).add(1))
            },
        },
    },
    milestones: {
        0: {
            requirementDescription: "Sibling's Stocking: Get 10,000,000 pinecones while Christmas Shopping",
            done() {
                return player.st.shoppingMode && player.t.pinecones.gte(new Decimal(1e7))
            },
            effectDescription(){
                return "They like anything with trees on it. This one should be straightforward.<br>Reward: Boost snowflake gain by your total trees, and +50 stocking space. Currently: " + formatWhole(layers.st.siblingReward()) + "x"
            },
        },
        1: {
            requirementDescription: "Dad's Stocking: Get 12 Christmas magic upgrades while Christmas Shopping.",
            done() {
                return player.st.shoppingMode && player.m.upgrades.length >= 12
            },
            effectDescription(){
                return "Dad is always the one who likes spreading Christmas magic the most.<br>Reward: Boost 'Shake the snow off of a tree', and +50 stocking space. Currently: +" + formatWhole(layers.st.dadReward())
            },
        },
        2: {
            requirementDescription: "Mom's Stocking: Get 12 snowflake upgrades while Christmas Shopping",
            done() {
                return player.st.shoppingMode && player.s.upgrades.length >= 12
            },
            effectDescription(){
                return "Mom loves winter. A lot. It's her favourite season, and it's not close.<br>Reward: Stocking bonus boosts pinecones and snowflakes. Currently: " + formatWhole(layers.st.momReward()) + "x"
            },
        },
        3: {
            requirementDescription: "Partner's Stocking: Complete a Side Hustle while Christmas Shopping",
            done() {
                return player.st.shoppingMode && player.c.partnerStockingComplete
            },
            effectDescription(){
                return "One last delivery, and you'll have the cash in hand to get the things that they'd like most.<br>Reward: Knowledge that you did a good job. Eventually becomes trivial to complete (12+ stockings)."
            },
            unlocked() {
                return hasUpgrade('w',42)
            }
        },
    },
})

const LIGHT_COLOUR = {
    WHITE: "white",
    RED: "red",
    GREEN: "green",
    BLUE: "blue",
    YELLOW: "yellow",
    CYAN: "cyan",
    MAGENTA: "magenta",
    HIDDEN: "N/A",
}

const LIGHT_COLOUR_HEX = {
    [LIGHT_COLOUR.WHITE]: "#ffffff",
    [LIGHT_COLOUR.RED]: "#ef4444",
    [LIGHT_COLOUR.GREEN]: "#22c55e",
    [LIGHT_COLOUR.BLUE]: "#3b82f6",
    [LIGHT_COLOUR.YELLOW]: "#eab308",
    [LIGHT_COLOUR.CYAN]: "#06b6d4",
    [LIGHT_COLOUR.MAGENTA]: "#d946ef",
}

addLayer("li", {
    name: "light strings", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "LI", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 2, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        whiteLight: new Decimal(0),
        redLight: new Decimal(0),
        blueLight: new Decimal(0),
        greenLight: new Decimal(0),
        cyanLight: new Decimal(0),
        magentaLight: new Decimal(0),
        yellowLight: new Decimal(0),
        bulbs: [
            LIGHT_COLOUR.WHITE,
            LIGHT_COLOUR.WHITE,
            LIGHT_COLOUR.WHITE,
            LIGHT_COLOUR.WHITE,
            LIGHT_COLOUR.WHITE,
            LIGHT_COLOUR.WHITE
        ]
    }},
    color: "#d65fdd",
    branches: [['c'],['l']],
    requires() {
        let req = new Decimal("8e2000")
        return req
    }, // Can be a function that takes requirement increases into account
    resource: "light strings", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base:1e20,
    canBuyMax() {
        return hasUpgrade('li',33)
    },
    exponent: 1.1, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    autoPrestige() {
        return hasUpgrade('li',17)
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    resetsNothing() { return hasUpgrade('li',37)},
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let bulbsLoadout = [...player.li.bulbs]

            let keep = []

            if (hasMilestone('toy', 2)) {
                keep.push("upgrades")
            }

            layerDataReset("li", keep)

            if (hasMilestone('e',0)) player.li.bulbs = [...bulbsLoadout]
        }
    },
    effect() {
        eff = player.li.points.pow(1.5)
        eff = eff.times(layers.li.redEffect())
        
        if (hasResearch(31)) eff = eff.times(researchEffect(31))
        if (hasUpgrade('r',31)) eff = eff.pow(tmp.r.effect)
        return eff
    },
    effectDescription() {
        return "which are producing " + format(layers.li.bulbGain(LIGHT_COLOUR.WHITE)) + " white light per second"
    },
    update(diff) {
        player.li.whiteLight = player.li.whiteLight.add(layers.li.bulbGain(LIGHT_COLOUR.WHITE).times(diff))
        player.li.redLight = player.li.redLight.add(layers.li.bulbGain(LIGHT_COLOUR.RED).times(diff))
        player.li.greenLight = player.li.greenLight.add(layers.li.bulbGain(LIGHT_COLOUR.GREEN).times(diff))
        player.li.blueLight = player.li.blueLight.add(layers.li.bulbGain(LIGHT_COLOUR.BLUE).times(diff))
        player.li.yellowLight = player.li.yellowLight.add(layers.li.bulbGain(LIGHT_COLOUR.YELLOW).times(diff))
        player.li.cyanLight = player.li.cyanLight.add(layers.li.bulbGain(LIGHT_COLOUR.CYAN).times(diff))
        player.li.magentaLight = player.li.magentaLight.add(layers.li.bulbGain(LIGHT_COLOUR.MAGENTA).times(diff))
    },
    redEffect() {
        if(hasUpgrade('w',12)) return player.li.redLight.add(1).log(2).pow(2).add(1)
        return player.li.redLight.add(1).log(3).pow(1.5).add(1)
    },
    greenEffect() {
        return player.li.greenLight.add(1).pow(10)
    },
    blueEffect() {
        let x = player.li.blueLight.add(1).log(10)
        let delay = 50
        let cap = new Decimal(0.1)
        if (hasMilestone('sled',3)) cap = new Decimal(0.12)
        if (hasUpgrade('w',43)) delay = 25
        return new Decimal(cap).times(x.div(x.add(delay)))
    },
    cyanEffect() {

    },
    magentaEffect() {

    },
    yellowEffect() {

    },
    bulbGain(colour) {
        gain = new Decimal(0)

        if (colour == LIGHT_COLOUR.RED && player.li.bulbs.includes(LIGHT_COLOUR.RED)) {
            gain = gain.add(1)
            if (hasUpgrade('l',34)) gain = gain.times(upgradeEffect('l',34))
            if (hasUpgrade('li',23)) gain = gain.times(upgradeEffect('li',23))

            mag = Decimal.max(1,player.li.magentaLight.sqrt())
            gain = gain.times(mag)

            yel = Decimal.max(1,player.li.yellowLight.sqrt())
            gain = gain.times(yel)
        }

        if (colour == LIGHT_COLOUR.GREEN && player.li.bulbs.includes(LIGHT_COLOUR.GREEN)) {
            gain = gain.add(1)
            if (hasUpgrade('l',34)) gain = gain.times(upgradeEffect('l',34))
            if (hasUpgrade('li',23)) gain = gain.times(upgradeEffect('li',23))

            yel = Decimal.max(1,player.li.yellowLight.sqrt())
            gain = gain.times(yel)

            cya = Decimal.max(1,player.li.cyanLight.sqrt())
            gain = gain.times(cya)
        }

        if (colour == LIGHT_COLOUR.BLUE && player.li.bulbs.includes(LIGHT_COLOUR.BLUE)) {
            gain = gain.add(1)
            if (hasUpgrade('l',34)) gain = gain.times(upgradeEffect('l',34))
            if (hasUpgrade('li',23)) gain = gain.times(upgradeEffect('li',23))

            mag = Decimal.max(1,player.li.magentaLight.sqrt())
            gain = gain.times(mag)

            cya = Decimal.max(1,player.li.cyanLight.sqrt())
            gain = gain.times(cya)
        }

        if (colour == LIGHT_COLOUR.YELLOW && player.li.bulbs.includes(LIGHT_COLOUR.YELLOW)) {
            gain = gain.add(1)
            if (hasUpgrade('w',61)) gain = gain.times(3)
            if(hasUpgrade('w',31)) gain = gain.times(upgradeEffect('w',31))
            
        }

        if (colour == LIGHT_COLOUR.CYAN && player.li.bulbs.includes(LIGHT_COLOUR.CYAN)) {
            gain = gain.add(1)
            if(hasUpgrade('li',37)) gain = gain.times(upgradeEffect('li',37))
        }

        if (colour == LIGHT_COLOUR.MAGENTA && player.li.bulbs.includes(LIGHT_COLOUR.MAGENTA)) {
            gain = gain.add(1)
            if (hasUpgrade('w',61)) gain = gain.times(3)
            if(hasUpgrade('w',34)) gain = gain.times(upgradeEffect('w',34))
        }

        if(hasMilestone('cu',6)) gain = gain.times(10)
        if(hasUpgrade('toy',13)) gain = gain.times(upgradeEffect('toy',13))
        if(hasUpgrade('toy',31)) gain = gain.times(upgradeEffect('toy',31))
        gain = gain.times(layers.toy.electronicToyEffect())
        
        if (hasResearch(31)) gain = gain.times(researchEffect(31))

        
        if (hasUpgrade('r',22) && colour == LIGHT_COLOUR.RED && player.li.bulbs.includes(LIGHT_COLOUR.RED)) gain = gain.pow(tmp.r.effect)

        switch (colour) {
            case LIGHT_COLOUR.WHITE: return tmp.li.effect
            case LIGHT_COLOUR.RED: return gain
            case LIGHT_COLOUR.GREEN: return gain
            case LIGHT_COLOUR.BLUE: return gain
            case LIGHT_COLOUR.YELLOW: return gain
            case LIGHT_COLOUR.CYAN: return gain
            case LIGHT_COLOUR.MAGENTA: return gain
        }
        return new Decimal(0)
    },
    colourCycle(colour, bulb) {
        // which colours the player has unlocked (all true for testing)
        let redUnlocked = hasUpgrade('li',11)
        let greenUnlocked = hasUpgrade('li',21)
        let blueUnlocked = hasUpgrade('li',31)
        let yellowUnlocked = hasUpgrade('w',21)
        let cyanUnlocked = hasUpgrade('w',71)
        let magentaUnlocked = hasUpgrade('w',22)

        // the cycle order, each paired with its unlock flag
        let order = [
            [LIGHT_COLOUR.WHITE, true],
            [LIGHT_COLOUR.RED, redUnlocked],
            [LIGHT_COLOUR.GREEN, greenUnlocked],
            [LIGHT_COLOUR.BLUE, blueUnlocked],
            [LIGHT_COLOUR.YELLOW, yellowUnlocked],
            [LIGHT_COLOUR.CYAN, cyanUnlocked],
            [LIGHT_COLOUR.MAGENTA, magentaUnlocked],
        ]

        let bulbs = [...player.li.bulbs]
        let start = order.findIndex(entry => entry[0] === colour)

        for (let step = 1; step <= order.length; step++) {
            let entry = order[(start + step) % order.length]
            let next = entry[0]
            if (!entry[1]) continue
            if (next !== LIGHT_COLOUR.WHITE) {
                let usedElsewhere = bulbs.some((c, i) => i !== bulb && c === next)
                if (usedElsewhere) continue
            }
            bulbs[bulb] = next
            player.li.bulbs = bulbs
            return
        }
    },
    tabFormat: [
        ["infobox","lore"],
        "main-display",
		"prestige-button",
        "blank", 
        ["display-text", function() {
            return `
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; text-align: center;">
                <div style="grid-column: 1 / 4;">
                    <div style="color: ${LIGHT_COLOUR_HEX[LIGHT_COLOUR.WHITE]};">White Light</div>
                    <div style="color: ${LIGHT_COLOUR_HEX[LIGHT_COLOUR.WHITE]}; font-size: 20px;">
                        ${format(player.li.whiteLight)}
                    </div>
                </div>

                ${hasUpgrade('li',11) ? `
                    <div>
                        <div style="color: white;">Red Light</div>
                        <div style="color: ${LIGHT_COLOUR_HEX[LIGHT_COLOUR.RED]}; font-size: 20px;">
                            ${format(player.li.redLight)}
                        </div>
                        <div>${format(layers.li.redEffect())}x white light gain</div>
                    </div>
                ` : ''}

                ${hasUpgrade('li',21) ? `
                    <div>
                        <div style="color: white;">Green Light</div>
                        <div style="color: ${LIGHT_COLOUR_HEX[LIGHT_COLOUR.GREEN]}; font-size: 20px;">
                            ${format(player.li.greenLight)}
                        </div>
                        <div>/${format(layers.li.greenEffect())} orb ornament cost</div>
                    </div>
                ` : ''}

                ${hasUpgrade('li',31) ? `
                    <div>
                        <div style="color: white;">Blue Light</div>
                        <div style="color: ${LIGHT_COLOUR_HEX[LIGHT_COLOUR.BLUE]}; font-size: 20px;">
                            ${format(player.li.blueLight)}
                        </div>
                        <div>+${format(layers.li.blueEffect())} snowstorm exponent</div>
                    </div>
                ` : ''}

                ${hasUpgrade('w',21) ? `
                    <div>
                        <div style="color: white;">Yellow Light</div>
                        <div style="color: ${LIGHT_COLOUR_HEX[LIGHT_COLOUR.YELLOW]}; font-size: 20px;">
                            ${format(player.li.yellowLight)}
                        </div>
                        <div>x${format(player.li.yellowLight.sqrt())} red and green light</div>
                    </div>
                ` : ''}

                ${hasUpgrade('w',71) ? `
                    <div>
                        <div style="color: white;">Cyan Light</div>
                        <div style="color: ${LIGHT_COLOUR_HEX[LIGHT_COLOUR.CYAN]}; font-size: 20px;">
                            ${format(player.li.cyanLight)}
                        </div>
                        <div>x${format(player.li.cyanLight.sqrt())} green and blue light</div>
                    </div>
                ` : ''}

                ${hasUpgrade('w',22) ? `
                    <div>
                        <div style="color: white;">Magenta Light</div>
                        <div style="color: ${LIGHT_COLOUR_HEX[LIGHT_COLOUR.MAGENTA]}; font-size: 20px;">
                            ${format(player.li.magentaLight)}
                        </div>
                        <div>x${format(player.li.magentaLight.sqrt())} red and blue light</div>
                    </div>
                ` : ''}
            </div>
            `
        }],
        "blank", 
        ["row", 
            [
                ["clickable", 11],
                ["clickable", 12], 
                ["clickable", 13],
                ["clickable", 14], 
                ["clickable", 15], 
                ["clickable", 16],
            ]
        ],
        "blank", 
        "upgrades",
        "blank", 
        "blank", 
        "blank", 
        "blank", ],
    row: 3, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "i", description: "I: Reset for light strings", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return player.st.unlocked},
    infoboxes: {
        lore: {
            title: "Lit Up With Joy",
            body() {
                return "You've filled all the stockings you can for now. The next item on your list for decorating is the Christmas lights. You have an old string of lights from when you were a child that seems to still work, if only barely. They emit a soft, comforting glow. That warmth makes you smile. You're glad you don't have to spend Christmas alone this year. Perhaps you can dig through some of the mess down here and swap some bulbs around? More colour is always a good thing, and it would mean more numbers going up.";
            },
        },
    },
    clickables: {
        11: {
            title() { 
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "White Bulb"
                    case LIGHT_COLOUR.RED: return "Red Bulb"
                    case LIGHT_COLOUR.GREEN: return "Green Bulb"
                    case LIGHT_COLOUR.BLUE: return "Blue Bulb"
                    case LIGHT_COLOUR.YELLOW: return "Yellow Bulb"
                    case LIGHT_COLOUR.CYAN: return "Cyan Bulb"
                    case LIGHT_COLOUR.MAGENTA: return "Magenta Bulb"
                    default: return "Please Report This Bulbg"
                }
            },
            display() {
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "Not currently producing any special light."
                    case LIGHT_COLOUR.HIDDEN: return "Please Report This Bulbg"
                    default: return "Producing " + format(layers.li.bulbGain(player.li.bulbs[this.id-11])) + " " + player.li.bulbs[this.id-11] + " light per second."
                }
            },
            canClick() { return true },
            onClick() {
                layers.li.colourCycle(player.li.bulbs[this.id-11], this.id-11)
            },
            style() {
                return {
                    width: "120px",
                    height: "120px",
                    fontSize: "10px",
                    backgroundColor: LIGHT_COLOUR_HEX[player.li.bulbs[this.id-11]],
                }
            },
            unlocked() {
                return player.li.unlocked
            }
        },
        12: {
            title() { 
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "White Bulb"
                    case LIGHT_COLOUR.RED: return "Red Bulb"
                    case LIGHT_COLOUR.GREEN: return "Green Bulb"
                    case LIGHT_COLOUR.BLUE: return "Blue Bulb"
                    case LIGHT_COLOUR.YELLOW: return "Yellow Bulb"
                    case LIGHT_COLOUR.CYAN: return "Cyan Bulb"
                    case LIGHT_COLOUR.MAGENTA: return "Magenta Bulb"
                    default: return "Please Report This Bulbg"
                }
            },
            display() {
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "Not currently producing any special light."
                    case LIGHT_COLOUR.HIDDEN: return "Please Report This Bulbg"
                    default: return "Producing " + format(layers.li.bulbGain(player.li.bulbs[this.id-11])) + " " + player.li.bulbs[this.id-11] + " light per second."
                }
            },
            canClick() { return true },
            onClick() {
                layers.li.colourCycle(player.li.bulbs[this.id-11], this.id-11)
            },
            style() {
                return {
                    width: "120px",
                    height: "120px",
                    fontSize: "10px",
                    marginLeft: "20px",
                    backgroundColor: LIGHT_COLOUR_HEX[player.li.bulbs[this.id-11]],
                }
            },
            unlocked() {
                return hasUpgrade('li',32)
            },
            branches: [11],
        },
        13: {
            title() { 
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "White Bulb"
                    case LIGHT_COLOUR.RED: return "Red Bulb"
                    case LIGHT_COLOUR.GREEN: return "Green Bulb"
                    case LIGHT_COLOUR.BLUE: return "Blue Bulb"
                    case LIGHT_COLOUR.YELLOW: return "Yellow Bulb"
                    case LIGHT_COLOUR.CYAN: return "Cyan Bulb"
                    case LIGHT_COLOUR.MAGENTA: return "Magenta Bulb"
                    default: return "Please Report This Bulbg"
                }
            },
            display() {
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "Not currently producing any special light."
                    case LIGHT_COLOUR.HIDDEN: return "Please Report This Bulbg"
                    default: return "Producing " + format(layers.li.bulbGain(player.li.bulbs[this.id-11])) + " " + player.li.bulbs[this.id-11] + " light per second."
                }
            },
            canClick() { return true },
            onClick() {
                layers.li.colourCycle(player.li.bulbs[this.id-11], this.id-11)
            },
            style() {
                return {
                    width: "120px",
                    height: "120px",
                    fontSize: "10px",
                    marginLeft: "20px",
                    backgroundColor: LIGHT_COLOUR_HEX[player.li.bulbs[this.id-11]],
                }
            },
            unlocked() {
                return hasUpgrade('li',24)
            },
            branches: [12],
        },
        14: {
            title() { 
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "White Bulb"
                    case LIGHT_COLOUR.RED: return "Red Bulb"
                    case LIGHT_COLOUR.GREEN: return "Green Bulb"
                    case LIGHT_COLOUR.BLUE: return "Blue Bulb"
                    case LIGHT_COLOUR.YELLOW: return "Yellow Bulb"
                    case LIGHT_COLOUR.CYAN: return "Cyan Bulb"
                    case LIGHT_COLOUR.MAGENTA: return "Magenta Bulb"
                    default: return "Please Report This Bulbg"
                }
            },
            display() {
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "Not currently producing any special light."
                    case LIGHT_COLOUR.HIDDEN: return "Please Report This Bulbg"
                    default: return "Producing " + format(layers.li.bulbGain(player.li.bulbs[this.id-11])) + " " + player.li.bulbs[this.id-11] + " light per second."
                }
            },
            canClick() { return true },
            onClick() {
                layers.li.colourCycle(player.li.bulbs[this.id-11], this.id-11)
            },
            style() {
                return {
                    width: "120px",
                    height: "120px",
                    fontSize: "10px",
                    marginLeft: "20px",
                    backgroundColor: LIGHT_COLOUR_HEX[player.li.bulbs[this.id-11]],
                }
            },
            unlocked() {
                return hasUpgrade('w',71)
            },
            branches: [13],
        },
        15: {
            title() { 
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "White Bulb"
                    case LIGHT_COLOUR.RED: return "Red Bulb"
                    case LIGHT_COLOUR.GREEN: return "Green Bulb"
                    case LIGHT_COLOUR.BLUE: return "Blue Bulb"
                    case LIGHT_COLOUR.YELLOW: return "Yellow Bulb"
                    case LIGHT_COLOUR.CYAN: return "Cyan Bulb"
                    case LIGHT_COLOUR.MAGENTA: return "Magenta Bulb"
                    default: return "Please Report This Bulbg"
                }
            },
            display() {
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "Not currently producing any special light."
                    case LIGHT_COLOUR.HIDDEN: return "Please Report This Bulbg"
                    default: return "Producing " + format(layers.li.bulbGain(player.li.bulbs[this.id-11])) + " " + player.li.bulbs[this.id-11] + " light per second."
                }
            },
            canClick() { return true },
            onClick() {
                layers.li.colourCycle(player.li.bulbs[this.id-11], this.id-11)
            },
            style() {
                return {
                    width: "120px",
                    height: "120px",
                    fontSize: "10px",
                    marginLeft: "20px",
                    backgroundColor: LIGHT_COLOUR_HEX[player.li.bulbs[this.id-11]],
                }
            },
            unlocked() {
                return hasUpgrade('w',71)
            },
            branches: [14],
        },
        16: {
            title() { 
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "White Bulb"
                    case LIGHT_COLOUR.RED: return "Red Bulb"
                    case LIGHT_COLOUR.GREEN: return "Green Bulb"
                    case LIGHT_COLOUR.BLUE: return "Blue Bulb"
                    case LIGHT_COLOUR.YELLOW: return "Yellow Bulb"
                    case LIGHT_COLOUR.CYAN: return "Cyan Bulb"
                    case LIGHT_COLOUR.MAGENTA: return "Magenta Bulb"
                    default: return "Please Report This Bulbg"
                }
            },
            display() {
                switch (player.li.bulbs[this.id-11]) {
                    case LIGHT_COLOUR.WHITE: return "Not currently producing any special light."
                    case LIGHT_COLOUR.HIDDEN: return "Please Report This Bulbg"
                    default: return "Producing " + format(layers.li.bulbGain(player.li.bulbs[this.id-11])) + " " + player.li.bulbs[this.id-11] + " light per second."
                }
            },
            canClick() { return true },
            onClick() {
                layers.li.colourCycle(player.li.bulbs[this.id-11], this.id-11)
            },
            style() {
                return {
                    width: "120px",
                    height: "120px",
                    fontSize: "10px",
                    marginLeft: "20px",
                    backgroundColor: LIGHT_COLOUR_HEX[player.li.bulbs[this.id-11]],
                }
            },
            unlocked() {
                return hasUpgrade('w',71)
            },
            branches: [15],
        },
    },
    upgrades: {
        11: {
            title: "A Box Of Red Bulbs.",
            description: "Unlocks red light, which boosts white light gain.",
            cost() {
                return new Decimal(10)
            },
            currencyDisplayName: "white light",
            currencyInternalName: "whiteLight",
            currencyLocation() { return player.li },
        },
        21: {
            title: "A Box Of Green Bulbs.",
            description: "Unlocks green light, which reduce the orb ornament cost.",
            cost() {
                return new Decimal(100)
            },
            currencyDisplayName: "white light",
            currencyInternalName: "whiteLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',11)
            },
        },
        31: {
            title: "A Box Of Blue Bulbs.",
            description: "Unlocks blue light, which boosts the snowstorm exponent.",
            cost() {
                return new Decimal(1000)
            },
            currencyDisplayName: "white light",
            currencyInternalName: "whiteLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',11)
            },
        },
        12: {
            title: "Spend more time by the fire.",
            description: "The spark bonus to pinecone gain uses a better formula.",
            cost() {
                return new Decimal(10)
            },
            currencyDisplayName: "red light",
            currencyInternalName: "redLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',11)
            },
        },
        22: {
            title: "Twinkle and glow.",
            description: "White light boosts spark gain.",
            effect() {
               return player.li.whiteLight.add(player.li.whiteLight.add(1).log(10).pow(10)).pow(2).add(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            cost() {
                return new Decimal(25)
            },
            currencyDisplayName: "red light",
            currencyInternalName: "redLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',11)
            },
        },
        32: {
            title: "Two is better than one.",
            description: "Unlock a new bulb, which lets you produce a second colour.",
            cost() {
                return new Decimal(50)
            },
            currencyDisplayName: "red light",
            currencyInternalName: "redLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',11)
            },
        },
        13: {
            title: "Catching the sunlight.",
            description: "White light gives extra ornaments.",
            effect() {
                return player.li.whiteLight.add(1).pow(3).log(10)
            },
            effectDisplay() { return "+" + format(upgradeEffect(this.layer, this.id)) },
            cost() {
                return new Decimal(10)
            },
            currencyDisplayName: "green light",
            currencyInternalName: "greenLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',21)
            },
        },
        23: {
            title: "Prismatic.",
            description: "White light boosts red, green and blue light gain.",
            effect() {
                return player.li.whiteLight.add(1).log(10)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            cost() {
                return new Decimal(100)
            },
            currencyDisplayName: "green light",
            currencyInternalName: "greenLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',21)
            },
        },
        33: {
            title: "Find your ladder in the garage.",
            description: "You can buy max light strings.",
            cost() {
                return new Decimal(1000)
            },
            currencyDisplayName: "green light",
            currencyInternalName: "greenLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',21)
            },
        },
        14: {
            title: "Wrap a tree outside.",
            description: "The snowdrift start multiplies snowflake gain.",
            cost() {
                return new Decimal(50)
            },
            effect() {
                snowdrift = player.s.snowdrift
                if (hasUpgrade('s',22)) snowdrift = snowdrift.add(upgradeEffect('s',22))
                if (hasUpgrade('s',21)) snowdrift = snowdrift.times(upgradeEffect('s',21))
                snowdrift = snowdrift.times(buyableEffect('o',33))
                return snowdrift
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            currencyDisplayName: "blue light",
            currencyInternalName: "blueLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',31)
            },
        },
        24: {
            title: "Soft carpets.",
            description: "Unlock the third bulb, which lets you produce a third type of light.",
            cost() {
                return new Decimal(500)
            },
            currencyDisplayName: "blue light",
            currencyInternalName: "blueLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',31)
            },
        },
        34: {
            title: "Catching the sunlight.",
            description: "White light boosts snowstorm start.",
            effect() {
                return player.li.whiteLight.add(1)
            },
            effectDisplay() { return "+" + format(upgradeEffect(this.layer, this.id)) },
            cost() {
                return new Decimal(2500)
            },
            currencyDisplayName: "blue light",
            currencyInternalName: "blueLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('li',31)
            },
        },
        15: {
            title: "Festive glow.",
            description: "Red light boosts Christmas magic gain.",
            effect() {
                return player.li.redLight.add(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x"},
            cost() {
                return new Decimal(25)
            },
            currencyDisplayName: "yellow light",
            currencyInternalName: "yellowLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('w',21)
            },
        },
        25: {
            title: "Crackle and pop.",
            description: "Yellow light boosts spark gain.",
            cost() {
                return new Decimal(50)
            },
            effect() {
                return player.li.yellowLight.add(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            currencyDisplayName: "yellow light",
            currencyInternalName: "yellowLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('w',21)
            },
        },
        35: {
            title: "Online delivery.",
            description: "Automatically gain ornament boxes.",
            cost() {
                return new Decimal(5000)
            },
            currencyDisplayName: "yellow light",
            currencyInternalName: "yellowLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('w',21)
            },
        },
        16: {
            title: "Icy magic.",
            description: "Blue light multiplies snowflake gain.",
            cost() {
                return new Decimal(25)
            },
            effect() {
                return player.li.blueLight.add(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            currencyDisplayName: "magenta light",
            currencyInternalName: "magentaLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('w',22)
            },
        },
        26: {
            title: "My partner's favourite lights.",
            description: "Magenta light multiplies the sapling effect.",
            cost() {
                return new Decimal(125)
            },
            effect() {
                if (hasUpgrade('mv',13)) return player.li.magentaLight.add(1).pow(upgradeEffect('mv',13))
                return player.li.magentaLight.add(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            currencyDisplayName: "magenta light",
            currencyInternalName: "magentaLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('w',22)
            },
        },
        36: {
            title: "Christmas Wishlist App.",
            description: "Automatically gain stockings.",
            cost() {
                return new Decimal(2500)
            },
            currencyDisplayName: "magenta light",
            currencyInternalName: "magentaLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('w',22)
            },
        },
        17: {
            title: "All lit up.",
            description: "Green light boosts cash gain, and automatically reset for light strings.",
            cost() {
                return new Decimal(10)
            },
            effect() {
                return player.li.greenLight.add(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            currencyDisplayName: "cyan light",
            currencyInternalName: "cyanLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('w',71)
            },
        },
        27: {
            title: "Nearly ready.",
            description: "Cyan light boosts Christmas cheer, and gain 10% of wreath gain per second.",
            cost() {
                return new Decimal(25)
            },
            effect() {
                eff = player.li.cyanLight.add(1)
                if (hasUpgrade('n',24)) eff = eff.pow(upgradeEffect('n',24))
                return eff
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            currencyDisplayName: "cyan light",
            currencyInternalName: "cyanLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('w',71)
            },
        },
        37: {
            title: "Decorating complete.",
            description: "Boost cyan light based on wreaths, and Christmas decorations reset nothing.",
            effect() {
                return player.w.points.add(1).log(2).add(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            cost() {
                return new Decimal(50)
            },
            currencyDisplayName: "cyan light",
            currencyInternalName: "cyanLight",
            currencyLocation() { return player.li },
            unlocked() {
                return hasUpgrade('w',71)
            },
        },
    }
})

addLayer("w", {
    name: "wreaths", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "W", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 3, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        doorHangersSpent: new Decimal(0),
        costWreath: [1,5,100,1000],
        costYellow: [50,150,2500,12500],
        costMagenta:[50,100,10000,30000],
    }},
    color: "#11530b",
    branches: [['l']],
    requires: new Decimal("1e3350"), // Can be a function that takes requirement increases into account
	roundUpCost: true,
    resource: "wreaths", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: 1e750,
    exponent: 0.001, // Prestige currency exponent
    resetsNothing() { return hasUpgrade('li',37)},
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        if (hasUpgrade('r',21)) exp = exp.times(tmp.r.effect)
        return exp
    },
    doorHangers() {
        dh = new Decimal(0)
        if (getBuyableAmount('y',41).gte(1)) dh = dh.add(1)
        if (hasUpgrade('l',35)) dh = dh.add(1)
            
        dh = dh.add(getBuyableAmount('w',11)).add(getBuyableAmount('w',12)).add(getBuyableAmount('w',13))

        return dh
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasMilestone('toy', 1)) {
                keep.push("upgrades")
                keep.push("buyables")
                keep.push("doorHangersSpent")
            }

            layerDataReset("w", keep)
        }
    },
    canSpendDoorHangers() {
        return layers.w.doorHangers().sub(player.w.doorHangersSpent).gte(1)
    },
    passiveGeneration() { 
        return hasUpgrade('li',27) ? 0.1 : 0 
    },
    row: 3, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "w", description: "W: Reset for wreaths", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    tabFormat: [
        ["infobox","lore"],
        "main-display",
        "blank",
        "prestige-button",
        "blank",
        ["display-text", function() { return "You need door hangers to hang wreaths on the doors in you home." }],
        ["display-text", function() { return "You can only choose one of the Upstairs or Downstairs to hang wreaths in first." }],
        ["display-text", function() { return "Both will be decorated before the end of the day." }],
        ["display-text", function() { return "Decorating the boiler room door requires all other doors to be decorated." }],
        "buyables",
        "blank",
        ["display-text", function() { return 'You have ' + formatWhole(layers.w.doorHangers().sub(player.w.doorHangersSpent)) + " door hangers to hang wreaths with." }],
        "blank",
        "upgrades",
    ],
    infoboxes: {
        lore: {
            title: "A Welcoming Sight On Every Door",
            body() {
                return "You're really getting into the Christmas spirit now! Your home is almost fully decorated, and there's only one thing left to do. Hang up wreaths on all the doors in the house. It's an old family tradition, and you're not about to stop now. Unfortunately, you only have one wreath in the house, from last year's Christmas when you moved into this new house. Time to get some more!";
            },
        },
    },
    layerShown(){return player.li.unlocked},
    upgrades: {
        11: {
            title: "Front Door",
            cost: new Decimal(0),
            fullDisplay() {
                return "<b>Front Door</b><br><br>Automatically buy ornaments (icicle -> orb -> pinecone) You can no longer respec or sell them."
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers()
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        12: {
            title: "Mudroom Door",
            cost: new Decimal(0),
            branches: [[11]],
            fullDisplay() {
                return "<b>Mudroom Door</b><br><br>Improve the red light formula for boosting white light gain."
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 11)
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        21: {
            title: "Downstairs Door",
            cost: new Decimal(0),
            branches: [[12]],
            fullDisplay() {
                return "<b>Downstairs Door</b><br><br>Unlock Yellow Light, which boosts red and green light gain.<br><br>"
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 12) && (hasUpgrade(this.layer, 61) || !hasUpgrade(this.layer, 22))
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        22: {
            title: "Upstairs Door",
            cost: new Decimal(0),
            branches: [[12]],
            fullDisplay() {
                return "<b>Upstairs Door</b><br><br>Unlock Magenta Light, which boosts red and blue light gain.<br><br>"
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 12) && (hasUpgrade(this.layer, 61) || !hasUpgrade(this.layer, 21))
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        31: {
            title: "Living Room Door",
            cost: new Decimal(0),
            branches: [[32]],
            fullDisplay() {
                return "<b>Living Room Door</b><br><br>Multiply yellow light gain based on total ornaments.<br><br>Currently: " + formatWhole(upgradeEffect(this.layer, this.id)) +"x"
            },
            effect() {
                return tmp.o.effect.add(1)
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 32)
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        32: {
            title: "Dining Room Door",
            cost: new Decimal(0),
            branches: [[21]],
            fullDisplay() {
                return "<b>Dining Room Door</b><br><br>Raise christmas cheer gain by ^" + format(upgradeEffect(this.layer, this.id), precision = 3)
            },
            effect() {
                if (hasUpgrade('mv',21)) return new Decimal(1.005).times(upgradeEffect('mv',21))
                return new Decimal(1.005)
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 21)
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        33: {
            title: "Bathroom Door",
            cost: new Decimal(0),
            branches: [[22]],
            fullDisplay() {
                return "<b>Bathroom Door</b><br><br>Raise Christmas cheer based on the blue light boost.<br><br>Currently: ^" + format(upgradeEffect(this.layer, this.id), precision = 3)
            },
            effect() {
                return layers.li.blueEffect().div(10).add(1)
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 22)
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        34: {
            title: "Guest Room Door",
            cost: new Decimal(0),
            branches: [[33]],
            fullDisplay() {
                return "<b>Guest Room Door</b><br><br>Magenta light is multiplied by the cash exponent.<br><br>Currently: " + format(upgradeEffect(this.layer, this.id)) +"x"
            },
            effect() {
                return player.c.points.add(1).log(10).add(1)
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 33)
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        41: {
            title: "Powder Room Door",
            cost: new Decimal(0),
            branches: [[31]],
            fullDisplay() {
                return "<b>Powder Room Door</b><br><br>Square the effect of 'Pine needle ornaments'."
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 31)
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        42: {
            title: "Back Deck Door",
            cost: new Decimal(0),
            fullDisplay() {
                return "<b>Back Deck Door</b><br><br>Sneak out and fill a stocking for your partner. OPTIONAL COMPLETION."
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                let fire = getBuyableAmount('y',42).gte(1)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                    visibility: fire ? "" : "hidden", 
                    pointerEvents: fire ? "" : "none", 
                }
            },
            canAfford() {
                return getBuyableAmount('y',42).gte(1)
            },
        },
        43: {
            title: "Master Bedroom Door",
            cost: new Decimal(0),
            branches: [[34]],
            fullDisplay() {
                return "<b>Master Bedroom Door</b><br><br>The blue light boost scales faster."
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 34)
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        51: {
            title: "Kitchen Door",
            cost: new Decimal(0),
            branches: [[41]],
            fullDisplay() {
                return "<b>Kitchen Door</b><br><br>Cube the effect of 'Buy saplings from the nursery'.<br><br>"
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 41)
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        52: {
            title: "Office Door",
            cost: new Decimal(0),
            branches: [[43]],
            fullDisplay() {
                return "<b>Office Door</b><br><br>Raise the effect of 'Build snow fences' ^5.<br><br>Requires 1 door hanger"
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && hasUpgrade(this.layer, 43)
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        61: {
            title: "Basement Door",
            cost: new Decimal(0),
            branches: [[51],[52]],
            fullDisplay() {
                return "<b>Basement Door</b><br><br>Unlock the other floor of the house, and boost yellow and magenta light gain.<br><br>Currently: 3x"
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && (hasUpgrade(this.layer, 51) || hasUpgrade('w',52))
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
        71: {
            title: "Boiler Room Door",
            cost: new Decimal(0),
            branches: [[61]],
            fullDisplay() {
                return "<b>Boiler Room Door</b><br><br>Unlocks cyan light, which boosts green and blue light. Unlock 3 more bulbs."
            },
            style() {
                let owned = hasUpgrade(this.layer, this.id)
                let can = canAffordUpgrade(this.layer, this.id)
                return {
                    width: "100px", height: "170px", fontSize: "11px", margin: "6px",
                    borderRadius: "50px 50px 4px 4px",
                    border: "4px solid " + (owned ? "#f5d76e" : "#5c3a21"),
                    backgroundColor: owned ? "#8b5a2b" : (can ? "#6b4423" : "#3a2616"),
                    margin: "20px",

                    backgroundImage: owned ? "url('images/christmas-wreath-and-bell.svg')" : "",
                    backgroundSize: owned ? "65% 65%" : "",
                    backgroundPosition: owned ? "center" : "",
                    backgroundRepeat: owned ? "no-repeat" : "",
                }
            },
            canAfford() {
                return layers.w.canSpendDoorHangers() && (hasUpgrade(this.layer, 51) && hasUpgrade('w',52))
            },
            onPurchase() { 
                player.w.doorHangersSpent = player.w.doorHangersSpent.add(1) 
            },
        },
    },
    buyables: {
        11: {
            title: "Exchange some wreaths for a door hanger",
            cost(x) { return new Decimal(player.w.costWreath[Math.min(x.toNumber(), 3)]) },
            display() {
                let bought = getBuyableAmount('w', 11)
                if (bought.gte(4)) return "\nSold out.\n\n4/4 bought"
                return "\nCosts " + formatWhole(tmp.w.buyables[11].cost) + " wreaths.\n\n" + formatWhole(bought) + "/4 bought"
            },
            canAfford() {
                return getBuyableAmount('w', 11).lt(4) && player.w.points.gte(tmp.w.buyables[11].cost)
            },
            buy() {
                player.w.points = player.w.points.sub(tmp.w.buyables[11].cost)
                setBuyableAmount('w', 11, getBuyableAmount('w', 11).add(1))
            },
            style() {
                return {
                    width: "180px",
                    height: "120px",
                    fontSize: "10px",
                    margin: "10px",
                }
            },
        },
        12: {
            title: "Exchange yellow light for a door hanger",
            cost(x) { return new Decimal(player.w.costYellow[Math.min(x.toNumber(), 3)]) },
            display() {
                let bought = getBuyableAmount('w', 12)
                if (bought.gte(4)) return "\nSold out.\n\n4/4 bought"
                return "\nCosts " + formatWhole(tmp.w.buyables[12].cost) + " yellow light.\n\n" + formatWhole(bought) + "/4 bought"
            },
            canAfford() {
                return getBuyableAmount('w', 12).lt(4) && player.li.yellowLight.gte(tmp.w.buyables[12].cost)
            },
            buy() {
                player.li.yellowLight = player.li.yellowLight.sub(tmp.w.buyables[12].cost)
                setBuyableAmount('w', 12, getBuyableAmount('w', 12).add(1))
            },
            style() {
                return {
                    width: "180px",
                    height: "120px",
                    fontSize: "10px",
                    margin: "10px",
                }
            },
        },
        13: {
            title: "Exchange magenta light for a door hanger",
            cost(x) { return new Decimal(player.w.costMagenta[Math.min(x.toNumber(), 3)]) },
            display() {
                let bought = getBuyableAmount('w', 13)
                if (bought.gte(4)) return "\nSold out.\n\n4/4 bought"
                return "\nCosts " + formatWhole(tmp.w.buyables[13].cost) + " magenta light.\n\n" + formatWhole(bought) + "/4 bought"
            },
            canAfford() {
                return getBuyableAmount('w', 13).lt(4) && player.li.magentaLight.gte(tmp.w.buyables[13].cost)
            },
            buy() {
                player.li.magentaLight = player.li.magentaLight.sub(tmp.w.buyables[13].cost)
                setBuyableAmount('w', 13, getBuyableAmount('w', 13).add(1))
            },
            style() {
                return {
                    width: "180px",
                    height: "120px",
                    fontSize: "10px",
                    margin: "10px",
                }
            },
        },
    }
})

const CU_COST = [
    [1, 30, 100, 400, 2e3, 6e12],
    [10, 50, 2e17, 4e3, 1.25e8, 1e9],
    [150, 250, 3e11, 7.5e4, 7e5, 2e11],
    [1e5, 1.25e3, 3e4, 1e6, 4e7, 4e8],
    [4e5, 1e4, 1.5e5, 3e6, 2e9, 1e10],
    [7e7, 7e10, 7e6, 1e22, 2e15, 1.5e12],
    [2e14, 1e12, 3e10, 1e21, 1e16, 2e13],
    [5e17, 1e15, 5e12, 1e20, 1e19, 1e18],
    [1.3e41, 1e40, 3e38, 1e37, 1e35, 1e33],
]

const CU_TITLE = [
    ["Leave the house", "Head towards downtown", "Navigate winter driving", "Arrive at the mall", "Park your car", "Get a cookie"],
    ["Head towards the park", "Hop in the car", "Build a snowman", "Head inside", "Look for some good hot chocolate", "Wait in line"],
    ["See your neighbours' Christmas lights", "Trudge through the snow", "Roll a few sized snowballs", "Start by window shopping", "Get sidetracked", "Get some hot chocolate"],
    ["Pet a dog", "Enter the park", "Head towards the lights", "Look at some books", "See the latest console releases ", "Buy some trading cards for yourself"],
    ["Make snow angels", "See what the kids are doing", "Look at the lit up trees", "Add some books to your list", "Get directions to the right store", "Walk down some of the aisles"],
    ["Help build a snowfort", "Get in a snowball fight", "Peruse an ice sculpture", "Buy the perfect gift", "Get hopelessly lost", "Become shocked by how high prices are"],
    ["Head over to the pond", "Win a snowball fight", "Marvel at the giant light art", "Celebrate quietly", "Find a map of the mall", "Find a few trinkets for your friends"],
    ["Go ice skating", "Sit in Santa's sleigh", "Find the North Pole diorama", "Realize it's on sale", "Anxiously check the price tag", "Find something your partner would love"],
    ["Buy yourself something nice for once.", "Take the item to the counter", "Be proud of yourself", "Believe that you're doing a great job", "Wonder if you deserve it", "Find something you would love"],
]


const CU_TYPE = [
    ["base", "mul", "mul", "mul", "mul", "mul"],
    ["base", "mul", "flat", "mul", "mul", "mul"],
    ["base", "base", "flat", "mul", "mul", "mul"],
    ["base", "base", "flat", "mul", "mul", "mul"],
    ["base", "base", "base", "mul", "mul", "mul"],
    ["base", "base", "base", "mul", "mul", "mul"],
    ["base", "base", "base", "mul", "mul", "mul"],
    ["base", "base", "base", "mul", "mul", "mul"],
    ["mul", "mul", "mul", "mul", "mul", "mul"],
]

const CU_AMOUNT = [
    [1, 1.25, 1.9, 2, 2.1, 5],
    [2, 1.6, 2e16, 2.2, 2.7, 3],
    [3, 4, 6e10, 2.3, 2.3, 4],
    [50, 10, 2e3, 3, 2.4, 2.5],
    [250, 50, 100, 4, 5, 5.1],
    [750, 2e3, 500, 12.8, 6, 6.2],
    [4e4, 4e3, 1e3, 11.7, 7, 7.3],
    [1e6, 1e5, 2e3, 10.6, 9.5, 8.4],
    [20, 19, 18, 17, 16, 15],
]

const CU_REQ = [
    [[  ],   [11],   [12],   [13],   [14],   [26]],
    [[11],   [12],   [33],   [14],   [24],   [25]],
    [[21],   [31],   [43],   [24],   [34],   [26]],
    [[42],   [32],   [42],   [34],   [35],   [45]],
    [[52],   [42],   [43],   [44],   [54],   [55]],
    [[51],   [61],   [53],   [74],   [55],   [56]],
    [[72],   [62],   [63],   [84],   [65],   [66]],
    [[71],   [83],   [73],   [85],   [86],   [76]],
    [[92],   [93],   [94],   [95],   [96],   [86]],
]

const CU_REQ_MODE = "any"

function cuParentsMet(id) {
    let parents = CU_REQ[Math.floor(id / 10) - 1][(id % 10) - 1]
    if (parents.length == 0) return true
    if (CU_REQ_MODE == "all") return parents.every(p => hasUpgrade('cu', p))
    return parents.some(p => hasUpgrade('cu', p))
}

function cuBonus(type) {
    let total = new Decimal(1)
    for (let row = 1; row <= 9; row++) {
        for (let col = 1; col <= 6; col++) {
            if (CU_TYPE[row - 1][col - 1] === type && hasUpgrade('cu', row * 10 + col)) {
                total = total.times(CU_AMOUNT[row - 1][col - 1])
            }
        }
    }
    return total
}

function cuBonusAdd(type) {
    let total = new Decimal(0)
    for (let row = 1; row <= 9; row++) {
        for (let col = 1; col <= 6; col++) {
            if (CU_TYPE[row - 1][col - 1] === type && hasUpgrade('cu', row * 10 + col)) {
                total = total.add(CU_AMOUNT[row - 1][col - 1])
            }
        }
    }
    return total
}

function makeCuUpgrades() {
    let ups = {}
    for (let row = 1; row <= 9; row++) {
        for (let col = 1; col <= 6; col++) {
            let id = row * 10 + col
            let r = row - 1
            let c = col - 1
            ups[id] = {
                title: CU_TITLE[r][c],
                description: "\n",
                branches() { 
                    if (cuParentsMet(id) && (id < 90 || getBuyableAmount('y',43).gte(1)) ) return CU_REQ[r][c] 
                },
                cost() { return new Decimal(CU_COST[r][c]) },
                effect() { return new Decimal(CU_AMOUNT[r][c]) },
                unlocked() { return id < 90 || getBuyableAmount('y',43).gte(1) },
                effectDisplay() {
                    let type = CU_TYPE[r][c]
                    let amount = format(CU_AMOUNT[r][c])

                    if (type == "mul") return amount + "x curiosity/sec"
                    if (type == "base") return "+" + amount + " base curiosity/sec"
                    if (type == "flat") return "+" + amount + " curiosity/sec"

                    return ""
                },
                                style() {
                    let owned = hasUpgrade('cu', id)
                    let can = canAffordUpgrade('cu', id)
                    let yule = getBuyableAmount('y',43).gte(1)
                    let last = id >= 90
                    let parents = cuParentsMet(id) && (!last || yule)
                    return {
                        width: "110px", 
                        height: "110px", 
                        fontSize: "10px", 
                        margin: "6px",
                        visibility: parents ? "" : "hidden", 
                        pointerEvents: parents ? "" : "none", 
                    }
                },
            }
        }
    }
    return ups
}


addLayer("cu", {
    name: "curiosity", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "CU", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#3ae224",
    branches: [['o'],],
    requires: new Decimal("1.1e6800"), // Can be a function that takes requirement increases into account
	roundUpCost: true,
    resource: "curiosity", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: 2,
    exponent: 0.05, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    getResetGain() {
        mult = new Decimal(1)
        mult = mult.times(cuBonusAdd("base"))
        mult = mult.times(cuBonus("mul"))
        mult = mult.add(cuBonusAdd("flat"))
        if (hasUpgrade('l',41))  mult = mult.times(upgradeEffect('l',41))
        if (mult.lte(0) && !hasUpgrade('cu',11)) return new Decimal(1)
        return mult
    },
    prestigeButtonText() {
        if (!hasUpgrade('cu', 11) && player.cu.points.lte(0)) return "Put on your winter clothes and gain 1 curiosity. Requires 1.1e6800 Christmas cheer"

        let rate = hasUpgrade('cu', 11) ? layers.cu.getResetGain() : 0

        return format(rate) + " curiosity/sec<br><br>Automatically produced (no resets)"
    },
    effectDescription() {
        return "which you can use to explore your hometown"
    },
    resetsNothing() {
        return true
    },canReset() {
        return player.cu.points.lte(0) && tmp[this.layer].baseAmount.gte(tmp[this.layer].requires)
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
            //layerDataReset("cu", keep)
        }
        layerDataReset("cu")
    },
    passiveGeneration() { return hasUpgrade('cu',11) ? 1 : 0 },
    row: 4, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "u", description: "U: Reset for curiosity(only if you have none)", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    tabFormat: {
        "Hometown": {
            content: [
                ["infobox","lore"],
                "main-display",
                "blank",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return "Curiosity is a self-contained layer, giving bonuses upon quest completion." },
                        {}],
                "blank",
                "upgrades",
                "blank", 
                "blank", 
                "blank", 
                "blank", 
                "blank", 
            ]
        },
        "Quests": {
            content: [
                ["infobox","lore"],
                "main-display",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return 'Completing quests will unlock bonuses for the first 10 layers.'},
                        {}],
                "blank",
                "milestones",
                "blank", 
                "blank", 
                "blank", 
                "blank", 
                "blank", 
            ],
            unlocked() {
                return hasUpgrade('c',13)
            }
        }
    },
    infoboxes: {
        lore: {
            title: "Wholesome Hometown Fun",
            body() {
                return "The house is finally decorated! You walk through the house, and marvel at the ornaments, stockings, lights and wreaths. Everything is ready decoration-wise, which means it's time to have some fun! You decide to go out into the town today, and stop by the park and at the mall. You make a list of quests in mind you want to complete, and head downstairs to start getting ready. It's shaping up to be a great day! You wonder where else it will lead you...";
            },
        },
    },
    layerShown(){return player.w.unlocked},
    upgrades: makeCuUpgrades(),
    milestones: {
        1: {
            requirementDescription: "Pet a dog",
            done() {
                return hasUpgrade('cu',41)
            },
            effectDescription(){
                if (hasUpgrade('n',33)) return "Reward: 1e1500x Christmas cheer"
                return "Reward: 1000x Christmas cheer"
            },
        },
        4: {
            requirementDescription: "Get some hot chocolate",
            done() {
                return hasUpgrade('cu',36)
            },
            effectDescription(){
                return "Snowflake gain is raised by ^1.01."
            },
        },
        5: {
            requirementDescription: "Sit in Santa's sleigh",
            done() {
                return hasUpgrade('cu',82)
            },
            effectDescription(){
                if (hasUpgrade('mv',22)) return "Get " + formatWhole(upgradeEffect('mv',22)) + " bonus ornaments"
                return "Get 3 bonus ornaments."
            },
        },
        6: {
            requirementDescription: "Go ice skating",
            done() {
                return hasUpgrade('cu',81)
            },
            effectDescription(){
                return "Boost all 6 coloured light types by 10x."
            },
        },
        7: {
            requirementDescription: "Buy the perfect gift",
            done() {
                return hasUpgrade('cu',64)
            },
            effectDescription(){
                return "Reward: Total curiosity boosts Christmas magic gain. Currently:" + format(bonusCuriosity().add(1))
            },
        },
    },
})


const STATS = {
    NAME: 0,
    MULTGROWTH: 1,
    MULTCOST: 2,
    SPEED: 3,
    SPEEDGROWTH: 4,
    SPEEDCOST: 5,
    COLOUR: 6,
}

const LEVELS = [0,1,100,1e4,1e6,2e8,3e9,4e11,5e12,6e16,1e18,]

const CAROLERS = [
    ["Sally Soprano",   1.66, 3, 10, 2, 1.6,"#a81313"],
    ["Bart Baritone",   1.71, 3, 15, 3, 1.4,"#ebebeb"],
    ["Jeff Singer",     1.73, 3, 2,  2, 1.3,"#1342a8"],
    ["Maria Mezzo",     1.74, 3, 5,  1, 1.6,"#13a8a1"],
    ["Salvadore Bass",  1.68, 3, 15, 5, 1.3,"#d6c915"],
    ["Cassandra Alto",  1.75, 3, 10, 3, 1.5,"#ff00c8"],
    ["Brennan Tenor",   1.70, 3, 9,  2, 1.8,"#d6580f"],
    ["Tara Treble",     1.67, 3, 5,  5, 1.4,"#5a3cad"],
    ["Javier Harmony",  2.02, 5, 3,  2, 1.5,"#30e682"],
    ["Carol Bell",      1.66, 3, 10, 2, 1.6,"#91ff00"],
]

const CAROLS = [
    ["Joy to the World","The quintessential carol. Always part of the lineup. No extra effect.","#eeff00"],
    ["Deck the Halls", "Each caroler gets one free speed level per Caroling Level.","#00fff2"],
    ["Jingle Bells","x1.75 joy gain.","#ff0000"],
    ["O Christmas Tree", "Divide the cost of caroler multipliers based on their speed.","#00ff55"],
    ["Carol of the Bells", "Gain 4x joy if Carol Bell is in your caroling troupe.","#ffa600"],
    ["Here Comes Santa Claus", "Each caroler you have gives x1.2 multiplier.","#3539ff"],
    ["Dashing Through the Snow", "Double the speed of your carolers.","#ff0095"],
]

function generateDraft(type) {
    let owned = type == 1 ? player.j.carolers : player.j.songs
    let start = type == 1 ? 20 : 30
    let count = type == 1 ? CAROLERS.length : CAROLS.length
    let pool = []

    for (let i = 0; i < count; i++) {
        let id = start + i
        if (!owned.includes(id)) pool.push(id)
    }

    // Shuffle the available options
    for (let i = pool.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1))
        ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }

    player.j.offers = pool.slice(0, 3)
    player.j.draftType = type
}

const SCALAR_EXPONENT = new Decimal(1.5)

function buyCarolingBuyable(id) {
    while (true) {
        let cost = layers.j.buyables[id].cost(getBuyableAmount('j', id))

        if (!player.j.points.gte(cost)) break

        player.j.points = player.j.points.sub(cost)
        addBuyables('j', id, 1)

        if (!player.j.buyMax) break
    }
}


// ---- Hearth Flame 44 ("A New Song And Dance") support ----
const J_BASE_CAROLER_SLOTS = 5
const J_BASE_SONG_SLOTS = 5

function joyExpanded() {
    return getBuyableAmount('y', 44).gte(1) && hasMilestone('j', 10)
}

function joyCarolerSlots() {
    return player.j.carolers.length
}

function joyFreeSpeedLevels() {
    if (!player.j.songs.includes(31)) return new Decimal(0)
    let n = 0
    for (let i = 1; i < LEVELS.length; i++) {
        if (player.j.points.gte(LEVELS[i])) n++
    }
    return new Decimal(n)
}

// Pads the troupe up to the full roster and fills empty slots with whatever hasn't been drafted
function expandJoyRoster() {
    let fill = (arr, start, count, slots) => {
        while (arr.length < slots) arr.push(11)
        let remaining = []
        for (let i = 0; i < count; i++) {
            if (!arr.includes(start + i)) remaining.push(start + i)
        }
        for (let i = 0; i < arr.length && remaining.length > 0; i++) {
            if (arr[i] == 11) arr[i] = remaining.shift()
        }
    }
    fill(player.j.carolers, 20, CAROLERS.length, CAROLERS.length)
    fill(player.j.songs, 30, CAROLS.length, CAROLS.length)
}

// Multiplier (16-20) and Speed (26-30) buyables for caroler slots 6-10
function makeExtraJoyBuyables() {
    let b = {}
    for (let s = 5; s < 10; s++) {
        let multId = 11 + s
        let speedId = 21 + s
        b[multId] = {
            title: "Multiplier",
            cost(x) {
                if (player.j.carolers[s] === undefined || player.j.carolers[s] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[s] - 20]
                let cost = new Decimal(caroler[STATS.MULTCOST]).pow(x.pow(SCALAR_EXPONENT))
                if (player.j.songs.includes(33)) {
                    let speed = new Decimal(caroler[STATS.SPEED]).add(
                        new Decimal(caroler[STATS.SPEEDGROWTH]).times(getBuyableAmount('j', speedId))
                    )
                    cost = cost.div(speed)
                }
                return cost
            },
            display() {
                if (player.j.carolers[s] === undefined || player.j.carolers[s] == 11) return "No caroler equipped"
                let x = getBuyableAmount('j', multId)
                let caroler = CAROLERS[player.j.carolers[s] - 20]
                return `Multiplier: x${format(new Decimal(caroler[STATS.MULTGROWTH]).pow(x))}<br>Level: ${formatWhole(x)}<br>Cost: ${format(tmp.j.buyables[multId].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[s] === undefined || player.j.carolers[s] == 11) return false
                return player.j.points.gte(tmp.j.buyables[multId].cost)
            },
            buy() { buyCarolingBuyable(multId) },
            unlocked() { return player.j.carolers.length > s },
            style() { return { width: "120px", height: "75px" } },
        }
        b[speedId] = {
            title: "Speed",
            cost(x) {
                if (player.j.carolers[s] === undefined || player.j.carolers[s] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[s] - 20]
                return new Decimal(caroler[STATS.SPEEDCOST]).pow(x.pow(SCALAR_EXPONENT))
            },
            display() {
                if (player.j.carolers[s] === undefined || player.j.carolers[s] == 11) return "No caroler equipped"
                let x = getBuyableAmount('j', speedId)
                let caroler = CAROLERS[player.j.carolers[s] - 20]
                let free = joyFreeSpeedLevels()
                let speedLevel = x.add(free)
                return `Speed: ${format(new Decimal(caroler[STATS.SPEED]).add(new Decimal(caroler[STATS.SPEEDGROWTH]).times(speedLevel)))}<br>Level: ${formatWhole(x)} (+${formatWhole(free)} free)<br>Cost: ${format(tmp.j.buyables[speedId].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[s] === undefined || player.j.carolers[s] == 11) return false
                return player.j.points.gte(tmp.j.buyables[speedId].cost)
            },
            buy() { buyCarolingBuyable(speedId) },
            unlocked() { return player.j.carolers.length > s },
            style() { return { width: "120px", height: "75px" } },
        }
    }
    return b
}


function joyTroupeRows() {
    let rows = []
    let troupeSet = (cFrom, cTo, sFrom, sTo) => {
        let cards = [], cols = []
        for (let i = cFrom; i < cTo; i++) {
            cards.push(["clickable", player.j.carolers[i]])
            cols.push(["column", [["buyable", 11 + i], ["buyable", 21 + i]]])
        }
        rows.push(["row", cards])
        rows.push(["row", cols])
        let songs = player.j.songs.slice(sFrom, sTo).map(id => ["clickable", id])
        rows.push(["row", songs])
    }
    troupeSet(0, 5, 0, 5)
    if (player.j.carolers.length > 5) {
        rows.push("blank")
        rows.push(["display-text", "Hey look! Your other friends went caroling in their own troupe, and were singing two extra songs!"],)
        rows.push("blank")
        troupeSet(5, player.j.carolers.length, 5, player.j.songs.length)
    }
    return rows
}

addLayer("j", {
    name: "joy", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "J", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        progress: new Decimal(0),
        carolers: [20,11,11,11,11],
        songs: [30,11,11,11,11],
        selection:0,
        offers: [],
        draftType: 0,
        draftedMilestones: [],
        buyMax: false,
        autoBuying: false,
        resetImminent: false,
    }},
    color: "#745dc5",
    branches: [['o'],['st']],
    requires: new Decimal("1.2e33"), // Can be a function that takes requirement increases into account
	roundUpCost: true,
    prestigeButtonText() {
        if (player.j.points.lte(0) && !hasMilestone('j',1)) return "Join up with your caroling troupe and gain 1 joy. Requires 1.2e33 curiosity"

        let rate = layers.j.totalSpeed().div(2)
            .times(layers.j.totalMult())
            .times(layers.j.songMult())

        return format(rate) + " joy/sec<br><br>Automatically produced (no resets)"
    },
    resource: "joy", // Name of prestige currency
    baseResource: "curiosity", // Name of resource prestige is based on
    baseAmount() {return player.cu.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: 1e50,
    exponent: 100, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
            //layerDataReset("li", keep)
        }
        layerDataReset("j")
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    effectDescription() {
        return "which you can use to inspire your caroling troupe."
    },
    update(diff) {
        if (!player.j.unlocked) return

        if (hasResearch(22)) {
            for (let i = 0; i < player.j.carolers.length; i++) {
                let id = player.j.carolers[i]
                if (id == 11) continue

                buyCarolingBuyable(11 + i)
                buyCarolingBuyable(21 + i)
            }
        }

        if (joyExpanded() && (player.j.carolers.length < CAROLERS.length || player.j.songs.length < CAROLS.length || player.j.carolers.includes(11) || player.j.songs.includes(11))) {
            expandJoyRoster()
        }
        if (player.j.selection != 0) return

        let progress = player.j.progress.add(
            layers.j.totalSpeed().div(1.7).times(diff)
        )

        let completed = progress.floor()

        if (completed.gt(0)) {
            player.j.points = player.j.points.add(
                new Decimal(layers.j.totalMult()).times(completed).times(layers.j.songMult())
            )
        }

        player.j.progress = progress.sub(completed)
    },
    totalSpeed() {
        let total = new Decimal(0)

        let freeLevels = new Decimal(0)

        if (player.j.songs.includes(31)) {
            for (let i = 1; i < LEVELS.length; i++) {
                if (player.j.points.gte(LEVELS[i])) {
                    freeLevels = freeLevels.add(1)
                }
            }
        }

        for (let i = 0; i < player.j.carolers.length; i++) {
            let id = player.j.carolers[i]
            if (id == 11) continue

            let caroler = CAROLERS[id - 20]
            let level = getBuyableAmount('j', 21 + i).add(freeLevels)

            total = total.add(
                new Decimal(caroler[STATS.SPEED]).add(
                    new Decimal(caroler[STATS.SPEEDGROWTH]).times(level)
                )
            )
        }

        if (player.j.songs.includes(36)) {
            total = total.times(2)
        }

        return total
    },
    totalMult() {
        let total = new Decimal(1)

        for (let i = 0; i < player.j.carolers.length; i++) {
            let id = player.j.carolers[i]
            if (id == 11) continue

            let caroler = CAROLERS[id - 20]
            let level = getBuyableAmount('j', 11 + i)

            total = total.times(
                new Decimal(caroler[STATS.MULTGROWTH]).pow(level)
            )
        }

        if (hasUpgrade('l',42) && hasMilestone('j',10)) total = total.times(upgradeEffect('l',42))

        return total
    },
    songMult() {
        let total = new Decimal(1)

        // Jingle Bells
        if (player.j.songs.includes(32)) {
            total = total.times(1.75)
        }

        // Carol of the Bells
        if (player.j.songs.includes(34) && player.j.carolers.includes(29)) {
            total = total.times(4)
        }

        if (player.j.songs.includes(35)) {
            let carolerCount = player.j.carolers.filter(id => id != 11).length
            total = total.times(new Decimal(1.2).pow(carolerCount))
        }

        return total
    },
    resetsNothing() {
        return true
    },
    canReset() {
        return player.j.points.lte(0) && !hasMilestone('j',1) && tmp[this.layer].baseAmount.gte(tmp[this.layer].requires)
    },
    row: 4, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "j", description: "J: Reset for joy (only if you have none)", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    tabFormat() {
        let content = []

        content.push(
                ["infobox","lore"],
                "blank", 
                "main-display",
                "prestige-button",
                "blank",
                ["display-text", "There are 10 levels to attain. Production starts at Level 1."],
                ["display-text", "Each time you level up, you will draft one of three carolers, or one of three Christmas carols (they alternate)."],
                ["display-text", getBuyableAmount('y', 44).gte(1)
                    ? "Thanks to your memory of A New Song And Dance, you start Day 13 with all 10 carolers and all 7 Christmas carols."
                    : "You will end Day 12 with 5 out of the 10 carolers and 5 out of the 7 Christmas carols.."],
                "blank",
        )

        if (player.j.selection != 0) {
            content.push(
                "blank", 
                ["display-text", "Draft something new to add to your caroling troupe."],
                "blank", 
                "blank", 
                ["row", [
                    ["clickable", player.j.offers[0]],
                    ["clickable", player.j.offers[1]],
                    ["clickable", player.j.offers[2]],
                ]],
                "blank", 
            )
        }

        content.push(
                "blank", 
                ...joyTroupeRows(),
                "blank",
                "blank",
                ["clickable", 12],
                "blank", 
                "blank",
                "milestones",
                "blank", 
                ["display-text", "<b>WARNING: THIS WILL RESET THE WHOLE LAYER.</b>"],
                ["display-text", "Lets you reset if you'd like to draft again or if you feel stuck."],
                ["display-text", "'Essence of Joy' won't kick in until you beat Level 10."],
                "blank", 
                ["clickable", 13],
                "blank", 
                "blank", 
                "blank"
        )

        return content
    },
    infoboxes: {
        lore: {
            title: "Peace and Harmony for All",
            body() {
                return "You look at your schedule for the week and realize that tonight is the night that you agreed to go carolling with your friends. You're not exactly sure who is going yet or what is being sung, but you decide that you will go all the same. After all, you're quite certain tonight is going to be a great night, and you've never let uncertainty stop you before. Time to meet up at Sally's house!";
            },
        },
    },
    layerShown(){return player.cu.unlocked},
    clickables: {
        11: {
            title: "Empty Slot",
            display: "Level up to fill this slot",
            canClick() { return true },
            onClick() {},
            style() {
                return {
                    width: "120px",
                    height: "100px",
                }
            },
        },
        12: {
            title: "Buy Max",
            display() {
                return player.j.buyMax ? "ON" : "OFF"
            },
            canClick() { return true },
            onClick() {
                player.j.buyMax = !player.j.buyMax
            },
            style() {
                return {
                    width: "120px",
                    height: "50px",
                }
            },
        },
        13: {
            title: "Reset Caroling back to Level 1 and start over",
            canClick() {
                return true;
            },
            onClick() {
                // Reset Caroling progress
                player.j.points = new Decimal(1);
                player.j.progress = new Decimal(0);

                player.j.carolers = [20, 11, 11, 11, 11];
                player.j.songs = [30, 11, 11, 11, 11];

                player.j.selection = 0;
                player.j.offers = [];
                player.j.draftType = 0;
                player.j.draftedMilestones = [];

                // Reset all Caroling buyables
                for (let id = 11; id <= 20; id++) {
                    setBuyableAmount('j', id, 0);
                }
                for (let id = 21; id <= 30; id++) {
                    setBuyableAmount('j', id, 0);
                }

                player.j.milestones = [];
            },
            style() {
                return {
                    width: "180px",
                    height: "60px",
                };
            },
        },
        20: {
            title: CAROLERS[0][STATS.NAME],
            display() {
                let caroler = CAROLERS[0]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[0][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(20)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(20)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 20
                player.j.offers = []
                player.j.selection = 0
            },
        },
        21: {
            title: CAROLERS[1][STATS.NAME],
            display() {
                let caroler = CAROLERS[1]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[1][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(21)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(21)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 21
                player.j.offers = []
                player.j.selection = 0
            },
        },
        22: {
            title: CAROLERS[2][STATS.NAME],
            display() {
                let caroler = CAROLERS[2]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[2][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(22)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(22)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 22
                player.j.offers = []
                player.j.selection = 0
            },
        },
        23: {
            title: CAROLERS[3][STATS.NAME],
            display() {
                let caroler = CAROLERS[3]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[3][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(23)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(23)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 23
                player.j.offers = []
                player.j.selection = 0
            },
        },
        24: {
            title: CAROLERS[4][STATS.NAME],
            display() {
                let caroler = CAROLERS[4]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[4][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(24)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(24)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 24
                player.j.offers = []
                player.j.selection = 0
            },
        },
        25: {
            title: CAROLERS[5][STATS.NAME],
            display() {
                let caroler = CAROLERS[5]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[5][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(25)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(25)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 25
                player.j.offers = []
                player.j.selection = 0
            },
        },
        26: {
            title: CAROLERS[6][STATS.NAME],
            display() {
                let caroler = CAROLERS[6]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[6][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(26)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(26)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 26
                player.j.offers = []
                player.j.selection = 0
            },
        },
        27: {
            title: CAROLERS[7][STATS.NAME],
            display() {
                let caroler = CAROLERS[7]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[7][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(27)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(27)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 27
                player.j.offers = []
                player.j.selection = 0
            },
        },
        28: {
            title: CAROLERS[8][STATS.NAME],
            display() {
                let caroler = CAROLERS[8]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[8][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(28)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(28)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 28
                player.j.offers = []
                player.j.selection = 0
            },
        },
        29: {
            title: CAROLERS[9][STATS.NAME],
            display() {
                let caroler = CAROLERS[9]
                return `
                    Mult Growth: x${format(caroler[STATS.MULTGROWTH])}
                    Mult Cost: x${format(caroler[STATS.MULTCOST])}
                    Speed: ${format(caroler[STATS.SPEED])}
                    Speed Growth: x${format(caroler[STATS.SPEEDGROWTH])}
                    Speed Cost: x${format(caroler[STATS.SPEEDCOST])}
                `
            },
            style: { width: "120px", height: "100px", backgroundColor: CAROLERS[9][6] },
            canClick() {
                return player.j.selection == 1 && player.j.carolers.includes(11) && player.j.offers.includes(29)
            },
            onClick() {
                if (player.j.selection != 1) return
                if (!player.j.offers.includes(29)) return

                let slot = player.j.carolers.indexOf(11)
                if (slot == -1) return

                player.j.carolers[slot] = 29
                player.j.offers = []
                player.j.selection = 0
            },
        },
        30: {
            title: CAROLS[0][0],
            display: CAROLS[0][1],
            style: { width: "120px", height: "100px", backgroundColor: CAROLS[0][2] },
            canClick() {
                return player.j.selection == 2 && player.j.songs.includes(11) && player.j.offers.includes(30)
            },
            onClick() {
                if (player.j.selection != 2) return
                if (!player.j.offers.includes(30)) return

                let slot = player.j.songs.indexOf(11)
                if (slot == -1) return

                player.j.songs[slot] = 30
                player.j.offers = []
                player.j.selection = 0
            },
        },
        31: {
            title: CAROLS[1][0],
            display: CAROLS[1][1],
            style: { width: "120px", height: "100px", backgroundColor: CAROLS[1][2] },
            canClick() {
                return player.j.selection == 2 && player.j.songs.includes(11) && player.j.offers.includes(31)
            },
            onClick() {
                if (player.j.selection != 2) return
                if (!player.j.offers.includes(31)) return

                let slot = player.j.songs.indexOf(11)
                if (slot == -1) return

                player.j.songs[slot] = 31
                player.j.offers = []
                player.j.selection = 0
            },
        },
        32: {
            title: CAROLS[2][0],
            display: CAROLS[2][1],
            style: { width: "120px", height: "100px", backgroundColor: CAROLS[2][2] },
            canClick() {
                return player.j.selection == 2 && player.j.songs.includes(11) && player.j.offers.includes(32)
            },
            onClick() {
                if (player.j.selection != 2) return
                if (!player.j.offers.includes(32)) return

                let slot = player.j.songs.indexOf(11)
                if (slot == -1) return

                player.j.songs[slot] = 32
                player.j.offers = []
                player.j.selection = 0
            },
        },
        33: {
            title: CAROLS[3][0],
            display: CAROLS[3][1],
            style: { width: "120px", height: "100px", backgroundColor: CAROLS[3][2] },
            canClick() {
                return player.j.selection == 2 && player.j.songs.includes(11) && player.j.offers.includes(33)
            },
            onClick() {
                if (player.j.selection != 2) return
                if (!player.j.offers.includes(33)) return

                let slot = player.j.songs.indexOf(11)
                if (slot == -1) return

                player.j.songs[slot] = 33
                player.j.offers = []
                player.j.selection = 0
            },
        },
        34: {
            title: CAROLS[4][0],
            display: CAROLS[4][1],
            style: { width: "120px", height: "100px", backgroundColor: CAROLS[4][2] },
            canClick() {
                return player.j.selection == 2 && player.j.songs.includes(11) && player.j.offers.includes(34)
            },
            onClick() {
                if (player.j.selection != 2) return
                if (!player.j.offers.includes(34)) return

                let slot = player.j.songs.indexOf(11)
                if (slot == -1) return

                player.j.songs[slot] = 34
                player.j.offers = []
                player.j.selection = 0
            },
        },
        35: {
            title: CAROLS[5][0],
            display: CAROLS[5][1],
            style: { width: "120px", height: "100px", backgroundColor: CAROLS[5][2] },
            canClick() {
                return player.j.selection == 2 && player.j.songs.includes(11) && player.j.offers.includes(35)
            },
            onClick() {
                if (player.j.selection != 2) return
                if (!player.j.offers.includes(35)) return

                let slot = player.j.songs.indexOf(11)
                if (slot == -1) return

                player.j.songs[slot] = 35
                player.j.offers = []
                player.j.selection = 0
            },
        },
        36: {
            title: CAROLS[6][0],
            display: CAROLS[6][1],
            style: { width: "120px", height: "100px", backgroundColor: CAROLS[6][2] },
            canClick() {
                return player.j.selection == 2 && player.j.songs.includes(11) && player.j.offers.includes(36)
            },
            onClick() {
                if (player.j.selection != 2) return
                if (!player.j.offers.includes(36)) return

                let slot = player.j.songs.indexOf(11)
                if (slot == -1) return

                player.j.songs[slot] = 36
                player.j.offers = []
                player.j.selection = 0
            },
        },
    },
    buyables: {
        ...makeExtraJoyBuyables(),
        21: {
            title: "Speed",
            cost(x) {
                if (player.j.carolers[0] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[0] - 20]
                return new Decimal(caroler[STATS.SPEEDCOST]).pow(x.pow(SCALAR_EXPONENT))
            },
            display() {
                if (player.j.carolers[0] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 21)
                let caroler = CAROLERS[player.j.carolers[0] - 20]
                let freeLevels = player.j.songs.includes(31) ? player.j.points.gte(LEVELS[1]) ? LEVELS.filter(level => player.j.points.gte(level)).length - 1 : 0 : 0
                let speedLevel = x + freeLevels
                return `Speed: ${format(new Decimal(caroler[STATS.SPEED]).add(new Decimal(caroler[STATS.SPEEDGROWTH]).times(speedLevel)))}<br>Level: ${formatWhole(x)} (+${formatWhole(freeLevels)} free)<br>Cost: ${format(tmp.j.buyables[21].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[0] == 11) return false
                return player.j.points.gte(tmp.j.buyables[21].cost)
            },
            buy() { buyCarolingBuyable(21) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },
        22: {
            title: "Speed",
            cost(x) {
                if (player.j.carolers[1] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[1] - 20]
                return new Decimal(caroler[STATS.SPEEDCOST]).pow(x.pow(SCALAR_EXPONENT))
            },
            display() {
                if (player.j.carolers[1] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 22)
                let caroler = CAROLERS[player.j.carolers[1] - 20]
                let freeLevels = player.j.songs.includes(31) ? LEVELS.filter(level => player.j.points.gte(level)).length - 1 : 0
                let speedLevel = x + freeLevels
                return `Speed: ${format(new Decimal(caroler[STATS.SPEED]).add(new Decimal(caroler[STATS.SPEEDGROWTH]).times(speedLevel)))}<br>Level: ${formatWhole(x)} (+${formatWhole(freeLevels)} free)<br>Cost: ${format(tmp.j.buyables[22].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[1] == 11) return false
                return player.j.points.gte(tmp.j.buyables[22].cost)
            },
            buy() { buyCarolingBuyable(22) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },
        23: {
            title: "Speed",
            cost(x) {
                if (player.j.carolers[2] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[2] - 20]
                return new Decimal(caroler[STATS.SPEEDCOST]).pow(x.pow(SCALAR_EXPONENT))
            },
            display() {
                if (player.j.carolers[2] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 23)
                let caroler = CAROLERS[player.j.carolers[2] - 20]
                let freeLevels = player.j.songs.includes(31) ? LEVELS.filter(level => player.j.points.gte(level)).length - 1 : 0
                let speedLevel = x + freeLevels
                return `Speed: ${format(new Decimal(caroler[STATS.SPEED]).add(new Decimal(caroler[STATS.SPEEDGROWTH]).times(speedLevel)))}<br>Level: ${formatWhole(x)} (+${formatWhole(freeLevels)} free)<br>Cost: ${format(tmp.j.buyables[23].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[2] == 11) return false
                return player.j.points.gte(tmp.j.buyables[23].cost)
            },
            buy() { buyCarolingBuyable(23) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },
        24: {
            title: "Speed",
            cost(x) {
                if (player.j.carolers[3] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[3] - 20]
                return new Decimal(caroler[STATS.SPEEDCOST]).pow(x.pow(SCALAR_EXPONENT))
            },
            display() {
                if (player.j.carolers[3] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 24)
                let caroler = CAROLERS[player.j.carolers[3] - 20]
                let freeLevels = player.j.songs.includes(31) ? LEVELS.filter(level => player.j.points.gte(level)).length - 1 : 0
                let speedLevel = x + freeLevels
                return `Speed: ${format(new Decimal(caroler[STATS.SPEED]).add(new Decimal(caroler[STATS.SPEEDGROWTH]).times(speedLevel)))}<br>Level: ${formatWhole(x)} (+${formatWhole(freeLevels)} free)<br>Cost: ${format(tmp.j.buyables[24].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[3] == 11) return false
                return player.j.points.gte(tmp.j.buyables[24].cost)
            },
            buy() { buyCarolingBuyable(24) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },
        25: {
            title: "Speed",
            cost(x) {
                if (player.j.carolers[4] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[4] - 20]
                return new Decimal(caroler[STATS.SPEEDCOST]).pow(x.pow(SCALAR_EXPONENT))
            },
            display() {
                if (player.j.carolers[4] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 25)
                let caroler = CAROLERS[player.j.carolers[4] - 20]
                let freeLevels = player.j.songs.includes(31) ? LEVELS.filter(level => player.j.points.gte(level)).length - 1 : 0
                let speedLevel = x + freeLevels
                return `Speed: ${format(new Decimal(caroler[STATS.SPEED]).add(new Decimal(caroler[STATS.SPEEDGROWTH]).times(speedLevel)))}<br>Level: ${formatWhole(x)} (+${formatWhole(freeLevels)} free)<br>Cost: ${format(tmp.j.buyables[25].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[4] == 11) return false
                return player.j.points.gte(tmp.j.buyables[25].cost)
            },
            buy() { buyCarolingBuyable(25) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },

        11: {
            title: "Multiplier",
            cost(x) {
                if (player.j.carolers[0] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[0] - 20]
                let cost = new Decimal(caroler[STATS.MULTCOST]).pow(x.pow(SCALAR_EXPONENT))

                if (player.j.songs.includes(33)) {
                    let speed = new Decimal(caroler[STATS.SPEED]).add(
                        new Decimal(caroler[STATS.SPEEDGROWTH]).times(getBuyableAmount('j', 21))
                    )
                    cost = cost.div(speed)
                }

                return cost
            },
            display() {
                if (player.j.carolers[0] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 11)
                let caroler = CAROLERS[player.j.carolers[0] - 20]
                return `Multiplier: x${format(new Decimal(caroler[STATS.MULTGROWTH]).pow(x))}<br>Level: ${formatWhole(x)}<br>Cost: ${format(tmp.j.buyables[11].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[0] == 11) return false
                return player.j.points.gte(tmp.j.buyables[11].cost)
            },
            buy() { buyCarolingBuyable(11) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },
        12: {
            title: "Multiplier",
            cost(x) {
                if (player.j.carolers[1] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[1] - 20]
                let cost = new Decimal(caroler[STATS.MULTCOST]).pow(x.pow(SCALAR_EXPONENT))

                if (player.j.songs.includes(33)) {
                    let speed = new Decimal(caroler[STATS.SPEED]).add(
                        new Decimal(caroler[STATS.SPEEDGROWTH]).times(getBuyableAmount('j', 22))
                    )
                    cost = cost.div(speed)
                }

                return cost
            },
            display() {
                if (player.j.carolers[1] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 12)
                let caroler = CAROLERS[player.j.carolers[1] - 20]
                return `Multiplier: x${format(new Decimal(caroler[STATS.MULTGROWTH]).pow(x))}<br>Level: ${formatWhole(x)}<br>Cost: ${format(tmp.j.buyables[12].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[1] == 11) return false
                return player.j.points.gte(tmp.j.buyables[12].cost)
            },
            buy() { buyCarolingBuyable(12) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },
        13: {
            title: "Multiplier",
            cost(x) {
                if (player.j.carolers[2] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[2] - 20]
                let cost = new Decimal(caroler[STATS.MULTCOST]).pow(x.pow(SCALAR_EXPONENT))

                if (player.j.songs.includes(33)) {
                    let speed = new Decimal(caroler[STATS.SPEED]).add(
                        new Decimal(caroler[STATS.SPEEDGROWTH]).times(getBuyableAmount('j', 23))
                    )
                    cost = cost.div(speed)
                }

                return cost
            },
            display() {
                if (player.j.carolers[2] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 13)
                let caroler = CAROLERS[player.j.carolers[2] - 20]
                return `Multiplier: x${format(new Decimal(caroler[STATS.MULTGROWTH]).pow(x))}<br>Level: ${formatWhole(x)}<br>Cost: ${format(tmp.j.buyables[13].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[2] == 11) return false
                return player.j.points.gte(tmp.j.buyables[13].cost)
            },
            buy() { buyCarolingBuyable(13) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },
        14: {
            title: "Multiplier",
            cost(x) {
                if (player.j.carolers[3] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[3] - 20]
                let cost = new Decimal(caroler[STATS.MULTCOST]).pow(x.pow(SCALAR_EXPONENT))

                if (player.j.songs.includes(33)) {
                    let speed = new Decimal(caroler[STATS.SPEED]).add(
                        new Decimal(caroler[STATS.SPEEDGROWTH]).times(getBuyableAmount('j', 24))
                    )
                    cost = cost.div(speed)
                }

                return cost
            },
            display() {
                if (player.j.carolers[3] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 14)
                let caroler = CAROLERS[player.j.carolers[3] - 20]
                return `Multiplier: x${format(new Decimal(caroler[STATS.MULTGROWTH]).pow(x))}<br>Level: ${formatWhole(x)}<br>Cost: ${format(tmp.j.buyables[14].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[3] == 11) return false
                return player.j.points.gte(tmp.j.buyables[14].cost)
            },
            buy() { buyCarolingBuyable(14) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },
        15: {
            title: "Multiplier",
            cost(x) {
                if (player.j.carolers[4] == 11) return new Decimal(0)
                let caroler = CAROLERS[player.j.carolers[4] - 20]
                let cost = new Decimal(caroler[STATS.MULTCOST]).pow(x.pow(SCALAR_EXPONENT))

                if (player.j.songs.includes(33)) {
                    let speed = new Decimal(caroler[STATS.SPEED]).add(
                        new Decimal(caroler[STATS.SPEEDGROWTH]).times(getBuyableAmount('j', 25))
                    )
                    cost = cost.div(speed)
                }

                return cost
            },
            display() {
                if (player.j.carolers[4] == 11) return "No caroler equipped"

                let x = getBuyableAmount('j', 15)
                let caroler = CAROLERS[player.j.carolers[4] - 20]
                return `Multiplier: x${format(new Decimal(caroler[STATS.MULTGROWTH]).pow(x))}<br>Level: ${formatWhole(x)}<br>Cost: ${format(tmp.j.buyables[15].cost)} Joy`
            },
            canAfford() {
                if (player.j.carolers[4] == 11) return false
                return player.j.points.gte(tmp.j.buyables[15].cost)
            },
            buy() { buyCarolingBuyable(15) },
            style() {
                return {
                    width: "120px",
                    height: "75px",
                }
            },
        },
    },
    milestones: {
        
        1: {
            requirementDescription: "Level 1: Reach " + formatWhole(LEVELS[1]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[1])
            },
            effectDescription() {
                return "Reward: Start carolling with your troupe."
            },
        },
        2: {
            requirementDescription: "Level 2: Reach " + formatWhole(LEVELS[2]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[2])
            },
            effectDescription() {
                return "Reward: Select a new caroler to add to your troupe."
            },
            onComplete() {
                generateDraft(1) // Carolers
                player.j.draftedMilestones.push(2)
                player.j.selection = 1
            },
        },
        3: {
            requirementDescription: "Level 3: Reach " + formatWhole(LEVELS[3]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[3])
            },
            effectDescription() {
                return "Reward: Select a new carol to add to your repertoire."
            },
            onComplete() {
                generateDraft(2) // Songs
                player.j.draftedMilestones.push(3)
                player.j.selection = 2
            },
        },
        4: {
            requirementDescription: "Level 4: Reach " + formatWhole(LEVELS[4]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[4])
            },
            effectDescription() {
                return "Reward: Select a new caroler to add to your troupe."
            },
            onComplete() {
                generateDraft(1) // Carolers
                player.j.draftedMilestones.push(4)
                player.j.selection = 1
            },
        },
        5: {
            requirementDescription: "Level 5: Reach " + formatWhole(LEVELS[5]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[5])
            },
            effectDescription() {
                return "Reward: Select a new carol to add to your repertoire."
            },
            onComplete() {
                generateDraft(2) // Songs
                player.j.draftedMilestones.push(5)
                player.j.selection = 2
            },
        },
        6: {
            requirementDescription: "Level 6: Reach " + formatWhole(LEVELS[6]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[6])
            },
            effectDescription() {
                return "Reward: Select a new caroler to add to your troupe."
            },
            onComplete() {
                generateDraft(1) // Carolers
                player.j.draftedMilestones.push(6)
                player.j.selection = 1
            },
        },
        7: {
            requirementDescription: "Level 7: Reach " + formatWhole(LEVELS[7]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[7])
            },
            effectDescription() {
                return "Reward: Select a new carol to add to your repertoire."
            },
            onComplete() {
                generateDraft(2) // Songs
                player.j.draftedMilestones.push(7)
                player.j.selection = 2
            },
        },
        8: {
            requirementDescription: "Level 8: Reach " + formatWhole(LEVELS[8]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[8])
            },
            effectDescription() {
                return "Reward: Select a new caroler to add to your troupe."
            },
            onComplete() {
                generateDraft(1) // Carolers
                player.j.draftedMilestones.push(8)
                player.j.selection = 1
            },
        },
        9: {
            requirementDescription: "Level 9: Reach " + formatWhole(LEVELS[9]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[9])
            },
            effectDescription() {
                return "Reward: Select a new carol to add to your repertoire."
            },
            onComplete() {
                generateDraft(2) // Songs
                player.j.draftedMilestones.push(9)
                player.j.selection = 2
            },
        },
        10: {
            requirementDescription: "Level 10: Reach " + formatWhole(LEVELS[10]) + " joy",
            done() {
                return player.j.points.gte(LEVELS[10])
            },
            effectDescription() {
                sqk = new Decimal(1)
                if (hasUpgrade('n',34)) sqk = (upgradeEffect('n',34))
                if (hasUpgrade('mv',23)) return "Reward: Complete your caroling route, and multiply<br>Christmas cheer by the square root of your joy.<br> Currently: " + format(bonusJoy().pow(0.5).add(1).pow(upgradeEffect('mv',23)).pow(sqk))
                return "Reward: Complete your caroling route, and multiply<br>Christmas cheer by the square root of your joy.<br> Currently: " + format(bonusJoy().pow(0.5).add(1))
            },
        },
    },
})

const EVENT = {
    BASE_CHANCE: 0,
    EVENT_TITLE: 1,
    EVENT_DESC: 2,
    EVENT_POINT_GAIN: 3,
    EVENT_POINT_MULT: 4,
}

const EVENT_COOLDOWN = 0.25
const CHANCE_CAP = 1

const RUN_LENGTH = 30         
const L43_CHANCE_BONUS = 0.1   
const ENDLESS_PENALTY = 0.01   // chance lost per encounter past the finish line in endless mode

const GREEN_CIRCLE_SAFE = [
    [1.00, "Gentle Slope", "Nice and simple. You know how to do this.", 2, 1],
    [0.95, "Flat Section", "Hey, you're slowing down. This is too easy.", 2.5, 1],
    [0.90, "Slight Turn", "Have to make sure the reflexes still work.", 3, 1],
    [0.85, "Long Stretch", "You just get to build up a bit of speed. Nothing more.", 3.5, 1],
    [0.80, "Fluffy Snow", "Hey, you've kicked up a tiny cloud! So many snowflakes!", 4, 1],
]

const GREEN_CIRCLE_DANGEROUS = [
    [0.75, "Small Pile", "You'll be fine if you brace through it.", 6, 1.05],
    [0.70, "Snowdrift", "You really don't like these.", 7, 1.05],
    [0.65, "Bumpy Bit", "You're a lot older than you were back in the day.", 8, 1.05],
    [0.60, "A Rock Appears", "Best veer to the side, so as not to fly off.", 9, 1.05],
    [0.55, "Lone Tree", "You could probably avoid it with enough effort.", 10, 1.05],
]

const BLUE_SQUARE_SAFE = [
    [0.50, "Straightaway", "Gotta go fast.", 10, 1.02],
    [0.45, "Set Path", "Just stick to the plan. Ignore at your peril.", 12, 1.02],
    [0.40, "Forest Chute", "Someone else made this, and you love them.", 14, 1.02],
    [0.35, "Known Detour", "Hastily made signage and all. What jpy!", 16, 1.02],
    [0.30, "Big Turn", "Surprisingly easy to control if you steel yourself.", 18, 1.02],
]

const BLUE_SQUARE_DANGEROUS = [
    [0.25, "Tiny Ramp", "Finally, some air time! Hopefully, you'll be fine.", 20, 1.10],
    [0.20, "Three Rocks", "Just don't try to solve this one head on.", 24, 1.10],
    [0.15, "Copse Of Trees", "Aim true and there will be no issue.", 28, 1.10],
    [0.10, "Small Rut", "You'd get over it with enough speed.", 32, 1.10],
    [0.05, "Grassy Spot", "Avoid at all costs. Summer's revenge.", 36, 1.10],
]

const BLACK_DIAMOND_SAFE = [
    [0.00, "The Beaten Path", "Oh boy. Very beaten, it seems.", 40, 1.04],
    [-0.05, "Warning Sign", "You'll have to interpret it on the fly.", 48, 1.04],
    [-0.10, "Steep Incline", "Now this, is fast. Almost too fast. Hmmmm...", 56, 1.04],
    [-0.15, "Forested Section", "Lots of trees, so little reaction time.", 64, 1.04],
    [-0.20, "Massive Boulder", "Look at the size of that thing! But not for too long.", 72, 1.04],
]

const BLACK_DIAMOND_DANGEROUS = [
    [-0.25, "Big Jump", "Proper air time is always welcome.", 80, 1.15],
    [-0.30, "Hidden Stump", "You notice at the last second. Let's see if you have what it takes.", 96, 1.15],
    [-0.35, "Windy Curves", "You're almost certain this is insanity.", 112, 1.15],
    [-0.40, "Weird Splotch", "You don't know what that is, so best to avoid it.", 128, 1.15],
    [-0.45, "Sudden Detour", "Well, that's bad. Time to pivot.", 144, 1.15],
]

const DOUBLE_BLACK_DIAMOND_SAFE = [
    [-0.50, "Boulder Path", "A rolling stone gathers good sledding.", 160, 1.06],
    [-0.55, "Avalanche Watch", "Well, here's hoping you're not unlucky.", 192, 1.06],
    [-0.60, "Cliff's Edge", "You'd be in awe if you weren't holding on for dear life.", 224, 1.06],
    [-0.65, "Somehow Backwards", "You have no idea how, but best fix it, and fast.", 256, 1.06],
    [-0.70, "Sudden Drop", "I love gravity. No, really! It makes sledding possible.", 288, 1.06],
]

const DOUBLE_BLACK_DIAMOND_DANGEROUS = [
    [-0.75, "10 Metre Flight", "Straight in the air, but the landing is somehow manageable.", 320, 1.20],
    [-0.80, "Untamed Forest", "At the mercy of Mother Nature with this one.", 384, 1.20],
    [-0.85, "Gorge Leap", "It's a huge drop if you miss your shot.", 448, 1.20],
    [-0.90, "Spiky Rocks", "You don't want to end up on a skewer, do you?", 512, 1.20],
    [-0.95, "Blind Cave", "Oh no. Best hope there's no bears this time.", 576, 1.20],
]

const EVENT_POOLS = [
    [GREEN_CIRCLE_SAFE, GREEN_CIRCLE_DANGEROUS],
    [BLUE_SQUARE_SAFE, BLUE_SQUARE_DANGEROUS],
    [BLACK_DIAMOND_SAFE, BLACK_DIAMOND_DANGEROUS],
    [DOUBLE_BLACK_DIAMOND_SAFE, DOUBLE_BLACK_DIAMOND_DANGEROUS],
]

function getDifficulty(events) {
    if (events.gte(20)) return 3
    if (events.gte(10)) return 2
    if (events.gte(5)) return 1
    return 0
}

function drawEvents(events) {
    let difficulty = getDifficulty(events)
    let pools = EVENT_POOLS[difficulty]

    let safePool = pools[0]
    let dangerousPool = pools[1]

    let safeEvent = safePool[Math.floor(Math.random() * safePool.length)]
    let dangerousEvent = dangerousPool[Math.floor(Math.random() * dangerousPool.length)]

    return [safeEvent, dangerousEvent]
}

// Endless mode is enabled by buyable 51 in the Y layer.
function endlessUnlocked() {
    return getBuyableAmount("y", 51).gte(1)
}

// Endless only counts as on if the player chose it AND still has it unlocked.
function isEndless() {
    return player.sled.endless && endlessUnlocked()
}

// In endless mode, every encounter past the end of the last course costs chance.
function depthPenalty() {
    if (!isEndless()) return 0
    let over = player.sled.currentEvents.toNumber() - (RUN_LENGTH - 1)
    return over > 0 ? over * ENDLESS_PENALTY : 0
}

function effChance(event, dangerous) {
    let c = event[EVENT.BASE_CHANCE]
        + buyableEffect("sled", 11)
        + buyableEffect("sled", dangerous ? 13 : 12)
        + (hasUpgrade("l", 43) ? L43_CHANCE_BONUS : 0)
        - depthPenalty()
    return Math.min(CHANCE_CAP, Math.max(0, c))
}

function endRun(completed) {
    // Endless runs only count toward the endless record, not skill points.
    if (!isEndless()) {
        player.sled.totalScore = player.sled.totalScore.add(player.sled.currentScore)
        player.sled.wallet = player.sled.wallet.add(player.sled.currentScore)
    }
    player.sled.inRun = false
    player.sled.hasRun = true
    player.sled.lastResult = completed ? "You made it to the bottom!" : "Wiped out!"
    player.sled.safeEvent = []
    player.sled.dangerousEvent = []
}

function resolveSledEvent(event, dangerous) {
    if (Math.random() <= effChance(event, dangerous)) {
        player.sled.currentScore = player.sled.currentScore
            .add(event[EVENT.EVENT_POINT_GAIN])
            .mul(event[EVENT.EVENT_POINT_MULT])

        player.sled.currentEvents = player.sled.currentEvents.add(1)

        if (isEndless()) {
            if (player.sled.currentEvents.gt(player.sled.bestEndless)) {
                player.sled.bestEndless = player.sled.currentEvents
            }
        } else {
            if (player.sled.currentScore.gt(player.sled.bestScore)) {
                player.sled.bestScore = player.sled.currentScore
            }

            if (player.sled.currentEvents.gt(player.sled.bestEvents)) {
                player.sled.bestEvents = player.sled.currentEvents
            }

            // Finish line (normal mode only)
            if (player.sled.currentEvents.gte(RUN_LENGTH)) {
                endRun(true)
                return
            }
        }

        let events = drawEvents(player.sled.currentEvents)
        player.sled.safeEvent = events[0]
        player.sled.dangerousEvent = events[1]
    } else {
        endRun(false)
    }
}

function startSledRun() {
    player.sled.inRun = true
    player.sled.currentScore = new Decimal(0)
    player.sled.currentEvents = new Decimal(0)

    let events = drawEvents(player.sled.currentEvents)
    player.sled.safeEvent = events[0]
    player.sled.dangerousEvent = events[1]
}

function clickSafe() {
    if (player.sled.eventCooldown > 0) return

    if (!player.sled.inRun) {
        startSledRun()
        return
    }
    if (player.sled.safeEvent.length > 0) {
        resolveSledEvent(player.sled.safeEvent, false)
        player.sled.eventCooldown = EVENT_COOLDOWN
    }
}

function clickDangerous() {
    if (player.sled.inRun && player.sled.eventCooldown <= 0 && player.sled.dangerousEvent.length > 0) {
        resolveSledEvent(player.sled.dangerousEvent, true)
        player.sled.eventCooldown = EVENT_COOLDOWN
    }
}

function chanceBuyable(title, desc, perLevel, baseCost, growth, max) {
    return {
        title: title,
        cost(x) {
            if (x === undefined) x = getBuyableAmount(this.layer, this.id)
            return new Decimal(baseCost).mul(Decimal.pow(growth, x))
        },
        effect(x) {
            if (x === undefined) x = getBuyableAmount(this.layer, this.id)
            return new Decimal(x).mul(perLevel).toNumber()
        },
        display() {
            let amt = getBuyableAmount(this.layer, this.id)
            return desc
                + "<br>Level " + formatWhole(amt) + "/" + max
                + "<br>Currently: +" + Math.round(this.effect(amt) * 100) + "% to the base chance (some encounters have negative bases)"
                + "<br>Cost: " + format(this.cost()) + " Skill Points"
        },
        canAfford() {
            return getBuyableAmount(this.layer, this.id).lt(max)
                && player.sled.wallet.gte(this.cost())
        },
        buy() {
            player.sled.wallet = player.sled.wallet.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
        purchaseLimit: new Decimal(max),
    }
}

const COURSE_NAMES = ["Green Circle Hill", "Square Blue Sledding Resort", "Diamondblack Mountain", "Double Black Diamond Course"]

function eventRewardText(event) {
    let text = "+" + event[EVENT.EVENT_POINT_GAIN] + " Skill Points"
    if (event[EVENT.EVENT_POINT_MULT] != 1) {
        text += ", then multiply current score by x" + event[EVENT.EVENT_POINT_MULT]
    }
    return text
}

addLayer("sled", {
    name: "sled", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "SD", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 2, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
        bestScore: new Decimal(0),
        currentScore: new Decimal(0),
        currentEvents: new Decimal(0),
        bestEvents: new Decimal(0),
        inRun: false,
        currentEvent: [],
        safeEvent: [],
        dangerousEvent: [],
        lastResult: "",
        hasRun: false,
        eventCooldown: 0,
        totalScore: new Decimal(0),
        wallet: new Decimal(0),
        endless: false,
        bestEndless: new Decimal(0),
    }},
    color: "#33610e",
    branches: [['st'],['li']],
    requires: new Decimal("1.3e24"), // Can be a function that takes requirement increases into account
    roundUpCost: true,
    resource: "sled", // Name of prestige currency
    baseResource: "joy", // Name of resource prestige is based on
    baseAmount() {return player.j.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: 2,
    exponent: 0.05, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    update(diff) {
        if (player.sled.eventCooldown > 0) {
            player.sled.eventCooldown = Math.max(
                0,
                player.sled.eventCooldown - diff
            )
        }
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
            //layerDataReset("li", keep)
        }
        layerDataReset("sled")
    },
    prestigeButtonText() {
        if (player.sled.points.lte(0)) return "Head into your garage and pick up 1 sled. Requires 1.3e24 joy"

        return "You have a sled! Time to go sledding."
    },
    effectDescription() {
        return "which you can use to go sledding!"
    },
    resetsNothing() {
        return true
    },
    canReset() {
        return player.sled.points.lte(0) && tmp[this.layer].baseAmount.gte(tmp[this.layer].requires)
    },
    row: 4, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "d", description: "D: Reset for a sled (only if you have not yet retrieved it)", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    tabFormat: {
        "Hometown": {
            content: [
                ["infobox","lore"],
                "main-display",
                "blank",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return "Complete all four sledding runs in a row to make it to the end." },
                        {}],
                "blank",
                ["display-text",
                    function() {
                        if (!player.sled.inRun) return ""
                        return COURSE_NAMES[getDifficulty(player.sled.currentEvents)]
                        + "<br>Current score: " + format(player.sled.currentScore)
                        + "<br>Encounters: " + formatWhole(player.sled.currentEvents)
                        + (isEndless() ? "" : "/" + RUN_LENGTH)
                    },
                        {}],
                "blank",
                'clickables',
                "blank",
                ["display-text",
                    function() {return "Skill Points: " + format(player.sled.wallet) },
                        {}],
                "blank",
                "buyables",
                "upgrades",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
            ]
        },
        "Courses": {
            content: [
                ["infobox","lore"],
                "main-display",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return 'Complete each sledding course after completing the previous one to unlock improvements to your snowflakes.'},
                        {}],
                "blank",
                "milestones",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
            ],
            unlocked() {
                return hasUpgrade('c',13)
            }
        }
    },
    infoboxes: {
        lore: {
            title: "A Ride Most Dashing",
            body() {
                return "You've most definitely earned a day off! What better way to take the day for yourself and relax than by conquering the four big sledding courses in your local area? You leave early in the morning, kissing your partner on the cheek and leaving a hot, fresh breakfast for them on the counter. Your first stop is the Green Circle Hill park, to warm up your sledding instincts and prepare you for the day ahead. Your goal today? Complete all four courses in a row without crashing even once. So exciting";
            },
        },
    },
    layerShown(){return player.j.unlocked},
    milestones: {
        0: {
            requirementDescription: "Beginner (Green Circle Hill)",
            done() {
                return player.sled.bestEvents.gte(5)
            },
            effectDescription() {
                return "Complete 5 sledding checks in a row.<br>Reward: Add 0.1 to the exponent of 'Go for a walk and enjoy the weather."
            },
        },
        1: {
            requirementDescription: "Intermediate (Square Blue Sledding Resort)",
            done() {
                return player.sled.bestEvents.gte(10)
            },
            effectDescription() {
                return "Complete the Beginner course and 5 more sledding checks in a row.<br>Reward: Square the effect of 'Buy a snowblower' again."
            },
        },
        2: {
            requirementDescription: "Advanced (Diamondblack Mountain Premium Slopes)",
            done() {
                return player.sled.bestEvents.gte(20)
            },
            effectDescription() {
                return "Complete the Intermediate course and 10 more sledding checks in a row.<br>Reward: Add 0.018 to the effect of 'Shake the snow off of a tree'."
            },
        },
        3: {
            requirementDescription: "Extreme (Double Black Diamond Ultimate Downhill Course)",
            done() {
                return player.sled.bestEvents.gte(30)
            },
            effectDescription() {
                return "Complete the Advanced course and 10 more sledding checks in a row.<br>Reward: Add to the hardcap of the blue light boost (0.1->0.12)."
            },
        },
    },
    buyables: {
        11: chanceBuyable("Attentiveness", "+3% chance on all encounters", 0.03, 8, 1.25, 20),
        12: chanceBuyable("Steady Hands", "+6% chance on safe encounters", 0.06, 12, 1.25, 20),
        13: chanceBuyable("Sturdy Bones", "+6% chance on dangerous encounters", 0.06, 16, 1.25, 20),
    },
    clickables: {
        rows: 2,
        cols: 2,
        11: {
            title() {
                if (!player.sled.inRun) return "Start Run"
                return player.sled.safeEvent[EVENT.EVENT_TITLE]
            },
            display() {
                if (player.sled.inRun) {
                    if (player.sled.safeEvent.length == 0) return ""
                    return player.sled.safeEvent[EVENT.EVENT_DESC]
                        + "<br>" + eventRewardText(player.sled.safeEvent)
                        + "<br>Chance: " + (effChance(player.sled.safeEvent, false) * 100).toFixed(0) + "%"
                }

                if (player.sled.hasRun) {
                    return player.sled.lastResult
                        + "<br>Last Run Score: " + format(player.sled.currentScore)
                        + "<br>Last Run: " + formatWhole(player.sled.currentEvents) + " encounters"
                        + "<br><br>Start another sledding run!"
                }

                return "Ready to go sledding? Start your first run!"
            },
            canClick() {
                return !player.sled.inRun || player.sled.safeEvent.length > 0
            },
            onClick() {
                clickSafe()
            },
            onHold() {
                clickSafe()
            },
            unlocked() {
                return true
            },
            style: {
                "width": "200px", 
                "min-width": "200px", 
                "height": "140px", 
                "min-height": "140px"
            },
        },
        12: {
            title() {
                if (!player.sled.inRun) return "Personal Bests"
                return player.sled.dangerousEvent[EVENT.EVENT_TITLE]
            },
            display() {
                if (!player.sled.inRun) {
                    return "Best Score: " + format(player.sled.bestScore)
                        + "<br>Furthest Run: " + formatWhole(player.sled.bestEvents) + " encounters"
                        + (endlessUnlocked() ? "<br>Furthest Endless Run: " + formatWhole(player.sled.bestEndless) + " encounters" : "")
                }

                if (player.sled.dangerousEvent.length == 0) return ""
                return player.sled.dangerousEvent[EVENT.EVENT_DESC]
                    + "<br>" + eventRewardText(player.sled.dangerousEvent)
                    + "<br>Chance: " + (effChance(player.sled.dangerousEvent, true) * 100).toFixed(0) + "%"
            },
            canClick() {
                return player.sled.inRun && player.sled.dangerousEvent.length > 0
            },
            onClick() {
                clickDangerous()
            },
            onHold() {
                clickDangerous()
            },
            unlocked() {
                return true
            },
            style: {
                "width": "200px", 
                "min-width": "200px", 
                "height": "140px", 
                "min-height": "140px"
            },
        },
        21: {
            title() {
                return "Mode: " + (isEndless() ? "Endless" : "Normal")
            },
            display() {
                if (player.sled.inRun) return "Finish your run first."
                if (isEndless()) return  "Chance drops after encounter " + RUN_LENGTH + ", and you stay on the Extreme course.<br>Click for Normal."
                if (!isEndless()) return "Try to complete all four sledding courses in a row.<br>Click for Endless."
            },
            canClick() {
                return !player.sled.inRun
            },
            onClick() {
                player.sled.endless = !player.sled.endless
            },
            unlocked() {
                return endlessUnlocked()
            },
            style: {
                "width": "200px", 
                "min-width": "200px", 
                "height": "100px", 
                "min-height": "100px"
            },
        },
    },
})

const COOKIES = [
    "",
    "Gingerbread Man",
    "Star",
    "Christmas Tree",
    "Snowflake",
    "Candy Cane",
]

const COOKIE_LETTERS = ["", "G", "S", "T", "F", "C"]

const ICING = [
    "#2a1f14",
    "#94795f",
    "#d8c412",
    "#20bd01",
    "#4584e2",
    "#d33737",
]

const SIZE = 7;

const BLAST_COST = 40;
const SWEEP_COST = 60;
const EMPTY_DELAY = 500;

let cookieBusy = false;
let cookieShuffling = false;

function boardIndex(row, col) {
    return row * SIZE + col
}

function clickableId(i) {
    return (Math.floor(i / SIZE) + 1) * 10 + (i % SIZE) + 1;
}

function hasCookiePowerups() {
    return getBuyableAmount("y", 52).gte(1);
}

function findMatches(board) {
    let matches = new Set();

    // Horizontal matches
    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            let cookie = board[boardIndex(row, col)];
            if (cookie === 0) continue;

            let end = col + 1;
            while (end < SIZE && board[boardIndex(row, end)] === cookie) end++;

            if (end - col >= 3) {
                for (let c = col; c < end; c++) matches.add(boardIndex(row, c));
            }

            col = end - 1;
        }
    }

    // Vertical matches
    for (let col = 0; col < SIZE; col++) {
        for (let row = 0; row < SIZE; row++) {
            let cookie = board[boardIndex(row, col)];
            if (cookie === 0) continue;

            let end = row + 1;
            while (end < SIZE && board[boardIndex(end, col)] === cookie) end++;

            if (end - row >= 3) {
                for (let r = row; r < end; r++) matches.add(boardIndex(r, col));
            }

            row = end - 1;
        }
    }

    return [...matches];
}

function hasPossibleMoves(board) {
    for (let i = 0; i < 49; i++) {
        let neighbors = [];

        if (i % SIZE !== SIZE - 1) neighbors.push(i + 1);
        if (i < 42) neighbors.push(i + SIZE);

        for (let neighbor of neighbors) {
            let testBoard = board.slice();
            [testBoard[i], testBoard[neighbor]] = [testBoard[neighbor], testBoard[i]];

            if (findMatches(testBoard).length > 0) return true;
        }
    }

    return false;
}

function generateBoard() {
    for (let attempt = 0; attempt < 1000; attempt++) {
        let board = Array(49).fill(0);

        for (let i = 0; i < 49; i++) {
            let row = Math.floor(i / SIZE);
            let col = i % SIZE;

            let options = [1, 2, 3, 4, 5].filter(cookie => {
                if (col >= 2 && board[i - 1] === cookie && board[i - 2] === cookie) return false;
                if (row >= 2 && board[i - 7] === cookie && board[i - 14] === cookie) return false;
                return true;
            });

            board[i] = options[Math.floor(Math.random() * options.length)];
        }

        if (hasPossibleMoves(board)) return board;
    }

    return generateBoard();
}

function swapCookies(a, b) {
    let board = player.g.board.slice();
    [board[a], board[b]] = [board[b], board[a]];
    player.g.board = board; // assign a new array so Vue notices the change
}

// ---------- Powerups ----------

// 5x5 area centered on the cookie, with the 4 corners cut out
function blastTargets(index) {
    let row = Math.floor(index / SIZE);
    let col = index % SIZE;
    let targets = [];

    for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
            if (Math.abs(dr) === 2 && Math.abs(dc) === 2) continue; // cut corners
            let r = row + dr;
            let c = col + dc;
            if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) continue;
            targets.push(boardIndex(r, c));
        }
    }
    return targets;
}

// the whole row and whole column of the cookie
function sweepTargets(index) {
    let row = Math.floor(index / SIZE);
    let col = index % SIZE;
    let targets = new Set();

    for (let i = 0; i < SIZE; i++) {
        targets.add(boardIndex(row, i));
        targets.add(boardIndex(i, col));
    }
    return [...targets];
}

function powerupCost(type) {
    return type === "blast" ? BLAST_COST : SWEEP_COST;
}

function chargeKey(type) {
    return type + "Charge";
}

function powerupReady(type) {
    return player.g[chargeKey(type)] >= powerupCost(type);
}

function addPowerupCharge(amount) {
    for (let type of ["blast", "sweep"]) {
        let key = chargeKey(type);
        player.g[key] = Math.min(powerupCost(type), player.g[key] + amount);
    }
}

function togglePowerup(type) {
    if (cookieBusy) return;
    player.g.selected = -1;
    player.g.armed = player.g.armed === type ? "" : type;
}

function firePowerup(index) {
    let type = player.g.armed;
    let targets = type === "blast" ? blastTargets(index) : sweepTargets(index);

    cookieBusy = true;
    player.g.armed = "";
    player.g.selected = -1;
    player.g[chargeKey(type)] = 0;

    setTimeout(() => {
        clearAndRefill(targets, 0, true, () => resolveBoard(1));
    }, 300);
}

// ---------- Board resolution ----------

function removeMatches(matches, combo, fromPowerup = false) {
    let board = player.g.board.slice();
    let collections = player.g.collections.slice();

    let reward = layers.g.gingerbreadReward(matches.length, combo, fromPowerup);
    let cleared = 0;

    for (let index of matches) {
        let cookie = board[index];
        if (cookie === 0) continue;

        collections[cookie]++;
        board[index] = 0;
        cleared++;
    }

    player.g.points = player.g.points.add(reward);
    if (!fromPowerup && hasCookiePowerups()) addPowerupCharge(cleared);

    player.g.board = board;
    player.g.collections = collections;
}

function applyGravity() {
    let board = player.g.board.slice();

    for (let col = 0; col < SIZE; col++) {
        let cookies = [];

        for (let row = SIZE - 1; row >= 0; row--) {
            let cookie = board[boardIndex(row, col)];
            if (cookie !== 0) cookies.push(cookie);
        }

        for (let row = SIZE - 1; row >= 0; row--) {
            board[boardIndex(row, col)] = cookies[SIZE - 1 - row] || 0;
        }
    }

    player.g.board = board;
}

function refillBoard() {
    let board = player.g.board.slice();

    for (let i = 0; i < 49; i++) {
        if (board[i] === 0) board[i] = Math.floor(Math.random() * 5) + 1;
    }

    player.g.board = board;
}

// clear cookies, show empty slots, then drop and refill
function clearAndRefill(targets, combo, fromPowerup, next) {
    removeMatches(targets, combo, fromPowerup);

    setTimeout(() => {
        applyGravity();
        refillBoard();
        setTimeout(next, 400);
    }, EMPTY_DELAY);
}

function shuffleBoard() {
    let original = player.g.board.slice();

    for (let attempt = 0; attempt < 1000; attempt++) {
        let board = original.slice();

        for (let i = board.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [board[i], board[j]] = [board[j], board[i]];
        }

        if (findMatches(board).length === 0 && hasPossibleMoves(board)) {
            player.g.board = board;
            player.g.selected = -1;
            return;
        }
    }

    player.g.board = generateBoard();
    player.g.selected = -1;
}

function resolveBoard(combo = 0) {
    let matches = findMatches(player.g.board);

    if (matches.length > 0) {
        setTimeout(() => {
            clearAndRefill(matches, combo, false, () => resolveBoard(combo + 1));
        }, 400);
        return;
    }

    if (!hasPossibleMoves(player.g.board)) {
        cookieShuffling = true;

        setTimeout(() => {
            shuffleBoard();
            cookieShuffling = false;
            player.g.selected = -1;
            cookieBusy = false;
        }, 1000);

        return;
    }

    player.g.selected = -1;
    cookieBusy = false;
}

function attemptSwap(a, b) {
    if (cookieBusy) return;

    swapCookies(a, b);

    if (findMatches(player.g.board).length === 0) {
        swapCookies(a, b);
        player.g.selected = -1;
        return;
    }

    cookieBusy = true;
    player.g.selected = -1;   // <-- new: drop the highlight once the swap is done
    resolveBoard();
}

function selectCookie(index) {
    if (cookieBusy) return;

    // an armed powerup fires on the clicked cookie instead of selecting it
    if (player.g.armed !== "") {
        if (powerupReady(player.g.armed)) firePowerup(index);
        else player.g.armed = "";
        return;
    }

    let selected = player.g.selected;

    if (selected === -1) {
        player.g.selected = index;
        return;
    }

    if (selected === index) {
        player.g.selected = -1;
        return;
    }

    let distance = Math.abs(selected - index);
    let adjacent =
        (distance === 1 && Math.floor(selected / SIZE) === Math.floor(index / SIZE)) ||
        distance === SIZE;

    if (adjacent) attemptSwap(selected, index);
    else player.g.selected = index;
}

function generateCookieClickables() {
    let clickables = {
        rows: SIZE,
        cols: SIZE,
    };

    // Manual shuffle button (ids 91-94 are outside the 7x7 grid, rendered separately)
    clickables[91] = {
        title: "Shuffle Board",
        display: "Shuffle the cookies",
        unlocked() { return true },
        canClick() { return !cookieBusy },
        onClick() {
            if (cookieBusy) return;
            cookieBusy = true;
            shuffleBoard();
            cookieBusy = false;
        },
        style: { width: "160px", height: "40px", minHeight: "40px" },
    };

    // Powerup buttons
    for (let [id, type, name] of [[92, "blast", "Basket Blast"], [93, "sweep", "Seamless Sweep"]]) {
        clickables[id] = {
            title() { return name },
            display() {
                if (player.g.armed === type) return "Ready! Click a cookie (click again to cancel)";
                if (powerupReady(type)) return "Ready!";
                return "Charging: " + player.g[chargeKey(type)] + " / " + powerupCost(type);
            },
            unlocked() { return hasCookiePowerups() },
            canClick() {
                return !cookieBusy && (player.g.armed === type || powerupReady(type));
            },
            onClick() { togglePowerup(type) },
            style() {
                return {
                    width: "160px",
                    height: "60px",
                    minHeight: "60px",
                    backgroundColor: player.g.armed === type ? "#eebe22" : "",
                };
            },
        };
    }

    // Compact board toggle
    clickables[94] = {
        title: "Compact Board",
        display() { return player.g.compact ? "Switch to large cookies" : "Switch to small cookies" },
        unlocked() { return true },
        canClick() { return true },
        onClick() { player.g.compact = !player.g.compact },
        style: { width: "160px", height: "40px", minHeight: "40px" },
    };

    // 49 cookie clickables
    for (let i = 0; i < 49; i++) {
        clickables[clickableId(i)] = {
            title() { return "" },
            display() {
                return player.g.compact
                    ? COOKIE_LETTERS[player.g.board[i]]
                    : COOKIES[player.g.board[i]];
            },
            unlocked() { return true },
            canClick() { return !cookieBusy },
            onClick() { selectCookie(i) },
            style() {
                let compact = player.g.compact;
                let selected = player.g.selected === i;
                return {
                    width: compact ? "40px" : "75px",
                    height: compact ? "40px" : "60px",
                    minHeight: compact ? "40px" : "60px",
                    margin: "0px",
                    backgroundColor: ICING[player.g.board[i]],
                    fontSize: compact ? "18px" : "11px",
                    fontWeight: compact ? "bold" : "normal",
                    border: selected ? "3px solid #ffffff" : "",
                    boxShadow: selected ? "0 0 10px 3px #ffffff, inset 0 0 8px #ffffff" : "",
                    filter: selected ? "brightness(1.25)" : "",
                    zIndex: selected ? 2 : "",
                    position: "relative",
                };
            },
        };
    }

    return clickables;
}

addLayer("g", {
    name: "gingerbread",
    symbol: "G",
    position: 3,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
        board: generateBoard(),
        selected: -1,
        collections: [0, 0, 0, 0, 0, 0],
        armed: "",
        blastCharge: 0,
        sweepCharge: 0,
        compact: false,
    }},
    color: "#c75000",
    branches: [['li'], ['w']],
    requires: new Decimal("1.3e4"),
    roundUpCost: true,
    resource: "gingerbread",
    baseResource: "Skill Points",
    baseAmount() { return player.sled.wallet },
    type: "static",
    base: 2,
    exponent: 0.05,
    gainMult() {
        let mult = new Decimal(1)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    prestigeButtonText() {
        if (player.g.points.lte(0)) return "Stop by the store and pick up 1 piece of gingerbread. Requires 14000 skill points"

        return "Delicious! You get " 
            + format(new Decimal(1).add(layers.g.gingerbreadBase().add(layers.g.manEffect()).times(layers.g.snowEffect())))
            + " gingerbread per cookie matched.";
    },
    effectDescription() {
        return "which you can earn more of by matching cookies below!"
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
            //layerDataReset("li", keep)
        }
        layerDataReset("g")
    },
    resetsNothing() {
        return true
    },
    canReset() {
        return player.g.points.lte(0) && tmp[this.layer].baseAmount.gte(tmp[this.layer].requires)
    },
    manEffect() {
        eff = new Decimal(player.g.collections[1])
        eff = eff.pow(0.3)
        return Decimal.max(eff,0)
    },
    starEffect() {
        eff = new Decimal(player.g.collections[2])
        eff = eff.add(1).log(2).times(0.1).add(1)
        return eff
    },
    treeEffect() {
        eff = new Decimal(player.g.collections[3])
        eff = eff.add(1).log(3).times(0.1).add(1)
        return eff
    },
    snowEffect() {
        eff = new Decimal(player.g.collections[4])
        eff = eff.pow(0.2)
        return Decimal.max(eff,1)
    },
    caneEffect() {
        eff = new Decimal(player.g.collections[5])
        eff = eff.sqrt()
        return Decimal.min(eff,10)
    },
    gingerbreadBase() {
        if (hasUpgrade("l", 44)) {
            return new Decimal(1).add(upgradeEffect("l", 44));
        }
        return new Decimal(1);
    },

    gingerbreadReward(matchSize, combo, noBatch = false) {
        let baseReward = this.gingerbreadBase().add(this.manEffect());

        let batchBonus = noBatch
            ? new Decimal(1)
            : new Decimal(1.2).add(
                this.starEffect().sub(1).times(Math.max(0, matchSize - 3))
            );

        let comboBonus = new Decimal(1.1).add(
            this.treeEffect().sub(1).times(combo)
        );

        return baseReward
            .times(batchBonus)
            .times(comboBonus)
            .times(this.snowEffect())
            .times(matchSize);
    },
    row: 4,
    hotkeys: [
        {
            key: "g",
            description: "G: Reset for gingerbread (only if you have not yet gained any)",
            onPress() {
                if (canReset(this.layer)) doReset(this.layer)
            }
        },
    ],

    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "blank",
        "prestige-button",
        "blank",

        ["display-text", function() {
            return "Match 3 or more cookies by swapping adjacent ones to sell them and gain gingerbread.<br>"
                + "Click on a cookie, and an orthogonally adjacent cookie to swap them. <br>Valid swaps create a match of at least size 3, horizontally or vertically.<br>"
                + "<br>You have <b><span style='color:#94795f'>" + formatWhole(player.g.collections[1]) + "</span></b> Gingerbread Men, improving base gingerbread per match by <b>+<span style='color:#94795f'>" + format(layers.g.manEffect()) + "</span></b>"
                + "<br>You have <b><span style='color:#d8c412'>" + formatWhole(player.g.collections[2]) + "</b> Stars, improving the Big Batch Bonus by <b><span style='color:#d8c412'>" + format(layers.g.starEffect()) + "</span>x</b>"
                + "<br>You have <b><span style='color:#20bd01'>" + formatWhole(player.g.collections[3]) + "</b> Trees, improving the Consecutive Cookie Combo multiplier by +<b><span style='color:#20bd01'>" + format(layers.g.treeEffect()) + "</span>x</b>"
                + "<br>You have <b><span style='color:#4584e2'>" + formatWhole(player.g.collections[4]) + "</b> Snowflakes, multiplying your gingerbread gain by <b><span style='color:#4584e2'>" + format(layers.g.snowEffect()) + "</span>x</b>"
                + "<br>You have <b><span style='color:#d33737'>" + formatWhole(player.g.collections[5]) + "</b> Candy Canes, increasing the limit of each Gingerbread House by <b><span style='color:#d33737'>" + format(layers.g.caneEffect()) + "</span></b> (max 10)"
                + "<br><br> The Big Batch Bonus multiplies gingerbread gain by <b>" + format(new Decimal(1.2).add(layers.g.starEffect().sub(1))) + "x</b> per cookie in the match above 3."
                + "<br> The Consecutive Cookie Combo multiplies gingerbread gain by <b>" + format(new Decimal(1.1).add(layers.g.treeEffect().sub(1))) + "x</b> per additional match after the first."
        }, {}],
        
        "blank",

        ["row", [["clickable", 91], ["clickable", 94]]],
        ["row", [["clickable", 92], ["clickable", 93]]],
        ["display-text", function() {
            if (!hasCookiePowerups()) return "";
            return "Basket Blast fills a basket of cookies centred at the chosen cookie.<br>Seamless Sweep gives the customer the chosen cookie's whole row and column.";
        }, {}],
        "blank",

        "clickables",

        ["display-text", function() {
            return cookieShuffling
                ? "<b>You can't match any cookies! You begin to shuffle the tin.</b>"
                : "   <br>";
        }, {}],

        "blank",
        "buyables",
        
        "blank",
        
        "blank",
        
        "blank",
        
        "blank",
        
        "blank",
    ],
    infoboxes: {
        lore: {
            title: "Gingerbread Days",
            body() {
                return "Your partner has asked you to join them at their stall at the Christmas market, selling their famous Christmas cookies, each with a different shape and colour of icing. They ask you to speak with everyone and collect the cookies they want from the display. Sell enough cookies, and you'll get enough word of mouth to get more customers. Your personal goal is to collect enough sales to complete your three gingerbread houses for this year. This day is going to be delightfully delicious.";
            },
        },
    },
    layerShown() {
        return player.sled.unlocked
    },
    clickables: generateCookieClickables(),
    buyables: {
        11: {
            title: "Gingerbread Bungalow",
            cost(x) { return new Decimal(2).pow(x).times(4) },
            unlocked() { return true },
            purchaseLimit() {
                return 0 + layers.g.caneEffect().floor().toNumber()
            },
            canAfford() {
                return player.g.points.gte(this.cost())
                    && player.g.buyables[this.id] < this.purchaseLimit()
            },
            buy() {
                if (!this.canAfford()) return;
                player.g.points = player.g.points.sub(this.cost())
                addBuyables("g", this.id, 1)
            },
            effect(x) {
                if(hasUpgrade('mv',32)) return new Decimal(1e5).pow(x).pow(upgradeEffect('mv',32))
                return new Decimal(1e5).pow(x)
            },
            display() {
                return "Multiplies Christmas magic gain by " + this.effect() + "x"
                    + "<br>Owned: " + getBuyableAmount("g", this.id)
                    + "/" + this.purchaseLimit()
                    + "<br>Cost: " + formatWhole(this.cost()) + " gingerbread"
            },
        },
        12: {
            title: "Gingerbread Manor",
            cost(x) { return new Decimal(2.3).pow(x).floor() },
            unlocked() { return true },
            purchaseLimit() {
                return 0 + layers.g.caneEffect().floor().toNumber()
            },
            canAfford() {
                return player.g.points.gte(this.cost())
                    && player.g.buyables[this.id] < this.purchaseLimit()
            },
            buy() {
                if (!this.canAfford()) return;
                player.g.points = player.g.points.sub(this.cost())
                addBuyables("g", this.id, 1)
            },
            effect(x) {
                return new Decimal(0.025).times(x).add(1)
            },
            display() {
                return "Raise cash gain by ^" + this.effect()
                    + "<br>Owned: " + getBuyableAmount("g", this.id)
                    + " / " + this.purchaseLimit()
                    + "<br>Cost: " + formatWhole(this.cost()) + " gingerbread"
            },
        },
        13: {
            title: "Gingerbread Apartment Complex",
            cost(x) { return new Decimal(100).times(x).add(100) },
            unlocked() { return true },
            purchaseLimit() {
                return 0 + layers.g.caneEffect().floor().toNumber()
            },
            canAfford() {
                return player.g.points.gte(this.cost())
                    && player.g.buyables[this.id] < this.purchaseLimit()
            },
            buy() {
                if (!this.canAfford()) return;
                player.g.points = player.g.points.sub(this.cost())
                addBuyables("g", this.id, 1)
            },
            effect(x) {
                eff = new Decimal(2).times(x)
                if (hasUpgrade('n',41)) eff = eff.times(upgradeEffect('n',41))
                return eff
            },
            display() {
                return "Get " + this.effect() + " extra ornaments."
                    + "<br>Owned: " + getBuyableAmount("g", this.id)
                    + " / " + this.purchaseLimit()
                    + "<br>Cost: " + formatWhole(this.cost()) + " gingerbread"
            },
        },
    },
})

const names = [
    "Arya Conrad","Dilan Turner",
    "Brooklyn Harrison",
    "Gavin Alvarez",
    "Leilani Hale",
    "Ezequiel Blevins",
    "Aila Curtis",
    "Muhammad Nichols","Aliyah Proctor",
    "Vance Bennett",
    "Josephine Parrish",
    "Karsyn Erickson",
    "Sabrina Dixon",
    "Camden Galvan","Dallas English",
    "Junior Herring",
    "Denver Pena",
    "Marcus Garza",
    "River Davidson",
    "Dante Luna",
    "Journey Thornton",
    "Malik Melendez",
    "Bethany Horne",
    "Zev Lambert","Nina Manning","Seth Preston",
    "Indie Johnson",
    "Noah Travis","Mazikee Lawson",
    "Lane Gordon",
    "Taylor Pena","Marcus Potts",
    "Ellison Baker",
    "Ezra Solomon","Mylah Goodwin",
    "Kaison Sanford",
    "Emerald Flynn",
    "Kannon Tyler",
    "Helena Goodwin",
    "Kaison Mora","Jemma Hendrix",
    "Korbyn Salgado",
    "Avalynn Bautista","Raul Avery",
    "Meghan Terrell",
    "Jaxen Cannon",
    "Noa Compton",
    "Abner Barton",
    "Danna Clayton",
    "Boston Flowers",
    "Ariya Hood",
    "Brixton Blake",
    "Amanda Adkins",
    "Kylo Owen",
    "Mikayla Stevenson",
    "Callan Lim",
    "Giavanna Maldonado",
    "Javier Vo",
    "Artemis Morrison",
    "Maximus Griffin",
    "Charlie Graham",
    "Giovanni Young",
    "Zoey Hoover",
    "Jaziel Lim",
    "Giavanna Wallace",
    "Chase Patrick",
    "Lyra Herman",
    "Juelz Bass",
    "Zahra Thompson",
    "Theodore Austin",
    "Alivia Hudson",
    "Peter Spencer",
    "Alyssa Morton",
    "Roland Martinez",
    "Harper Garner",
    "Sage Arnold",
    "Finley Costa",
    "Kenji Combs",
    "Irene Pearson",
    "Gunner Ponce",
    "Aileen Cohen",
    "Killian Meadows",
    "Pearl Horton",
    "Garrett Ramos",
    "Alice Bullock",
    "Ben Ballard",
    "Alejandra Gentry",
    "Magnus Fuller",
    "Oakley Anderson",
    "Jacob Dejesus",
    "Julissa Sims",
    "Brian Pitts",
    "Nala Shannon",
    "Eliel Davila",
    "Rayne Oliver",
    "Karson Cook",
    "Aaliyah Wagner",
    "Enzo Holloway",
    "Mae Booth",
    "Chaim Bruce",
    "Marilyn Bowman",
    "Francisco Gates",
    "Melina Salgado",
    "Trace McKay",
    "Leanna Moody",
    "Ryland Snow",
    "Alexia Mack",
    "Esteban Hampton",
    "Leona McCann",
    "Heath Trevino",
    "Priscilla McGuire",
    "Casey Stuart",
    "Stormi Pineda",
    "Gerardo Trevino",
    "Priscilla Salgado",
    "Trace Hurst",
    "Adalee Schultz",
    "Cody Logan",
    "Kora Dixon",
    "Camden Greene",
    "Selena Norris",
    "Cairo Preston",
    "Indie Hart",
    "Joel Middleton",
    "Madalyn Dalton",
    "Fletcher Sexton",
    "Ellen Davidson",
    "Dante Webster",
    "Kensley Banks",
    "Martin Berger",
    "Laylah Huerta",
    "Douglas Pineda",
    "Nola Sexton",
    "Mylo Glass",
    "Clare Rich",
    "Miller Norris",
    "Arielle Weeks",
    "Anders Gentry",
    "Amelie Lara",
    "Caiden Lu",
    "Emani Walter",
    "Lochlan Lamb",
    "Amaia Christensen",
    "Gregory Arroyo",
    "Kyra Hull",
    "Salem Barnes",
    "Liliana Mosley",
    "Rayden Wheeler",
    "Sydney Thomas",
    "Logan Everett",
    "Noah Parks",
    "Gianni Harper",
    "Ana Young",
    "Asher McCann",
    "Joyce Simpson",
    "Elliott Mullins",
    "Maliyah Shepherd",
    "Ronald Weeks",
    "Karen Brennan",
    "Curtis Avery",
    "Meghan Foley",
    "Mohammad Nava",
    "Scout Thompson",
    "Theodore McBride",
    "Kelsey Shannon",
    "Eliel Felix",
    "Paisleigh Marin",
    "Aldo Xiong",
    "Amayah Valencia",
    "Dax Lowery",
    "Estelle White",
    "Aiden Reilly",
    "Tori West",
    "Diego Rodriguez",
    "Evelyn Lynn",
    "Zechariah Villa",
    "Johanna Magana",
    "Rey Marin",
    "Celia Hart",
    "Joel Weeks",
    "Karen Kim",
    "Roman Kirby",
    "Skyla Humphrey",
    "Krew McPherson",
    "Emmaline Underwood",
    "Reece Lamb",
    "Amaia Farrell",
    "Ty Esparza",
    "Ramona Travis",
    "Willie Hoffman",
    "Aspen Davis",
    "Lucas Tapia",
    "Michaela Moore",
    "Levi Simon",
    "Kalani Navarro",
    "Reid Rowe",
    "Matilda Fleming",
    "Fernando Schwartz",
    "Lilliana Jaramillo",
    "Riggs Colon",
    "Remy Garrett",
    "Kairo Weber",
    "Alayah McClure",
    "Reese Valdez",
    "Diana Hahn",
    "Kabir Cox",
    "Sadie Esparza",
    "Carl Sanders",
    "Everleigh Powell",
    "Bennett Wong",
    "Adelaide Kaur",
    "Augustine Frost",
    "Paula Odom",
    "Kylian Love",
    "Avianna Bauer",
    "Kieran Fisher",
    "Arya Villalobos",
    "Reuben Benjamin",
    "Jianna Park",
    "Daxton Juarez",
    "Juliet O'Neill",
    "Marcel Briggs",
    "Alia Lowery",
    "Jaxxon Estrada",
    "Sawyer Schultz",
    "Cody Porter",
    "Ryleigh Lopez",
    "Michael Mora",
    "Jemma Larson",
    "Rafael Pittman",
    "Marie McBride",
    "Denver Chan",
    "Hattie Nelson",
    "Dylan Kim",
    "Gabriella Klein",
    "Marco Hampton",
    "Leona Carson",
    "Ares Bruce",
    "Marilyn Lloyd",
    "Zaire Rivers",
    "Kiana Woods",
    "Zion Juarez",
    "Juliet Mitchell",
    "Jaxon Pearson",
    "Kiara Doyle",
    "Kashton Mueller",
    "Imani Thompson",
    "Theodore Miller",
    "Isabella Ashley",
    "Kylen Dean",
    "Julianna Stout",
    "Callahan Davila",
    "Rayne Cross",
    "Fabian Kelly",
    "Ruby Daugherty",
    "Turner Sosa",
    "Cassandra Clay",
    "Yosef McMillan",
    "Oakleigh Eaton",
    "Leighton Gallagher",
    "Elliott Mayer",
    "Yahir Gill",
    "Jordan Madden",
    "Everest O'Neill",
    "Kenna Hull",
    "Salem Quintana",
    "Kenia Miranda",
    "Rory Lamb",
    "Amaia McGee",
    "Conner Morgan",
    "Delilah Guevara",
    "Tommy Hopkins",
    "Gabriela Arellano",
    "Kellan Patrick",
    "Lyra Acevedo",
    "Dakari Branch",
    "Luisa Huerta",
    "Douglas Trujillo",
    "Danielle Nava",
    "Stefan Pennington",
    "Yareli McCarty",
    "Blaise Bennett",
    "Josephine Morgan",
    "Hunter Good",
    "Nathalia Rivera",
    "Charles Howell",
    "Mckenna Beil",
    "Ariel Gould",
    "Violeta Baldwin",
    "Jaiden Kennedy",
    "Brianna Suarez",
    "Soren Clements",
    "Cara Hodges",
    "Alonzo Olsen",
    "Oaklyn Franco",
    "Gage Montgomery",
    "Evangeline Knapp",
    "Boden Wise",
    "Mira Huynh",
    "Layton Ochoa",
    "Luciana Haynes",
    "Kason Keller",
    "Logan O'Connor",
    "Princeton Benjamin",
    "Jianna Sierra",
    "Dayton Phan",
    "Elsa Massey",
    "Donald Ferguson",
    "Juliana Carr",
    "Kash Clay",
    "Aliana Manning",
    "Seth Aguirre",
    "Ariah Herman",
    "Juelz Meadows",
    "Pearl Woods",
    "Zion Leblanc",
    "Novalee Horne",
    "Zev Simpson",
    "Anastasia Jackson",
    "Sebastian Richardson",
    "Allison Hogan",
    "Sonny Vega",
    "Dakota Bridges",
    "Mohammed Bridges",
    "Elora Franklin",
    "Simon Burnett",
    "Emberly Parsons",
    "Lewis Ramos",
    "Alice Herman",
    "Juelz Waller",
    "Whitley McCall",
    "Kiaan Escobar",
    "Erin Bentley",
    "Randy Cortez",
    "Haven Sampson",
    "Cain Parker",
    "Aubrey Patterson",
    "Amir Scott",
    "Aurora Robles",
    "Otto Porter",
    "Ryleigh Bernal",
    "Eithan Huffman",
    "Hayley Glass",
    "Allan Wolfe",
    "Hallie Chase",
    "Otis Guzman",
    "Ashley Trejo",
    "Wesson Good",
    "Nathalia Barker",
    "Kade Ali",
    "Zelda Brandt",
    "Damir Guerrero",
    "Margot McConnell",
    "London O'Connell",
    "Jillian Hail",
    "Hector Beck",
    "Gia Zavala",
    "Dillon Smith",
    "Olivia Mayo",
    "Jericho Molina",
    "Alexandria Hayes",
    "Legend Frank",
    "Dior Lewis",
    "Wyatt Gregory",
    "Alaya Costa",
    "Kenji Stephens",
    "Millie Salas",
    "Zaiden Villegas",
    "Jessie Vang",
    "Jimmy Savage",
    "Louise Allison",
    "Dennis Weaver",
    "Teagan Todd",
    "Baylor Hicks",
    "Alina Hodge",
    "Reign Cordova",
    "Florence Swanson",
    "Hugo Hensley",
    "Malaya Rowland",
    "Eliezer Morris",
    "Genesis Pugh",
    "Judson Liu",
    "Kate Chandler",
    "Royal Li",
    "Paige Underwood",
    "Reece Maynard",
    "Carolyn Juarez",
    "Joaquin Lim",
    "Giavanna Wilkinson",
    "Leonard Yu",
    "Navy Brown",
    "Elijah Price",
    "Piper Moss",
    "Porter Bernard",
    "Barbara Trejo",
    "Wesson Cabrera",
    "Daleyza Cox",
    "Connor Pratt",
    "Ailani Young",
    "Asher Harrison",
    "Jasmine Carlson",
    "Paul Burnett",
    "Emberly Rivas",
    "Damon McLaughlin",
    "Stephanie Gallegos",
    "Jonas Ray",
    "Ruth Barnes",
    "Damian Molina",
    "Alexandria Caldwell",
    "Rylan Brock",
    "Jada Barnes",
    "Damian Melendez",
    "Bethany Snow",
    "Houston Krueger",
    "Kamari Peralta",
    "Dangelo Jarvis",
    "Elisabeth Proctor",
    "Vance Gould",
    "Violeta Allison",
    "Dennis Gonzalez",
    "Abigail Escobar",
    "Zachariah Gonzalez",
    "Abigail Avery",
    "Jakari Baxter",
    "Lara Morales",
    "Aaron Payne",
    "London Hardin",
    "Hassan Jennings",
    "Palmer Wilkins",
    "Yusuf Gaines",
    "Aya Burgess",
    "Kolton James",
    "Quinn Moreno",
    "Myles Sierra",
    "Marceline Blackburn",
    "Zahir Delgado",
    "Alani McDaniel",
    "Major Hopkins",
    "Gabriela Walsh",
    "Bodhi Hudson",
    "Kamila Pitts",
    "Trey Johnson",
    "Emma Pruitt",
    "Gatlin Vaughn",
    "Reign Wiggins",
    "Azariah Morris",
    "Genesis Luna",
    "Erick Durham",
    "Tiffany Pierce",
    "Nicolas Melendez",
    "Bethany Harris",
    "Samuel Roy",
    "Savanna McConnell",
    "London Stanton",
    "Jaycee Bates",
    "Ellis Vasquez",
    "Rose Rivas",
    "Damon Hampton",
    "Leona Compton",
    "Abner Estrada",
    "Sawyer Hogan",
    "Sonny Fox",
    "Juliette Madden",
    "Everest Fisher",
    "Arya Silva",
    "Luka Bravo",
    "Amoura Colon",
    "Bruce Carpenter",
    "Lilly Booth",
    "Chaim Lindsey",
    "Colette George",
    "Mark Combs",
    "Irene Singh",
    "Louis Howell",
    "Mckenna Sullivan",
    "Evan Woodard",
    "Aubrie Maldonado",
    "Javier Dorsey",
    "Addyson Roth",
    "Roy Swanson",
    "Helen Velazquez",
    "Drew Watkins",
    "Lola Snow",
    "Houston Nguyen",
    "Nova Gross",
    "Quinn Charles",
    "Jenna Wilkins",
    "Yusuf McCormick",
    "Macie Wilson",
    "Daniel Lane",
    "Amy Valdez",
    "Kyler Patrick",
    "Lyra Butler",
    "Ryder Smith",
    "Olivia Burns",
    "August Patterson",
    "Kaylee Stevenson",
    "Callan Butler",
    "Athena Yates",
    "Braylon Chandler",
    "Viviana Glenn",
    "Zaid Fletcher",
    "Anaya Rasmussen",
    "Will Ingram",
    "Katie Washington",
    "Juan Rodgers",
    "Selah Saunders",
    "Kasen Ware",
    "Eileen Truong",
    "Ayan Newman",
    "Oaklynn Walker",
    "Luke Marsh",
    "Adelina Gillespie",
    "Forest Blake",
    "Amanda Hale",
    "Ezequiel James",
    "Quinn Buck",
    "Jon McLean",
    "Sky Cohen",
    "Killian Abbott",
    "Melany Dyer",
    "Atreus Goodwin",
    "Shiloh Fields",
    "Clayton Dickson",
    "Emmalynn Phan",
    "Maison Mayo",
    "Aarya Howard",
    "Jeremiah Lynch",
    "Malia Frederick",
    "Kase Galvan",
    "Dallas Malone",
    "Ruben Lamb",
    "Amaia Stevens",
    "Zachary Barton",
    "Danna Watkins",
    "Nash Logan",
    "Kora Moon",
    "Nova May",
    "Adriana Kaur",
    "Augustine Richard",
    "Davina Herrera",
    "River McMillan",
    "Oakleigh Whitaker",
    "Keith Hester",
    "Zendaya Turner",
    "Joshua Callahan",
    "Kimber Liu",
    "Pedro Contreras",
    "Daniela Zhang",
    "Isaias Hoover",
    "Virginia Kramer",
    "Kylan Sloan",
    "Selene Villarreal",
    "Nikolai Harper",
    "Ana Sanchez",
    "Joseph Gomez",
    "Natalie Howe",
    "Alaric Winters",
    "Kataleya Wall",
    "Issac McKinney",
    "Gwendolyn Boone",
    "Mauricio Espinosa",
    "Braylee Byrd",
    "Cristian Deleon",
    "Gabrielle Quintero",
    "Thatcher Hester",
    "Zendaya Dawson",
    "Iker McGee",
    "Kayleigh Goodwin",
    "Kaison King",
    "Victoria Shannon",
    "Eliel Kelly",
    "Ruby Calhoun",
    "Gary Brennan",
    "Elodie Rowe",
    "Kamden Evans",
    "Eliana Davila",
    "Grey Vazquez",
    "Journee Taylor",
    "Jackson Quintana",
    "Kenia Soto",
    "Barrett Malone",
    "Skyler Arnold",
    "Abraham Newton",
    "Braelynn Graham",
    "Giovanni Ramsey",
    "Lyric Barnett",
    "Stephen Potts",
    "Ellison Whitaker",
    "Keith Lucas",
    "Phoenix Solomon",
    "Musa Harmon",
    "Maren Mayo",
    "Jericho Person",
    "Dylan Proctor",
    "Vance Odom",
    "Laylani Solomon",
    "Musa Good",
    "Nathalia Beasley",
    "Stanley Saunders",
    "Meadow Valentine",
    "Demetrius Vance",
    "Maxine Garza",
    "Judah Delacruz",
    "Celine Patel",
    "Parker Tucker",
    "Esther Herring",
    "Henrik Dickson",
    "Emmalynn Ross",
    "Wesley Bean",
    "Jenesis Moses",
    "Niklaus Palmer",
    "Juniper Murray",
    "Ashton Welch",
    "Amira Raymond",
    "Maurice Simon",
    "Kalani Tanner",
    "Bruno Blevins",
    "Aila Norris",
    "Cairo Reyna",
    "Luella Johnson",
    "Noah Medrano",
    "Halle Morton",
    "Roland Stark",
    "Kamilah Durham",
    "Kellen Cantrell",
    "Yamileth Walls",
    "Larry Elliott",
    "Noelle Chandler",
    "Royal Case",
    "Cleo Gaines",
    "Talon George",
    "Adelyn Brady",
    "Reed House",
    "Sariah Kelly",
    "Cooper Yoder",
    "Emerie Orozco",
    "Keanu Murillo",
    "Mikaela Figueroa",
    "Spencer Ramos",
    "Alice Avery",
    "Jakari Cole",
    "Margaret Case",
    "Bentlee Hampton",
    "Leona Ware",
    "Tadeo Cross",
    "Nayeli Clarke",
    "Stetson Noble",
    "Hunter O'Connor",
    "Princeton Dalton",
    "Lilian Brandt",
    "Damir Ashley",
    "Khalani Orozco",
    "Keanu Ballard",
    "Alejandra Jennings",
    "Corbin Roach",
    "Lyanna Eaton",
    "Leighton Sloan",
    "Selene Santiago",
    "Beckham Murray",
    "Faith Floyd",
    "Pierce Fernandez",
    "Amara Sims",
    "Brian McPherson",
    "Emmaline Delgado",
    "Colt Blair",
    "Frances Parker",
    "Caleb Jackson",
    "Avery Magana",
    "Rey McFarland",
    "Annika Avalos",
    "Coen Jones",
    "Sophia Shaffer",
    "Dexter Costa",
    "Robin Wagner",
    "Enzo Duarte",
    "Kynlee Henry",
    "Carlos Hensley",
    "Malaya Rice",
    "Graham Sandoval",
    "Elsie Klein",
    "Marco Ryan",
    "Morgan Manning",
    "Seth Garrison",
    "Cadence Goodwin",
    "Kaison Boyle",
    "Aliya Allen",
    "Carter Horne",
    "Marlowe Chase",
    "Otis Rocha",
    "Emmie Swanson",
    "Hugo Moody",
    "Elaine Avalos",
    "Coen Rosas",
    "Joelle Bruce",
    "Uriah Griffin",
    "Charlie Estrada",
    "Phoenix McCormick",
    "Macie Scott",
    "Leo Hall",
    "Leah Fuller",
    "Andre Kramer",
    "Hanna Bradshaw",
    "Emory Cherry",
    "Nyomi Garrett",
    "Kairo Osborne",
    "Shelby Morgan",
    "Hunter Reid",
    "Charlee Stevens",
    "Zachary Blackburn",
    "Frida Newton",
    "Santino Guerrero",
    "Margot Quintana",
    "Kelvin Hodges",
    "Eve Boyd",
    "Dean Donaldson",
    "Natasha Ford",
    "Luis Terry",
    "Wren Kaur",
    "Augustine Xiong",
    "Amayah Villa",
    "Clay Dawson",
    "Veronica Flynn",
    "Kannon Hudson",
    "Kamila Lester",
    "Lee Ayers",
    "Simone Chambers",
    "Orion Sutton",
    "Izabella Cisneros",
    "Alden Bradford",
    "Rhea Dorsey",
    "Enoch Hodges",
    "Eve Case",
    "Bentlee Love",
    "Avianna Whitney",
    "Jeffery Lopez",
    "Gianna Savage",
    "Keaton Nixon",
    "Deborah Rowland",
    "Eliezer Brock",
    "Jada Hubbard",
    "Forrest White",
    "Layla Garza",
    "Judah Garner",
    "Jacqueline Black",
    "Matteo Ibarra",
    "Madilynn Morrow",
    "Kyree Robertson",
    "Harmony Edwards",
    "Adrian Vance",
    "Maxine Solomon",
    "Musa Ho",
    "Calliope Hopkins",
    "Ali Daugherty",
    "Magdalena Manning",
    "Seth Berg",
    "Emmalyn Cuevas",
    "Brecken Patton",
    "Lorelei Hahn",
    "Kabir Khan",
    "Mabel Yu",
    "Bryant Beasley",
    "Jaylah Lozano",
    "Boone Brewer",
    "Thea Paul",
    "Noel Horton",
    "Aitana Horton",
    "Garrett Mitchell",
    "Willow Phelps",
    "Hamza Meza",
    "Rosa Jenkins",
    "Declan Conway",
    "Ryann Harmon",
    "Roberto Baxter",
    "Lara Fischer",
    "Leonidas Nunez",
    "Mya Hess",
    "Lawrence Enriquez",
    "Nellie Solis",
    "Ronin Wilkins",
    "Amalia Brennan",
    "Curtis Acosta",
    "Kaia Camacho",
    "Tatum Santiago",
    "Nyla Harrison",
    "Gavin Cervantes",
    "Aylin Andrade",
    "Abdiel Everett",
    "Noah French",
    "Corey Harmon",
    "Maren Garrett",
    "Kairo Keller",
    "Logan Chang",
    "Ari Beard",
    "Ezra Ingram",
    "Tripp Kane",
    "Ellianna Perez",
    "Owen Gallagher",
    "Elliott Guevara",
    "Tommy Roy",
    "Savanna Johnson",
    "Noah Neal",
    "Talia Hendrix",
    "Korbyn Montgomery",
    "Evangeline Sparks",
    "Drake Jaramillo",
    "Guadalupe Esquivel",
    "Bridger O'Neal",
    "Treasure Walter",
    "Lochlan Morrison",
    "Rebecca Gilmore",
    "Vihaan Cline",
    "Lina James",
    "Jaxson Turner",
    "Brooklyn Thompson",
    "Theodore Bean",
    "Jenesis Wood",
    "Carson McFarland",
    "Annika Jaramillo",
    "Riggs Cline",
    "Lina Fleming",
    "Fernando Hickman",
    "Scarlette Carter",
    "Maverick McCarty",
    "Halo Roach",
    "Caspian McBride",
    "Kelsey Dejesus",
    "Rio Villegas",
    "Jessie Herring",
    "Henrik Paul",
    "Daphne Huynh",
    "Layton Mason",
    "Sienna Moreno",
    "Myles Jacobson",
    "Royal Sanders",
    "Jose Hebert",
    "Kyleigh Jones",
    "William Sherman",
    "Addilyn Palacios",
    "Thaddeus Savage",
    "Louise Willis",
    "Remington Walter",
    "Penny Valdez",
    "Kyler Wyatt",
    "Liberty Stone",
    "Finn Eaton",
    "Miley Andersen",
    "Alistair Cordova",
    "Florence Washington",
    "Juan Mills",
    "June Bentley",
    "Randy Weiss",
    "Lennox Galindo",
    "Salvatore Daugherty",
    "Magdalena Macias",
    "Moshe Atkins",
    "Mina Perez",
    "Owen Dawson",
    "Veronica Miranda",
    "Rory McCormick",
    "Macie Gillespie",
    "Forest Chambers",
    "Makayla Cooper",
    "Jonathan Smith",
    "Olivia Lane",
    "Matias Weeks",
    "Karen Mack",
    "Esteban Ahmed",
    "Jolie Sharp",
    "Royce Lowery",
    "Estelle Glenn",
    "Zaid Stanton",
    "Jaycee Schroeder",
    "Izaiah Frederick",
    "Sariyah Christensen",
    "Gregory Flowers",
    "Ariya Moran",
    "Tate Ellison",
    "Raina Jordan",
    "Sawyer Richards",
    "Trinity Aguirre",
    "Andy Schultz",
    "Briella Cervantes",
    "Kamari Bradley",
    "Vanessa Kane",
    "Brock Brennan",
    "Elodie Casey",
    "Armando Pittman",
    "Marie Quintero",
    "Thatcher Wall",
    "Jayda Hartman",
    "Baker Phillips",
    "Naomi Diaz",
    "Nathan Weber",
    "Alayah Huff",
    "Finnley Chase",
    "Angie McConnell",
    "London Blanchard",
    "Layne Walsh",
    "Bodhi Hoover",
    "Virginia Harding",
    "Brodie Maddox",
    "Zainab Perry",
    "Waylon Fry",
    "Clarissa Castillo",
    "Kai Reynolds",
    "Isabelle Romero",
    "Bryson Stephenson",
    "Khaleesi Carrillo",
    "Wade Dominguez",
    "Raegan Hancock",
    "Rex Sampson",
    "Meilani Gomez",
    "Isaiah Shields",
    "Analia Steele",
    "Elian Bean",
    "Jenesis Walton",
    "Dominick Lane",
    "Amy Randall",
    "Trenton Rivera",
    "Lillian Leblanc",
    "Braden Marks",
    "Monica Mendoza",
    "Dominic Ward",
    "Ariana Stokes",
    "Santana Villanueva",
    "Monroe Gallegos",
    "Jonas Jackson",
    "Avery Solomon",
    "Musa Lugo",
    "Kaylie Lambert",
    "Mario Schmidt",
    "Kimberly Mack",
    "Esteban Hodges",
    "Eve Anderson",
    "Jacob Finley",
    "Jovie Stein",
    "Creed Baxter",
    "Lara Boyer",
    "Zeke Shannon",
    "Harlee Wang",
    "Cohen Lambert",
    "Nina Ryan",
    "Timothy Acevedo",
    "Ashlynn Malone",
    "Ruben Sexton",
    "Ellen Jennings",
    "Corbin Howe",
    "Persephone Villa",
    "Clay Bryant",
    "Parker Shannon",
    "Eliel Barrett",
    "Kendall Russell",
    "Weston Larson",
    "Alayna Holland",
    "Brady Tate",
    "Skye Mathis",
    "Gustavo Macias",
    "Adley Castro",
    "Jasper Church",
    "Ayleen Hendricks",
    "Dash Lugo",
    "Kaylie Sampson",
    "Cain Bush",
    "Everlee Cantu",
    "Anakin Coleman",
    "Julia Cole",
    "Nathaniel Reed",
    "Valentina Koch",
    "Salvador Donaldson",
    "Natasha Zavala",
    "Dillon Walter",
    "Penny Woodward",
    "Jeremias Sosa",
    "Cassandra Hopkins",
    "Ali Ware",
    "Eileen Brandt",
    "Damir Rollins",
    "Araceli McCullough",
    "Briar Gutierrez",
    "Savannah Orr",
    "Benicio Oliver",
    "Camille Frank",
    "Braylen Stafford",
    "Bridget Howard",
    "Jeremiah Bartlett",
    "Aubrielle Mitchell",
    "Jaxon Duran",
    "Willa Jefferson",
    "Raylan Donovan",
    "Azariah Bernal",
    "Eithan Goodwin",
    "Shiloh Cherry",
    "Rome Patterson",
    "Kaylee Patterson",
    "Amir Moon",
    "Naya Gillespie",
    "Forest Solis",
    "Miracle Hamilton",
    "Jason Rivas",
];

addLayer("le", {
    name: "letters",
    symbol: "LE",
    position: 4,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
        spirit: new Decimal(0),
        queue: [],
        bins: {
            11: null, 12: null, 13: null, 14: null,
            21: null, 22: null, 23: null, 24: null,
            31: null, 32: null, 33: null,
            41: null, 42: null, 43: null, 44: null,
            51: null, 52: null, 53: null, 54: null,
        },
        wrongSort: {},
        automationTimers: {
            1: 0,
            2: 0,
            3: 0,
        },
    }},
    color: "#177c30",
    branches: [['w']],
    requires() {
        if (player.le.best.gte(1)) return new Decimal(0)
        return new Decimal("1.4e4")
    },
    roundUpCost: true,
    resource: "letters",
    baseResource: "gingerbread",
    baseAmount() { return player.g.points },
    type: "normal",
    base: 2,
    exponent: 0.05,
    gainMult() {
        let mult = new Decimal(1)
        return mult
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
            //layerDataReset("li", keep)
        }
        layerDataReset("le")
    },
    gainExp() {
        return new Decimal(1)
    },
    prestigeButtonText() {
        if (player.le.best.lte(0)) return "Grab 1 letter and start sorting. Requires 15000 gingerbread"

        if (hasUpgrade('le',32)) return "Collect 25 letters to sort (sort the ones you have before you take more!)"
        if (hasUpgrade('le',31)) return "Collect 5 letters to sort (sort the ones you have before you take more!)"
        return "Collect 1/5/25 letters to sort (sort the ones you have before you take more!)"
    },
    effect() {
        if (hasUpgrade('mv',33)) return Decimal.max(1,bonusSpirit()).pow(2).pow(upgradeEffect('mv',33))
        return Decimal.max(1,bonusSpirit()).pow(2)
    },
    effectDescription() {
        return "and <b>" + formatWhole(player.le.spirit) + "</b> Christmas spirit from sorting them properly."
            + "<br>Christmas spirit boosts Christmas cheer gain by " + format(tmp.le.effect) + "x"
            + "<br>Each sorted letter earns <b>" + format(layers.le.getSpiritMultiplier()) + "</b> Christmas spirit at base (x10 for each extra bin)"
    },
    resetsNothing() {
        return true
    },
    canReset() {
        return player.le.points.lte(0) && tmp[this.layer].baseAmount.gte(tmp[this.layer].requires)
    },
    update(diff) {
        let speed = hasUpgrade("le", 24) ? 5 : 1
        let interval = 1 / speed

        // Process later sorting stages first.
        let automation = [
            { stage: 3, upgrade: 23 },
            { stage: 2, upgrade: 22 },
            { stage: 1, upgrade: 21 },
        ]

        for (let step of automation) {
            if (!hasUpgrade("le", step.upgrade)) continue

            player.le.automationTimers[step.stage] += diff

            while (player.le.automationTimers[step.stage] >= interval) {
                if (!layers.le.automateStep(step.stage)) {
                    player.le.automationTimers[step.stage] = 0
                    break
                }

                player.le.automationTimers[step.stage] -= interval
            }
        }

        // Automatically collect another batch when the current batch is finished.
        if (
            hasUpgrade("le", 34) &&
            player.le.points.lte(0) &&
            player.le.queue.length === 0 &&
            Object.values(player.le.bins).every(letter => letter === null)
        ) {
            doReset("le")
        }
    },
    onPrestige() {
        let amount = hasUpgrade("le", 32) ? 25 : hasUpgrade("le", 31) ? 5 : 1

        for (let i = 0; i < amount; i++) {
            player.le.queue.push(layers.le.makeLetter())
        }

        layers.le.fillIntake()
    },
    row: 4,
    hotkeys: [
        {
            key: "e",
            description: "E: Reset to collect letters",
            onPress() {
                if (canReset(this.layer)) doReset(this.layer)
            }
        },
    ],
    getResetGain() {
        if (hasUpgrade('le',32)) return new Decimal(25)
        if (hasUpgrade('le',31)) return new Decimal(5)
        return new Decimal(1)
    },
    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "blank",
        "prestige-button",
        "blank",
        ["display-text",
            function() {return "Click on a sorting bin with a letter in it to sort it into the correct bin." },
                {}],
        ["display-text",
            function() {return "A sorted letter earns you a base of 1 Christmas spirit from the child who wrote it." },
                {}],
        ["display-text",
            function() {return "Every extra bin the letter gets sorted into gets a x10 bonus." },
                {}],
        "clickables",
        "blank",
        "upgrades",
        "blank",
        "blank",
        "blank",
        "blank",
        "blank",
    ],
    infoboxes: {
        lore: {
            title: "Please Send This To Santa",
            body() {
                return "Today, you are volunteering at a children's charity, sorting letters that are being dropped off to be sent to the North Pole. When you arrive, the head organizer asks you to help them sort the letters faster, and get everyone in the Christmas spirit. You agree, and the organizer hands you a piece of paper. You look at him puzzled. It's for you, to write your own letter to Santa. You chuckle to yourself, but agree. You ask Santa to bring Christmas cheer to all, and to make sure to preserve the Christmas magic for all the kids of the world. You seal up your envelope, hand it off, and get to work. Those letters won't sort themselves!";
            },
        },
    },
    layerShown() {
        return player.sled.unlocked
    },
    makeLetter() {
        let fullName = names[Math.floor(Math.random() * names.length)];
        let nameParts = fullName.split(" ");

        return {
            firstName: nameParts[0],
            lastName: nameParts.slice(1).join(" "),
            age: Math.floor(Math.random() * 15) + 4,
            homeCode: Math.floor(Math.random() * 1000000)
                .toString()
                .padStart(6, "0"),
        };
    },
    fillIntake() {
        if (player.le.bins[32] === null && player.le.queue.length > 0) {
            player.le.bins[32] = player.le.queue.shift();
        }
    },
    getSpiritMultiplier() {
        let mult = new Decimal(1);
        if (hasUpgrade("le", 41)) mult = mult.times(2);
        if (hasUpgrade("le", 42)) mult = mult.times(2.5);
        if (hasUpgrade("le", 43)) mult = mult.times(3);
        if (hasUpgrade("le", 44)) mult = mult.times(3.5);
        if (hasUpgrade("l", 45)) mult = mult.times(upgradeEffect('l',45));
        if (getBuyableAmount("y", 53).gte(1)) {
            if (hasUpgrade("le", 51)) mult = mult.times(4);
            if (hasUpgrade("le", 52)) mult = mult.times(4.5);
            if (hasUpgrade("le", 53)) mult = mult.times(5);
            if (hasUpgrade("le", 54)) mult = mult.times(5.5);
        }
        return mult;
    },
    completeSort(parent, id) {
        let letter = player.le.bins[parent]

        if (!letter || !layers.le.letterMatches(id, letter)) return false

        if (layers.le.hasUnlockedChildren(id)) {
            if (player.le.bins[id] !== null) return false

            player.le.bins[parent] = null
            player.le.bins[id] = letter
        } else {
            player.le.bins[parent] = null
            player.le.points = player.le.points.sub(1).max(0)

            let baseSpirit = new Decimal(
                [31, 33].includes(id) ? 1 :
                [22, 23, 42, 43].includes(id) ? 10 : 100
            )

            let spiritGain = baseSpirit.times(layers.le.getSpiritMultiplier())

            player.le.spirit = player.le.spirit.add(spiritGain)
        }

        if (parent === 32) {
            layers.le.fillIntake()
        }

        return true
    },
    automateStep(stage) {
        let sources = {
            1: [32],
            2: [31, 33],
            3: [22, 23, 42, 43],
        }

        if (!sources[stage]) return false

        for (let parent of sources[stage]) {
            let letter = player.le.bins[parent]
            if (!letter) continue

            for (let child of layers.le.getChildren(parent)) {
                if (!layers.le.isClickableUnlocked(child)) continue
                if (!layers.le.letterMatches(child, letter)) continue

                if (layers.le.completeSort(parent, child)) {
                    return true
                }
            }
        }

        return false
    },
    getChildren(id) {
        const children = {
            32: [31, 33],
            31: [22, 42],
            33: [23, 43],
            22: [11, 12, 21],
            23: [13, 14, 24],
            42: [41, 51, 52],
            43: [44, 53, 54],
        }

        return children[id] || []
    },
    getParent(id) {
        const parents = {
            31: 32,
            33: 32,
            22: 31,
            42: 31,
            23: 33,
            43: 33,
            11: 22,
            12: 22,
            21: 22,
            13: 23,
            14: 23,
            24: 23,
            41: 42,
            51: 42,
            52: 42,
            44: 43,
            53: 43,
            54: 43,
        }

        return parents[id]
    },
    isClickableUnlocked(id) {
        if ([31, 32, 33].includes(id)) return true

        if ([22, 42].includes(id)) return hasUpgrade("le", 11)
        if ([23, 43].includes(id)) return hasUpgrade("le", 12)

        if ([13, 14, 24, 11, 12, 21].includes(id)) {
            return hasUpgrade("le", 13)
        }

        if ([41, 44, 51, 52, 53, 54].includes(id)) {
            return hasUpgrade("le", 14)
        }

        return false
    },
    hasUnlockedChildren(id) {
        return layers.le.getChildren(id).some(child =>
            layers.le.isClickableUnlocked(child)
        )
    },
    letterMatches(id, letter) {
        if (!letter) return false

        let first = letter.firstName.toUpperCase()
        let last = letter.lastName.toUpperCase()
        let firstInitial = first.charAt(0)
        let lastInitial = last.charAt(0)
        let code = Number(letter.homeCode)

        switch (id) {
            // Last-name sorting (effects swapped from the age bins)
            case 11:
                return last.slice(0, 2) >= "AA" && last.slice(0, 2) <= "GO"
            case 12:
                return last.slice(0, 2) >= "GR" && last.slice(0, 2) <= "OC"
            case 21:
                return last.slice(0, 2) >= "OD" && last.slice(0, 2) <= "ZY"

            // Home-code sorting
            case 13:
                return code <= 349999
            case 14:
                return code >= 350000 && code <= 699999
            case 22:
                return code <= 499999
            case 24:
                return code >= 700000
            case 42:
                return code >= 500000

            // Last-name sorting
            case 23:
                return lastInitial >= "N" && lastInitial <= "Z"
            case 43:
                return lastInitial >= "A" && lastInitial <= "M"

            // First-name sorting
            case 31:
                return firstInitial >= "A" && firstInitial <= "M"
            case 33:
                return firstInitial >= "N" && firstInitial <= "Z"
            case 41:
                return first >= "A" && first <= "DAU"
            case 51:
                return first >= "DAV" && first <= "JOZ"
            case 52:
                return first >= "JUA" && first <= "Z"

            // Age sorting (effects swapped from the surname bins)
            case 44:
                return letter.age >= 12
            case 53:
                return letter.age >= 7 && letter.age <= 11
            case 54:
                return letter.age <= 6
        }

        return false
    },
    letterDescription(letter) {
        if (!letter) return "Empty"

        return "Name: " + letter.firstName + " " + letter.lastName
            + "\nAge: " + letter.age
            + "\nHome code: " + letter.homeCode
    },
    clickables: (() => {
        function makeSortingClickable(id, title, branches) {
            return {
                title: title,
                unlocked() {
                    return layers.le.isClickableUnlocked(id)
                },
                canClick() {
                    let parent = layers.le.getParent(id)
                    if (parent === undefined) return false

                    let letter = player.le.bins[parent]
                    if (!letter) return false

                    if (player.le.wrongSort[id] && Date.now() < player.le.wrongSort[id]) {
                        return false
                    }

                    if (layers.le.hasUnlockedChildren(id)) {
                        return player.le.bins[id] === null
                    }

                    return true
                },
                branches: branches,
                onClick() {
                    let parent = layers.le.getParent(id)
                    if (parent === undefined) return

                    let letter = player.le.bins[parent]
                    if (!letter) return

                    if (!layers.le.letterMatches(id, letter)) {
                        player.le.wrongSort[id] = Date.now() + 2000
                        return
                    }

                    layers.le.completeSort(parent, id)
                },
                display() {
                    if (player.le.wrongSort[id] && Date.now() < player.le.wrongSort[id]) {
                        return "Wrong sort! Try again."
                    }

                    if (layers.le.hasUnlockedChildren(id)) {
                        return layers.le.letterDescription(player.le.bins[id])
                    }

                    return ""
                },
                style() {
                    return {
                        margin: "5px",
                    }
                },
            }
        }

        return {
            11: makeSortingClickable(11, "Last Name AA-GO", [[22]]),
            12: makeSortingClickable(12, "Last Name GR-OC", [[22]]),
            13: makeSortingClickable(13, "Home Code <= 349999", [[23]]),
            14: makeSortingClickable(14, "Home Code >= 350000 and Home Code <= 699999", [[23]]),
            21: makeSortingClickable(21, "Last name OD-ZY", [[22]]),
            22: makeSortingClickable(22, "Home Code: <=499999", [[31]]),
            23: makeSortingClickable(23, "Last Name: N-Z", [[33]]),
            24: makeSortingClickable(24, "Home Code >= 700000", [[23]]),
            31: makeSortingClickable(31, "First name: A–M", [[32]]),
            32: {
                title: "Dropoff Bin",
                unlocked() {
                    return true
                },
                canClick() {
                    return false
                },
                display() {
                    return layers.le.letterDescription(player.le.bins[32])
                },
                style() {
                    return {
                        margin: "5px",
                    }
                },
            },
            33: makeSortingClickable(33, "First name: N-Z", [[32]]),
            41: makeSortingClickable(41, "First Name A-DAU", [[42]]),
            42: makeSortingClickable(42, "Home Code: >=500000", [[31]]),
            43: makeSortingClickable(43, "Last Name: A-M", [[33]]),
            44: makeSortingClickable(44, "Age >= 12", [[43]]),
            51: makeSortingClickable(51, "First Name DAV-JOY", [[42]]),
            52: makeSortingClickable(52, "First Name JUA-M", [[42]]),
            53: makeSortingClickable(53, "Age > 6 and Age < 12", [[43]]),
            54: makeSortingClickable(54, "Age <= 6", [[43]]),
        }
    })(),

    upgrades: {
        // Row 10: Expand sorting tree
        11: {
            title: "Get down to business",
            description: "Unlock 2 more sorting bins.",
            cost: new Decimal(10),
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        12: {
            title: "Getting the hang of it",
            description: "Unlock 2 more sorting bins.",
            cost: new Decimal(30),
            unlocked() { return hasUpgrade("le", 11); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        13: {
            title: "Prpeare for specificity",
            description: "Unlock 6 more sorting bins.",
            cost: new Decimal(300),
            unlocked() { return hasUpgrade("le", 12); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        14: {
            title: "Sorting genius",
            description: "Unlock 6 more sorting bins.",
            cost: new Decimal(3200),
            unlocked() { return hasUpgrade("le", 13); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },

        // Row 20: Automation
        21: {
            title: "Delegate simple tasks",
            description: "Automate the first sorting step (1/s).",
            cost: new Decimal(200),
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        22: {
            title: "Make labeled boxes",
            description: "Automate the second sorting step (1/s).",
            cost: new Decimal(500),
            unlocked() { return hasUpgrade("le", 21); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        23: {
            title: "Encourage teens to volunteer",
            description: "Automate the third sorting step (1/s).",
            cost: new Decimal(4000),
            unlocked() { return hasUpgrade("le", 22); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        24: {
            title: "Distribute gingerbread cookies",
            description: "Increase automation speed by 5x.",
            cost: new Decimal(15000),
            unlocked() { return hasUpgrade("le", 23); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },

        // Row 30: Throughput
        31: {
            title: "Take a handful",
            description: "Receive 5 letters instead of 1.",
            cost: new Decimal(10),
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        32: {
            title: "Speed reading",
            description: "Receive 25 letters instead of 5.",
            cost: new Decimal(500),
            unlocked() { return hasUpgrade("le", 31); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        33: {
            title: "Postage intake ramp",
            description: "Gain 5 letters every 10 seconds.",
            cost: new Decimal(4000),
            unlocked() { return hasUpgrade("le", 32); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        34: {
            title: "Get the kids to run around and help",
            description: "Automation automatically claims letters if more are needed.",
            cost: new Decimal(7500),
            unlocked() { return hasUpgrade("le", 33); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },

        // Row 40: Spirit gain
        41: {
            title: "Put up some lights",
            description: "2x Christmas spirit gain.",
            cost: new Decimal(250),
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        42: {
            title: "Play some carols",
            description: "2.5x Christmas spirit gain.",
            cost: new Decimal(1250),
            unlocked() { return hasUpgrade("le", 41); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        43: {
            title: "Play Christmas movies",
            description: "3x Christmas spirit gain.",
            cost: new Decimal(30000),
            unlocked() { return hasUpgrade("le", 42); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        44: {
            title: "Prepare a 'Thank You' feast",
            description: "3.5x Christmas spirit gain.",
            cost: new Decimal(200000),
            unlocked() { return hasUpgrade("le", 43); },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        // Row 50: More spirit gain (unlocked by the "Dear Santa" memory)
        51: {
            title: "Read one of the letters",
            description: "4x Christmas spirit gain.",
            cost: new Decimal(1.5e6),
            unlocked() { return getBuyableAmount("y", 53).gte(1) },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        52: {
            title: "Smile at the child's wish",
            description: "4.5x Christmas spirit gain.",
            cost: new Decimal(1.5e7),
            unlocked() { return hasUpgrade("le", 51) && getBuyableAmount("y", 53).gte(1) },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        53: {
            title: "Seal the envelope again",
            description: "5x Christmas spirit gain.",
            cost: new Decimal(2e8),
            unlocked() { return hasUpgrade("le", 52) && getBuyableAmount("y", 53).gte(1) },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
        54: {
            title: "Send it off to Santa",
            description: "5.5x Christmas spirit gain.",
            cost: new Decimal(3e9),
            unlocked() { return hasUpgrade("le", 53) && getBuyableAmount("y", 53).gte(1) },
            currencyDisplayName: "Christmas spirit",
            currencyInternalName: "spirit",
            currencyLocation() { return player.le },
        },
    },
})

const WORKSHOP_BUILDING_LIMIT = 25

const WORKSHOP_BUILDINGS = {
    11: "toyChute",
    12: "woodenToyMaker",
    13: "hotChocolateStand",
    14: "electronicToyMaker",
    17: "stuffedToyMaker",
}

function workshopBuildingCount(id) {
    return getBuyableAmount("toy", id)
}

function workshopHasNeighbour(key, machine) {
    let [x, y] = key.split(",").map(Number)

    let neighbours = [
        `${x + 1},${y}`,
        `${x - 1},${y}`,
        `${x},${y + 1}`,
        `${x},${y - 1}`,
    ]

    return neighbours.some(n => {
        let tile = player.toy.workshop.tiles[n]
        return tile && tile.machine == machine
    })
}

function workshopNeighbourCount(key, machine) {
    let [x, y] = key.split(",").map(Number)

    let neighbours = [
        `${x + 1},${y}`,
        `${x - 1},${y}`,
        `${x},${y + 1}`,
        `${x},${y - 1}`,
    ]

    return neighbours.filter(n => {
        let tile = player.toy.workshop.tiles[n]
        return tile && tile.machine == machine
    }).length
}

// Tiles in the 4th row/column appear with Reindeer Milestone 0 (4x4),
// tiles in the 5th row/column appear with Quality Milestone 0 (5x5).
function workshopTileVisible(key) {
    let [x, y] = key.split(",").map(Number)
    let tier = Math.max(x, y)

    if (tier >= 4) return hasMilestone("q", 0)
    if (tier == 3) return hasMilestone("r", 0)

    return true
}

function workshopTileUnlockable(key) {
    if (getBuyableAmount("y", 54).lt(1)) return false

    return workshopTileVisible(key)
}

// Fewest conveyor belts on a path from this tile to a toy chute (0 if
// directly adjacent to a chute). Returns null if there is no route.
function workshopConveyorDistance(key) {
    let tiles = player.toy.workshop.tiles
    let adj = (k) => {
        let [x, y] = k.split(",").map(Number)
        return [`${x + 1},${y}`, `${x - 1},${y}`, `${x},${y + 1}`, `${x},${y - 1}`]
    }

    let queue = []
    let visited = new Set()

    for (let n of adj(key)) {
        let tile = tiles[n]
        if (!tile || !tile.unlocked) continue
        if (tile.machine == "toyChute") return 0
        if (tile.machine == "conveyorBelt" && !visited.has(n)) {
            visited.add(n)
            queue.push([n, 1])
        }
    }

    while (queue.length > 0) {
        let [current, belts] = queue.shift()

        for (let n of adj(current)) {
            let tile = tiles[n]
            if (!tile || !tile.unlocked) continue
            if (tile.machine == "toyChute") return belts
            if (tile.machine == "conveyorBelt" && !visited.has(n)) {
                visited.add(n)
                queue.push([n, belts + 1])
            }
        }
    }

    return null
}

// Hot chocolate stand count for a toy maker, including the diagonal
// toy chutes granted by quality upgrade 22 (electronic toy makers only).
function workshopStandCount(key, machine) {
    let stands = workshopNeighbourCount(key, "hotChocolateStand")

    if (machine == "electronicToyMaker" && hasUpgrade("q", 22)) {
        let [x, y] = key.split(",").map(Number)
        for (let dx of [-1, 1]) {
            for (let dy of [-1, 1]) {
                let tile = player.toy.workshop.tiles[`${x + dx},${y + dy}`]
                if (tile && tile.machine == "toyChute") stands++
            }
        }
    }

    return stands
}

function workshopStuffedToyMakerCount() {
    let count = 0

    for (let key in player.toy.workshop.tiles) {
        if (player.toy.workshop.tiles[key].machine == "stuffedToyMaker") count++
    }

    return count
}

function workshopHighestElectronicStands() {
    let tiles = player.toy.workshop.tiles
    let best = 0

    for (let key in tiles) {
        if (tiles[key].machine != "electronicToyMaker") continue
        best = Math.max(best, workshopStandCount(key, "electronicToyMaker"))
    }

    return best
}

function workshopWoodenMultiplier(key) {
    let stands = workshopStandCount(key, "woodenToyMaker")
    let multiplier = upgradeEffect("l", 51).pow(stands)

    if (hasResearch(32) && workshopHasNeighbour(key, "electronicToyMaker")) {
        multiplier = multiplier.times(researchEffect(32))
    }

    // Well-aged wood: x2 per conveyor segment on the shortest path to a chute
    if (hasUpgrade("q", 21)) {
        let belts = workshopConveyorDistance(key)
        if (belts != null) multiplier = multiplier.times(new Decimal(2).pow(belts))
    }

    return multiplier
}

function workshopElectronicMultiplier(key) {
    let stands = workshopStandCount(key, "electronicToyMaker")
    let multiplier = researchEffect(21).times(
        upgradeEffect("l", 51).pow(stands)
    )

    // Each stuffed toy maker exactly 2 spaces away gives its own 6x
    if (hasMilestone("r", 1)) {
        multiplier = multiplier.times(
            new Decimal(6).pow(workshopStuffedToyMakersTwoAway(key))
        )
    }

    return multiplier
}

function workshopStuffedMultiplier(key) {
    let stands = workshopStandCount(key, "stuffedToyMaker")
    let multiplier = upgradeEffect("l", 51).pow(stands)

    // If you only have one stuffed toy maker, it also gains the highest
    // hot chocolate bonus found on any electronic toy maker, multiplicatively
    // on top of its own hot chocolate stand bonus.
    if (hasUpgrade("q", 23) && workshopStuffedToyMakerCount() == 1) {
        multiplier = multiplier.times(
            upgradeEffect("l", 51).pow(workshopHighestElectronicStands())
        )
    }

    if (hasMilestone("r", 2)) {
        multiplier = multiplier.times(new Decimal(workshopWoodenToyMakerCount()).pow(2).max(1))
    }

    return multiplier
}

function workshopStuffedToyMakersTwoAway(key) {
    let [x, y] = key.split(",").map(Number)
    let count = 0

    for (let dx = -2; dx <= 2; dx++) {
        for (let dy = -2; dy <= 2; dy++) {
            if (Math.abs(dx) + Math.abs(dy) != 2) continue

            let tile = player.toy.workshop.tiles[
                `${x + dx},${y + dy}`
            ]

            if (tile && tile.machine == "stuffedToyMaker") {
                count++
            }
        }
    }

    return count
}

function workshopWoodenToyMakerCount() {
    let count = 0

    for (let key in player.toy.workshop.tiles) {
        if (player.toy.workshop.tiles[key].machine == "woodenToyMaker") {
            count++
        }
    }

    return count
}

function workshopHasDeliveryRoute(key) {
    let [x, y] = key.split(",").map(Number)

    let queue = []
    let visited = new Set()

    let neighbours = [
        `${x + 1},${y}`,
        `${x - 1},${y}`,
        `${x},${y + 1}`,
        `${x},${y - 1}`,
    ]

    for (let n of neighbours) {
        let tile = player.toy.workshop.tiles[n]

        if (!tile || !tile.unlocked) continue
        if (tile.machine == "toyChute") return true
        if (tile.machine == "conveyorBelt") queue.push(n)
    }

    while (queue.length > 0) {
        let current = queue.shift()

        if (visited.has(current)) continue
        visited.add(current)

        let [cx, cy] = current.split(",").map(Number)

        let nextTiles = [
            `${cx + 1},${cy}`,
            `${cx - 1},${cy}`,
            `${cx},${cy + 1}`,
            `${cx},${cy - 1}`,
        ]

        for (let n of nextTiles) {
            if (visited.has(n)) continue

            let tile = player.toy.workshop.tiles[n]

            if (!tile || !tile.unlocked) continue
            if (tile.machine == "toyChute") return true
            if (tile.machine == "conveyorBelt") queue.push(n)
        }
    }

    return false
}

function workshopExpansionCount() {
    let count = 0

    for (let key in player.toy.workshop.tiles) {
        if (player.toy.workshop.tiles[key].unlocked) count++
    }

    return Math.max(0, count - 4)
}

function workshopExpansionCost() {
    return new Decimal(5).mul(workshopExpansionCount() + 1)
}

function workshopTileClick(key) {
    let workshop = player.toy.workshop
    let tile = workshop.tiles[key]

    if (!tile.unlocked) {
        if (!workshopTileUnlockable(key)) return

        let cost = workshopExpansionCost()

        if (player.toy.points.lt(cost)) return

        player.toy.points = player.toy.points.sub(cost)
        tile.unlocked = true
        return
    }

    // Remove an existing machine
    if (tile.machine != null) {
        if (tile.machine != "conveyorBelt") {
            workshop.inventory[tile.machine]++
        }

        workshop.selectedMachine = tile.machine
        tile.machine = null
        return
    }

    // Place a selected machine
    let machine = workshop.selectedMachine

    if (machine == null) return

    if (machine != "conveyorBelt" &&
        workshop.inventory[machine] <= 0) return

    if ((machine == "woodenToyMaker" ||
        machine == "electronicToyMaker" ||
        machine == "stuffedToyMaker") &&
        !workshopHasDeliveryRoute(key)) return

    tile.machine = machine

    if (machine != "conveyorBelt") {
        workshop.inventory[machine]--

        if (workshop.inventory[machine] <= 0) {
            workshop.selectedMachine = null
        }
    }
}

function workshopTileClickable(key) {
    return {
        unlocked() {
            return workshopTileVisible(key)
        },

        display() {
            let tile = player.toy.workshop.tiles[key]

            if (!tile.unlocked) {
                if (workshopTileUnlockable(key)) {
                    return "Purchase Workshop Slot<br>Cost: " +
                        format(workshopExpansionCost()) + " toy blueprints"
                }

                return "LOCKED"
            }

            if (tile.machine == "toyChute")
                return "Toy Chute<br>Adjacent toy makers put finished toys inside"

            if (tile.machine == "woodenToyMaker") {
                let multiplier = workshopWoodenMultiplier(key)

                return "Wooden Toy Maker<br>+" + format(multiplier) + " wooden toys/sec"
            }

            if (tile.machine == "electronicToyMaker") {
                let multiplier = workshopElectronicMultiplier(key)

                return "Electronic Toy Maker<br>+" +
                    format(multiplier) + " electronic toys/sec"
            }

            if (tile.machine == "stuffedToyMaker") {
                let multiplier = workshopStuffedMultiplier(key)

                return "Stuffed Toy Maker<br>+" + format(multiplier) + " stuffed toys/sec"
            }

            if (tile.machine == "hotChocolateStand") {
                let multiplier = upgradeEffect("l", 51)
                return "Hot Chocolate Stand<br>×" + format(multiplier) + " to adjacent toy makers"
            }

            if (tile.machine == "conveyorBelt")
                return "Conveyor Belt<br>Connects toy makers to Toy Chutes"

            return "Empty"
        },

        canClick() {
            let workshop = player.toy.workshop
            let tile = workshop.tiles[key]

            if (!tile.unlocked) {
                return workshopTileUnlockable(key) &&
                    player.toy.points.gte(workshopExpansionCost())
            }

            if (tile.machine != null) return true

            let machine = workshop.selectedMachine
            if (machine == null) return false
            if (workshop.inventory[machine] <= 0) return false

            if (machine == "conveyorBelt") return true

            if (machine == "woodenToyMaker" ||
                machine == "electronicToyMaker" ||
                machine == "stuffedToyMaker") {
                return workshopHasDeliveryRoute(key)
            }

            return true
        },

        onClick() {
            workshopTileClick(key)
        },

        style() {
            let tile = player.toy.workshop.tiles[key]

            return {
                width: "110px",
                height: "90px",
                margin: "4px",
                whiteSpace: "normal",
                backgroundColor: !tile.unlocked ? "#555555" :
                    tile.machine == "toyChute" ? "#2bbbfd" :
                    tile.machine == "woodenToyMaker" ? "#b98548" :
                    tile.machine == "electronicToyMaker" ? "#56d681" :
                    tile.machine == "stuffedToyMaker" ? "#d88acb" :
                    tile.machine == "hotChocolateStand" ? "#a65e42" :
                    tile.machine == "conveyorBelt" ? "#98cfcf" :
                    "#777777",
            }
        },
    }
}

WRAPPED_EXP = 2

addLayer("toy", {
    name: "toy blueprints",
    symbol: "TB",
    position: 0,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
        workshop: {
            tiles: {
                "0,0": { unlocked: true, machine: null },
                "1,0": { unlocked: true, machine: null },
                "2,0": { unlocked: false, machine: null },
                "3,0": { unlocked: false, machine: null },
                "0,1": { unlocked: true, machine: null },
                "1,1": { unlocked: true, machine: null },
                "2,1": { unlocked: false, machine: null },
                "3,1": { unlocked: false, machine: null },
                "0,2": { unlocked: false, machine: null },
                "1,2": { unlocked: false, machine: null },
                "2,2": { unlocked: false, machine: null },
                "3,2": { unlocked: false, machine: null },
                "0,3": { unlocked: false, machine: null },
                "1,3": { unlocked: false, machine: null },
                "2,3": { unlocked: false, machine: null },
                "3,3": { unlocked: false, machine: null },
                "4,0": { unlocked: false, machine: null },
                "4,1": { unlocked: false, machine: null },
                "4,2": { unlocked: false, machine: null },
                "4,3": { unlocked: false, machine: null },
                "0,4": { unlocked: false, machine: null },
                "1,4": { unlocked: false, machine: null },
                "2,4": { unlocked: false, machine: null },
                "3,4": { unlocked: false, machine: null },
                "4,4": { unlocked: false, machine: null },
            },
            inventory: {
                toyChute: 0,
                woodenToyMaker: 0,
                hotChocolateStand: 0,
                electronicToyMaker: 0,
                stuffedToyMaker: 0,
            },
            selectedMachine: null,
            chutePurchased: false,
        },

        woodenToys: new Decimal(0),
        electronicToys: new Decimal(0),
        stuffedToys: new Decimal(0),
    }},
    color: "#2bbbfd",
    branches: [['cu']],
    requires: new Decimal("1.6e20000"),
    roundUpCost: true,
    resource: "toy blueprints",
    baseResource: "Christmas cheer",
    baseAmount() {return player.points},
    type: "normal",
    base: 1e3000,
    exponent: 0.00005,
    passiveGeneration() { 
        return (hasMilestone('q',2)) ? 0.01 : 0 
    },
    gainMult() {
        mult = new Decimal(1)
        return mult
    },
    woodenToyEffect() {
        eff = Decimal.max(player.toy.woodenToys.pow(6),1)
        eff = eff.add(Decimal.max(player.wp.wrappedWoodenToys.pow(6),1).pow(WRAPPED_EXP))
        return eff
    },
    electronicToyEffect() {
        eff = player.toy.electronicToys.pow(0.5).max(1)
        eff = eff.add(player.wp.wrappedElectronicToys.pow(0.5).max(1).pow(WRAPPED_EXP))
        return eff
    },
    gainExp() {
        return new Decimal(1)
    },
    stuffedToyEffect() {
        eff = Decimal.max(player.toy.stuffedToys.pow(80),1)
        eff = eff.add(Decimal.max(player.wp.wrappedStuffedToys.pow(80),1).pow(WRAPPED_EXP))
        return eff
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
        }
    },
    row: 5,
    hotkeys: [
        {key: "b", description: "B: Reset for toy blueprints", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    tabFormat: {
        "Main Tab": {
            content: [
                ["infobox","lore"],
                "main-display",
                "blank",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return "North Pole resets will reset the first 4 rows, and not the 5th."},
                        {}],
                "blank",
                "milestones",
                "blank",
                ["display-text", function() {
                    return "Wooden toys: " + formatWhole(player.toy.woodenToys)
                }],
                ["display-text", function() {
                    return "Electronic toys: " + formatWhole(player.toy.electronicToys)
                }],
                ["display-text", function() {
                    return "Stuffed toys: " + formatWhole(player.toy.stuffedToys)
                }],
                "blank",
                "upgrades",
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
            ]
        },
        "Workshop": {
            content: [
                ["infobox","lore"],
                "main-display",
                "blank",
                "prestige-button",
                "blank",
                ["display-text",
                    function() {return "You can reorganize Santa's Workshop."},
                        {}],
                ["display-text",
                    function() {return "Click on a machine or toymaker in your inventory to select it."},
                        {}],
                ["display-text",
                    function() {return "Click on an empty square in the workshop to place your machine or toymaker."},
                        {}],
                ["display-text",
                    function() {return "Click on a machine or toymaker in the workshop to return it to your inventory."},
                        {}],
                "blank",
                ["display-text", "Add to the workshop"],
                "blank",
                "buyables",
                "blank",
                ["display-text", "Machine Inventory"],
                "blank",
                ["row", [
                    ["clickable", 14],
                    ["clickable", 15],
                    ["clickable", 16],
                    ["clickable", 17],
                    ["clickable", 18],
                    ["clickable", 19],
                ]],
                "blank",
                ["display-text", "Workshop Floor"],
                "blank",
                ["display-text", function() {
                    let selected = player.toy.workshop.selectedMachine

                    if (selected == "toyChute") return "Selected: Toy Chute"
                    if (selected == "woodenToyMaker") return "Selected: Wooden Toy Maker"
                    if (selected == "hotChocolateStand") return "Selected: Hot Chocolate Stand"
                    if (selected == "electronicToyMaker") return "Selected: Electronic Toy Maker"
                    if (selected == "conveyorBelt") return "Selected: Conveyor Belt"
                    if (selected == "stuffedToyMaker") return "Selected: Stuffed Toy Maker"

                    return "Purchase a machine to select it. Click an occupied tile to remove a machine."
                }, {}],
                "blank",
                ["row", [
                    ["clickable", 11],
                    ["clickable", 12],
                    ["clickable", 13],
                    ["clickable", 51],
                    ["clickable", 61],
                ]],
                ["row", [
                    ["clickable", 21],
                    ["clickable", 22],
                    ["clickable", 23],
                    ["clickable", 52],
                    ["clickable", 62],
                ]],
                ["row", [
                    ["clickable", 31],
                    ["clickable", 32],
                    ["clickable", 33],
                    ["clickable", 53],
                    ["clickable", 63],
                ]],
                ["row", [
                    ["clickable", 41],
                    ["clickable", 42],
                    ["clickable", 43],
                    ["clickable", 44],
                    ["clickable", 64],
                ]],
                ["row", [
                    ["clickable", 71],
                    ["clickable", 72],
                    ["clickable", 73],
                    ["clickable", 74],
                    ["clickable", 75],
                ]],
                "blank",
                ["clickable", 20],
                "blank",
                ["display-text", function() {
                    return "Wooden toys: " + formatWhole(player.toy.woodenToys)
                }],
                ["display-text", function() {
                    return "Wooden toys boost the sapling effect by " + format(layers.toy.woodenToyEffect()) + "x"
                }],
                ["display-text", function() {
                    return "Electronic toys: " + formatWhole(player.toy.electronicToys)
                }],
                ["display-text", function() {
                    return "Electronic toys boost coloured light gain by " + format(layers.toy.electronicToyEffect()) + "x"
                }],
                ["display-text", function() {
                    return "Stuffed toys: " + formatWhole(player.toy.stuffedToys)
                }],
                ["display-text", function() {
                    return "Stuffed toys boost snowdrift and snowstorm start by " + format(layers.toy.stuffedToyEffect()) + "x"
                }],
                "blank",
                "blank",

                // Toy maker bonuses: each one stays hidden until it is unlocked
                ["display-text", function() {
                    if (!(hasResearch(21) || hasResearch(32) ||
                          hasMilestone("r", 1) || hasMilestone("r", 2) ||
                          hasUpgrade("q", 21) || hasUpgrade("q", 22) ||
                          hasUpgrade("q", 23))) return ""
                    return "<h3>Toy Maker Bonuses</h3><br>"
                }, {}],

                ["display-text", function() {
                    if (!hasResearch(21)) return ""
                    return "<b>Cartoon Mascots</b><br>" +
                        "Electronic toy makers produce " + format(researchEffect(21)) +
                        "x more, based on your joy.<br><br>"
                }, {}],

                ["display-text", function() {
                    if (!hasResearch(32)) return ""
                    return "<b>Fancy Tools</b><br>" +
                        "Wooden toy makers next to at least one electronic toy maker are boosted " +
                        format(researchEffect(32)) + "x.<br><br>"
                }, {}],

                ["display-text", function() {
                    if (!hasMilestone("r", 1)) return ""
                    return "<b>Stuffed Toy Synergy</b><br>" +
                        "Each stuffed toy maker exactly 2 spaces away from an electronic toy maker " +
                        "(counting up, down, left and right) boosts it 6x. This stacks for each stuffed toy maker.<br><br>"
                }, {}],

                ["display-text", function() {
                    if (!hasMilestone("r", 2)) return ""
                    return "<b>Wooden Toy Teamwork</b><br>" +
                        "Stuffed toy makers are boosted by the number of wooden toy makers squared.<br>" +
                        "Currently: " + format(new Decimal(workshopWoodenToyMakerCount()).pow(2).max(1)) +
                        "x<br><br>"
                }, {}],

                ["display-text", function() {
                    if (!hasUpgrade("q", 21)) return ""
                    return "<b>Well-aged Wood</b><br>" +
                        "Wooden toy makers are boosted 2x for each conveyor belt on the shortest path to a toy chute " +
                        "(2x, 4x, 8x...). Toy makers right next to a chute get no bonus.<br><br>"
                }, {}],

                ["display-text", function() {
                    if (!hasUpgrade("q", 22)) return ""
                    return "<b>Outpace Moore's Law</b><br>" +
                        "Toy chutes diagonally next to an electronic toy maker count as extra hot chocolate stands for it.<br><br>"
                }, {}],

                ["display-text", function() {
                    if (!hasUpgrade("q", 23)) return ""
                    let count = workshopStuffedToyMakerCount()
                    return "<b>North Pole Safety Code</b><br>" +
                        "If you only have one stuffed toy maker, it is also boosted by the highest hot chocolate stand bonus among your electronic toy makers.<br>" +
                        "Currently: " + (count == 1
                            ? "active (" + format(upgradeEffect("l", 51).pow(workshopHighestElectronicStands())) + "x)"
                            : "inactive (you have " + formatWhole(count) + " stuffed toy makers)") +
                        "<br><br>"
                }, {}],
                "blank",
                "blank",
                "blank",
                "blank",
                "blank",
            ]
        },
        "Workshop Info": {
            content: [
                ["infobox","lore"],
                "main-display",
                "blank",
                ["display-text", "Workshop Machines"],
                "blank",

                ["display-text", function() {
                    return "<b>Toy Chute</b><br>" +
                        "Toy makers must be adjacent to this to put finished toys inside."
                }, {}],
                "blank",

                ["display-text", function() {
                    return "<b>Wooden Toy Maker</b><br>" +
                        "Produces 1 wooden toy per second. Must be orthogonally adjacent to a toy chute to produce wooden toys."
                }, {}],
                "blank",

                ["display-text", function() {
                    if (hasResearch(11)) return "<b>Electronic Toy Maker</b><br>" +
                        "Produces 1 electronic toy per second. Must be orthogonally adjacent to a toy chute to produce electronic toys."
                }, {}],
                "blank",

                ["display-text", function() {
                    return "<b>Hot Chocolate Stand</b><br>" +
                        "Hot Chocolate Stands adjacent to toy makers boost their production by " +
                        format(upgradeEffect("l", 51)) + "x."
                }, {}],
                "blank",

                ["display-text", function() {
                    if (hasResearch(13)) return "<b>Conveyor Belt</b><br>" +
                        "Toy makers that must be next to toy chutes can instead be next to a set of conveyor belts that somewhere along the chain connect to a toy chute."
                }, {}],
            ],
        }
    },
    update(diff) {
        // Add missing workshop tiles to existing saves
        for (let x = 0; x < 5; x++) {
            for (let y = 0; y < 5; y++) {
                let key = `${x},${y}`

                if (!player.toy.workshop.tiles[key]) {
                    player.toy.workshop.tiles[key] = {
                        unlocked: false,
                        machine: null,
                    }
                }
            }
        }

        // Add missing inventory entries to existing saves
        if (player.toy.workshop.inventory.stuffedToyMaker == null) {
            player.toy.workshop.inventory.stuffedToyMaker = 0
        }

        // Limit existing saves to 25 of each workshop building
        for (let id in WORKSHOP_BUILDINGS) {
            let machine = WORKSHOP_BUILDINGS[id]
            let bought = getBuyableAmount("toy", id)

            if (bought.lte(WORKSHOP_BUILDING_LIMIT)) continue

            let excess = bought.sub(WORKSHOP_BUILDING_LIMIT).toNumber()
            let workshop = player.toy.workshop

            // Remove excess buildings from inventory first
            let remove = Math.min(excess, workshop.inventory[machine])
            workshop.inventory[machine] -= remove
            excess -= remove

            // Remove any remaining excess from the workshop floor
            for (let key in workshop.tiles) {
                if (excess <= 0) break

                let tile = workshop.tiles[key]

                if (tile.machine == machine) {
                    tile.machine = null
                    excess--
                }
            }

            setBuyableAmount("toy", id, new Decimal(WORKSHOP_BUILDING_LIMIT))
        }

        let production = new Decimal(0)

        for (let key in player.toy.workshop.tiles) {
            let tile = player.toy.workshop.tiles[key]

            if (tile.machine == "woodenToyMaker" &&
                workshopHasDeliveryRoute(key)) {

                let multiplier = workshopWoodenMultiplier(key)

                production = production.add(multiplier)
            }
        }

        player.toy.woodenToys = player.toy.woodenToys.add(
            production.mul(diff)
        )

        let electronicProduction = new Decimal(0)

        for (let key in player.toy.workshop.tiles) {
            let tile = player.toy.workshop.tiles[key]

            if (tile.machine == "electronicToyMaker" &&
                workshopHasDeliveryRoute(key)) {

                let multiplier = workshopElectronicMultiplier(key)

                electronicProduction = electronicProduction.add(multiplier)
            }
        }

        player.toy.electronicToys = player.toy.electronicToys.add(
            electronicProduction.mul(diff)
        )

        let stuffedProduction = new Decimal(0)

        for (let key in player.toy.workshop.tiles) {
            let tile = player.toy.workshop.tiles[key]

            if (tile.machine == "stuffedToyMaker" &&
                workshopHasDeliveryRoute(key)) {

                let multiplier = workshopStuffedMultiplier(key)

                stuffedProduction = stuffedProduction.add(multiplier)
            }
        }

        player.toy.stuffedToys = player.toy.stuffedToys.add(
            stuffedProduction.mul(diff)
        )
    },
    infoboxes: {
        lore: {
            title: "An Unexpected Invitation",
            body() {
                return "After waking up this morning, you heard a knock at the door. You open the door to see a man in a red jacket, with a letter in his hand. It's your letter! He tells you that he was so touched by its' contents that he wants to invite you and your partner to the North Pole to help him oversee the Christmas operation this year. You ask your partner, and you both accept. You find yourself packing a bag, hopping into his sleigh, and setting off for up north. When you arrive, he gives you your first task while he gets other things ready. Help him set up the workshop! It's gotten so crowded and filled with materials and gifts that it's barely functioning. You start planning, while your partner heads somewhere else.";
            },
        },
    },
    layerShown(){return player.le.unlocked},
    milestones: {
        0: {
            requirementDescription: "1 total toy",
            done() {
                return player.toy.total.gte(1)
            },
            effectDescription: "Keep ornament box and stocking milestones and upgrades on North Pole resets.",
        },
        1: {
            requirementDescription: "2 total toys",
            done() {
                return player.toy.total.gte(2)
            },
            effectDescription: "Keep wreath upgrades on North Pole resets.",
        },
        2: {
            requirementDescription: "3 total toys",
            done() {
                return player.toy.total.gte(3)
            },
            effectDescription: "Keep light upgrades on North Pole resets",
        },
    },
    buyables: {
        11: {
            title: "Toy Chute",
            cost() {
                let bought = getBuyableAmount("toy", 11)
                return bought.eq(0) ? new Decimal(0) : new Decimal(100).pow(bought)
            },
            canAfford() {
                return workshopBuildingCount(11).lt(WORKSHOP_BUILDING_LIMIT) &&
                    (!player.toy.workshop.chutePurchased ||
                    player.toy.points.gte(this.cost()))
            },
            buy() {
                let workshop = player.toy.workshop
                let cost = this.cost()

                player.toy.points = player.toy.points.sub(cost)
                workshop.chutePurchased = true
                workshop.inventory.toyChute++

                setBuyableAmount("toy", 11, getBuyableAmount("toy", 11).add(1))
            },
            display() {
                return "Toy Chute<br>Owned: " + formatWhole(workshopBuildingCount(11)) +
                    "/" + WORKSHOP_BUILDING_LIMIT + "<br>Cost: " + format(this.cost()) +
                    " toys"
            },
            style: {
                width: "180px",
                height: "100px",
            },
        },

        12: {
            title: "Wooden Toy Maker",
            cost() {
                return new Decimal(3).pow(getBuyableAmount("toy", 12))
            },
            canAfford() {
                return workshopBuildingCount(12).lt(WORKSHOP_BUILDING_LIMIT) &&
                    player.toy.points.gte(this.cost())
            },
            buy() {
                let workshop = player.toy.workshop
                let cost = this.cost()

                player.toy.points = player.toy.points.sub(cost)
                workshop.inventory.woodenToyMaker++

                setBuyableAmount("toy", 12, getBuyableAmount("toy", 12).add(1))
            },
            display() {
                return "Wooden Toy Maker<br>Owned: " + formatWhole(workshopBuildingCount(12)) +
                    "/" + WORKSHOP_BUILDING_LIMIT + "<br>Cost: " + format(this.cost()) +
                    " toys"
            },
            style: {
                width: "180px",
                height: "100px",
            },
        },

        13: {
            title: "Hot Chocolate Stand",
            cost() {
                return new Decimal(5).pow(getBuyableAmount("toy", 13).add(1))
            },
            unlocked() {
                return hasUpgrade("l", 51)
            },
            canAfford() {
                return workshopBuildingCount(13).lt(WORKSHOP_BUILDING_LIMIT) &&
                    player.toy.points.gte(this.cost())
            },
            buy() {
                let workshop = player.toy.workshop
                let cost = this.cost()

                player.toy.points = player.toy.points.sub(cost)
                workshop.inventory.hotChocolateStand++

                setBuyableAmount("toy", 13, getBuyableAmount("toy", 13).add(1))
            },
            display() {
                return "Hot Chocolate Stand<br>Owned: " + formatWhole(workshopBuildingCount(13)) +
                    "/" + WORKSHOP_BUILDING_LIMIT + "<br>Cost: " +
                    format(this.cost()) + " toys"
            },
            style: {
                width: "180px",
                height: "100px",
            },
        },
        14: {
            title: "Electronic Toy Maker",
            unlocked() {
                return hasResearch(11)
            },
            cost() {
                return new Decimal(3).pow(getBuyableAmount("toy", 14))
            },
            canAfford() {
                return workshopBuildingCount(14).lt(WORKSHOP_BUILDING_LIMIT) &&
                    player.toy.points.gte(this.cost())
            },
            buy() {
                let workshop = player.toy.workshop
                let cost = this.cost()

                player.toy.points = player.toy.points.sub(cost)
                workshop.inventory.electronicToyMaker++

                setBuyableAmount("toy", 14, getBuyableAmount("toy", 14).add(1))
            },
            display() {
                return "Electronic Toy Maker<br>Owned: " + formatWhole(workshopBuildingCount(14)) +
                    "/" + WORKSHOP_BUILDING_LIMIT + "<br>Cost: " + format(this.cost()) +
                    " toys"
            },
            style: {
                width: "180px",
                height: "100px",
            },
        },
        17: {
            title: "Stuffed Toy Maker",
            unlocked() {
                return hasMilestone("r", 0)
            },
            cost() {
                return new Decimal(3).pow(getBuyableAmount("toy", 17))
            },
            canAfford() {
                return workshopBuildingCount(17).lt(WORKSHOP_BUILDING_LIMIT) &&
                    player.toy.points.gte(this.cost())
            },
            buy() {
                let workshop = player.toy.workshop
                let cost = this.cost()

                player.toy.points = player.toy.points.sub(cost)
                workshop.inventory.stuffedToyMaker++

                setBuyableAmount("toy", 17, getBuyableAmount("toy", 17).add(1))
            },
            display() {
                return "Stuffed Toy Maker<br>Owned: " + formatWhole(workshopBuildingCount(17)) +
                    "/" + WORKSHOP_BUILDING_LIMIT + "<br>Cost: " + format(this.cost()) +
                    " toys"
            },
            style: {
                width: "180px",
                height: "100px",
            },
        },
    },
    clickables: {
        11: workshopTileClickable("0,0"),
        12: workshopTileClickable("1,0"),
        13: workshopTileClickable("2,0"),

        21: workshopTileClickable("0,1"),
        22: workshopTileClickable("1,1"),
        23: workshopTileClickable("2,1"),

        31: workshopTileClickable("0,2"),
        32: workshopTileClickable("1,2"),
        33: workshopTileClickable("2,2"),

        41: workshopTileClickable("0,3"),
        42: workshopTileClickable("1,3"),
        43: workshopTileClickable("2,3"),
        44: workshopTileClickable("3,3"),

        51: workshopTileClickable("3,0"),
        52: workshopTileClickable("3,1"),
        53: workshopTileClickable("3,2"),

        61: workshopTileClickable("4,0"),
        62: workshopTileClickable("4,1"),
        63: workshopTileClickable("4,2"),
        64: workshopTileClickable("4,3"),

        71: workshopTileClickable("0,4"),
        72: workshopTileClickable("1,4"),
        73: workshopTileClickable("2,4"),
        74: workshopTileClickable("3,4"),
        75: workshopTileClickable("4,4"),

        14: {
            title: "Toy Chute",
            display() {
                return "Toy Chute<br>In inventory: " +
                    formatWhole(player.toy.workshop.inventory.toyChute)
            },
            canClick() {
                return player.toy.workshop.inventory.toyChute > 0
            },
            onClick() {
                let workshop = player.toy.workshop
                workshop.selectedMachine = "toyChute"
            },
            style: {
                width: "180px",
                height: "80px",
            },
        },

        15: {
            title: "Wooden Toy Maker",
            display() {
                return "Wooden Toy Maker<br>In inventory: " +
                    formatWhole(player.toy.workshop.inventory.woodenToyMaker)
            },
            canClick() {
                return player.toy.workshop.inventory.woodenToyMaker > 0
            },
            onClick() {
                let workshop = player.toy.workshop
                workshop.selectedMachine = "woodenToyMaker"
            },
            style: {
                width: "180px",
                height: "80px",
            },
        },

        16: {
            title: "Hot Chocolate Stand",
            display() {
                return "Hot Chocolate Stand<br>In inventory: " +
                    formatWhole(player.toy.workshop.inventory.hotChocolateStand)
            },
            canClick() {
                return player.toy.workshop.inventory.hotChocolateStand > 0
            },
            onClick() {
                player.toy.workshop.selectedMachine = "hotChocolateStand"
            },
            style: {
                width: "180px",
                height: "80px",
            },
        },

        17: {
            title: "Electronic Toy Maker",
            display() {
                return "Electronic Toy Maker<br>In inventory: " +
                    formatWhole(player.toy.workshop.inventory.electronicToyMaker)
            },
            canClick() {
                return player.toy.workshop.inventory.electronicToyMaker > 0
            },
            onClick() {
                player.toy.workshop.selectedMachine = "electronicToyMaker"
            },
            style: {
                width: "180px",
                height: "80px",
            },
        },

        18: {
            title: "Conveyor Belt",
            unlocked() {
                return hasResearch(13)
            },
            display() {
                return "Conveyor Belt<br>Free placement"
            },
            canClick() {
                return hasResearch(13)
            },
            onClick() {
                player.toy.workshop.selectedMachine = "conveyorBelt"
            },
            style: {
                width: "180px",
                height: "80px",
            },
        },

        19: {
            title: "Stuffed Toy Maker",
            display() {
                return "Stuffed Toy Maker<br>In inventory: " +
                    formatWhole(player.toy.workshop.inventory.stuffedToyMaker)
            },
            canClick() {
                return player.toy.workshop.inventory.stuffedToyMaker > 0
            },
            onClick() {
                player.toy.workshop.selectedMachine = "stuffedToyMaker"
            },
            style: {
                width: "180px",
                height: "80px",
            },
        },

        20: {
            title: "Clear Workshop",
            display() {
                return "Return all machines to your inventory."
            },
            canClick() {
                return true
            },
            onClick() {
                let workshop = player.toy.workshop

                for (let key in workshop.tiles) {
                    let tile = workshop.tiles[key]

                    if (tile.machine == null) continue

                    if (tile.machine != "conveyorBelt") {
                        workshop.inventory[tile.machine]++
                    }

                    tile.machine = null
                }

                workshop.selectedMachine = null
            },
            style: {
                width: "180px",
                height: "80px",
            },
        },
    },
    upgrades: {
        11: {
            title: "Start making wooden trains.",
            description: "Add extra ornaments to ornament boxes.",
            effect() {
                return new Decimal(1)
            },
            effectDisplay() { return "+" + format(upgradeEffect(this.layer, this.id)) },
            cost() {
                return new Decimal(120)
            },
            currencyDisplayName: "wooden toys",
            currencyInternalName: "woodenToys",
            currencyLocation() { return player.toy },
        },
        12: {
            title: "Start making wooden puzzles.",
            description: "Curiosity boosts spark gain.",
            effect() {
                return Decimal.max(1,bonusCuriosity().sqrt())
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+ "x" },
            cost() {
                return new Decimal(180)
            },
            currencyDisplayName: "wooden toys",
            currencyInternalName: "woodenToys",
            currencyLocation() { return player.toy },
        },
        13: {
            title: "Start making wooden kaleidoscopes.",
            description: "Boost coloured light gain 100x.",
            effect() {
                return new Decimal(100)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+ "x" },
            cost() {
                return new Decimal(1000)
            },
            currencyDisplayName: "wooden toys",
            currencyInternalName: "woodenToys",
            currencyLocation() { return player.toy },
        },
        21: {
            title: "Start making game consoles.",
            description: "Boost snowflake gain based on joy.",
            effect() {
                return bonusJoy().pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+ "x" },
            cost() {
                return new Decimal(250)
            },
            currencyDisplayName: "electronic toys",
            currencyInternalName: "electronicToys",
            currencyLocation() { return player.toy },
        },
        22: {
            title: "Start making music boxes.",
            description: "Add extra ornaments to ornament boxes.",
            effect() {
                return new Decimal(0.5)
            },
            effectDisplay() { return "+" + format(upgradeEffect(this.layer, this.id)) },
            cost() {
                return new Decimal(2500)
            },
            currencyDisplayName: "electronic toys",
            currencyInternalName: "electronicToys",
            currencyLocation() { return player.toy },
        },
        23: {
            title: "Start making RC cars.",
            description: "Boost Christmas magic gain based on your white light.",
            effect() {
                eff = player.li.whiteLight.max(1).pow(10)
                if (hasUpgrade('n',42)) eff = eff.pow(upgradeEffect('n',42))
                return eff
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+ "x" },
            cost() {
                return new Decimal(12500)
            },
            currencyDisplayName: "electronic toys",
            currencyInternalName: "electronicToys",
            currencyLocation() { return player.toy },
        },

        31: {
            title: "Start making stuffed teddy bears.",
            description: "Boost coloured light gain by your best endless mode sledding score.",
            effect() {
                return player.sled.bestEndless.max(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+ "x" },
            cost() {
                return new Decimal(1000)
            },
            currencyDisplayName: "stuffed toys",
            currencyInternalName: "stuffedToys",
            currencyLocation() { return player.toy },
        },
        32: {
            title: "Start making stuffed cats and dogs.",
            description: "Boost Christmas cheer based on your wreaths.",
            effect() {
                return player.w.points.max(1).pow(0.3)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+ "x" },
            cost() {
                return new Decimal(7500)
            },
            currencyDisplayName: "stuffed toys",
            currencyInternalName: "stuffedToys",
            currencyLocation() { return player.toy },
        },
        33: {
            title: "Start making stuffed reindeer.",
            description: "Add extra ornaments to ornament boxes.",
            effect() {
                return new Decimal(0.25)
            },
            effectDisplay() { return "+" + format(upgradeEffect(this.layer, this.id)) },
            cost() {
                return new Decimal(50000)
            },
            currencyDisplayName: "stuffed toys",
            currencyInternalName: "stuffedToys",
            currencyLocation() { return player.toy },
        },
    }
})

const elfResearches = {
    11: {
        title: "Batteries not included",
        description: "Unlock electronic toy makers.",
        cost: new Decimal(20),
        effect() {
            return new Decimal(2)
        },
    },
    12: {
        title: "Smaller tools",
        description: "Double insight gain.",
        cost: new Decimal(45),
        effect() {
            return new Decimal(2)
        },
    },
    13: {
        title: "Moving along",
        description: "Unlock conveyor belts in the workshop.",
        cost: new Decimal(100),
        effect() {
            return new Decimal(2)
        },
    },
    21: {
        title: "Add cartoon mascots",
        description: "Joy boosts electronic toy makers effect.",
        cost: new Decimal(125),
        effect() {
            return bonusJoy().max(1).log10().div(2).max(1)
        },
    },
    22: {
        title: "Dynamic Noisemakers",
        description: "Automatically purchase all joy buyables.",
        cost: new Decimal(150),
        effect() {
            return new Decimal(2)
        },
    },
    23: {
        title: "Waterproof seals",
        description: "Hot Chocolate Stand bonus boosts insight gain.",
        cost: new Decimal(225),
        effect() {
            return upgradeEffect('l',51)
        },
    },
    31: {
        title: "Efficient LEDs",
        description: "Boost ALL light gain by 1250x.",
        cost: new Decimal(1250),
        effect() {
            return new Decimal(1250)
        },
    },
    32: {
        title: "Fancy tools",
        description: "Wooden toy makers are boosted 7x when next to at least one electronic toy maker.",
        cost: new Decimal(2000),
        effect() {
            return new Decimal(7)
        },
    },
    33: {
        title: "Batteries now included",
        description: "Multiply the stocking effect base 5x.",
        cost: new Decimal(5000),
        effect() {
            return new Decimal(5)
        },
    },
    41: {
    title: "Keeping up with the times",
    description: "Boost Christmas magic gain by 1e5 per level.",
    cost() {
        return new Decimal(5000).mul(
            new Decimal(2).pow(player.e.research[41].level)
        )
    },
    unlocked() {
        return getBuyableAmount('y',61).gte(1)
    },
    effect() {
        return new Decimal("1e5").pow(player.e.research[41].level)
    },
},
}

function generateResearchClickables() {
    let clickables = {}

    for (let id in elfResearches) {
        let researchID = Number(id)

        clickables[researchID] = {
            title: elfResearches[id].title,

            unlocked() {
                if (researchID == 41) {
                    return getBuyableAmount("y", 61).gte(1)
                }
                return true
            },

            canClick() {
                if (researchID == 41) {
                    return player.e.activeResearch !== researchID
                }
                return !player.e.research[researchID].completed
            },

            onClick() {
                player.e.activeResearch = researchID
            },

            display() {
                let data = player.e.research[researchID]
                let research = elfResearches[id]

                let cost = typeof research.cost === "function"
                    ? research.cost()
                    : research.cost

                let status = data.completed ? "Completed" :
                    player.e.activeResearch == researchID ? "Researching" :
                    "Select research"

                let level = researchID == 41
                    ? "<br>Level: " + formatWhole(data.level)
                    : ""

                return research.description +
                    "<br>Cost: " + format(cost) + " insight" +
                    "<br>Progress: " + format(data.progress) +
                    level +
                    "<br>" + status
            },
            style() {
                return {
                    width: "140px",
                    height: "125px",
                }
            },
        }
    }

    return clickables
}

function hasResearch(id) {
    return player.e.research[id]?.completed ?? false
}

function researchEffect(id) {
    if (id == 41) return elfResearches[id].effect()
    if (!player.e.research[id].completed) return new Decimal(1)
    return elfResearches[id].effect()
}

addLayer("e", {
    name: "elf researchers", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "E", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    branches: [['cu'],['j']],

    startData() { return {
        unlocked: false,
        points: new Decimal(0),
        activeResearch: null,
        research: {
            11: { progress: new Decimal(0), completed: false },
            12: { progress: new Decimal(0), completed: false },
            13: { progress: new Decimal(0), completed: false },
            21: { progress: new Decimal(0), completed: false },
            22: { progress: new Decimal(0), completed: false },
            23: { progress: new Decimal(0), completed: false },
            31: { progress: new Decimal(0), completed: false },
            32: { progress: new Decimal(0), completed: false },
            33: { progress: new Decimal(0), completed: false },
            41: {
                progress: new Decimal(0),
                completed: false,
                level: 0,
            },
        },
    }},
    color: "#21aa33",
    requires() {
        let req = new Decimal("1.7e27500")
        return req
    },
    resource: "elf researchers", // Name of prestige currency
    baseResource: "Christmas cheer", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    base: new Decimal("1e7500"),
    exponent: 1.3, // Prestige currency exponent
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
        }
    },
    effect() {
        let eff = new Decimal(1)
        eff = eff.times(player.e.points)
        if (hasUpgrade('l',52)) eff = eff.times(upgradeEffect('l',52))
        if (hasResearch(12)) eff = eff.times(researchEffect(12))
        if (hasResearch(23)) eff = eff.times(researchEffect(23))
        return eff
    },
    effectDescription() {
        return "who are using their knowledge to generate " + format(tmp.e.effect) + " insight per second"
    },
    update(diff) {
        if (!player.e.unlocked) return

        let active = player.e.activeResearch

        if (active !== null) {
            let research = elfResearches[active]
            let data = player.e.research[active]

            if (research && !data.completed) {
                let production = tmp.e.effect

                let cost = typeof research.cost === "function"
                    ? research.cost()
                    : research.cost

                data.progress = Decimal.min(
                    data.progress.add(production.mul(diff)),
                    cost
                )

                if (data.progress.gte(cost)) {
                    if (active == 41) {
                        data.level++
                        data.progress = new Decimal(0)
                    } else {
                        data.completed = true
                    }

                    player.e.activeResearch = null
                }
            }
        }
    },
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
	canBuyMax() { return hasMilestone('q',3) },
    autoPrestige() { return hasMilestone('q',3) },
    resetsNothing() { return hasMilestone('q',3) }, 
    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "prestige-button",
        "blank",
        "milestones",
        "blank",
        ["bar", "research"],
        "blank",
        ["clickables", [1]],
        ["clickables", [2]],
        ["clickables", [3]],
        ["clickables", [4]],    
    ],
    row: 5, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "f", description: "F: Reset for elf researchers", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return player.toy.unlocked },
    infoboxes: {
        lore: {
            title: "Only The Best For the Children",
            body() {
                return "While you are planning away in the workshop, your partner heads to the elves' research centre. There, they find the elves deep in study about all of the latest toys and electronics that have been available on the open market. They see all kinds of marvels. Gizmos and whirlajigs and sound boxes galore. Your partner has a knack for knowing what works best, and they sit down with some of the head researchers and get moving. Christmas, as it always has, is getting a brand new tech upgrade.";
            },
        },
    },
    clickables: generateResearchClickables(),
    bars: {
        research: {
            direction: RIGHT,
            width: 400,
            height: 30,
            fillStyle: {
                backgroundColor: "#21aa33",
            },
            progress() {
                let active = player.e.activeResearch
                if (active === null) return 0

                let data = player.e.research[active]
                let research = elfResearches[active]
                let cost = typeof research.cost === "function"
                    ? research.cost()
                    : research.cost

                return data.progress.div(cost).toNumber()
            },
            display() {
                let active = player.e.activeResearch

                if (active === null) return "No active research"

                let data = player.e.research[active]
                let research = elfResearches[active]
                let cost = typeof research.cost === "function" ? research.cost() : research.cost

                return research.title + ": " +
                    format(data.progress) + " / " + format(cost)
            },
        },
    },
    milestones: {
        0: {
            requirementDescription: "1 elf researcher",
            done() {
                return player.e.points.gte(1)
            },
            effectDescription: "Keep lights equipped on North Pole resets.",
        },
    },
})

REINDEER_FLEET_BONUS = new Decimal(0.003)

addLayer("r", {
    name: "reindeer food",
    symbol: "R",
    position: 2,

    color: "#61d352",
    branches: [['j'], ['sled']],

    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },

    requires: new Decimal("1.8e52000"),
    resource: "reindeer food",
    baseResource: "Christmas cheer",
    baseAmount() {
        return player.points
    },

    type: "static",
    base: new Decimal("1e2000"),
    exponent: new Decimal(1.35), // Adjust this later.

    gainMult() {
        mult = new Decimal(1)
        return mult
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
        }
    },

    gainExp() {
        return new Decimal(1)
    },

    effect() {
        let bonus = new Decimal(1)

        for (let id of [11, 12, 13, 23, 33, 32, 31, 21, 22]) {
            if (hasUpgrade("r", id)) {
                bonus = bonus.add(upgradeEffect("r", id))
            }
        }

        
	    if (hasUpgrade('n',43)) bonus = bonus.add(upgradeEffect('n',43))
        return bonus
    },
    effectDescription() {
        return "and a Reindeer Team bonus of ^" + format(tmp.r.effect, precision = 3) + "<br> Each reindeer owned boosts the Reindeer Tean bonus by +0.003, plus any bonuses"
    },

    row: 5,


	canBuyMax() { return hasMilestone('r',2) },
    autoPrestige() { return hasMilestone('q',4) },
    resetsNothing() { return hasMilestone('q',4) }, 

    hotkeys: [
        {
            key: "r",
            description: "R: Reset for reindeer food",
            onPress() {
                if (canReset(this.layer)) doReset(this.layer)
            }
        },
    ],

    layerShown() {
        return player.e.unlocked
    },

    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "prestige-button",
        "blank",
        "milestones",
        "blank",
        "upgrades",
        "blank",
        "blank",
        "blank",
        "blank",
        "blank",
    ],

    update(diff) {},

    infoboxes: {
        lore: {
            title: "Caribou Chronicles",
            body() {
                return "Everything is working well so far, and you've decided that you can take some time to meet the reindeer with your partner. You see Dasher standing in the stable, and to your surprise, he talks! He informs you that the other 7 reindeer are out somewhere in the North Pole, and that you're going to need to get food for them to be in the Christmas spirit. Best get moving! The two of you head off, hand in hand, to find some reindeer."
            },
        },
    },

    milestones: {
        0: {
            requirementDescription: "1 reindeer food",
            effectDescription: "Unlock stuffed toy makers, and unlock 7 extra workshop tiles.",
            done() { return player.r.points.gte(1) },
            unlocked() { return true },
        },
        1: {
            requirementDescription: "2 reindeer food",
            effectDescription: "Stuffed toy makers boost electronic toy maker production 6x if they are exactly 2 spaces away.",
            done() { return player.r.points.gte(2) },
        },
        2: {
            requirementDescription: "3 reindeer food",
            effectDescription: "Wooden toy makers boost all stuffed toy maker production +1x for each wooden toy maker, and you can buy max reindeer food.",
            done() { return player.r.points.gte(3) },
        },
    },
    upgrades: {
        11: {
            title: "Dasher",
            description: "The Reindeer Team bonus boosts Christmas magic.",
            cost: new Decimal(1),
            effect() { 
                bon = new Decimal(REINDEER_FLEET_BONUS) 
                if (hasMilestone('wp',0)) bon = bon.add(0.00125)
                return bon
            },
            style() {
                return {
                    visibility: "visible",
                    pointerEvents: "auto",
                }
            },
        },
        12: {
            title: "Dancer",
            description: "The Reindeer Team bonus boosts pinecones.",
            cost: new Decimal(2),
            effect() { 
                bon = new Decimal(REINDEER_FLEET_BONUS) 
                if (hasMilestone('wp',0)) bon = bon.add(0.00125)
                return bon
            },
            style() {
                let visible = hasUpgrade("r", 11)
                return {
                    visibility: visible ? "visible" : "hidden",
                    pointerEvents: visible ? "auto" : "none",
                }
            },
        },
        13: {
            title: "Prancer",
            description: "The Reindeer Team bonus boosts snowflakes.",
            cost: new Decimal(3),
            effect() { 
                bon = new Decimal(REINDEER_FLEET_BONUS) 
                if (hasMilestone('wp',0)) bon = bon.add(0.00125)
                return bon
            },
            style() {
                let visible = hasUpgrade("r", 12)
                return {
                    visibility: visible ? "visible" : "hidden",
                    pointerEvents: visible ? "auto" : "none",
                }
            },
        },
        21: {
            title: "Blitzen",
            description: "The Reindeer Team bonus boosts wreaths.",
            cost: new Decimal(8),
            effect() { 
                bon = new Decimal(REINDEER_FLEET_BONUS) 
                if (hasMilestone('wp',0)) bon = bon.add(0.00125)
                return bon
            },
            style() {
                let visible = hasUpgrade("r", 31)
                return {
                    visibility: visible ? "visible" : "hidden",
                    pointerEvents: visible ? "auto" : "none",
                }
            },
        },
        22: {
            title: "Rudolph",
            description: "The Reindeer Team bonus boosts red light.",
            cost: new Decimal(9),
            effect() { 
                bon = new Decimal(REINDEER_FLEET_BONUS) 
                if (hasMilestone('wp',0)) bon = bon.add(0.00125)
                return bon
            },
            canAfford() {
                return player.r.points.gte(9) && [11, 12, 13, 23, 33, 32, 31, 21].every(id => hasUpgrade("r", id)) && getBuyableAmount('y',62).gte(1)
            },
            style() {
                let visible = [11, 12, 13, 23, 33, 32, 31, 21].every(id => hasUpgrade("r", id)) && getBuyableAmount('y',62).gte(1)
                return {
                    visibility: visible ? "visible" : "hidden",
                    pointerEvents: visible ? "auto" : "none",
                }
            },
        },
        23: {
            title: "Vixen",
            description: "The Reindeer Team bonus boosts sparks.",
            cost: new Decimal(4),
            effect() { 
                bon = new Decimal(REINDEER_FLEET_BONUS) 
                if (hasMilestone('wp',0)) bon = bon.add(0.00125)
                return bon
            },
            style() {
                let visible = hasUpgrade("r", 13)
                return {
                    visibility: visible ? "visible" : "hidden",
                    pointerEvents: visible ? "auto" : "none",
                }
            },
        },
        31: {
            title: "Donner",
            description: "The Reindeer Team bonus boosts white light.",
            cost: new Decimal(7),
            effect() { 
                bon = new Decimal(REINDEER_FLEET_BONUS) 
                if (hasMilestone('wp',0)) bon = bon.add(0.00125)
                return bon
            },
            style() {
                let visible = hasUpgrade("r", 32)
                return {
                    visibility: visible ? "visible" : "hidden",
                    pointerEvents: visible ? "auto" : "none",
                }
            },
        },
        32: {
            title: "Cupid",
            description: "The Reindeer Team bonus boosts the stocking effect.",
            cost: new Decimal(6),
            effect() { 
                bon = new Decimal(REINDEER_FLEET_BONUS) 
                if (hasMilestone('wp',0)) bon = bon.add(0.00125)
                return bon
            },
            style() {
                let visible = hasUpgrade("r", 33)
                return {
                    visibility: visible ? "visible" : "hidden",
                    pointerEvents: visible ? "auto" : "none",
                }
            },
        },
        33: {
            title: "Comet",
            description: "The Reindeer Team bonus boosts cash.",
            cost: new Decimal(5),
            effect() { 
                bon = new Decimal(REINDEER_FLEET_BONUS) 
                if (hasMilestone('wp',0)) bon = bon.add(0.00125)
                return bon
            },
            style() {
                let visible = hasUpgrade("r", 23)
                return {
                    visibility: visible ? "visible" : "hidden",
                    pointerEvents: visible ? "auto" : "none",
                }
            },
        },
    },
})

addLayer("q", {
    name: "quality assurances",
    symbol: "Q",
    position: 3,

    color: "#8bb885",
    branches: [['sled'], ['g']],

    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },

    requires: new Decimal("1.9e87000"),
    resource: "quality assurances",
    baseResource: "Christmas cheer",
    baseAmount() {
        return player.points
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
        }
    },

    type: "static",
    base() {
        count = -1
        if (hasMilestone('q',0)) count++
        if (hasMilestone('q',1)) count++
        if (hasMilestone('q',2)) count++
        if (hasMilestone('q',3)) count++
        if (hasMilestone('q',4)) count++

        if (player.q.points.lte(count)) return new Decimal("10")

        return new Decimal("1e1000000000")
    },
    exponent: new Decimal(1), // Adjust this later.

    gainMult() {
        return mult
    },

    gainExp() {
        return new Decimal(1)
    },

    effect() {
        eff = player.q.points
        return eff
    },
    effectDescription() {
        return "allowing you to buy " + formatWhole(player.q.points) + " quality upgrades.<br> Completing a Quality Milestone beyond the first massively reduces the cost of the next quality assurance"
    },

    row: 5,

    canBuyMax() {
        return false
    },

    hotkeys: [
        {
            key: "q",
            description: "Q: Reset for quality assurances",
            onPress() {
                if (canReset(this.layer)) doReset(this.layer)
            }
        },
    ],

    layerShown() {
        return player.r.unlocked
    },

    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "prestige-button",
        "blank",
        "upgrades",
        "blank",
        ["display-text", () => "Quality Checks"],
        "blank",
        "milestones",
        "blank",
        "blank",
        "blank",
        "blank",
        "blank",
    ],

    update(diff) {},

    infoboxes: {
        lore: {
            title: "High Quality, High Expectations",
            body() {
                return "Santa approaches you and your partner, and commends you both for your work. His workshop is fully clean and ready for maximal production output! Mrs. Claus comes to you both as well, and asks you for a favour. They haven't had a day off during the Christmas season in so long, and she and Santa were hoping the two of you could perform the necessary quality checks on the gifts to make sure they're ready for Christmas. It's a big task, and one that is going to require lots of patience to check everything off. You and your partner agree, and Santa and Mrs. Claus thank you profusely, and head off for their day to themselves."
            },
        },
    },
    milestones: {
        0: {
            requirementDescription: "1 Quality Assurance: The workshop is up to code",
            effectDescription: "The workshop becomes 5x5, and you can buy one more quality upgrade.",
            done() { return player.q.points.gte(1) },
        },

        1: {
            requirementDescription: "Obtain 'Essence of Quality': The elves have up to date safety qualifications",
            effectDescription: "You may purchase one additional workshop bonus. Complete more Quality Checks for the rest.",
            done() { return hasUpgrade('l',54) },
        },

        2: {
            requirementDescription: "60,000,000 wooden toys: Non-existent splinter chance",
            effectDescription: "You may purchase one additional workshop bonus, and gain 1% of toy blueprints per second.",
            done() { return player.toy.woodenToys.gte("6e7") },
        },

        3: {
            requirementDescription: "2e10 electronic toys: Children cannot be electrocuted",
            effectDescription: "You may purchase one additional workshop bonus, and autobuy max elf researchers.",
            done() { return player.toy.electronicToys.gte("2e10") },
        },

        4: {
            requirementDescription: "25,000,000 stuffed toys: Properly closed stitching",
            effectDescription: "You may purchase one additional workshop bonus, and autobuy max reindeer food.",
            done() { return player.toy.stuffedToys.gte("2.5e7") },
        },
        5: {
            requirementDescription: "Have a workshop grid with all 6 synergy bonuses active at once.",
            effectDescription: "Santa is proud of your organizational skills.",
            unlocked() {
                return getBuyableAmount('y',63).gte(1)
            },
            done() {
                let tiles = player.toy.workshop.tiles

                if (!hasResearch(32) ||
                    !hasMilestone("r", 1) ||
                    !hasMilestone("r", 2) ||
                    !hasUpgrade("q", 21) ||
                    !hasUpgrade("q", 22) ||
                    !hasUpgrade("q", 23)) return false

                let wooden = false
                let electronic = false
                let stuffed = false
                let woodAndElectronic = false
                let woodAndConveyor = false
                let electronicAndStuffed = false
                let electronicAndChute = false

                for (let key in tiles) {
                    let tile = tiles[key]

                    if (!workshopHasDeliveryRoute(key)) continue

                    if (tile.machine == "woodenToyMaker") {
                        wooden = true

                        if (workshopHasNeighbour(key, "electronicToyMaker"))
                            woodAndElectronic = true

                        if (workshopConveyorDistance(key) > 0 &&
                            workshopConveyorDistance(key) != null)
                            woodAndConveyor = true
                    }

                    if (tile.machine == "electronicToyMaker") {
                        electronic = true

                        if (workshopStuffedToyMakersTwoAway(key) > 0)
                            electronicAndStuffed = true

                        if (workshopStandCount(key, "electronicToyMaker") >
                            workshopNeighbourCount(key, "hotChocolateStand"))
                            electronicAndChute = true
                    }

                    if (tile.machine == "stuffedToyMaker") {
                        stuffed = true
                    }
                }

                return wooden &&
                    electronic &&
                    stuffed &&
                    woodAndElectronic &&
                    woodAndConveyor &&
                    electronicAndStuffed &&
                    electronicAndChute &&
                    workshopWoodenToyMakerCount() > 0 &&
                    workshopStuffedToyMakerCount() == 1 &&
                    workshopHighestElectronicStands() > 0 &&
                    getBuyableAmount('y',63).gte(1)
            }
        },
    },
    upgrades: {
        11: {
            fullDisplay() {
                return "<b>Learn about the North Pole Safety Code</b><br>Unlock the 'Essence of Quality', and three workshop bonuses.";
            },
            cost: new Decimal(0),
            canAfford() { return tmp.q.effect.gte(player.q.upgrades.length + 1) },
        },

        21: {
            fullDisplay() {
                return "<b>Well-aged wood</b><br>Wooden toy makers gain a x2 bonus per segment of the shortest conveyor path to a toy chute (x2, x4, x8...).";
            },
            cost: new Decimal(0),
            canAfford() { return tmp.q.effect.gte(player.q.upgrades.length + 1) },
            unlocked() { return hasUpgrade("q", 11) },
        },

        22: {
            fullDisplay() {
                return "<b>Outpace Moore's Law</b><br>Electronic toy makers gain the hot chocolate stand bonus from diagonally adjacent toy chutes.";
            },
            cost: new Decimal(0),
            canAfford() { return tmp.q.effect.gte(player.q.upgrades.length + 1) },
            unlocked() { return hasUpgrade("q", 11) },
        },

        23: {
            fullDisplay() {
                return "<b>Learn about the North Pole Safety Code</b><br>If you only have 1 stuffed toy maker, it gains the highest hot chocolate bonus among electronic toy makers.";
            },
            cost: new Decimal(0),
            canAfford() { return tmp.q.effect.gte(player.q.upgrades.length + 1) },
            unlocked() { return hasUpgrade("q", 11) },
        },

        31: {
            fullDisplay() {
                return "<b>Report back to Santa</b><br>Confirm that the presents are ready for Christmas, and boost Christmas cheer by ^1.02.";
            },
            cost: new Decimal(0),
            canAfford() { return tmp.q.effect.gte(player.q.upgrades.length + 1) },
            unlocked() {
                return hasUpgrade("q", 21) && hasUpgrade("q", 22) && hasUpgrade("q", 23)
            },
        },
    },
})

// Wrapping paper layer. Upgrades are bought with one type's wrapped toys and
// boost the next type: wooden -> electronic -> stuffed -> wooden.
// Each column costs ~10% of its stockpile (6e7 / 2e10 / 2.5e7). 1 roll wraps
// everything in about 9 minutes.

const WP_TYPES = {
    wooden: {name: "wooden", clickable: 11, amount: "wrappedWoodenToys", toys: "woodenToys"},
    electronic: {name: "electronic", clickable: 12, amount: "wrappedElectronicToys", toys: "electronicToys"},
    stuffed: {name: "stuffed", clickable: 13, amount: "wrappedStuffedToys", toys: "stuffedToys"},
}

const WP_BOOSTED_BY = {electronic: "wooden", stuffed: "electronic", wooden: "stuffed"}
const WP_BOOSTED_BY_OWNER = {wooden: "electronic", electronic: "stuffed", stuffed: "wooden"}
const WP_UPGRADE_IDS = {
    wooden: [11, 21, 31, 41, 51, 61, 71, 81, 91],
    electronic: [12, 22, 32, 42, 52, 62, 72, 82, 92],
    stuffed: [13, 23, 33, 43, 53, 63, 73, 83, 93],
}

function wpWrapMultiplier(type) {
    let multiplier = new Decimal(1)

    for (let id of WP_UPGRADE_IDS[WP_BOOSTED_BY[type]]) {
        if (hasUpgrade("wp", id)) multiplier = multiplier.times(upgradeEffect("wp", id))
    }

    return multiplier
}

const WP_TARGETS = {wooden: 6e7, electronic: 2e10, stuffed: 2.5e7}

function wpTotalWrapped(type) {
    let total = player.wp[WP_TYPES[type].amount]
    let costs = WP_UPGRADE_DATA[type].costs

    for (let row = 1; row <= 9; row++) {
        if (hasUpgrade("wp", row * 10 + WP_COLUMN[type])) total = total.add(costs[row - 1])
    }

    return total
}

// Global, not in the layer: the game calls layer functions with no arguments.
function wpWrapRate(type) {
    return tmp.wp.effect.times(wpWrapMultiplier(type))
}

function wpUpgrade(owner, target, title, description, cost, kind, value) {
    let info = WP_TYPES[owner]

    return {
        title: title,
        description: description,
        currencyDisplayName: "wrapped " + info.name + " toys",
        currencyInternalName: info.amount,
        currencyLayer: "wp",
        cost: new Decimal(cost),
        effect() {
            if (kind == "scale") return player.wp[info.amount].add(1).pow(value)
            return new Decimal(value)
        },
        effectDisplay() { return format(this.effect()) + "x" },
    }
}


// Rows 1-9: a number is a flat multiplier, "scale" is (held wrapped toys + 1)^0.1.
const WP_UPGRADE_MULTS = [5, 6, "scale", 10, 12, "scale", 20, 25, "scale"]
const WP_UPGRADE_DATA = {
    wooden: { // bought with wooden, boosts electronic
        costs: [30, 130, 600, 2700, 12000, 53000, 230000, 1e6, 4.7e6],
        titles: ["Cardboard Boxes", "Handmade Box", "Neat Little Bow", "Cursive Writing", "Hefty Box", "Distinctive Shake", "Box In A Box", "Secret Compartment", "Oblique Shape"],
    },
    electronic: { // bought with electronic, boosts stuffed
        costs: [30, 280, 2600, 25000, 230000, 2.2e6, 2e7, 1.9e8, 1.8e9],
        titles: ["Delivery Box", "LED Tag Display", "Noisemaker Card", "Heavy Boxes", "This Side Up", "Additional Batteries", "Bubble Wrap", "Long Letter", "Big Bag"],
    },
    stuffed: { // bought with stuffed, boosts wooden
        costs: [40, 150, 590, 2200, 8600, 33000, 1.3e5, 4.8e5, 1.9e6],
        titles: ["Gift Bags", "Glittery Tissue Paper", "Taped On Snowflakes", "'From Santa' Tag", "Mysterious Wrapping Shape", "Giant Box", "Matching Gift Bags", "Tiny Box", "Velvet Ribbons"],
    },
}
const WP_COLUMN = {wooden: 1, electronic: 2, stuffed: 3}

function wpBuildUpgrades() {
    let upgrades = {}

    for (let owner in WP_UPGRADE_DATA) {
        let target = WP_BOOSTED_BY_OWNER[owner]
        for (let row = 1; row <= 9; row++) {
            let id = row * 10 + WP_COLUMN[owner]
            let value = WP_UPGRADE_MULTS[row - 1]
            let data = WP_UPGRADE_DATA[owner]

            if (value == "scale") {
                upgrades[id] = wpUpgrade(owner, target, data.titles[row - 1],
                    "Wrap " + target + " toys faster based on your wrapped " + owner + " toys (^0.1).",
                    data.costs[row - 1], "scale", 0.1)
            } else {
                upgrades[id] = wpUpgrade(owner, target, data.titles[row - 1],
                    "Wrap " + target + " toys " + value + "x faster.",
                    data.costs[row - 1], "mult", value)
            }
        }
    }

    return upgrades
}

addLayer("wp", {
    name: "wrapping paper rolls",
    symbol: "WP",
    position: 4,

    color: "#42573a",
    branches: [['g'], ['le']],

    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
            wrappedWoodenToys: new Decimal(0),
            wrappedElectronicToys: new Decimal(0),
            wrappedStuffedToys: new Decimal(0),
        }
    },

    requires: new Decimal("2e188000"),
    resource: "wrapping paper rolls",
    baseResource: "Christmas cheer",
    baseAmount() {
        return player.points
    },

    type: "static",
    base: new Decimal("1e5000"),
    exponent: new Decimal(1.7), // Adjust this later.

    gainMult() {
        let mult = new Decimal(1)
        return mult
    },

    gainExp() {
        return new Decimal(1)
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
        }
    },

    effect() {
        eff = player.wp.points
        if (hasUpgrade('l',55)) eff = eff.times(upgradeEffect('l',55))
        return eff
    },
    effectDescription() {
        return "which produce a base of " + format(tmp.wp.effect, 3) + " wrapped toys per second"
    },

    row: 5,

	canBuyMax() { return hasMilestone('wp',0) },
    autoPrestige() { return hasMilestone('wp',0) },
    resetsNothing() { return hasMilestone('wp',0) }, 

    hotkeys: [
        {
            key: "p",
            description: "P: Reset for wrapping paper rolls",
            onPress() {
                if (canReset(this.layer)) doReset(this.layer)
            }
        },
    ],

    layerShown() {
        return player.q.unlocked
    },

    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "prestige-button",
        "blank",
        ["display-text", function() {
            return "Wrapped presents give a bonus, additive to regular toy bonuses, that is the regular toy formula raised ^2.<br>This can be seen in the effect text in the toy layer"
        }, {}],
        "blank",
        ["display-text", function() {
            return "Wooden toys: " + formatWhole(player.toy.woodenToys)
        }],
        ["display-text", function() {
            return "Wrapped wooden toys: " + formatWhole(player.wp.wrappedWoodenToys) +
                " (+" + format(wpWrapRate("wooden")) + "/sec)"
        }],
        ["display-text", function() {
            return "Electronic toys: " + formatWhole(player.toy.electronicToys)
        }],
        ["display-text", function() {
            return "Wrapped electronic toys: " + formatWhole(player.wp.wrappedElectronicToys) +
                " (+" + format(wpWrapRate("electronic")) + "/sec)"
        }],
        ["display-text", function() {
            return "Stuffed toys: " + formatWhole(player.toy.stuffedToys)
        }],
        ["display-text", function() {
            return "Wrapped stuffed toys: " + formatWhole(player.wp.wrappedStuffedToys) +
                " (+" + format(wpWrapRate("stuffed")) + "/sec)"
        }],
        "blank",
        "clickables",
        "blank",
        "upgrades",
        "blank",
        "milestones",
        "blank",
        "blank",
        "blank",
        "blank",
        "blank",
    ],

    update(diff) {
        if (!player.wp.unlocked) return

        for (let type in WP_TYPES) {
            let info = WP_TYPES[type]
            if (!player.wp.clickables[info.clickable]) continue

            let wrapped = wpWrapRate(type).times(diff).min(player.toy[info.toys])
            player.toy[info.toys] = player.toy[info.toys].sub(wrapped)
            player.wp[info.amount] = player.wp[info.amount].add(wrapped)
        }
    },

    infoboxes: {
        lore: {
            title: "Chutes and Wrappers",
            body() {
                return "Santa and Mrs. Claus return from their trip, refreshed and happy. They are very appreciative of all your help, and ask if you can help make sure all the presents for Christmas get wrapped. You head into the workshop basement, and can see the toy chutes have already filled the room with a plethora of presents. Seems like the elves have their work cut out for them. Best help them make Christmas look good. It's almost time to pack the sleigh!."
            },
        },
    },
    clickables: {
        11: {
            title: "Wrap Wooden Toys",
            display() {
                return player.wp.clickables[11] ? "Wrapping" : "Not wrapping"
            },
            canClick() { return true },
            onClick() {
                let active = !player.wp.clickables[11]
                player.wp.clickables[11] = active

                if (getBuyableAmount("y", 64).lt(1)) {
                    player.wp.clickables[12] = false
                    player.wp.clickables[13] = false
                }
            },
        },

        12: {
            title: "Wrap Electronic Toys",
            display() {
                return player.wp.clickables[12] ? "Wrapping" : "Not wrapping"
            },
            canClick() { return true },
            onClick() {
                let active = !player.wp.clickables[12]
                player.wp.clickables[12] = active

                if (getBuyableAmount("y", 64).lt(1)) {
                    player.wp.clickables[11] = false
                    player.wp.clickables[13] = false
                }
            },
        },

        13: {
            title: "Wrap Stuffed Toys",
            display() {
                return player.wp.clickables[13] ? "Wrapping" : "Not wrapping"
            },
            canClick() { return true },
            onClick() {
                let active = !player.wp.clickables[13]
                player.wp.clickables[13] = active

                if (getBuyableAmount("y", 64).lt(1)) {
                    player.wp.clickables[11] = false
                    player.wp.clickables[12] = false
                }
            },
        },
    },
    upgrades: wpBuildUpgrades(),
    milestones: {
        0: {
            requirementDescription: "Wrap 6e7 wooden toys, 2e10 electronic toys, and 2.5e7 stuffed toys (all in total)",
            effectDescription: "Time to prep the sleigh! Boost Reindeer Team base by +0.00125, and autobuy max rolls.",
            done() {
                // small tolerance for rounding in the held + spent total
                return Object.keys(WP_TARGETS).every(type =>
                    wpTotalWrapped(type).gte(WP_TARGETS[type] * 0.999999))
            },
        },
    },
})

const EX_SLOTS = 16
const EX_MAX_LEVEL = 39        // highest merge level until Yule buyable 71
const EX_BONUS_LEVEL_CAP = 39  // the Christmas magic bonus stops growing here (^1.035)

function exMaxLevel() {
    return getBuyableAmount("y", 71).gte(1) ? Infinity : EX_MAX_LEVEL
}

function exSpawnSeconds() {
    let seconds = 3
    if (hasUpgrade("ex", 13)) seconds -= 1
    if (hasUpgrade("ex", 21)) seconds -= 0.5
    if (hasUpgrade("ex", 23)) seconds -= 0.5
    if (hasUpgrade("ex", 43)) seconds -= 0.5
    return seconds
}

function exSpawnCount() {
    return hasUpgrade("ex", 42) ? 2 : 1
}

function exAutoMergeSeconds() {
    let seconds = 2
    if (hasUpgrade("ex", 32)) seconds -= 0.5
    if (hasUpgrade("ex", 34)) seconds -= 0.5
    if (hasUpgrade("ex", 43)) seconds -= 0.5
    return seconds
}

function exSpawnLevel() {
    let level = 1
    if (hasUpgrade("ex", 22)) level += 2
    if (hasUpgrade("ex", 31)) level += 2
    if (hasUpgrade("ex", 41)) level += 3
    if (hasUpgrade("ex", 53)) level += 3
    if (hasUpgrade("ex", 54)) level += 3
    if (hasUpgrade("ex", 61)) level += 2
    if (hasUpgrade("ex", 62)) level += 2
    if (hasUpgrade("ex", 63)) level += 1
    if (hasUpgrade("ex", 64)) level += 1
    if (hasUpgrade("l", 61)) level += 3
    if (hasUpgrade("n", 44)) level += 10
    return Math.min(level, exMaxLevel())
}

// Level of the next packed toy. Bonuses don't stack: the largest one applies.
// Every 5th +3 (Ex24), every 7th +5 (Ex33), every 17th +7 (Ex52)
function exNextSpawnLevel() {
    player.ex.spawnCount += 1

    let count = player.ex.spawnCount
    let bonus = 0

    if (hasUpgrade("ex", 24) && count % 5 === 0) bonus = Math.max(bonus, 3)
    if (hasUpgrade("ex", 33) && count % 7 === 0) bonus = Math.max(bonus, 5)
    if (hasUpgrade("ex", 52) && count % 17 === 0) bonus = Math.max(bonus, 7)

    return Math.min(exSpawnLevel() + bonus, exMaxLevel())
}

// Bags below the spawn level can no longer exist, so they disappear
function exRemoveInvalid() {
    let bags = player.ex.bags
    let minLevel = exSpawnLevel()

    for (let i = 0; i < bags.length; i++) {
        if (bags[i] !== 0 && bags[i] < minLevel) {
            exSet(i, 0)
            if (player.ex.selectedBag === i) player.ex.selectedBag = null
        }
    }
}

// First two bags of the lowest (or highest) level that has a pair
function exFindPair(highest) {
    let bags = player.ex.bags
    let firstSeen = {}
    let best = null

    for (let i = 0; i < bags.length; i++) {
        let level = bags[i]
        if (level === 0 || level >= exMaxLevel()) continue

        if (firstSeen[level] === undefined) {
            firstSeen[level] = i
        } else if (best === null || (highest ? level > best.level : level < best.level)) {
            best = {level: level, a: firstSeen[level], b: i}
        }
    }

    return best
}

function exMergePair(pair) {
    exSet(pair.b, pair.level + 1)
    exSet(pair.a, 0)
    if (player.ex.selectedBag === pair.a || player.ex.selectedBag === pair.b) player.ex.selectedBag = null
}

// Merges the lowest pair, and with Ex51 the highest pair too (if it is a different pair)
function exAutoMerge() {
    let low = exFindPair(false)
    let high = hasUpgrade("ex", 51) ? exFindPair(true) : null

    if (low) exMergePair(low)
    if (high && (!low || high.level !== low.level)) exMergePair(high)
}

function exSet(slot, value) {
    Vue.set(player.ex.bags, slot, value)
}

function exPresents(level) {
    return level === 0 ? new Decimal(0) : new Decimal(2).pow(level - 1)
}

function exTotalPresents() {
    let total = new Decimal(0)
    for (let level of player.ex.bags) total = total.add(exPresents(level))
    return total
}

function exHighestLevel() {
    return Math.max(0, ...player.ex.bags)
}

function exBonusCap() {
    let extra = hasUpgrade("n", 44) ? upgradeEffect("n", 44).toNumber() : 0
    return EX_BONUS_LEVEL_CAP + extra
}

// Christmas magic gain exponent from your highest packed toy level
function exMagicExponent() {
    if (!player.ex.unlocked) return new Decimal(1)
    return new Decimal(0.001).times(Math.min(exHighestLevel(), exBonusCap())).add(1)
}

function exDisplay(slot) {
    let level = player.ex.bags[slot]

    if (level === 0) return "Empty"

    return "<span style='font-size:14px'>Level</span><br>" +
        "<span style='font-size:34px; font-weight:bold'>" + level + "</span><br>" +
        "<span style='font-size:12px'>" + format(exPresents(level)) + " packed toys</span>"
}

function exStyle(slot) {
    let level = player.ex.bags[slot]
    let style = {width: "100px", height: "100px", "min-height": "100px"}

    style["background-color"] = level === 0 ? "#2a2a2a" : "hsl(" + ((level * 47) % 360) + ", 55%, 38%)"

    if (player.ex.selectedBag === slot) style["border"] = "4px solid #ffffff"

    return style
}

function exClick(slot) {
    let bags = player.ex.bags
    let selected = player.ex.selectedBag

    if (selected === null) {
        if (bags[slot] !== 0) player.ex.selectedBag = slot
        return
    }

    if (selected === slot) {
        player.ex.selectedBag = null
        return
    }

    if (bags[slot] === 0) {
        exSet(slot, bags[selected])
        exSet(selected, 0)
        player.ex.selectedBag = null
        return
    }

    if (bags[selected] === bags[slot] && bags[slot] < exMaxLevel()) {
        exSet(slot, bags[slot] + 1)
        exSet(selected, 0)
        player.ex.selectedBag = null
        return
    }

    player.ex.selectedBag = slot
}

function exClickable(slot) {
    return {
        canClick() { return true },
        onClick() { exClick(slot) },
        display() { return exDisplay(slot) },
        style() { return exStyle(slot) },
    }
}

function exClickables() {
    let clickables = {}
    for (let slot = 0; slot < EX_SLOTS; slot++) clickables[11 + slot] = exClickable(slot)
    return clickables
}

// id: [title, description]
const EX_UPGRADE_TEXT = {
    11: ["Throw them in by hand", "Start packing toys into Santa's sack (1 every 3 seconds)"],
    12: ["Witness Santa's space saving magic", "Allows you to buy max extra space"],
    13: ["Get your partner to help", "Produce packed toys 1 second faster (3->2)"],
    14: ["Help some elves into the bag", "Auto merge the two lowest packed toys every 2 seconds"],

    21: ["Start a handoff chain", "Produce packed toys 0.5 secoonds faster (2->1.5)"],
    22: ["Ask the wrappers to optimise wrapping", "Packed toys spawn 2 level higher"],
    23: ["Push the sack next to the output chute", "Produce packed toys 0.5 secoonds faster (1.5->1)"],
    24: ["Grab a bunch of tiny gifts", "Every 5th packed toy spawns 3 levels higher"],

    31: ["Find smaller sacks with regional labels", "Packed toys spawn 2 levels higher"],
    32: ["Give the elves some coffee", "Auto merge works 0.5 seconds faster(2->1.5)"],
    33: ["Send some sacks up to the wrapping room", "Every 7th packed toy spawns 5 levels higher"],
    34: ["Give the elves some energy drinks", "Auto merge works 0.5 seconds faster(1.5->1)"],

    41: ["Make detailed maps of the inside of the sack", "Packed toys spawn 3 levels higher"],
    42: ["Ask the elves to use both hands", "Spawn 2 toys each time instead of 1"],
    43: ["Give the elves some forklifts", "Auto merge and toy spawning work 0.5 seconds faster (1->0.5)"],
    44: ["Establish an expansion channel", "Extra space upgrades no longer spend extra space, and gain it without resetting"],

    51: ["Start final packing preparations", "Auto merge tries merging the highest pair on the board as well"],
    52: ["Widen the chutes", "Every 17th toy spawns 7 levels higher"],
    53: ["Organize the bags by Santa's planned route", "Packed toys spawn 3 levels higher"],
    54: ["Bring the bags towards the expanding edges", "Packed toys spawn 3 levels higher"],

    61: ["Synchronize forklift teams", "Packed toys spawn 2 levels higher"],
    62: ["Ensure nobody got lost in the maze", "Packed toys spawn 2 levels higher"],
    63: ["Scope out mandatory safety routes", "Packed toys spawn 1 level higher"],
    64: ["Check off the last of the childrens gifts", "Packed toys spawn 1 level higher"],
}

function exUpgrades() {
    let upgrades = {}

    for (let row = 1; row <= 6; row++) {
        for (let col = 1; col <= 4; col++) {
            let id = row * 10 + col
            let cost = new Decimal((row - 1) * 4 + col)

            upgrades[id] = {
                title: EX_UPGRADE_TEXT[id][0],
                description: EX_UPGRADE_TEXT[id][1],
                cost: cost,
                effect() { return new Decimal(1) },
                onPurchase() {
                    if (id !== 44 && hasUpgrade("ex", 44)) player.ex.points = player.ex.points.add(cost)
                },
            }
        }
    }

    return upgrades
}

function exRows() {
    let rows = []
    for (let r = 0; r < EX_SLOTS / 4; r++) {
        rows.push(["row", [0, 1, 2, 3].map(c => ["clickable", 11 + r * 4 + c])])
    }
    return rows
}

addLayer("ex", {
    name: "extra space",
    symbol: "EX",
    position: 5,

    color: "#c53a3a",
    branches: [['le']],

    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),

            bags: Array(EX_SLOTS).fill(0),
            selectedBag: null,
            spawnTimer: 0,
            mergeTimer: 0,
            spawnCount: 0,
        }
    },

    requires: new Decimal("2.1e244000"),
    resource: "extra space",
    baseResource: "Christmas cheer",
    baseAmount() {
        return player.points
    },

    type: "static",
    base: new Decimal("1e2000"),
    exponent: new Decimal(1.25), // Adjust this later.

    gainMult() {
        return new Decimal(1)
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []
            return
        }
    },

    gainExp() {
        return new Decimal(1)
    },

    effect() {
        return exTotalPresents()
    },
    effectDescription() {
        return "and Santa's Sack holds " + format(tmp.ex.effect) + " packed toys"
    },

    row: 5,

    canBuyMax() {
        return hasUpgrade("ex", 12)
    },

    autoPrestige() { return hasUpgrade("ex", 44) },
    resetsNothing() { return hasUpgrade("ex", 44) },

    hotkeys: [
        {
            key: "x",
            description: "X: Reset for extra space",
            onPress() {
                if (canReset(this.layer)) doReset(this.layer)
            }
        },
    ],

    layerShown() {
        return player.wp.unlocked
    },

    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "prestige-button",
        "blank",
        ["display-text", "Santa's Sack<br>Click a bag, then click an empty slot to move it or a matching bag to merge."],
        "blank",
        ...exRows(),
        "blank",
        ["display-text", function() {
            let max = exMaxLevel()
            return "Highest packed toy level: " + formatWhole(exHighestLevel()) +
                (max === Infinity ? "" : "<br>Current maximum packed toy level is " + max + ". ") +
                "<br>Christmas magic gain is raised ^" + format(exMagicExponent(), 3) + ", to a max of ^" + format(1 + exBonusCap() * 0.001, 3) + ", from the residual expansion magic."
        }],
        "blank",
        "milestones",
        "blank",
        "upgrades",
        "blank",
        "blank",
        "blank",
        "blank",
        "blank",
    ],

    update(diff) {
        if (!player.ex.unlocked) return

        exRemoveInvalid()

        if (hasUpgrade("ex", 14)) {
            player.ex.mergeTimer += diff

            let mergeSeconds = exAutoMergeSeconds()

            while (player.ex.mergeTimer >= mergeSeconds) {
                exAutoMerge()
                player.ex.mergeTimer -= mergeSeconds
            }
        }

        if (!hasUpgrade("ex", 11)) return

        let bags = player.ex.bags
        let empty = []
        for (let i = 0; i < bags.length; i++) if (bags[i] === 0) empty.push(i)

        if (empty.length === 0) {
            player.ex.spawnTimer = 0
            return
        }

        let seconds = exSpawnSeconds()
        player.ex.spawnTimer += diff

        while (player.ex.spawnTimer >= seconds && empty.length > 0) {
            for (let n = 0; n < exSpawnCount() && empty.length > 0; n++) {
                let pick = Math.floor(Math.random() * empty.length)
                exSet(empty[pick], exNextSpawnLevel())
                empty.splice(pick, 1)
            }

            player.ex.spawnTimer -= seconds
        }

        if (empty.length === 0) player.ex.spawnTimer = 0
    },

    infoboxes: {
        lore: {
            title: "Final Preparations",
            body() {
                return "Santa is almost done preparing for Christmas, and the North Pole is well ahead of schedule thanks to you and your partner. The last thing that Santa could really use your help with is organizing all of the wrapped presents in his sleigh. The sack has a magical property, he says, where if you perform a special kind of Christmas magic, it will expand to the size necessary for delivering gifts to every child in the world. You really don't mind helping with one more logistical challenge. After that, Santa says he will send you home so you can prepare for your own Christmas celebrations."
            },
        },
    },

    clickables: exClickables(),

    upgrades: exUpgrades(),
})

addLayer("f", {
    name: "feast provisions",
    symbol: "F",
    position: 0,

    color: "#533838",
    branches: [['r',2]],

    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },

    requires: new Decimal("2.2e383000"),
    resource: "feast provisions",
    baseResource: "Christmas cheer",
    baseAmount() {
        return player.points
    },

    type: "static",
    base: new Decimal("1e85000"),
    exponent: new Decimal(1.25), // Adjust this later.

    gainMult() {
        return new Decimal(1)
    },

    gainExp() {
        return new Decimal(1)
    },

    effect() {
        return new Decimal(1)
    },
    effectDescription() {
        
    },

    row: 6,

    canBuyMax() {
        return false
    },

    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasUpgrade('dz',12)) keep.push("milestones")

            layerDataReset("f", keep)
        }
    },

    autoPrestige() { return hasUpgrade('dz',11) },
    resetsNothing() { return hasUpgrade('dz',12)  },

    hotkeys: [
        {
            key: "f",
            description: "F: reset for feast provisions",
            onPress() {
                if (canReset(this.layer)) doReset(this.layer)
            }
        },
    ],

    layerShown() {
        return player.wp.unlocked
    },

    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "prestige-button",
        "blank",
        "milestones",
        "blank",
        "upgrades",
        "blank",
        "blank",
        "blank",
        "blank",
        "blank",
    ],

    update(diff) {
        
    },

    infoboxes: {
        lore: {
            title: "Cheer Around The Table",
            body() {
                return "You finally head home after helping Santa, who was very grateful for your help. You wake up in your bed again, and realize that your family is coming for the beginning of your Christmas celebrations tonight! You need to go to the store, buy food, and probably fill up on gas. If you can figure everything out, tonight will be a feast to remember. As an added bonus, you can start to tell them what a crazy month you've had!."
            },
        },
    },
    milestones: {
        0: {
            requirementDescription: "1 feast provision: Borscht",
            effectDescription: "Unlock 4 new Christmas magic upgrades",
            done() { return player.f.points.gte(1) }
        },
        1: {
            requirementDescription: "2 feast provisions: Stuffed turkey",
            effectDescription: "Unlock 3 tree upgrades ",
            done() { return player.f.points.gte(2) }
        },
        2: {
            requirementDescription: "3 feast provisions: Ham and mashed potatoes",
            effectDescription: "Unlock 4 spark upgrades",
            done() { return player.f.points.gte(3) }
        },
        3: {
            requirementDescription: "4 feast provisions: Seafood spread",
            effectDescription: "Unlock 3 new cash upgrades",
            done() { return player.f.points.gte(4) }
        },
        4: {
            requirementDescription: "5 feast provisions: Christmas pudding",
            effectDescription: "Unlock 'Essence of Feasts'",
            done() { return player.f.points.gte(5) }
        },
        5: {
            requirementDescription: "6 feast provisions: Pie and ice cream",
            effectDescription: "Raise 'Stay inside and read' to ^100",
            unlocked() {
                return getBuyableAmount('y',72).gte(1)
            },
            done() { return player.f.points.gte(6) && getBuyableAmount('y',72).gte(1) }
        },
    },
})

addLayer("mv", {
    name: "Christmas movies",
    symbol: "MV",
    position: 1,

    color: "#5f4b4b",
    branches: [['q',2]],

    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },

    requires: new Decimal("2.3e1000000"),
    resource: "Christmas movies",
    baseResource: "Christmas cheer",
    baseAmount() {
        return player.points
    },

    type: "static",
    base: new Decimal("1e250000"),
    exponent: new Decimal(1), // Adjust this later.

    gainMult() {
        return new Decimal(1)
    },

    gainExp() {
        return new Decimal(1)
    },

    effect() {
        return new Decimal(1)
    },
    effectDescription() {
        return "which you intend to watch before Christmas.<br>You can watch " + tmp.mv.effect + " of them for the first time this year."
    },

    row: 6,

    canBuyMax() {
        return false
    },


    autoPrestige() { return hasUpgrade('dz',13) },
    resetsNothing() { return hasUpgrade('dz',14)  },
    wcSub() {
        if (!hasUpgrade('mv',41)) return new Decimal(0)
        return new Decimal(1)
    },

    hotkeys: [
        {
            key: "v",
            description: "V: reset Christmas movies",
            onPress() {
                if (canReset(this.layer)) doReset(this.layer)
            }
        },
    ],

    layerShown() {
        return player.wp.unlocked
    },

    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "prestige-button",
        "blank",
        ["display-text", "Each set of Christmas movies must be watched before the next set."],
        ["display-text", "You will watch all of these movies before Christmas."],
        "blank",
        "upgrades",
        "blank",
        "blank",
        "blank",
        "blank",
        "blank",
    ],

    update(diff) {

    },

    doReset(resettingLayer) {
        if (layers[resettingLayer].row > this.row) {
            let keep = []

            if (hasUpgrade('dz',14)) keep.push("upgrades")

            layerDataReset("mv", keep)
        }
    },

    infoboxes: {
        lore: {
            title: "All The Classics",
            body() {
                return "The Christmas feast was a success! Everyone is full of delicious food, and they've all settled into the living room to watch all of the best Christmas movies, as your family does every year. However, you have earned yourself a special privledge by hosting Christmas this year. You get to choose what order you watch the movies in the three categories of movies. It's your family's highest honour, and you aren't going to wield it lightly. Best choose wisely. Your sibling looks like they're already planning next year's Christmas..."
            },
        },
    },

    upgrades: {
        11: {
            title: "How the Grinch Stole Christmas",
            description: "Add 100 extra Christmas ornaments.",
            cost() { return new Decimal(player.mv.upgrades.length + 1).sub(layers.mv.wcSub()) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return new Decimal(100) },
        },
        12: {
            title: "Frosty the Snowman",
            description: "Cube the stocking base",
            cost() { return new Decimal(player.mv.upgrades.length + 1).sub(layers.mv.wcSub()) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return new Decimal(3) },
        },
        13: {
            title: "Rudolph the Red-Nosed Reindeer",
            description: "Raise 'My partner's favourite lights' by ^25",
            cost() { return new Decimal(player.mv.upgrades.length + 1).sub(layers.mv.wcSub()) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return new Decimal(25) },
        },
        21: {
            title: "Home Alone",
            description: "Multiply the 'Dining Room Door' effect by 1.002x",
            cost() { return new Decimal(player.mv.upgrades.length + 1).sub(layers.mv.wcSub()) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return new Decimal(1.002) },
            unlocked() { return hasUpgrade('mv',11) && hasUpgrade('mv',12) && hasUpgrade('mv',13) },
        },
        22: {
            title: "The Polar Express",
            description: "Multiply the 'Sit in Santa's sleigh Quest reward by 36x",
            cost() { return new Decimal(player.mv.upgrades.length + 1).sub(layers.mv.wcSub()) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return new Decimal(36) },
            unlocked() { return hasUpgrade('mv',11) && hasUpgrade('mv',12) && hasUpgrade('mv',13) },
        },
        23: {
            title: "A Christmas Carol",
            description: "Raise the Level 10 joy effect by ^36",
            cost() { return new Decimal(player.mv.upgrades.length + 1).sub(layers.mv.wcSub()) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return new Decimal(36) },
            unlocked() { return hasUpgrade('mv',11) && hasUpgrade('mv',12) && hasUpgrade('mv',13) },
        },
        31: {
            title: "Holiday Inn",
            description: "Bosst Christmas cheer based on your highest normal mode sledding score.",
            cost() { return new Decimal(player.mv.upgrades.length + 1).sub(layers.mv.wcSub()) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return player.sled.bestScore.pow(player.sled.bestEvents).pow(22) },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id))+"x" },
            unlocked() { return hasUpgrade('mv',21) && hasUpgrade('mv',22) && hasUpgrade('mv',23) },
        },
        32: {
            title: "The Santa Clause",
            description: "Raise the 'Gingerbread Bungalow' effect by ^150.",
            cost() { return new Decimal(player.mv.upgrades.length + 1).sub(layers.mv.wcSub()) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return new Decimal(150) },
            unlocked() { return hasUpgrade('mv',21) && hasUpgrade('mv',22) && hasUpgrade('mv',23) },
        },
        33: {
            title: "Miracle on 34th Street",
            description: "Raise the Christmas spirit effect by ^64.",
            cost() { return new Decimal(player.mv.upgrades.length + 1).sub(layers.mv.wcSub()) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return new Decimal(64) },
            unlocked() { return hasUpgrade('mv',21) && hasUpgrade('mv',22) && hasUpgrade('mv',23) },
        },
        41: {
            title: "White Christmas",
            description: "Multiply Christmas cheer gain by 1e625.",
            cost() { return new Decimal(0) },
            pay() {},
            canAfford() {
                return player.mv.points.gte(this.cost())
            },
            effect() { return new Decimal("1e625") },
            unlocked() { return getBuyableAmount('y',73).gte(1) },
        },
    },
})

addLayer("dz", {
    name: "dream zones",
    symbol: "DZ",
    position: 0,

    color: "#795050",
    branches: [['f',2]],

    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },

    requires: new Decimal("2.4e3333333"),
    resource: "dream zones",
    baseResource: "Christmas cheer",
    baseAmount() {
        return player.points
    },

    type: "static",
    base: new Decimal("1e1111111"),
    exponent: new Decimal(1), // Adjust this later.

    gainMult() {
        return new Decimal(1)
    },

    gainExp() {
        return new Decimal(1)
    },

    effect() {
        return new Decimal(1)
    },
    effectDescription() {
        return "which may lead to strange visions of Christmas you never expected to see."
    },

    row: 7,

    canBuyMax() {
        return  hasChallenge('dz',31)
    },

    autoPrestige() { return  hasChallenge('dz',31) },
    resetsNothing() { return  hasChallenge('dz',31) },

    hotkeys: [
        {
            key: "z",
            description: "Z: Reset for dream zones",
            onPress() {
                if (canReset(this.layer)) doReset(this.layer)
            }
        },
    ],

    layerShown() {
        return player.wp.unlocked
    },

    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "prestige-button",
        "blank",
        "upgrades",
        "blank",
        ["display-text", "To unlock a Strange Dream, you need the fourth vision upgrade and a corresponding number of dream zones.<br>"],
        "blank",
        "challenges",
        "blank",
        "blank",
        "blank",
        "blank",
        "blank",
    ],

    update(diff) {

    },

    infoboxes: {
        lore: {
            title: "Dancing In Your Head",
            body() {
                return "What a month! You've seen ghosts, decorated the house, done all your favourite Christmas activities, and even helped Santa Claus get ready for Christmas! All that, and you still managed to pull off the perfect multi-day Christmas get together with your family. After watching one last movie, you head to sleep, excited for what Santa has planned for you and your family. You are quite tired, however. The excitement of the month may be taking a toll on you. You're definitely going to have to catch up on sleep after this. Hopefully your dreams won't be affected. You've had some particularly strange ones in the past when you're this exhausted..."
            },
        },
    },

    upgrades: {
        11: {
            title: "Visions of turkey drumsticks.",
            description: "Automatically reset for feast provisions.",
            currencyDisplayName: "Christmas cheer",
            currencyInternalName: "points",
            cost: new Decimal("1e300000"),
        },
        12: {
            title: "Visions of sugar plums.",
            description: "Feast provisions reset nothing, and keep their milestones.",
            currencyDisplayName: "Christmas cheer",
            currencyInternalName: "points",
            cost: new Decimal("1e1300000"),
        },
        13: {
            title: "Visions of Hallmark",
            description: "Automatically reset for Christmas movies.",
            currencyDisplayName: "Christmas cheer",
            currencyInternalName: "points",
            cost: new Decimal("1e2300000"),
        },
        14: {
            title: "Visions of a Nightmare",
            description: "Christmas movies reset nothing, keep watched movies, and unlock the first Strange Dream.",
            currencyDisplayName: "Christmas cheer",
            currencyInternalName: "points",
            cost: new Decimal("1e3300000"),
        },
    },

    challenges: {
        11: {
            name: "Strange Dream<br>of Scientific<br>Absolutism",
            challengeDescription: "You cannot gain Christmas magic. <i>\"Well, magic is impossible. Obviously. Why are we even arguing this point? It's not like Santa is real. Get a grip.\"</i>",
            goal: new Decimal("1e64646"),
            rewardDescription: "All Christmas magic gain is raised ^1.01. <i>\"See? All you<br>have to do is believe.\"</i>",
            unlocked() { return hasUpgrade("dz", 14) },
        },
        12: {
            name: "Strange Dream<br>of a Vow<br>of Poverty",
            challengeDescription: "You have no access to any of the cash layer's effects or features <i>\"Christmas feels like such a capitalist holiday.\"</i>",
            goal: new Decimal("1e1111111"),
            rewardDescription: "Raise the effect of 'Pay for your groceries' by ^1.75. <i>\"I understand why the monks do it, but<br>it's not for me.\"</i>",
            unlocked() { return hasChallenge("dz", 11) && player.dz.points.gte(2) },
        },
        21: {
            name: "Strange Dreams of a Destructive Kitten",
            challengeDescription: "You cannot have any ornaments. <i>\"Surely if we only put them on the top half, it will be okay, right?\"</i>",
            goal: new Decimal("1e2000000"),
            rewardDescription: "You can put up 466 more ornaments. <i>\"We are definitely<br>anchoring the tree to the wall<br>in the morning. I do not want<br>to risk it.\"</i>",
            unlocked() { return hasChallenge("dz", 11) && player.dz.points.gte(3) },
        },
        22: {
            name: "Strange Dream of<br>Sudden Amnesia",
            challengeDescription: "The Legacy Boost is 0. <i>\"Who am I?<br>Where am I? Did I miss Christmas?<br>The whole month? Am I too late?\"</i>",
            goal: new Decimal("1e3579753"),
            rewardDescription: "Multiply the legacy boost by 24000x after all other bonuses. <i>\"Of course! It's almost Christmas<br>morning. Best go back to sleep<br>to not disturb Santa.\"</i>",
            unlocked() { return hasChallenge("dz", 11) && player.dz.points.gte(4) },
        },
        31: {
            name: "Strange Dream of<br>the Ever-Marching<br>Passage of Time",
            challengeDescription: "Encounter all four Strange Dreams. <i>\"What a year it has been... What year is it again? They all seem to blend together.\"</i>",
            goal: new Decimal("1e53000"),
            rewardDescription: "Autobuy max dream zones and neatly wrapped presents, and dream<br>zones reset nothing.<i>\"Ah. The one<br>where the tree almost fell over. \"</i>",
            unlocked() { return hasChallenge("dz", 11) && player.dz.points.gte(4) && getBuyableAmount('y',74).gte(1) },
        },
    },
})

// Which presents the button can give. Remove numbers to test, then put them back.
const PRESENT_POOL = [
    11, 12, 13, 14,
    21, 22, 23, 24,
    31, 32, 33, 34,
    41, 42, 43, 44,
]

function presentsLeft() {
    return PRESENT_POOL.filter(id => !hasUpgrade('n', id))
}

// 16 gifts: edit title, description, effect and effectDisplay freely
const PRESENT_UPGRADES = {
    11: {
        title: "A calendar for next year!",
        description: "Square the effect of 'Look at the calendar again'.",
        effect() { return new Decimal(2) },
        effectDisplay() { return "^" + format(upgradeEffect('n', 11)) },
    },
    12: {
        title: "A cat tree!",
        description: "Raise the sapling bonus effect.",
        effect() { return new Decimal(1.11) },
        effectDisplay() { return "^" + format(upgradeEffect('n', 12)) },
    },
    13: {
        title: "Snowshoes!",
        description: "Raise the effect of 'Go for a walk and enjoy the weather'.",
        effect() { return new Decimal(1.05) },
        effectDisplay() { return "^" + format(upgradeEffect('n', 13)) },
    },
    14: {
        title: "A fancy lighter!",
        description: "Raise the effect of 'Pick out a Christmas ham'.",
        effect() { return new Decimal(1.6) },
        effectDisplay() { return "^" + format(upgradeEffect('n', 14)) },
    },
    21: {
        title: "A pack of gift cards!",
        description: "Multiply the effect of 'Start prepping the Christmas feast'.",
        effect() { return new Decimal(2) },
        effectDisplay() { return format(upgradeEffect('n', 21)) + "x" },
    },
    22: {
        title: "A bundle of white pine needles!",
        description: "Raise the effect of 'Pine needle ornaments'.",
        effect() { return new Decimal(52) },
        effectDisplay() { return "^" + format(upgradeEffect('n', 22)) },
    },
    23: {
        title: "Comfy socks!",
        description: "Multiply the stocking base.",
        effect() { return new Decimal(8) },
        effectDisplay() { return format(upgradeEffect('n', 23)) + "x" },
    },
    24: {
        title: "New bulbs!",
        description: "Raise the effect of 'Nearly ready'.",
        effect() { return new Decimal(128) },
        effectDisplay() { return "^" + format(upgradeEffect('n', 24)) },
    },
    31: {
        title: "A pack of door hangers!",
        description: "Boost Christmas cheer based on your wreaths.",
        effect() { return player.w.points.max(1).pow(0.2) },
        effectDisplay() { return format(upgradeEffect('n', 31)) + "x" },
    },
    32: {
        title: "A magical-looking snowglobe!",
        description: "Multiply the effect of 'Report back to Santa'.",
        effect() { return new Decimal(1.0004) },
        effectDisplay() { return format(upgradeEffect('n', 32), 4) + "x" },
    },
    33: {
        title: "A puppy!",
        description: "Raise the power of 'Pet a dog'.",
        effect() { return new Decimal(500) },
        effectDisplay() { return "^" + format(upgradeEffect('n', 33)) },
    },
    34: {
        title: "A new microphone!",
        description: "Raise the power of the Level 10 effect.",
        effect() { return new Decimal(1.3) },
        effectDisplay() { return "^" + format(upgradeEffect('n', 34)) },
    },
    41: {
        title: "A huge LEGO set!",
        description: "Multiply the 'Gingerbread Apartment Complex' effect by 5.",
        effect() { return new Decimal(5) },
        effectDisplay() { return format(upgradeEffect('n', 41)) + "x" },
    },
    42: {
        title: "An RC car!",
        description: "Raise the power of 'Start making RC cars'.",
        effect() { return new Decimal(25) },
        effectDisplay() { return "^" + format(upgradeEffect('n', 42)) },
    },
    43: {
        title: "An antler headband!",
        description: "Add to the reindeer team effect.",
        effect() { return new Decimal(0.001) },
        effectDisplay() { return "+" + format(upgradeEffect('n', 43), 3) },
    },
    44: {
        title: "A new suitcase!",
        description: "Increase the Christmas magic exponent level cap from packed toys, and packed toys spawn 10 levels higher.",
        effect() { return new Decimal(1) },
        effectDisplay() { return "+" + formatWhole(upgradeEffect('n', 44)) },
    },
}

// No cost, only obtainable by unwrapping, and hidden until then
for (let id in PRESENT_UPGRADES) {
    let up = PRESENT_UPGRADES[id]
    up.cost = new Decimal(0)
    up.canAfford = () => false
    up.fullDisplay = function() {
        if (!hasUpgrade('n', id)) return "<span style='font-size:28px'>?</span>"
        let text = "<h3>" + run(up.title, up) + "</h3><br>" + run(up.description, up)
        if (up.effectDisplay) text += "<br>Currently: " + up.effectDisplay()
        return text
    }
}

// Unopened = presents held minus gifts already opened
function presentsToOpen() {
    return player.n.points.sub(player.n.upgrades.length).max(0)
}

addLayer("n", {
    name: "neatly wrapped presents",
    symbol: "N",
    position: 1,
    color: "#693333",
    branches: [['mv',2],['dz',2]],
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
            upgrades: [],
        }
    },
    requires: new Decimal("2.4e8333333"),
    resource: "neatly wrapped presents",
    baseResource: "Christmas cheer",
    baseAmount() { return player.points },
    type: "static",
    base: new Decimal("2.5e1e5"),
    exponent: new Decimal(1),
    gainMult() { return new Decimal(1) },
    gainExp() { return new Decimal(1) },
    row: 7,
    canBuyMax() { return hasChallenge('dz',31) },
    autoPrestige() { return  hasChallenge('dz',31) },
    resetsNothing() { return  hasMilestone('n',0) },
    hotkeys: [
        {key: "n", description: "N: Reset for neatly wrapped presents", onPress() { if (canReset(this.layer)) doReset(this.layer) }},
    ],
    layerShown() { return player.wp.unlocked },

    upgrades: PRESENT_UPGRADES,

    clickables: {
        11: {
            title: "Unwrap a present",
            display() {
                if (player.n.upgrades.length >= 16) return "You've opened every present under the tree."
                return formatWhole(presentsToOpen()) + " waiting to be opened"
            },
            canClick() { return presentsLeft().length > 0 && presentsToOpen().gte(1) },
            onClick() {
                let left = presentsLeft()
                let pick = left[Math.floor(Math.random() * left.length)]
                player.n.upgrades.push(pick)
            },
        },
    },

    tabFormat: [
        ["infobox", "lore"],
        "main-display",
        "prestige-button",
        "blank",
        "clickables",
        "blank",
        "upgrades",
        "blank",
        "milestones",
        "blank",
        "blank",
        "blank",
        "blank",
        "blank",
    ],

    infoboxes: {
        lore: {
            title: "Dancing In Your Head",
            body() {
                return "Well, those dreams were certainly something. Hey, It's finally Christmas morning! You and your spouse head downstairs to see that the living room is absolutely filled with presents, many which are labeled 'From Santa'. It seems you did a very good job bringing Christmas cheer to everyone. All in all, it's been a wonderful month, albeit a very, very busy one. You're looking forward to opening presents, having a delicious Christmas brunch, and spending the day with the people you care for most in the world. And hey! You've got a few days off now to rest and recuperate from the craziness that was your Christmas journey. Please do enjoy yourself, dearest player, and remember: if you live your life well, and in pursuit of joy, curiosity, and all the good things of the world, you will see many, many important numbers go up. I know that I am thankful that you were one of mine. I wish you a very Merry Christmas, and a Happy New Year!<br><br>- theothertallguy"
            },
        },
    },
    milestones: {
        0: {
            requirementDescription: "16 Presents Opened",
            done() {
                return player.n.upgrades.length >= 16
            },
            effectDescription: "Neatly wrapped presents reset nothing.",
        },
    }
})