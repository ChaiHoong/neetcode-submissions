class Solution:
    def calPoints(self, operations: List[str]) -> int:
        # sum = latest = 0
        # for i in range(len(operations)):
        #     match (operations[i]):
        #         case "+":
        #             latest = latest + int(operations[i - 2])
        #             sum = sum + latest
        #         case "C":
        #             sum = sum - latest
        #             latest = 0
        #         case "D":
        #             latest = int(operations[i - 1]) * 2
        #             sum = sum + latest
        #         case _:
        #             sum = sum + int(operations[i])
        #             latest = int(operations[i])
        # return sum
        stack = [];
        for i in operations:
            match (i):
                case "+":
                    stack.append(stack[-1]+ stack[-2]) 
                case "C":
                    stack.pop()
                case "D":
                    stack.append(stack[-1] * 2)
                case _:
                    stack.append(int(i))

        return sum(stack)