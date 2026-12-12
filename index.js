
function sum(nums = []) {
    return nums.reduce((curr, acc) => curr + acc, 0);
}

function getMax(nums = []) {
    return nums.reduce((curr, acc) => curr > acc ? curr : acc, nums[0])
}

function getMin(nums = []) {
    return nums.reduce((curr, acc) => curr < acc ? curr : acc, nums[0])
}

function sort(nums = []) {
    return nums.sort((a,b) => a - b);
}

function searching(nums = [], search) {
    return nums.findIndex(num => num === search);
}

function getMaxFor(nums = []) {
    let maxIndex = 0;
    for(let i = 0; i<nums.length; i++){
        if(nums[i] > nums[maxIndex]){
            maxIndex = i;
        }
    }
    return nums[maxIndex];
}

module.exports = { sum, getMax, getMin, sort, searching, getMaxFor }