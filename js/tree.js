var layoutInfo = {
    startTab: "none",
    startNavTab: "tree-tab",
	showTree: true,

    treeLayout: ""

    
}

addLayer("tree-tab", {
    tabFormat: [
        ["tree", function() {return (layoutInfo.treeLayout ? layoutInfo.treeLayout : TREE_LAYERS)}],
        ["display-text", function() {
            return "Day 15 Goal: 1.6e9 Christmas spirit."
        }],
        "blank",
        "blank",
        "blank",
    ],
    previousTab: "",
    leftTab: true,
})
