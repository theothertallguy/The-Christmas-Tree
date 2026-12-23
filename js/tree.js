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
            return "Day 22 Goal: 2.3e1000000 Christmas cheer."
        }],
        "blank",
        "blank",
        "blank",
    ],
    previousTab: "",
    leftTab: true,
})
