export class choicePair {
    constructor (left, right) {
        const {left_id, left_idx, left_val} = left;
        const {right_id, right_idx, right_val} = right;
        this.left = {
            id: left_id,
            index: left_idx,
            title: left_val
        };
        this.right = {
            id: right_id,
            index: right_idx,
            title: right_val,
        };
    }
}