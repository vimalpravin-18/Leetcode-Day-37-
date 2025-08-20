var isBalanced = function(root) {
    function checkHeight(node) {
        if (!node) return 0;

        let left = checkHeight(node.left);
        if (left === -1) return -1;  // left subtree not balanced

        let right = checkHeight(node.right);
        if (right === -1) return -1; // right subtree not balanced

        if (Math.abs(left - right) > 1) return -1; // not balanced

        return Math.max(left, right) + 1; // return height
    }

    return checkHeight(root) !== -1;
};
