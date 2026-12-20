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
            return "Day 19 Goal: 2.0e205000 Christmas cheer."
        }],
        "blank",
        "blank",
        "blank",
    ],
    previousTab: "",
    leftTab: true,
})
