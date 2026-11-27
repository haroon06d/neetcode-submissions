class Solution {
    twoSum(nums: number[], target: number): number[] {
       for (let i=0;i<nums.length;i++){
            const compliment = target-nums[i];

            if (nums.includes(compliment)){
                const j=nums.indexOf(compliment)
                if (i !== j) {
                    return [i, j];
                }                }
            }
            }
       }
