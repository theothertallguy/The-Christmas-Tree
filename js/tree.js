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
            return "Day 16 Goal: 1.7e27500 Christmas cheer."
        }],
        "blank",
        "blank",
        "blank",
    ],
    previousTab: "",
    leftTab: true,
})
