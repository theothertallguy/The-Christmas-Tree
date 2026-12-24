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
            return "Day 23 Goal: 2.4e3333333 Christmas cheer."
        }],
        "blank",
        "blank",
        "blank",
    ],
    previousTab: "",
    leftTab: true,
})
