class Solution {
    public int[] twoSum(int[] nums, int target) {
        HashMap<Integer, Integer>Map = new HashMap<>();
        for (int i = 0; i < nums.length; i++){
            int num = nums[i];
            int difference = target - num;

            if (Map.containsKey(difference)){
                return new int[] {Map.get(difference), i};
            }
            
            Map.put(num, i);

        }
        return new int[]{};            
        
        
    }
}
