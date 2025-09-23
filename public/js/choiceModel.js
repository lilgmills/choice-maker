export class choicePair {
    constructor (left, right) {
        const {left_id, left_idx, left_val} = left;
        const {right_id, right_idx, right_val} = right;
        this.left = {};
        this.right = {};
        this.left.id = left_id;
        this.left.index = left_idx;
        this.left.title = left_val;
        this.right.id = right_id;
        this.right.index = right_idx;
        this.right.title = right_val;
    }
}