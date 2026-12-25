/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    
    let n= nums.length;
    
    let arr= nums.sort((a,b)=>a-b);
    for(let i=0;i<=n;i++){
        if(arr[i]!=i){
            return i;
        }
    }
};