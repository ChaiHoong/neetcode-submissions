class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr: number[]): number[] {
    // for (let x = 0; x < arr.length; x++ )
    // }
        // let maxSoFar: number = -1;
        // for (let i = arr.length - 1; i >= 0; i--) {
        //     const current = arr[i];
        //     arr[i] = maxSoFar;
        //     maxSoFar = Math.max(current, maxSoFar)
        // }
        // return arr;

        let  maxSoFar: number = -1;
        for (let x = arr.length - 1; x >= 0; x--) {
            const current = arr[x];
            arr[x] = maxSoFar;
            maxSoFar = Math.max(maxSoFar, current)
        }
        return arr;
    }
}
