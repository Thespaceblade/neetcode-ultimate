window.NEETCODE_150_SPECS = {
  "details": {
    "3sum": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[-1,0,1,2,-1,-4]",
          "output": "[[-1,-1,2],[-1,0,1]]"
        },
        {
          "input": "[0,1,1]",
          "output": "[]"
        }
      ],
      "explanation": "Keep two indices moving toward a valid answer while preserving the ordering constraint. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Two Pointers pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement 3Sum. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[-1,0,1,2,-1,-4]",
      "solutionTitle": "Two Pointers approach",
      "target": "Keep two indices moving toward a valid answer while preserving the ordering constraint.",
      "title": "3Sum",
      "topics": [
        "Two Pointers"
      ]
    },
    "add-two-numbers": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[2,4,3], [5,6,4]",
          "output": "[7,0,8]"
        },
        {
          "input": "[0], [0]",
          "output": "[0]"
        }
      ],
      "explanation": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Linked List pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Add Two Numbers. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[2,4,3], [5,6,4]",
      "solutionTitle": "Linked List approach",
      "target": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases.",
      "title": "Add Two Numbers",
      "topics": [
        "Linked List"
      ]
    },
    "alien-dictionary": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[\"z\",\"o\"]",
          "output": "\"zo\""
        },
        {
          "input": "[\"hrn\",\"hrf\",\"er\",\"enn\",\"rfnn\"]",
          "output": "\"hernf\""
        }
      ],
      "explanation": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Advanced Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Alien Dictionary. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[\"z\",\"o\"]",
      "solutionTitle": "Advanced Graphs approach",
      "target": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant.",
      "title": "Alien Dictionary",
      "topics": [
        "Advanced Graphs"
      ]
    },
    "balanced-binary-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[3,9,20,None,None,15,7]",
          "output": "true"
        },
        {
          "input": "[1,2,2,3,3,None,None,4,4]",
          "output": "false"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Balanced Binary Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[3,9,20,None,None,15,7]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Balanced Binary Tree",
      "topics": [
        "Trees"
      ]
    },
    "best-time-to-buy-and-sell-stock": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[7,1,5,3,6,4]",
          "output": "5"
        },
        {
          "input": "[7,6,4,3,1]",
          "output": "0"
        }
      ],
      "explanation": "Maintain a valid window and update the answer as the left and right boundaries move. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Sliding Window pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Best Time to Buy And Sell Stock. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[7,1,5,3,6,4]",
      "solutionTitle": "Sliding Window approach",
      "target": "Maintain a valid window and update the answer as the left and right boundaries move.",
      "title": "Best Time to Buy And Sell Stock",
      "topics": [
        "Sliding Window"
      ]
    },
    "best-time-to-buy-and-sell-stock-with-cooldown": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,2,3,0,2]",
          "output": "3"
        },
        {
          "input": "[1]",
          "output": "0"
        }
      ],
      "explanation": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 2-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Best Time to Buy And Sell Stock With Cooldown. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3,0,2]",
      "solutionTitle": "2-D Dynamic Programming approach",
      "target": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
      "title": "Best Time to Buy And Sell Stock With Cooldown",
      "topics": [
        "2-D Dynamic Programming"
      ]
    },
    "binary-tree-maximum-path-sum": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[1,2,3]",
          "output": "6"
        },
        {
          "input": "[-10,9,20,None,None,15,7]",
          "output": "42"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Binary Tree Maximum Path Sum. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Binary Tree Maximum Path Sum",
      "topics": [
        "Trees"
      ]
    },
    "burst-balloons": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[3,1,5,8]",
          "output": "167"
        },
        {
          "input": "[1,5]",
          "output": "10"
        }
      ],
      "explanation": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 2-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Burst Balloons. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[3,1,5,8]",
      "solutionTitle": "2-D Dynamic Programming approach",
      "target": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
      "title": "Burst Balloons",
      "topics": [
        "2-D Dynamic Programming"
      ]
    },
    "car-fleet": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "12, [10,8,0,5,3], [2,4,1,1,3]",
          "output": "3"
        },
        {
          "input": "10, [3], [3]",
          "output": "1"
        }
      ],
      "explanation": "Use a stack to preserve pending values whose answer depends on a future value or closing token. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Stack pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Car Fleet. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "12, [10,8,0,5,3], [2,4,1,1,3]",
      "solutionTitle": "Stack approach",
      "target": "Use a stack to preserve pending values whose answer depends on a future value or closing token.",
      "title": "Car Fleet",
      "topics": [
        "Stack"
      ]
    },
    "cheapest-flights-within-k-stops": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1",
          "output": "700"
        },
        {
          "input": "3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 1",
          "output": "200"
        }
      ],
      "explanation": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Advanced Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Cheapest Flights Within K Stops. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1",
      "solutionTitle": "Advanced Graphs approach",
      "target": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant.",
      "title": "Cheapest Flights Within K Stops",
      "topics": [
        "Advanced Graphs"
      ]
    },
    "coin-change": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,2,5], 11",
          "output": "3"
        },
        {
          "input": "[2], 3",
          "output": "-1"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Coin Change. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,5], 11",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "Coin Change",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "coin-change-ii": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "5, [1,2,5]",
          "output": "4"
        },
        {
          "input": "3, [2]",
          "output": "0"
        }
      ],
      "explanation": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 2-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Coin Change II. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "5, [1,2,5]",
      "solutionTitle": "2-D Dynamic Programming approach",
      "target": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
      "title": "Coin Change II",
      "topics": [
        "2-D Dynamic Programming"
      ]
    },
    "combination-sum-ii": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[10,1,2,7,6,1,5], 8",
          "output": "[[1,1,6],[1,2,5],[1,7],[2,6]]"
        },
        {
          "input": "[2,5,2,1,2], 5",
          "output": "[[1,2,2],[5]]"
        }
      ],
      "explanation": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Backtracking pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Combination Sum II. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[10,1,2,7,6,1,5], 8",
      "solutionTitle": "Backtracking approach",
      "target": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one.",
      "title": "Combination Sum II",
      "topics": [
        "Backtracking"
      ]
    },
    "container-with-most-water": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,8,6,2,5,4,8,3,7]",
          "output": "49"
        },
        {
          "input": "[1,1]",
          "output": "1"
        }
      ],
      "explanation": "Keep two indices moving toward a valid answer while preserving the ordering constraint. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Two Pointers pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Container With Most Water. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,8,6,2,5,4,8,3,7]",
      "solutionTitle": "Two Pointers approach",
      "target": "Keep two indices moving toward a valid answer while preserving the ordering constraint.",
      "title": "Container With Most Water",
      "topics": [
        "Two Pointers"
      ]
    },
    "copy-list-with-random-pointer": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[7,None],[13,0],[11,4],[10,2],[1,0]]",
          "output": "[[7,None],[13,0],[11,4],[10,2],[1,0]]"
        },
        {
          "input": "[[1,1],[2,1]]",
          "output": "[[1,1],[2,1]]"
        }
      ],
      "explanation": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Linked List pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Copy List With Random Pointer. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[7,None],[13,0],[11,4],[10,2],[1,0]]",
      "solutionTitle": "Linked List approach",
      "target": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases.",
      "title": "Copy List With Random Pointer",
      "topics": [
        "Linked List"
      ]
    },
    "count-good-nodes-in-binary-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[3,1,4,3,None,1,5]",
          "output": "4"
        },
        {
          "input": "[3,3,None,4,2]",
          "output": "3"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Count Good Nodes In Binary Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[3,1,4,3,None,1,5]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Count Good Nodes In Binary Tree",
      "topics": [
        "Trees"
      ]
    },
    "course-schedule-ii": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "2, [[1,0]]",
          "output": "[0,1]"
        },
        {
          "input": "4, [[1,0],[2,0],[3,1],[3,2]]",
          "output": "[0,1,2,3]"
        }
      ],
      "explanation": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Course Schedule II. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "2, [[1,0]]",
      "solutionTitle": "Graphs approach",
      "target": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints.",
      "title": "Course Schedule II",
      "topics": [
        "Graphs"
      ]
    },
    "daily-temperatures": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[73,74,75,71,69,72,76,73]",
          "output": "[1,1,4,2,1,1,0,0]"
        },
        {
          "input": "[30,40,50,60]",
          "output": "[1,1,1,0]"
        }
      ],
      "explanation": "Use a stack to preserve pending values whose answer depends on a future value or closing token. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Stack pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Daily Temperatures. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[73,74,75,71,69,72,76,73]",
      "solutionTitle": "Stack approach",
      "target": "Use a stack to preserve pending values whose answer depends on a future value or closing token.",
      "title": "Daily Temperatures",
      "topics": [
        "Stack"
      ]
    },
    "decode-ways": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"12\"",
          "output": "2"
        },
        {
          "input": "\"226\"",
          "output": "3"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Decode Ways. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"12\"",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "Decode Ways",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "design-add-and-search-words-data-structure": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "ops = [\"WordDictionary\",\"addWord\",\"addWord\",\"addWord\",\"search\",\"search\",\"search\",\"search\"], args = [[],[\"bad\"],[\"dad\"],[\"mad\"],[\"pad\"],[\"bad\"],[\".ad\"],[\"b..\"]]",
          "output": "[None,None,None,None,false,true,true,true]"
        }
      ],
      "explanation": "Store strings by shared prefixes so searches branch by character instead of scanning every word. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Tries pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Design Add And Search Words Data Structure. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[], [\"bad\"], [\"dad\"], [\"mad\"], [\"pad\"], [\"bad\"], [\".ad\"], [\"b..\"]",
      "solutionTitle": "Tries approach",
      "target": "Store strings by shared prefixes so searches branch by character instead of scanning every word.",
      "title": "Design Add And Search Words Data Structure",
      "topics": [
        "Tries"
      ]
    },
    "design-twitter": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "ops = [\"Twitter\",\"postTweet\",\"getNewsFeed\",\"follow\",\"postTweet\",\"getNewsFeed\",\"unfollow\",\"getNewsFeed\"], args = [[],[1,5],[1],[1,2],[2,6],[1],[1,2],[1]]",
          "output": "[None,None,[5],None,None,[6,5],None,[5]]"
        }
      ],
      "explanation": "Use a heap when the next smallest, largest, or most urgent item must be selected repeatedly. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Heap / Priority Queue pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Design Twitter. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[], [1,5], [1], [1,2], [2,6], [1], [1,2], [1]",
      "solutionTitle": "Heap / Priority Queue approach",
      "target": "Use a heap when the next smallest, largest, or most urgent item must be selected repeatedly.",
      "title": "Design Twitter",
      "topics": [
        "Heap / Priority Queue"
      ]
    },
    "detect-squares": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "ops = [\"DetectSquares\",\"add\",\"add\",\"add\",\"count\",\"count\",\"add\",\"count\"], args = [[],[[3,10]],[[11,2]],[[3,2]],[[11,10]],[[14,8]],[[11,2]],[[11,10]]]",
          "output": "[None,None,None,None,1,0,None,2]"
        }
      ],
      "explanation": "Use the numeric or matrix structure directly instead of simulating unnecessary states. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Math & Geometry pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Detect Squares. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[], [[3,10]], [[11,2]], [[3,2]], [[11,10]], [[14,8]], [[11,2]], [[11,10]]",
      "solutionTitle": "Math & Geometry approach",
      "target": "Use the numeric or matrix structure directly instead of simulating unnecessary states.",
      "title": "Detect Squares",
      "topics": [
        "Math & Geometry"
      ]
    },
    "diameter-of-binary-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[1,2,3,4,5]",
          "output": "3"
        },
        {
          "input": "[1,2]",
          "output": "1"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Diameter of Binary Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3,4,5]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Diameter of Binary Tree",
      "topics": [
        "Trees"
      ]
    },
    "distinct-subsequences": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "\"rabbbit\", \"rabbit\"",
          "output": "3"
        },
        {
          "input": "\"babgbag\", \"bag\"",
          "output": "5"
        }
      ],
      "explanation": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 2-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Distinct Subsequences. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"rabbbit\", \"rabbit\"",
      "solutionTitle": "2-D Dynamic Programming approach",
      "target": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
      "title": "Distinct Subsequences",
      "topics": [
        "2-D Dynamic Programming"
      ]
    },
    "edit-distance": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"horse\", \"ros\"",
          "output": "3"
        },
        {
          "input": "\"intention\", \"execution\"",
          "output": "5"
        }
      ],
      "explanation": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 2-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Edit Distance. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"horse\", \"ros\"",
      "solutionTitle": "2-D Dynamic Programming approach",
      "target": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
      "title": "Edit Distance",
      "topics": [
        "2-D Dynamic Programming"
      ]
    },
    "evaluate-reverse-polish-notation": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[\"2\",\"1\",\"+\",\"3\",\"*\"]",
          "output": "9"
        },
        {
          "input": "[\"4\",\"13\",\"5\",\"/\",\"+\"]",
          "output": "6"
        }
      ],
      "explanation": "Use a stack to preserve pending values whose answer depends on a future value or closing token. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Stack pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Evaluate Reverse Polish Notation. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[\"2\",\"1\",\"+\",\"3\",\"*\"]",
      "solutionTitle": "Stack approach",
      "target": "Use a stack to preserve pending values whose answer depends on a future value or closing token.",
      "title": "Evaluate Reverse Polish Notation",
      "topics": [
        "Stack"
      ]
    },
    "find-median-from-data-stream": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "ops = [\"MedianFinder\",\"addNum\",\"addNum\",\"findMedian\",\"addNum\",\"findMedian\"], args = [[],[1],[2],[],[3],[]]",
          "output": "[None,None,None,1.5,None,2.0]"
        }
      ],
      "explanation": "Use a heap when the next smallest, largest, or most urgent item must be selected repeatedly. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Heap / Priority Queue pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Find Median From Data Stream. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[], [1], [2], [], [3], []",
      "solutionTitle": "Heap / Priority Queue approach",
      "target": "Use a heap when the next smallest, largest, or most urgent item must be selected repeatedly.",
      "title": "Find Median From Data Stream",
      "topics": [
        "Heap / Priority Queue"
      ]
    },
    "find-minimum-in-rotated-sorted-array": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[3,4,5,1,2]",
          "output": "1"
        },
        {
          "input": "[4,5,6,7,0,1,2]",
          "output": "0"
        }
      ],
      "explanation": "Exploit sorted order or a monotonic condition to cut the search space in half. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Binary Search pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Find Minimum In Rotated Sorted Array. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[3,4,5,1,2]",
      "solutionTitle": "Binary Search approach",
      "target": "Exploit sorted order or a monotonic condition to cut the search space in half.",
      "title": "Find Minimum In Rotated Sorted Array",
      "topics": [
        "Binary Search"
      ]
    },
    "find-the-duplicate-number": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,3,4,2,2]",
          "output": "2"
        },
        {
          "input": "[3,1,3,4,2]",
          "output": "3"
        }
      ],
      "explanation": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Linked List pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Find The Duplicate Number. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,3,4,2,2]",
      "solutionTitle": "Linked List approach",
      "target": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases.",
      "title": "Find The Duplicate Number",
      "topics": [
        "Linked List"
      ]
    },
    "gas-station": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,2,3,4,5], [3,4,5,1,2]",
          "output": "3"
        },
        {
          "input": "[2,3,4], [3,4,3]",
          "output": "-1"
        }
      ],
      "explanation": "Choose the locally optimal step that preserves the possibility of a global optimum. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Greedy pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Gas Station. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3,4,5], [3,4,5,1,2]",
      "solutionTitle": "Greedy approach",
      "target": "Choose the locally optimal step that preserves the possibility of a global optimum.",
      "title": "Gas Station",
      "topics": [
        "Greedy"
      ]
    },
    "generate-parentheses": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "3",
          "output": "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]"
        },
        {
          "input": "1",
          "output": "[\"()\"]"
        }
      ],
      "explanation": "Use a stack to preserve pending values whose answer depends on a future value or closing token. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Stack pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Generate Parentheses. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "3",
      "solutionTitle": "Stack approach",
      "target": "Use a stack to preserve pending values whose answer depends on a future value or closing token.",
      "title": "Generate Parentheses",
      "topics": [
        "Stack"
      ]
    },
    "graph-valid-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "5, [[0,1],[0,2],[0,3],[1,4]]",
          "output": "true"
        },
        {
          "input": "5, [[0,1],[1,2],[2,3],[1,3],[1,4]]",
          "output": "false"
        }
      ],
      "explanation": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Graph Valid Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "5, [[0,1],[0,2],[0,3],[1,4]]",
      "solutionTitle": "Graphs approach",
      "target": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints.",
      "title": "Graph Valid Tree",
      "topics": [
        "Graphs"
      ]
    },
    "hand-of-straights": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,2,3,6,2,3,4,7,8], 3",
          "output": "true"
        },
        {
          "input": "[1,2,3,4,5], 4",
          "output": "false"
        }
      ],
      "explanation": "Choose the locally optimal step that preserves the possibility of a global optimum. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Greedy pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Hand of Straights. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3,6,2,3,4,7,8], 3",
      "solutionTitle": "Greedy approach",
      "target": "Choose the locally optimal step that preserves the possibility of a global optimum.",
      "title": "Hand of Straights",
      "topics": [
        "Greedy"
      ]
    },
    "happy-number": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "19",
          "output": "true"
        },
        {
          "input": "2",
          "output": "false"
        }
      ],
      "explanation": "Use the numeric or matrix structure directly instead of simulating unnecessary states. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Math & Geometry pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Happy Number. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "19",
      "solutionTitle": "Math & Geometry approach",
      "target": "Use the numeric or matrix structure directly instead of simulating unnecessary states.",
      "title": "Happy Number",
      "topics": [
        "Math & Geometry"
      ]
    },
    "house-robber-ii": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[2,3,2]",
          "output": "3"
        },
        {
          "input": "[1,2,3,1]",
          "output": "4"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement House Robber II. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[2,3,2]",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "House Robber II",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "implement-trie-prefix-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "ops = [\"Trie\",\"insert\",\"search\",\"search\",\"startsWith\",\"insert\",\"search\"], args = [[],[\"apple\"],[\"apple\"],[\"app\"],[\"app\"],[\"app\"],[\"app\"]]",
          "output": "[None,None,true,false,true,None,true]"
        }
      ],
      "explanation": "Store strings by shared prefixes so searches branch by character instead of scanning every word. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Tries pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Implement Trie Prefix Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[], [\"apple\"], [\"apple\"], [\"app\"], [\"app\"], [\"app\"], [\"app\"]",
      "solutionTitle": "Tries approach",
      "target": "Store strings by shared prefixes so searches branch by character instead of scanning every word.",
      "title": "Implement Trie Prefix Tree",
      "topics": [
        "Tries"
      ]
    },
    "insert-interval": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[1,3],[6,9]], [2,5]",
          "output": "[[1,5],[6,9]]"
        },
        {
          "input": "[[1,2],[3,5],[6,7],[8,10],[12,16]], [4,8]",
          "output": "[[1,2],[3,10],[12,16]]"
        }
      ],
      "explanation": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Intervals pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Insert Interval. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[1,3],[6,9]], [2,5]",
      "solutionTitle": "Intervals approach",
      "target": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order.",
      "title": "Insert Interval",
      "topics": [
        "Intervals"
      ]
    },
    "interleaving-string": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"aabcc\", \"dbbca\", \"aadbbcbcac\"",
          "output": "true"
        },
        {
          "input": "\"aabcc\", \"dbbca\", \"aadbbbaccc\"",
          "output": "false"
        }
      ],
      "explanation": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 2-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Interleaving String. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"aabcc\", \"dbbca\", \"aadbbcbcac\"",
      "solutionTitle": "2-D Dynamic Programming approach",
      "target": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
      "title": "Interleaving String",
      "topics": [
        "2-D Dynamic Programming"
      ]
    },
    "invert-binary-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[4,2,7,1,3,6,9]",
          "output": "[4,7,2,9,6,3,1]"
        },
        {
          "input": "[2,1,3]",
          "output": "[2,3,1]"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Invert Binary Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[4,2,7,1,3,6,9]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Invert Binary Tree",
      "topics": [
        "Trees"
      ]
    },
    "jump-game": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[2,3,1,1,4]",
          "output": "true"
        },
        {
          "input": "[3,2,1,0,4]",
          "output": "false"
        }
      ],
      "explanation": "Choose the locally optimal step that preserves the possibility of a global optimum. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Greedy pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Jump Game. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[2,3,1,1,4]",
      "solutionTitle": "Greedy approach",
      "target": "Choose the locally optimal step that preserves the possibility of a global optimum.",
      "title": "Jump Game",
      "topics": [
        "Greedy"
      ]
    },
    "jump-game-ii": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[2,3,1,1,4]",
          "output": "2"
        },
        {
          "input": "[2,3,0,1,4]",
          "output": "2"
        }
      ],
      "explanation": "Choose the locally optimal step that preserves the possibility of a global optimum. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Greedy pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Jump Game II. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[2,3,1,1,4]",
      "solutionTitle": "Greedy approach",
      "target": "Choose the locally optimal step that preserves the possibility of a global optimum.",
      "title": "Jump Game II",
      "topics": [
        "Greedy"
      ]
    },
    "koko-eating-bananas": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[3,6,7,11], 8",
          "output": "4"
        },
        {
          "input": "[30,11,23,4,20], 5",
          "output": "30"
        }
      ],
      "explanation": "Exploit sorted order or a monotonic condition to cut the search space in half. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Binary Search pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Koko Eating Bananas. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[3,6,7,11], 8",
      "solutionTitle": "Binary Search approach",
      "target": "Exploit sorted order or a monotonic condition to cut the search space in half.",
      "title": "Koko Eating Bananas",
      "topics": [
        "Binary Search"
      ]
    },
    "largest-rectangle-in-histogram": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[2,1,5,6,2,3]",
          "output": "10"
        },
        {
          "input": "[2,4]",
          "output": "4"
        }
      ],
      "explanation": "Use a stack to preserve pending values whose answer depends on a future value or closing token. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Stack pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Largest Rectangle In Histogram. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[2,1,5,6,2,3]",
      "solutionTitle": "Stack approach",
      "target": "Use a stack to preserve pending values whose answer depends on a future value or closing token.",
      "title": "Largest Rectangle In Histogram",
      "topics": [
        "Stack"
      ]
    },
    "letter-combinations-of-a-phone-number": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"23\"",
          "output": "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]"
        },
        {
          "input": "\"\"",
          "output": "[]"
        }
      ],
      "explanation": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Backtracking pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Letter Combinations of a Phone Number. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"23\"",
      "solutionTitle": "Backtracking approach",
      "target": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one.",
      "title": "Letter Combinations of a Phone Number",
      "topics": [
        "Backtracking"
      ]
    },
    "linked-list-cycle": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "{\"values\":[3,2,0,-4],\"pos\":1}",
          "output": "true"
        },
        {
          "input": "{\"values\":[1,2],\"pos\":0}",
          "output": "true"
        }
      ],
      "explanation": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Linked List pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Linked List Cycle. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "{\"values\":[3,2,0,-4],\"pos\":1}",
      "solutionTitle": "Linked List approach",
      "target": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases.",
      "title": "Linked List Cycle",
      "topics": [
        "Linked List"
      ]
    },
    "longest-increasing-path-in-a-matrix": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[[9,9,4],[6,6,8],[2,1,1]]",
          "output": "4"
        },
        {
          "input": "[[3,4,5],[3,2,6],[2,2,1]]",
          "output": "4"
        }
      ],
      "explanation": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 2-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Longest Increasing Path In a Matrix. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[9,9,4],[6,6,8],[2,1,1]]",
      "solutionTitle": "2-D Dynamic Programming approach",
      "target": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
      "title": "Longest Increasing Path In a Matrix",
      "topics": [
        "2-D Dynamic Programming"
      ]
    },
    "longest-increasing-subsequence": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[10,9,2,5,3,7,101,18]",
          "output": "4"
        },
        {
          "input": "[0,1,0,3,2,3]",
          "output": "4"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Longest Increasing Subsequence. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[10,9,2,5,3,7,101,18]",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "Longest Increasing Subsequence",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "longest-palindromic-substring": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"babad\"",
          "output": "[\"bab\",\"aba\"]"
        },
        {
          "input": "\"cbbd\"",
          "output": "[\"bb\"]"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Longest Palindromic Substring. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"babad\"",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "Longest Palindromic Substring",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "longest-repeating-character-replacement": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"ABAB\", 2",
          "output": "4"
        },
        {
          "input": "\"AABABBA\", 1",
          "output": "4"
        }
      ],
      "explanation": "Maintain a valid window and update the answer as the left and right boundaries move. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Sliding Window pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Longest Repeating Character Replacement. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"ABAB\", 2",
      "solutionTitle": "Sliding Window approach",
      "target": "Maintain a valid window and update the answer as the left and right boundaries move.",
      "title": "Longest Repeating Character Replacement",
      "topics": [
        "Sliding Window"
      ]
    },
    "longest-substring-without-repeating-characters": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"abcabcbb\"",
          "output": "3"
        },
        {
          "input": "\"bbbbb\"",
          "output": "1"
        }
      ],
      "explanation": "Maintain a valid window and update the answer as the left and right boundaries move. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Sliding Window pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Longest Substring Without Repeating Characters. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"abcabcbb\"",
      "solutionTitle": "Sliding Window approach",
      "target": "Maintain a valid window and update the answer as the left and right boundaries move.",
      "title": "Longest Substring Without Repeating Characters",
      "topics": [
        "Sliding Window"
      ]
    },
    "maximum-depth-of-binary-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[3,9,20,None,None,15,7]",
          "output": "3"
        },
        {
          "input": "[1,None,2]",
          "output": "2"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Maximum Depth of Binary Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[3,9,20,None,None,15,7]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Maximum Depth of Binary Tree",
      "topics": [
        "Trees"
      ]
    },
    "maximum-product-subarray": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[2,3,-2,4]",
          "output": "6"
        },
        {
          "input": "[-2,0,-1]",
          "output": "0"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Maximum Product Subarray. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[2,3,-2,4]",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "Maximum Product Subarray",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "maximum-subarray": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[-2,1,-3,4,-1,2,1,-5,4]",
          "output": "6"
        },
        {
          "input": "[1]",
          "output": "1"
        }
      ],
      "explanation": "Choose the locally optimal step that preserves the possibility of a global optimum. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Greedy pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Maximum Subarray. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[-2,1,-3,4,-1,2,1,-5,4]",
      "solutionTitle": "Greedy approach",
      "target": "Choose the locally optimal step that preserves the possibility of a global optimum.",
      "title": "Maximum Subarray",
      "topics": [
        "Greedy"
      ]
    },
    "median-of-two-sorted-arrays": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[1,3], [2]",
          "output": "2.0"
        },
        {
          "input": "[1,2], [3,4]",
          "output": "2.5"
        }
      ],
      "explanation": "Exploit sorted order or a monotonic condition to cut the search space in half. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Binary Search pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Median of Two Sorted Arrays. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,3], [2]",
      "solutionTitle": "Binary Search approach",
      "target": "Exploit sorted order or a monotonic condition to cut the search space in half.",
      "title": "Median of Two Sorted Arrays",
      "topics": [
        "Binary Search"
      ]
    },
    "meeting-rooms": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[[0,30],[5,10],[15,20]]",
          "output": "false"
        },
        {
          "input": "[[7,10],[2,4]]",
          "output": "true"
        }
      ],
      "explanation": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Intervals pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Meeting Rooms. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[0,30],[5,10],[15,20]]",
      "solutionTitle": "Intervals approach",
      "target": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order.",
      "title": "Meeting Rooms",
      "topics": [
        "Intervals"
      ]
    },
    "meeting-rooms-ii": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[0,30],[5,10],[15,20]]",
          "output": "2"
        },
        {
          "input": "[[7,10],[2,4]]",
          "output": "1"
        }
      ],
      "explanation": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Intervals pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Meeting Rooms II. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[0,30],[5,10],[15,20]]",
      "solutionTitle": "Intervals approach",
      "target": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order.",
      "title": "Meeting Rooms II",
      "topics": [
        "Intervals"
      ]
    },
    "merge-intervals": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[1,3],[2,6],[8,10],[15,18]]",
          "output": "[[1,6],[8,10],[15,18]]"
        },
        {
          "input": "[[1,4],[4,5]]",
          "output": "[[1,5]]"
        }
      ],
      "explanation": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Intervals pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Merge Intervals. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[1,3],[2,6],[8,10],[15,18]]",
      "solutionTitle": "Intervals approach",
      "target": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order.",
      "title": "Merge Intervals",
      "topics": [
        "Intervals"
      ]
    },
    "merge-triplets-to-form-target-triplet": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[2,5,3],[1,8,4],[1,7,5]], [2,7,5]",
          "output": "true"
        },
        {
          "input": "[[3,4,5],[4,5,6]], [3,2,5]",
          "output": "false"
        }
      ],
      "explanation": "Choose the locally optimal step that preserves the possibility of a global optimum. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Greedy pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Merge Triplets to Form Target Triplet. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[2,5,3],[1,8,4],[1,7,5]], [2,7,5]",
      "solutionTitle": "Greedy approach",
      "target": "Choose the locally optimal step that preserves the possibility of a global optimum.",
      "title": "Merge Triplets to Form Target Triplet",
      "topics": [
        "Greedy"
      ]
    },
    "min-cost-climbing-stairs": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[10,15,20]",
          "output": "15"
        },
        {
          "input": "[1,100,1,1,1,100,1,1,100,1]",
          "output": "6"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Min Cost Climbing Stairs. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[10,15,20]",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "Min Cost Climbing Stairs",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "min-cost-to-connect-all-points": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[0,0],[2,2],[3,10],[5,2],[7,0]]",
          "output": "20"
        },
        {
          "input": "[[3,12],[-2,5],[-4,1]]",
          "output": "18"
        }
      ],
      "explanation": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Advanced Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Min Cost to Connect All Points. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[0,0],[2,2],[3,10],[5,2],[7,0]]",
      "solutionTitle": "Advanced Graphs approach",
      "target": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant.",
      "title": "Min Cost to Connect All Points",
      "topics": [
        "Advanced Graphs"
      ]
    },
    "minimum-interval-to-include-each-query": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[[1,4],[2,4],[3,6],[4,4]], [2,3,4,5]",
          "output": "[3,3,1,4]"
        },
        {
          "input": "[[2,3],[2,5],[1,8],[20,25]], [2,19,5,22]",
          "output": "[2,-1,4,6]"
        }
      ],
      "explanation": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Intervals pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Minimum Interval to Include Each Query. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[1,4],[2,4],[3,6],[4,4]], [2,3,4,5]",
      "solutionTitle": "Intervals approach",
      "target": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order.",
      "title": "Minimum Interval to Include Each Query",
      "topics": [
        "Intervals"
      ]
    },
    "minimum-window-substring": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "\"ADOBECODEBANC\", \"ABC\"",
          "output": "\"BANC\""
        },
        {
          "input": "\"a\", \"a\"",
          "output": "\"a\""
        }
      ],
      "explanation": "Maintain a valid window and update the answer as the left and right boundaries move. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Sliding Window pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Minimum Window Substring. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"ADOBECODEBANC\", \"ABC\"",
      "solutionTitle": "Sliding Window approach",
      "target": "Maintain a valid window and update the answer as the left and right boundaries move.",
      "title": "Minimum Window Substring",
      "topics": [
        "Sliding Window"
      ]
    },
    "missing-number": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[3,0,1]",
          "output": "2"
        },
        {
          "input": "[0,1]",
          "output": "2"
        }
      ],
      "explanation": "Use bit operations to inspect, toggle, combine, or count binary representations efficiently. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Bit Manipulation pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Missing Number. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[3,0,1]",
      "solutionTitle": "Bit Manipulation approach",
      "target": "Use bit operations to inspect, toggle, combine, or count binary representations efficiently.",
      "title": "Missing Number",
      "topics": [
        "Bit Manipulation"
      ]
    },
    "multiply-strings": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"2\", \"3\"",
          "output": "\"6\""
        },
        {
          "input": "\"123\", \"456\"",
          "output": "\"56088\""
        }
      ],
      "explanation": "Use the numeric or matrix structure directly instead of simulating unnecessary states. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Math & Geometry pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Multiply Strings. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"2\", \"3\"",
      "solutionTitle": "Math & Geometry approach",
      "target": "Use the numeric or matrix structure directly instead of simulating unnecessary states.",
      "title": "Multiply Strings",
      "topics": [
        "Math & Geometry"
      ]
    },
    "n-queens": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "4",
          "output": "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]"
        },
        {
          "input": "1",
          "output": "[[\"Q\"]]"
        }
      ],
      "explanation": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Backtracking pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement N Queens. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "4",
      "solutionTitle": "Backtracking approach",
      "target": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one.",
      "title": "N Queens",
      "topics": [
        "Backtracking"
      ]
    },
    "network-delay-time": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[2,1,1],[2,3,1],[3,4,1]], 4, 2",
          "output": "2"
        },
        {
          "input": "[[1,2,1]], 2, 1",
          "output": "1"
        }
      ],
      "explanation": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Advanced Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Network Delay Time. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[2,1,1],[2,3,1],[3,4,1]], 4, 2",
      "solutionTitle": "Advanced Graphs approach",
      "target": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant.",
      "title": "Network Delay Time",
      "topics": [
        "Advanced Graphs"
      ]
    },
    "non-overlapping-intervals": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[1,2],[2,3],[3,4],[1,3]]",
          "output": "1"
        },
        {
          "input": "[[1,2],[1,2],[1,2]]",
          "output": "2"
        }
      ],
      "explanation": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Intervals pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Non Overlapping Intervals. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[1,2],[2,3],[3,4],[1,3]]",
      "solutionTitle": "Intervals approach",
      "target": "Sort intervals or events so overlapping ranges can be merged, counted, or compared in order.",
      "title": "Non Overlapping Intervals",
      "topics": [
        "Intervals"
      ]
    },
    "number-of-connected-components-in-an-undirected-graph": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "5, [[0,1],[1,2],[3,4]]",
          "output": "2"
        },
        {
          "input": "5, [[0,1],[1,2],[2,3],[3,4]]",
          "output": "1"
        }
      ],
      "explanation": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Number of Connected Components In An Undirected Graph. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "5, [[0,1],[1,2],[3,4]]",
      "solutionTitle": "Graphs approach",
      "target": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints.",
      "title": "Number of Connected Components In An Undirected Graph",
      "topics": [
        "Graphs"
      ]
    },
    "pacific-atlantic-water-flow": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]",
          "output": "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]"
        },
        {
          "input": "[[1]]",
          "output": "[[0,0]]"
        }
      ],
      "explanation": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Pacific Atlantic Water Flow. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]",
      "solutionTitle": "Graphs approach",
      "target": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints.",
      "title": "Pacific Atlantic Water Flow",
      "topics": [
        "Graphs"
      ]
    },
    "palindrome-partitioning": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"aab\"",
          "output": "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]"
        },
        {
          "input": "\"a\"",
          "output": "[[\"a\"]]"
        }
      ],
      "explanation": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Backtracking pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Palindrome Partitioning. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"aab\"",
      "solutionTitle": "Backtracking approach",
      "target": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one.",
      "title": "Palindrome Partitioning",
      "topics": [
        "Backtracking"
      ]
    },
    "palindromic-substrings": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"abc\"",
          "output": "3"
        },
        {
          "input": "\"aaa\"",
          "output": "6"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Palindromic Substrings. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"abc\"",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "Palindromic Substrings",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "partition-equal-subset-sum": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,5,11,5]",
          "output": "true"
        },
        {
          "input": "[1,2,3,5]",
          "output": "false"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Partition Equal Subset Sum. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,5,11,5]",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "Partition Equal Subset Sum",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "partition-labels": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"ababcbacadefegdehijhklij\"",
          "output": "[9,7,8]"
        },
        {
          "input": "\"eccbbbbdec\"",
          "output": "[10]"
        }
      ],
      "explanation": "Choose the locally optimal step that preserves the possibility of a global optimum. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Greedy pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Partition Labels. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"ababcbacadefegdehijhklij\"",
      "solutionTitle": "Greedy approach",
      "target": "Choose the locally optimal step that preserves the possibility of a global optimum.",
      "title": "Partition Labels",
      "topics": [
        "Greedy"
      ]
    },
    "permutation-in-string": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"ab\", \"eidbaooo\"",
          "output": "true"
        },
        {
          "input": "\"ab\", \"eidboaoo\"",
          "output": "false"
        }
      ],
      "explanation": "Maintain a valid window and update the answer as the left and right boundaries move. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Sliding Window pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Permutation In String. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"ab\", \"eidbaooo\"",
      "solutionTitle": "Sliding Window approach",
      "target": "Maintain a valid window and update the answer as the left and right boundaries move.",
      "title": "Permutation In String",
      "topics": [
        "Sliding Window"
      ]
    },
    "permutations": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,2,3]",
          "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
        },
        {
          "input": "[0,1]",
          "output": "[[0,1],[1,0]]"
        }
      ],
      "explanation": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Backtracking pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Permutations. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3]",
      "solutionTitle": "Backtracking approach",
      "target": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one.",
      "title": "Permutations",
      "topics": [
        "Backtracking"
      ]
    },
    "plus-one": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[1,2,3]",
          "output": "[1,2,4]"
        },
        {
          "input": "[4,3,2,1]",
          "output": "[4,3,2,2]"
        }
      ],
      "explanation": "Use the numeric or matrix structure directly instead of simulating unnecessary states. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Math & Geometry pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Plus One. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3]",
      "solutionTitle": "Math & Geometry approach",
      "target": "Use the numeric or matrix structure directly instead of simulating unnecessary states.",
      "title": "Plus One",
      "topics": [
        "Math & Geometry"
      ]
    },
    "pow-x-n": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "2.0, 10",
          "output": "1024.0"
        },
        {
          "input": "2.1, 3",
          "output": "9.261"
        }
      ],
      "explanation": "Use the numeric or matrix structure directly instead of simulating unnecessary states. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Math & Geometry pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Pow(x, n). Match the starter signature and return the value required by the local examples.",
      "sampleCase": "2.0, 10",
      "solutionTitle": "Math & Geometry approach",
      "target": "Use the numeric or matrix structure directly instead of simulating unnecessary states.",
      "title": "Pow(x, n)",
      "topics": [
        "Math & Geometry"
      ]
    },
    "reconstruct-itinerary": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[[\"MUC\",\"LHR\"],[\"JFK\",\"MUC\"],[\"SFO\",\"SJC\"],[\"LHR\",\"SFO\"]]",
          "output": "[\"JFK\",\"MUC\",\"LHR\",\"SFO\",\"SJC\"]"
        },
        {
          "input": "[[\"JFK\",\"SFO\"],[\"JFK\",\"ATL\"],[\"SFO\",\"ATL\"],[\"ATL\",\"JFK\"],[\"ATL\",\"SFO\"]]",
          "output": "[\"JFK\",\"ATL\",\"JFK\",\"SFO\",\"ATL\",\"SFO\"]"
        }
      ],
      "explanation": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Advanced Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Reconstruct Itinerary. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[\"MUC\",\"LHR\"],[\"JFK\",\"MUC\"],[\"SFO\",\"SJC\"],[\"LHR\",\"SFO\"]]",
      "solutionTitle": "Advanced Graphs approach",
      "target": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant.",
      "title": "Reconstruct Itinerary",
      "topics": [
        "Advanced Graphs"
      ]
    },
    "redundant-connection": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[1,2],[1,3],[2,3]]",
          "output": "[2,3]"
        },
        {
          "input": "[[1,2],[2,3],[3,4],[1,4],[1,5]]",
          "output": "[1,4]"
        }
      ],
      "explanation": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Redundant Connection. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[1,2],[1,3],[2,3]]",
      "solutionTitle": "Graphs approach",
      "target": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints.",
      "title": "Redundant Connection",
      "topics": [
        "Graphs"
      ]
    },
    "regular-expression-matching": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "\"aa\", \"a\"",
          "output": "false"
        },
        {
          "input": "\"aa\", \"a*\"",
          "output": "true"
        }
      ],
      "explanation": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 2-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Regular Expression Matching. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"aa\", \"a\"",
      "solutionTitle": "2-D Dynamic Programming approach",
      "target": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
      "title": "Regular Expression Matching",
      "topics": [
        "2-D Dynamic Programming"
      ]
    },
    "remove-nth-node-from-end-of-list": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,2,3,4,5], 2",
          "output": "[1,2,3,5]"
        },
        {
          "input": "[1], 1",
          "output": "[]"
        }
      ],
      "explanation": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Linked List pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Remove Nth Node From End of List. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3,4,5], 2",
      "solutionTitle": "Linked List approach",
      "target": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases.",
      "title": "Remove Nth Node From End of List",
      "topics": [
        "Linked List"
      ]
    },
    "reorder-list": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,2,3,4]",
          "output": "[1,4,2,3]"
        },
        {
          "input": "[1,2,3,4,5]",
          "output": "[1,5,2,4,3]"
        }
      ],
      "explanation": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Linked List pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Reorder List. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3,4]",
      "solutionTitle": "Linked List approach",
      "target": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases.",
      "title": "Reorder List",
      "topics": [
        "Linked List"
      ]
    },
    "reverse-integer": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "123",
          "output": "321"
        },
        {
          "input": "-123",
          "output": "-321"
        }
      ],
      "explanation": "Use bit operations to inspect, toggle, combine, or count binary representations efficiently. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Bit Manipulation pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Reverse Integer. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "123",
      "solutionTitle": "Bit Manipulation approach",
      "target": "Use bit operations to inspect, toggle, combine, or count binary representations efficiently.",
      "title": "Reverse Integer",
      "topics": [
        "Bit Manipulation"
      ]
    },
    "reverse-nodes-in-k-group": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[1,2,3,4,5], 2",
          "output": "[2,1,4,3,5]"
        },
        {
          "input": "[1,2,3,4,5], 3",
          "output": "[3,2,1,4,5]"
        }
      ],
      "explanation": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Linked List pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Reverse Nodes In K Group. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3,4,5], 2",
      "solutionTitle": "Linked List approach",
      "target": "Manipulate node references directly and use dummy nodes, fast/slow pointers, or reversal when it simplifies edge cases.",
      "title": "Reverse Nodes In K Group",
      "topics": [
        "Linked List"
      ]
    },
    "rotate-image": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[1,2,3],[4,5,6],[7,8,9]]",
          "output": "[[7,4,1],[8,5,2],[9,6,3]]"
        },
        {
          "input": "[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]",
          "output": "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]"
        }
      ],
      "explanation": "Use the numeric or matrix structure directly instead of simulating unnecessary states. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Math & Geometry pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Rotate Image. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[1,2,3],[4,5,6],[7,8,9]]",
      "solutionTitle": "Math & Geometry approach",
      "target": "Use the numeric or matrix structure directly instead of simulating unnecessary states.",
      "title": "Rotate Image",
      "topics": [
        "Math & Geometry"
      ]
    },
    "same-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[1,2,3], [1,2,3]",
          "output": "true"
        },
        {
          "input": "[1,2], [1,None,2]",
          "output": "false"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Same Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3], [1,2,3]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Same Tree",
      "topics": [
        "Trees"
      ]
    },
    "search-in-rotated-sorted-array": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[4,5,6,7,0,1,2], 0",
          "output": "4"
        },
        {
          "input": "[4,5,6,7,0,1,2], 3",
          "output": "-1"
        }
      ],
      "explanation": "Exploit sorted order or a monotonic condition to cut the search space in half. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Binary Search pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Search In Rotated Sorted Array. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[4,5,6,7,0,1,2], 0",
      "solutionTitle": "Binary Search approach",
      "target": "Exploit sorted order or a monotonic condition to cut the search space in half.",
      "title": "Search In Rotated Sorted Array",
      "topics": [
        "Binary Search"
      ]
    },
    "serialize-and-deserialize-binary-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "root = [1,2,3,None,None,4,5]",
          "output": "[1,2,3,None,None,4,5]"
        },
        {
          "input": "root = []",
          "output": "[]"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Serialize And Deserialize Binary Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,3,None,None,4,5]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Serialize And Deserialize Binary Tree",
      "topics": [
        "Trees"
      ]
    },
    "set-matrix-zeroes": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[1,1,1],[1,0,1],[1,1,1]]",
          "output": "[[1,0,1],[0,0,0],[1,0,1]]"
        },
        {
          "input": "[[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
          "output": "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]"
        }
      ],
      "explanation": "Use the numeric or matrix structure directly instead of simulating unnecessary states. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Math & Geometry pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Set Matrix Zeroes. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[1,1,1],[1,0,1],[1,1,1]]",
      "solutionTitle": "Math & Geometry approach",
      "target": "Use the numeric or matrix structure directly instead of simulating unnecessary states.",
      "title": "Set Matrix Zeroes",
      "topics": [
        "Math & Geometry"
      ]
    },
    "single-number": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[2,2,1]",
          "output": "1"
        },
        {
          "input": "[4,1,2,1,2]",
          "output": "4"
        }
      ],
      "explanation": "Use bit operations to inspect, toggle, combine, or count binary representations efficiently. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Bit Manipulation pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Single Number. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[2,2,1]",
      "solutionTitle": "Bit Manipulation approach",
      "target": "Use bit operations to inspect, toggle, combine, or count binary representations efficiently.",
      "title": "Single Number",
      "topics": [
        "Bit Manipulation"
      ]
    },
    "sliding-window-maximum": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[1,3,-1,-3,5,3,6,7], 3",
          "output": "[3,3,5,5,6,7]"
        },
        {
          "input": "[1], 1",
          "output": "[1]"
        }
      ],
      "explanation": "Maintain a valid window and update the answer as the left and right boundaries move. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Sliding Window pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Sliding Window Maximum. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,3,-1,-3,5,3,6,7], 3",
      "solutionTitle": "Sliding Window approach",
      "target": "Maintain a valid window and update the answer as the left and right boundaries move.",
      "title": "Sliding Window Maximum",
      "topics": [
        "Sliding Window"
      ]
    },
    "spiral-matrix": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[1,2,3],[4,5,6],[7,8,9]]",
          "output": "[1,2,3,6,9,8,7,4,5]"
        },
        {
          "input": "[[1,2,3,4],[5,6,7,8],[9,10,11,12]]",
          "output": "[1,2,3,4,8,12,11,10,9,5,6,7]"
        }
      ],
      "explanation": "Use the numeric or matrix structure directly instead of simulating unnecessary states. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Math & Geometry pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Spiral Matrix. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[1,2,3],[4,5,6],[7,8,9]]",
      "solutionTitle": "Math & Geometry approach",
      "target": "Use the numeric or matrix structure directly instead of simulating unnecessary states.",
      "title": "Spiral Matrix",
      "topics": [
        "Math & Geometry"
      ]
    },
    "subsets-ii": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,2,2]",
          "output": "[[],[1],[1,2],[1,2,2],[2],[2,2]]"
        },
        {
          "input": "[0]",
          "output": "[[],[0]]"
        }
      ],
      "explanation": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Backtracking pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Subsets II. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,2,2]",
      "solutionTitle": "Backtracking approach",
      "target": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one.",
      "title": "Subsets II",
      "topics": [
        "Backtracking"
      ]
    },
    "subtree-of-another-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "[3,4,5,1,2], [4,1,2]",
          "output": "true"
        },
        {
          "input": "[3,4,5,1,2,None,None,None,None,0], [4,1,2]",
          "output": "false"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Subtree of Another Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[3,4,5,1,2], [4,1,2]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Subtree of Another Tree",
      "topics": [
        "Trees"
      ]
    },
    "sum-of-two-integers": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "1, 2",
          "output": "3"
        },
        {
          "input": "2, 3",
          "output": "5"
        }
      ],
      "explanation": "Use bit operations to inspect, toggle, combine, or count binary representations efficiently. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Bit Manipulation pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Sum of Two Integers. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "1, 2",
      "solutionTitle": "Bit Manipulation approach",
      "target": "Use bit operations to inspect, toggle, combine, or count binary representations efficiently.",
      "title": "Sum of Two Integers",
      "topics": [
        "Bit Manipulation"
      ]
    },
    "surrounded-regions": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
          "output": "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]"
        },
        {
          "input": "[[\"X\"]]",
          "output": "[[\"X\"]]"
        }
      ],
      "explanation": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Surrounded Regions. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]",
      "solutionTitle": "Graphs approach",
      "target": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints.",
      "title": "Surrounded Regions",
      "topics": [
        "Graphs"
      ]
    },
    "swim-in-rising-water": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[[0,2],[1,3]]",
          "output": "3"
        },
        {
          "input": "[[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]",
          "output": "16"
        }
      ],
      "explanation": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Advanced Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Swim In Rising Water. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[0,2],[1,3]]",
      "solutionTitle": "Advanced Graphs approach",
      "target": "Use shortest-path, MST, Eulerian path, or topological techniques matched to the graph invariant.",
      "title": "Swim In Rising Water",
      "topics": [
        "Advanced Graphs"
      ]
    },
    "target-sum": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[1,1,1,1,1], 3",
          "output": "5"
        },
        {
          "input": "[1], 1",
          "output": "1"
        }
      ],
      "explanation": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 2-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Target Sum. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[1,1,1,1,1], 3",
      "solutionTitle": "2-D Dynamic Programming approach",
      "target": "Define states over two dimensions such as positions, ranges, or two strings, then fill them in dependency order.",
      "title": "Target Sum",
      "topics": [
        "2-D Dynamic Programming"
      ]
    },
    "task-scheduler": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], 2",
          "output": "8"
        },
        {
          "input": "[\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], 0",
          "output": "6"
        }
      ],
      "explanation": "Use a heap when the next smallest, largest, or most urgent item must be selected repeatedly. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Heap / Priority Queue pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Task Scheduler. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], 2",
      "solutionTitle": "Heap / Priority Queue approach",
      "target": "Use a heap when the next smallest, largest, or most urgent item must be selected repeatedly.",
      "title": "Task Scheduler",
      "topics": [
        "Heap / Priority Queue"
      ]
    },
    "time-based-key-value-store": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "ops = [\"TimeMap\",\"set\",\"get\",\"get\",\"set\",\"get\",\"get\"], args = [[],[\"foo\",\"bar\",1],[\"foo\",1],[\"foo\",3],[\"foo\",\"bar2\",4],[\"foo\",4],[\"foo\",5]]",
          "output": "[None,None,\"bar\",\"bar\",None,\"bar2\",\"bar2\"]"
        }
      ],
      "explanation": "Exploit sorted order or a monotonic condition to cut the search space in half. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Binary Search pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Time Based Key Value Store. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[], [\"foo\",\"bar\",1], [\"foo\",1], [\"foo\",3], [\"foo\",\"bar2\",4], [\"foo\",4], [\"foo\",5]",
      "solutionTitle": "Binary Search approach",
      "target": "Exploit sorted order or a monotonic condition to cut the search space in half.",
      "title": "Time Based Key Value Store",
      "topics": [
        "Binary Search"
      ]
    },
    "trapping-rain-water": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[0,2,0,3,1,0,1,3,2,1]",
          "output": "9"
        },
        {
          "input": "[4,2,0,3,2,5]",
          "output": "9"
        }
      ],
      "explanation": "Keep two indices moving toward a valid answer while preserving the ordering constraint. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Two Pointers pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Trapping Rain Water. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[0,2,0,3,1,0,1,3,2,1]",
      "solutionTitle": "Two Pointers approach",
      "target": "Keep two indices moving toward a valid answer while preserving the ordering constraint.",
      "title": "Trapping Rain Water",
      "topics": [
        "Two Pointers"
      ]
    },
    "two-sum-ii-input-array-is-sorted": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[2,7,11,15], 9",
          "output": "[1,2]"
        },
        {
          "input": "[2,3,4], 6",
          "output": "[1,3]"
        }
      ],
      "explanation": "Keep two indices moving toward a valid answer while preserving the ordering constraint. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Two Pointers pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Two Sum II Input Array Is Sorted. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[2,7,11,15], 9",
      "solutionTitle": "Two Pointers approach",
      "target": "Keep two indices moving toward a valid answer while preserving the ordering constraint.",
      "title": "Two Sum II Input Array Is Sorted",
      "topics": [
        "Two Pointers"
      ]
    },
    "valid-palindrome": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Easy",
      "examples": [
        {
          "input": "\"Was it a car or a cat I saw?\"",
          "output": "true"
        },
        {
          "input": "\"tab a cat\"",
          "output": "false"
        }
      ],
      "explanation": "Keep two indices moving toward a valid answer while preserving the ordering constraint. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Two Pointers pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Valid Palindrome. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"Was it a car or a cat I saw?\"",
      "solutionTitle": "Two Pointers approach",
      "target": "Keep two indices moving toward a valid answer while preserving the ordering constraint.",
      "title": "Valid Palindrome",
      "topics": [
        "Two Pointers"
      ]
    },
    "valid-parenthesis-string": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"()\"",
          "output": "true"
        },
        {
          "input": "\"(*)\"",
          "output": "true"
        }
      ],
      "explanation": "Choose the locally optimal step that preserves the possibility of a global optimum. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Greedy pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Valid Parenthesis String. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"()\"",
      "solutionTitle": "Greedy approach",
      "target": "Choose the locally optimal step that preserves the possibility of a global optimum.",
      "title": "Valid Parenthesis String",
      "topics": [
        "Greedy"
      ]
    },
    "validate-binary-search-tree": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[2,1,3]",
          "output": "true"
        },
        {
          "input": "[5,1,4,None,None,3,6]",
          "output": "false"
        }
      ],
      "explanation": "Use recursion or level-order traversal to combine local node work with child results. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Trees pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Validate Binary Search Tree. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[2,1,3]",
      "solutionTitle": "Trees approach",
      "target": "Use recursion or level-order traversal to combine local node work with child results.",
      "title": "Validate Binary Search Tree",
      "topics": [
        "Trees"
      ]
    },
    "walls-and-gates": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]",
          "output": "[[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]"
        },
        {
          "input": "[[0,-1],[2147483647,2147483647]]",
          "output": "[[0,-1],[1,2]]"
        }
      ],
      "explanation": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Walls And Gates. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]",
      "solutionTitle": "Graphs approach",
      "target": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints.",
      "title": "Walls And Gates",
      "topics": [
        "Graphs"
      ]
    },
    "word-break": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "\"leetcode\", [\"leet\",\"code\"]",
          "output": "true"
        },
        {
          "input": "\"applepenapple\", [\"apple\",\"pen\"]",
          "output": "true"
        }
      ],
      "explanation": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the 1-D Dynamic Programming pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Word Break. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"leetcode\", [\"leet\",\"code\"]",
      "solutionTitle": "1-D Dynamic Programming approach",
      "target": "Define a state for the best answer up to an index and reuse earlier states instead of recomputing.",
      "title": "Word Break",
      "topics": [
        "1-D Dynamic Programming"
      ]
    },
    "word-ladder": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "\"hit\", \"cog\", [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
          "output": "5"
        },
        {
          "input": "\"hit\", \"cog\", [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]",
          "output": "0"
        }
      ],
      "explanation": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Graphs pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Word Ladder. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "\"hit\", \"cog\", [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]",
      "solutionTitle": "Graphs approach",
      "target": "Model reachability with BFS, DFS, topological ordering, or union-find depending on the edge constraints.",
      "title": "Word Ladder",
      "topics": [
        "Graphs"
      ]
    },
    "word-search": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Medium",
      "examples": [
        {
          "input": "[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], \"ABCCED\"",
          "output": "true"
        },
        {
          "input": "[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], \"SEE\"",
          "output": "true"
        }
      ],
      "explanation": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Backtracking pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Word Search. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], \"ABCCED\"",
      "solutionTitle": "Backtracking approach",
      "target": "Build candidates incrementally, recurse into valid choices, and undo each choice before trying the next one.",
      "title": "Word Search",
      "topics": [
        "Backtracking"
      ]
    },
    "word-search-ii": {
      "caseLabel": "input =",
      "complexity": "Time and space depend on the chosen implementation; aim for the standard NeetCode target complexity for this problem.",
      "constraints": [
        "Inputs follow the standard LeetCode/NeetCode constraints for this problem.",
        "The bundled tests include public-style examples plus edge cases for the local runner."
      ],
      "difficulty": "Hard",
      "examples": [
        {
          "input": "[[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]], [\"oath\",\"pea\",\"eat\",\"rain\"]",
          "output": "[\"eat\",\"oath\"]"
        },
        {
          "input": "[[\"a\",\"b\"],[\"c\",\"d\"]], [\"abcb\"]",
          "output": "[]"
        }
      ],
      "explanation": "Store strings by shared prefixes so searches branch by character instead of scanning every word. Start from the brute-force behavior, identify the repeated work, then use the topic pattern to keep each state or element organized.",
      "hints": [
        "First write the direct version and name the repeated work.",
        "Use the Tries pattern to avoid that repeated work.",
        "Check the smallest edge case before handling the main example."
      ],
      "prompt": "Implement Word Search II. Match the starter signature and return the value required by the local examples.",
      "sampleCase": "[[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]], [\"oath\",\"pea\",\"eat\",\"rain\"]",
      "solutionTitle": "Tries approach",
      "target": "Store strings by shared prefixes so searches branch by character instead of scanning every word.",
      "title": "Word Search II",
      "topics": [
        "Tries"
      ]
    }
  },
  "starterTemplates": {
    "java": {
      "3sum": "class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        \n    }\n}\n",
      "add-two-numbers": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\n\nclass Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        \n    }\n}\n",
      "alien-dictionary": "class Solution {\n    public String foreignDictionary(String[] words) {\n        \n    }\n}\n",
      "balanced-binary-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public boolean isBalanced(TreeNode root) {\n        \n    }\n}\n",
      "best-time-to-buy-and-sell-stock": "class Solution {\n    public int maxProfit(int[] prices) {\n        \n    }\n}\n",
      "best-time-to-buy-and-sell-stock-with-cooldown": "class Solution {\n    public int maxProfit(int[] prices) {\n        \n    }\n}\n",
      "binary-search": "class Solution {\n    public int search(int[] nums, int target) {\n        \n    }\n}\n",
      "binary-tree-level-order-traversal": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        \n    }\n}\n",
      "binary-tree-maximum-path-sum": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public int maxPathSum(TreeNode root) {\n        \n    }\n}\n",
      "binary-tree-right-side-view": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        \n    }\n}\n",
      "burst-balloons": "class Solution {\n    public int maxCoins(int[] nums) {\n        \n    }\n}\n",
      "car-fleet": "class Solution {\n    public int carFleet(int target, int[] position, int[] speed) {\n        \n    }\n}\n",
      "cheapest-flights-within-k-stops": "class Solution {\n    public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {\n        \n    }\n}\n",
      "climbing-stairs": "class Solution {\n    public int climbStairs(int n) {\n        \n    }\n}\n",
      "clone-graph": "/**\n * Definition for a Node.\n * class Node {\n *     public int val;\n *     public List<Node> neighbors;\n *     public Node() { val = 0; neighbors = new ArrayList<Node>(); }\n *     public Node(int _val) { val = _val; neighbors = new ArrayList<Node>(); }\n *     public Node(int _val, ArrayList<Node> _neighbors) { val = _val; neighbors = _neighbors; }\n * }\n */\n\nclass Solution {\n    public Node cloneGraph(Node node) {\n        \n    }\n}\n",
      "coin-change": "class Solution {\n    public int coinChange(int[] coins, int amount) {\n        \n    }\n}\n",
      "coin-change-ii": "class Solution {\n    public int change(int amount, int[] coins) {\n        \n    }\n}\n",
      "combination-sum": "class Solution {\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        \n    }\n}\n",
      "combination-sum-ii": "class Solution {\n    public List<List<Integer>> combinationSum2(int[] candidates, int target) {\n        \n    }\n}\n",
      "construct-binary-tree-from-preorder-and-inorder-traversal": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public TreeNode buildTree(int[] preorder, int[] inorder) {\n        \n    }\n}\n",
      "container-with-most-water": "class Solution {\n    public int maxArea(int[] height) {\n        \n    }\n}\n",
      "contains-duplicate": "class Solution {\n    public boolean hasDuplicate(int[] nums) {\n        \n    }\n}\n",
      "copy-list-with-random-pointer": "/**\n * Definition for a Node.\n * class Node {\n *     int val;\n *     Node next;\n *     Node random;\n *     public Node(int val) {\n *         this.val = val;\n *         this.next = null;\n *         this.random = null;\n *     }\n * }\n */\n\nclass Solution {\n    public Node copyRandomList(Node head) {\n        \n    }\n}\n",
      "count-good-nodes-in-binary-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public int goodNodes(TreeNode root) {\n        \n    }\n}\n",
      "counting-bits": "class Solution {\n    public int[] countBits(int n) {\n        \n    }\n}\n",
      "course-schedule": "class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        \n    }\n}\n",
      "course-schedule-ii": "class Solution {\n    public int[] findOrder(int numCourses, int[][] prerequisites) {\n        \n    }\n}\n",
      "daily-temperatures": "class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        \n    }\n}\n",
      "decode-ways": "class Solution {\n    public int numDecodings(String s) {\n        \n    }\n}\n",
      "design-add-and-search-words-data-structure": "class WordDictionary {\n    public WordDictionary() {\n        \n    }\n\n    public void addWord(String word) {\n        \n    }\n\n    public boolean search(String word) {\n        \n    }\n}\n",
      "design-twitter": "class Twitter {\n    public Twitter() {\n        \n    }\n\n    public void postTweet(int userId, int tweetId) {\n        \n    }\n\n    public List<Integer> getNewsFeed(int userId) {\n        \n    }\n\n    public void follow(int followerId, int followeeId) {\n        \n    }\n\n    public void unfollow(int followerId, int followeeId) {\n        \n    }\n}\n",
      "detect-squares": "class DetectSquares {\n    public DetectSquares() {\n        \n    }\n\n    public void add(int[] point) {\n        \n    }\n\n    public int count(int[] point) {\n        \n    }\n}\n",
      "diameter-of-binary-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public int diameterOfBinaryTree(TreeNode root) {\n        \n    }\n}\n",
      "distinct-subsequences": "class Solution {\n    public int numDistinct(String s, String t) {\n        \n    }\n}\n",
      "edit-distance": "class Solution {\n    public int minDistance(String word1, String word2) {\n        \n    }\n}\n",
      "encode-and-decode-strings": "class Solution {\n    public String encode(List<String> strs) {\n        \n    }\n\n    public List<String> decode(String str) {\n        \n    }\n}\n",
      "evaluate-reverse-polish-notation": "class Solution {\n    public int evalRPN(String[] tokens) {\n        \n    }\n}\n",
      "find-median-from-data-stream": "class MedianFinder {\n    public MedianFinder() {\n        \n    }\n\n    public void addNum(int num) {\n        \n    }\n\n    public double findMedian() {\n        \n    }\n}\n",
      "find-minimum-in-rotated-sorted-array": "class Solution {\n    public int findMin(int[] nums) {\n        \n    }\n}\n",
      "find-the-duplicate-number": "class Solution {\n    public int findDuplicate(int[] nums) {\n        \n    }\n}\n",
      "gas-station": "class Solution {\n    public int canCompleteCircuit(int[] gas, int[] cost) {\n        \n    }\n}\n",
      "generate-parentheses": "class Solution {\n    public List<String> generateParenthesis(int n) {\n        \n    }\n}\n",
      "graph-valid-tree": "class Solution {\n    public boolean validTree(int n, int[][] edges) {\n        \n    }\n}\n",
      "group-anagrams": "class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        \n    }\n}\n",
      "hand-of-straights": "class Solution {\n    public boolean isNStraightHand(int[] hand, int groupSize) {\n        \n    }\n}\n",
      "happy-number": "class Solution {\n    public boolean isHappy(int n) {\n        \n    }\n}\n",
      "house-robber": "class Solution {\n    public int rob(int[] nums) {\n        \n    }\n}\n",
      "house-robber-ii": "class Solution {\n    public int rob(int[] nums) {\n        \n    }\n}\n",
      "implement-trie-prefix-tree": "class Trie {\n    public Trie() {\n        \n    }\n\n    public void insert(String word) {\n        \n    }\n\n    public boolean search(String word) {\n        \n    }\n\n    public boolean startsWith(String prefix) {\n        \n    }\n}\n",
      "insert-interval": "class Solution {\n    public int[][] insert(int[][] intervals, int[] newInterval) {\n        \n    }\n}\n",
      "interleaving-string": "class Solution {\n    public boolean isInterleave(String s1, String s2, String s3) {\n        \n    }\n}\n",
      "invert-binary-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public TreeNode invertTree(TreeNode root) {\n        \n    }\n}\n",
      "jump-game": "class Solution {\n    public boolean canJump(int[] nums) {\n        \n    }\n}\n",
      "jump-game-ii": "class Solution {\n    public int jump(int[] nums) {\n        \n    }\n}\n",
      "k-closest-points-to-origin": "class Solution {\n    public int[][] kClosest(int[][] points, int k) {\n        \n    }\n}\n",
      "koko-eating-bananas": "class Solution {\n    public int minEatingSpeed(int[] piles, int h) {\n        \n    }\n}\n",
      "kth-largest-element-in-a-stream": "class KthLargest {\n    public KthLargest(int k, int[] nums) {\n        \n    }\n\n    public int add(int val) {\n        \n    }\n}\n",
      "kth-largest-element-in-an-array": "class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        \n    }\n}\n",
      "kth-smallest-element-in-a-bst": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        \n    }\n}\n",
      "largest-rectangle-in-histogram": "class Solution {\n    public int largestRectangleArea(int[] heights) {\n        \n    }\n}\n",
      "last-stone-weight": "class Solution {\n    public int lastStoneWeight(int[] stones) {\n        \n    }\n}\n",
      "letter-combinations-of-a-phone-number": "class Solution {\n    public List<String> letterCombinations(String digits) {\n        \n    }\n}\n",
      "linked-list-cycle": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\n\nclass Solution {\n    public boolean hasCycle(ListNode head) {\n        \n    }\n}\n",
      "longest-common-subsequence": "class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        \n    }\n}\n",
      "longest-consecutive-sequence": "class Solution {\n    public int longestConsecutive(int[] nums) {\n        \n    }\n}\n",
      "longest-increasing-path-in-a-matrix": "class Solution {\n    public int longestIncreasingPath(int[][] matrix) {\n        \n    }\n}\n",
      "longest-increasing-subsequence": "class Solution {\n    public int lengthOfLIS(int[] nums) {\n        \n    }\n}\n",
      "longest-palindromic-substring": "class Solution {\n    public String longestPalindrome(String s) {\n        \n    }\n}\n",
      "longest-repeating-character-replacement": "class Solution {\n    public int characterReplacement(String s, int k) {\n        \n    }\n}\n",
      "longest-substring-without-repeating-characters": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        \n    }\n}\n",
      "lowest-common-ancestor-of-a-binary-search-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        \n    }\n}\n",
      "lru-cache": "class LRUCache {\n    public LRUCache(int capacity) {\n        \n    }\n\n    public int get(int key) {\n        \n    }\n\n    public void put(int key, int value) {\n        \n    }\n}\n",
      "max-area-of-island": "class Solution {\n    public int maxAreaOfIsland(int[][] grid) {\n        \n    }\n}\n",
      "maximum-depth-of-binary-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public int maxDepth(TreeNode root) {\n        \n    }\n}\n",
      "maximum-product-subarray": "class Solution {\n    public int maxProduct(int[] nums) {\n        \n    }\n}\n",
      "maximum-subarray": "class Solution {\n    public int maxSubArray(int[] nums) {\n        \n    }\n}\n",
      "median-of-two-sorted-arrays": "class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        \n    }\n}\n",
      "meeting-rooms": "/**\n * Definition of Interval:\n * public class Interval {\n *     public int start, end;\n *     public Interval(int start, int end) {\n *         this.start = start;\n *         this.end = end;\n *     }\n * }\n */\n\nclass Solution {\n    public boolean canAttendMeetings(List<Interval> intervals) {\n        \n    }\n}\n",
      "meeting-rooms-ii": "/**\n * Definition of Interval:\n * public class Interval {\n *     public int start, end;\n *     public Interval(int start, int end) {\n *         this.start = start;\n *         this.end = end;\n *     }\n * }\n */\n\nclass Solution {\n    public int minMeetingRooms(List<Interval> intervals) {\n        \n    }\n}\n",
      "merge-intervals": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        \n    }\n}\n",
      "merge-k-sorted-lists": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\n\nclass Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        \n    }\n}\n",
      "merge-triplets-to-form-target-triplet": "class Solution {\n    public boolean mergeTriplets(int[][] triplets, int[] target) {\n        \n    }\n}\n",
      "merge-two-sorted-lists": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\n\nclass Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        \n    }\n}\n",
      "min-cost-climbing-stairs": "class Solution {\n    public int minCostClimbingStairs(int[] cost) {\n        \n    }\n}\n",
      "min-cost-to-connect-all-points": "class Solution {\n    public int minCostConnectPoints(int[][] points) {\n        \n    }\n}\n",
      "min-stack": "class MinStack {\n    public MinStack() {\n        \n    }\n\n    public void push(int val) {\n        \n    }\n\n    public void pop() {\n        \n    }\n\n    public int top() {\n        \n    }\n\n    public int getMin() {\n        \n    }\n}\n",
      "minimum-interval-to-include-each-query": "class Solution {\n    public int[] minInterval(int[][] intervals, int[] queries) {\n        \n    }\n}\n",
      "minimum-window-substring": "class Solution {\n    public String minWindow(String s, String t) {\n        \n    }\n}\n",
      "missing-number": "class Solution {\n    public int missingNumber(int[] nums) {\n        \n    }\n}\n",
      "multiply-strings": "class Solution {\n    public String multiply(String num1, String num2) {\n        \n    }\n}\n",
      "n-queens": "class Solution {\n    public List<List<String>> solveNQueens(int n) {\n        \n    }\n}\n",
      "network-delay-time": "class Solution {\n    public int networkDelayTime(int[][] times, int n, int k) {\n        \n    }\n}\n",
      "non-overlapping-intervals": "class Solution {\n    public int eraseOverlapIntervals(int[][] intervals) {\n        \n    }\n}\n",
      "number-of-1-bits": "class Solution {\n    public int hammingWeight(int n) {\n        \n    }\n}\n",
      "number-of-connected-components-in-an-undirected-graph": "class Solution {\n    public int countComponents(int n, int[][] edges) {\n        \n    }\n}\n",
      "number-of-islands": "class Solution {\n    public int numIslands(char[][] grid) {\n        \n    }\n}\n",
      "pacific-atlantic-water-flow": "class Solution {\n    public List<List<Integer>> pacificAtlantic(int[][] heights) {\n        \n    }\n}\n",
      "palindrome-partitioning": "class Solution {\n    public List<List<String>> partition(String s) {\n        \n    }\n}\n",
      "palindromic-substrings": "class Solution {\n    public int countSubstrings(String s) {\n        \n    }\n}\n",
      "partition-equal-subset-sum": "class Solution {\n    public boolean canPartition(int[] nums) {\n        \n    }\n}\n",
      "partition-labels": "class Solution {\n    public List<Integer> partitionLabels(String s) {\n        \n    }\n}\n",
      "permutation-in-string": "class Solution {\n    public boolean checkInclusion(String s1, String s2) {\n        \n    }\n}\n",
      "permutations": "class Solution {\n    public List<List<Integer>> permute(int[] nums) {\n        \n    }\n}\n",
      "plus-one": "class Solution {\n    public int[] plusOne(int[] digits) {\n        \n    }\n}\n",
      "pow-x-n": "class Solution {\n    public double myPow(double x, int n) {\n        \n    }\n}\n",
      "product-of-array-except-self": "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        \n    }\n}\n",
      "reconstruct-itinerary": "class Solution {\n    public List<String> findItinerary(List<List<String>> tickets) {\n        \n    }\n}\n",
      "redundant-connection": "class Solution {\n    public int[] findRedundantConnection(int[][] edges) {\n        \n    }\n}\n",
      "regular-expression-matching": "class Solution {\n    public boolean isMatch(String s, String p) {\n        \n    }\n}\n",
      "remove-nth-node-from-end-of-list": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\n\nclass Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        \n    }\n}\n",
      "reorder-list": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\n\nclass Solution {\n    public void reorderList(ListNode head) {\n        \n    }\n}\n",
      "reverse-bits": "class Solution {\n    public int reverseBits(int n) {\n        \n    }\n}\n",
      "reverse-integer": "class Solution {\n    public int reverse(int x) {\n        \n    }\n}\n",
      "reverse-linked-list": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\n\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        \n    }\n}\n",
      "reverse-nodes-in-k-group": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\n\nclass Solution {\n    public ListNode reverseKGroup(ListNode head, int k) {\n        \n    }\n}\n",
      "rotate-image": "class Solution {\n    public void rotate(int[][] matrix) {\n        \n    }\n}\n",
      "rotting-oranges": "class Solution {\n    public int orangesRotting(int[][] grid) {\n        \n    }\n}\n",
      "same-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        \n    }\n}\n",
      "search-a-2d-matrix": "class Solution {\n    public boolean searchMatrix(int[][] matrix, int target) {\n        \n    }\n}\n",
      "search-in-rotated-sorted-array": "class Solution {\n    public int search(int[] nums, int target) {\n        \n    }\n}\n",
      "serialize-and-deserialize-binary-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode(int x) { val = x; }\n * }\n */\nclass Codec {\n    public String serialize(TreeNode root) {\n        \n    }\n\n    public TreeNode deserialize(String data) {\n        \n    }\n}\n",
      "set-matrix-zeroes": "class Solution {\n    public void setZeroes(int[][] matrix) {\n        \n    }\n}\n",
      "single-number": "class Solution {\n    public int singleNumber(int[] nums) {\n        \n    }\n}\n",
      "sliding-window-maximum": "class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        \n    }\n}\n",
      "spiral-matrix": "class Solution {\n    public List<Integer> spiralOrder(int[][] matrix) {\n        \n    }\n}\n",
      "subsets": "class Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        \n    }\n}\n",
      "subsets-ii": "class Solution {\n    public List<List<Integer>> subsetsWithDup(int[] nums) {\n        \n    }\n}\n",
      "subtree-of-another-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public boolean isSubtree(TreeNode root, TreeNode subRoot) {\n        \n    }\n}\n",
      "sum-of-two-integers": "class Solution {\n    public int getSum(int a, int b) {\n        \n    }\n}\n",
      "surrounded-regions": "class Solution {\n    public void solve(char[][] board) {\n        \n    }\n}\n",
      "swim-in-rising-water": "class Solution {\n    public int swimInWater(int[][] grid) {\n        \n    }\n}\n",
      "target-sum": "class Solution {\n    public int findTargetSumWays(int[] nums, int target) {\n        \n    }\n}\n",
      "task-scheduler": "class Solution {\n    public int leastInterval(char[] tasks, int n) {\n        \n    }\n}\n",
      "time-based-key-value-store": "class TimeMap {\n    public TimeMap() {\n        \n    }\n\n    public void set(String key, String value, int timestamp) {\n        \n    }\n\n    public String get(String key, int timestamp) {\n        \n    }\n}\n",
      "top-k-frequent-elements": "class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        \n    }\n}\n",
      "trapping-rain-water": "class Solution {\n    public int trap(int[] height) {\n        \n    }\n}\n",
      "two-sum": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}\n",
      "two-sum-ii-input-array-is-sorted": "class Solution {\n    public int[] twoSum(int[] numbers, int target) {\n        \n    }\n}\n",
      "unique-paths": "class Solution {\n    public int uniquePaths(int m, int n) {\n        \n    }\n}\n",
      "valid-anagram": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        \n    }\n}\n",
      "valid-palindrome": "class Solution {\n    public boolean isPalindrome(String s) {\n        \n    }\n}\n",
      "valid-parentheses": "class Solution {\n    public boolean isValid(String s) {\n        \n    }\n}\n",
      "valid-parenthesis-string": "class Solution {\n    public boolean checkValidString(String s) {\n        \n    }\n}\n",
      "valid-sudoku": "class Solution {\n    public boolean isValidSudoku(char[][] board) {\n        \n    }\n}\n",
      "validate-binary-search-tree": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) {\n *         this.val = val;\n *         this.left = left;\n *         this.right = right;\n *     }\n * }\n */\n\nclass Solution {\n    public boolean isValidBST(TreeNode root) {\n        \n    }\n}\n",
      "walls-and-gates": "class Solution {\n    public void islandsAndTreasure(int[][] grid) {\n        \n    }\n}\n",
      "word-break": "class Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        \n    }\n}\n",
      "word-ladder": "class Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        \n    }\n}\n",
      "word-search": "class Solution {\n    public boolean exist(char[][] board, String word) {\n        \n    }\n}\n",
      "word-search-ii": "class Solution {\n    public List<String> findWords(char[][] board, String[] words) {\n        \n    }\n}\n"
    },
    "python": {
      "3sum": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def threeSum(self, nums: List[int]) -> List[List[int]]:\n        raise NotImplementedError\n",
      "add-two-numbers": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:\n        raise NotImplementedError\n",
      "alien-dictionary": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def foreignDictionary(self, words: List[str]) -> str:\n        raise NotImplementedError\n",
      "balanced-binary-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def isBalanced(self, root: Optional[TreeNode]) -> bool:\n        raise NotImplementedError\n",
      "best-time-to-buy-and-sell-stock": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        raise NotImplementedError\n",
      "best-time-to-buy-and-sell-stock-with-cooldown": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        raise NotImplementedError\n",
      "binary-search": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        raise NotImplementedError\n",
      "binary-tree-level-order-traversal": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:\n        raise NotImplementedError\n",
      "binary-tree-maximum-path-sum": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def maxPathSum(self, root: Optional[TreeNode]) -> int:\n        raise NotImplementedError\n",
      "binary-tree-right-side-view": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:\n        raise NotImplementedError\n",
      "burst-balloons": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def maxCoins(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "car-fleet": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:\n        raise NotImplementedError\n",
      "cheapest-flights-within-k-stops": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findCheapestPrice(self, n: int, flights: List[List[int]], src: int, dst: int, k: int) -> int:\n        raise NotImplementedError\n",
      "climbing-stairs": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def climbStairs(self, n: int) -> int:\n        raise NotImplementedError\n",
      "clone-graph": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a Node.\n# class Node:\n#     def __init__(self, val = 0, neighbors = None):\n#         self.val = val\n#         self.neighbors = neighbors if neighbors is not None else []\n\nclass Solution:\n    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:\n        raise NotImplementedError\n",
      "coin-change": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def coinChange(self, coins: List[int], amount: int) -> int:\n        raise NotImplementedError\n",
      "coin-change-ii": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def change(self, amount: int, coins: List[int]) -> int:\n        raise NotImplementedError\n",
      "combination-sum": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:\n        raise NotImplementedError\n",
      "combination-sum-ii": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def combinationSum2(self, candidates: List[int], target: int) -> List[List[int]]:\n        raise NotImplementedError\n",
      "construct-binary-tree-from-preorder-and-inorder-traversal": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:\n        raise NotImplementedError\n",
      "container-with-most-water": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def maxArea(self, height: List[int]) -> int:\n        raise NotImplementedError\n",
      "contains-duplicate": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def hasDuplicate(self, nums: List[int]) -> bool:\n        raise NotImplementedError\n",
      "copy-list-with-random-pointer": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a Node.\n# class Node:\n#     def __init__(self, x: int, next: 'Node' = None, random: 'Node' = None):\n#         self.val = int(x)\n#         self.next = next\n#         self.random = random\n\nclass Solution:\n    def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':\n        raise NotImplementedError\n",
      "count-good-nodes-in-binary-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def goodNodes(self, root: TreeNode) -> int:\n        raise NotImplementedError\n",
      "counting-bits": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def countBits(self, n: int) -> List[int]:\n        raise NotImplementedError\n",
      "course-schedule": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        raise NotImplementedError\n",
      "course-schedule-ii": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findOrder(self, numCourses: int, prerequisites: List[List[int]]) -> List[int]:\n        raise NotImplementedError\n",
      "daily-temperatures": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:\n        raise NotImplementedError\n",
      "decode-ways": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def numDecodings(self, s: str) -> int:\n        raise NotImplementedError\n",
      "design-add-and-search-words-data-structure": "class WordDictionary:\n    def __init__(self):\n        raise NotImplementedError\n\n    def addWord(self, word: str) -> None:\n        raise NotImplementedError\n\n    def search(self, word: str) -> bool:\n        raise NotImplementedError\n",
      "design-twitter": "from typing import List\n\n\nclass Twitter:\n    def __init__(self):\n        raise NotImplementedError\n\n    def postTweet(self, userId: int, tweetId: int) -> None:\n        raise NotImplementedError\n\n    def getNewsFeed(self, userId: int) -> List[int]:\n        raise NotImplementedError\n\n    def follow(self, followerId: int, followeeId: int) -> None:\n        raise NotImplementedError\n\n    def unfollow(self, followerId: int, followeeId: int) -> None:\n        raise NotImplementedError\n",
      "detect-squares": "from typing import List\n\n\nclass DetectSquares:\n    def __init__(self):\n        raise NotImplementedError\n\n    def add(self, point: List[int]) -> None:\n        raise NotImplementedError\n\n    def count(self, point: List[int]) -> int:\n        raise NotImplementedError\n",
      "diameter-of-binary-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:\n        raise NotImplementedError\n",
      "distinct-subsequences": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def numDistinct(self, s: str, t: str) -> int:\n        raise NotImplementedError\n",
      "edit-distance": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def minDistance(self, word1: str, word2: str) -> int:\n        raise NotImplementedError\n",
      "encode-and-decode-strings": "from typing import List\n\n\nclass Solution:\n    def encode(self, strs: List[str]) -> str:\n        raise NotImplementedError\n\n    def decode(self, s: str) -> List[str]:\n        raise NotImplementedError\n",
      "evaluate-reverse-polish-notation": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def evalRPN(self, tokens: List[str]) -> int:\n        raise NotImplementedError\n",
      "find-median-from-data-stream": "class MedianFinder:\n    def __init__(self):\n        raise NotImplementedError\n\n    def addNum(self, num: int) -> None:\n        raise NotImplementedError\n\n    def findMedian(self) -> float:\n        raise NotImplementedError\n",
      "find-minimum-in-rotated-sorted-array": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findMin(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "find-the-duplicate-number": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findDuplicate(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "gas-station": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def canCompleteCircuit(self, gas: List[int], cost: List[int]) -> int:\n        raise NotImplementedError\n",
      "generate-parentheses": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def generateParenthesis(self, n: int) -> List[str]:\n        raise NotImplementedError\n",
      "graph-valid-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def validTree(self, n: int, edges: List[List[int]]) -> bool:\n        raise NotImplementedError\n",
      "group-anagrams": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:\n        raise NotImplementedError\n",
      "hand-of-straights": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def isNStraightHand(self, hand: List[int], groupSize: int) -> bool:\n        raise NotImplementedError\n",
      "happy-number": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def isHappy(self, n: int) -> bool:\n        raise NotImplementedError\n",
      "house-robber": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def rob(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "house-robber-ii": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def rob(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "implement-trie-prefix-tree": "class Trie:\n    def __init__(self):\n        raise NotImplementedError\n\n    def insert(self, word: str) -> None:\n        raise NotImplementedError\n\n    def search(self, word: str) -> bool:\n        raise NotImplementedError\n\n    def startsWith(self, prefix: str) -> bool:\n        raise NotImplementedError\n",
      "insert-interval": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:\n        raise NotImplementedError\n",
      "interleaving-string": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:\n        raise NotImplementedError\n",
      "invert-binary-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:\n        raise NotImplementedError\n",
      "jump-game": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def canJump(self, nums: List[int]) -> bool:\n        raise NotImplementedError\n",
      "jump-game-ii": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def jump(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "k-closest-points-to-origin": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:\n        raise NotImplementedError\n",
      "koko-eating-bananas": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def minEatingSpeed(self, piles: List[int], h: int) -> int:\n        raise NotImplementedError\n",
      "kth-largest-element-in-a-stream": "from typing import List\n\n\nclass KthLargest:\n    def __init__(self, k: int, nums: List[int]):\n        raise NotImplementedError\n\n    def add(self, val: int) -> int:\n        raise NotImplementedError\n",
      "kth-largest-element-in-an-array": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findKthLargest(self, nums: List[int], k: int) -> int:\n        raise NotImplementedError\n",
      "kth-smallest-element-in-a-bst": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:\n        raise NotImplementedError\n",
      "largest-rectangle-in-histogram": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def largestRectangleArea(self, heights: List[int]) -> int:\n        raise NotImplementedError\n",
      "last-stone-weight": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def lastStoneWeight(self, stones: List[int]) -> int:\n        raise NotImplementedError\n",
      "letter-combinations-of-a-phone-number": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def letterCombinations(self, digits: str) -> List[str]:\n        raise NotImplementedError\n",
      "linked-list-cycle": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def hasCycle(self, head: Optional[ListNode]) -> bool:\n        raise NotImplementedError\n",
      "longest-common-subsequence": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def longestCommonSubsequence(self, text1: str, text2: str) -> int:\n        raise NotImplementedError\n",
      "longest-consecutive-sequence": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def longestConsecutive(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "longest-increasing-path-in-a-matrix": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def longestIncreasingPath(self, matrix: List[List[int]]) -> int:\n        raise NotImplementedError\n",
      "longest-increasing-subsequence": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def lengthOfLIS(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "longest-palindromic-substring": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def longestPalindrome(self, s: str) -> str:\n        raise NotImplementedError\n",
      "longest-repeating-character-replacement": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def characterReplacement(self, s: str, k: int) -> int:\n        raise NotImplementedError\n",
      "longest-substring-without-repeating-characters": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        raise NotImplementedError\n",
      "lowest-common-ancestor-of-a-binary-search-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':\n        raise NotImplementedError\n",
      "lru-cache": "class LRUCache:\n    def __init__(self, capacity: int):\n        raise NotImplementedError\n\n    def get(self, key: int) -> int:\n        raise NotImplementedError\n\n    def put(self, key: int, value: int) -> None:\n        raise NotImplementedError\n",
      "max-area-of-island": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def maxAreaOfIsland(self, grid: List[List[int]]) -> int:\n        raise NotImplementedError\n",
      "maximum-depth-of-binary-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def maxDepth(self, root: Optional[TreeNode]) -> int:\n        raise NotImplementedError\n",
      "maximum-product-subarray": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def maxProduct(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "maximum-subarray": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def maxSubArray(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "median-of-two-sorted-arrays": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:\n        raise NotImplementedError\n",
      "meeting-rooms": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition of Interval:\n# class Interval:\n#     def __init__(self, start: int = 0, end: int = 0):\n#         self.start = start\n#         self.end = end\n\nclass Solution:\n    def canAttendMeetings(self, intervals: List[Interval]) -> bool:\n        raise NotImplementedError\n",
      "meeting-rooms-ii": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition of Interval:\n# class Interval:\n#     def __init__(self, start: int = 0, end: int = 0):\n#         self.start = start\n#         self.end = end\n\nclass Solution:\n    def minMeetingRooms(self, intervals: List[Interval]) -> int:\n        raise NotImplementedError\n",
      "merge-intervals": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def merge(self, intervals: List[List[int]]) -> List[List[int]]:\n        raise NotImplementedError\n",
      "merge-k-sorted-lists": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:\n        raise NotImplementedError\n",
      "merge-triplets-to-form-target-triplet": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def mergeTriplets(self, triplets: List[List[int]], target: List[int]) -> bool:\n        raise NotImplementedError\n",
      "merge-two-sorted-lists": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:\n        raise NotImplementedError\n",
      "min-cost-climbing-stairs": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def minCostClimbingStairs(self, cost: List[int]) -> int:\n        raise NotImplementedError\n",
      "min-cost-to-connect-all-points": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def minCostConnectPoints(self, points: List[List[int]]) -> int:\n        raise NotImplementedError\n",
      "min-stack": "class MinStack:\n    def __init__(self):\n        raise NotImplementedError\n\n    def push(self, val: int) -> None:\n        raise NotImplementedError\n\n    def pop(self) -> None:\n        raise NotImplementedError\n\n    def top(self) -> int:\n        raise NotImplementedError\n\n    def getMin(self) -> int:\n        raise NotImplementedError\n",
      "minimum-interval-to-include-each-query": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def minInterval(self, intervals: List[List[int]], queries: List[int]) -> List[int]:\n        raise NotImplementedError\n",
      "minimum-window-substring": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def minWindow(self, s: str, t: str) -> str:\n        raise NotImplementedError\n",
      "missing-number": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def missingNumber(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "multiply-strings": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def multiply(self, num1: str, num2: str) -> str:\n        raise NotImplementedError\n",
      "n-queens": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def solveNQueens(self, n: int) -> List[List[str]]:\n        raise NotImplementedError\n",
      "network-delay-time": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:\n        raise NotImplementedError\n",
      "non-overlapping-intervals": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:\n        raise NotImplementedError\n",
      "number-of-1-bits": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def hammingWeight(self, n: int) -> int:\n        raise NotImplementedError\n",
      "number-of-connected-components-in-an-undirected-graph": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def countComponents(self, n: int, edges: List[List[int]]) -> int:\n        raise NotImplementedError\n",
      "number-of-islands": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def numIslands(self, grid: List[List[str]]) -> int:\n        raise NotImplementedError\n",
      "pacific-atlantic-water-flow": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:\n        raise NotImplementedError\n",
      "palindrome-partitioning": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def partition(self, s: str) -> List[List[str]]:\n        raise NotImplementedError\n",
      "palindromic-substrings": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def countSubstrings(self, s: str) -> int:\n        raise NotImplementedError\n",
      "partition-equal-subset-sum": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def canPartition(self, nums: List[int]) -> bool:\n        raise NotImplementedError\n",
      "partition-labels": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def partitionLabels(self, s: str) -> List[int]:\n        raise NotImplementedError\n",
      "permutation-in-string": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def checkInclusion(self, s1: str, s2: str) -> bool:\n        raise NotImplementedError\n",
      "permutations": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def permute(self, nums: List[int]) -> List[List[int]]:\n        raise NotImplementedError\n",
      "plus-one": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def plusOne(self, digits: List[int]) -> List[int]:\n        raise NotImplementedError\n",
      "pow-x-n": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def myPow(self, x: float, n: int) -> float:\n        raise NotImplementedError\n",
      "product-of-array-except-self": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def productExceptSelf(self, nums: List[int]) -> List[int]:\n        raise NotImplementedError\n",
      "reconstruct-itinerary": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findItinerary(self, tickets: List[List[str]]) -> List[str]:\n        raise NotImplementedError\n",
      "redundant-connection": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findRedundantConnection(self, edges: List[List[int]]) -> List[int]:\n        raise NotImplementedError\n",
      "regular-expression-matching": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def isMatch(self, s: str, p: str) -> bool:\n        raise NotImplementedError\n",
      "remove-nth-node-from-end-of-list": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:\n        raise NotImplementedError\n",
      "reorder-list": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def reorderList(self, head: Optional[ListNode]) -> None:\n        raise NotImplementedError\n",
      "reverse-bits": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def reverseBits(self, n: int) -> int:\n        raise NotImplementedError\n",
      "reverse-integer": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def reverse(self, x: int) -> int:\n        raise NotImplementedError\n",
      "reverse-linked-list": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        raise NotImplementedError\n",
      "reverse-nodes-in-k-group": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:\n        raise NotImplementedError\n",
      "rotate-image": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def rotate(self, matrix: List[List[int]]) -> None:\n        raise NotImplementedError\n",
      "rotting-oranges": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def orangesRotting(self, grid: List[List[int]]) -> int:\n        raise NotImplementedError\n",
      "same-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:\n        raise NotImplementedError\n",
      "search-a-2d-matrix": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:\n        raise NotImplementedError\n",
      "search-in-rotated-sorted-array": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        raise NotImplementedError\n",
      "serialize-and-deserialize-binary-tree": "from __future__ import annotations\nfrom typing import Optional\n\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Codec:\n    def serialize(self, root: Optional[TreeNode]) -> str:\n        raise NotImplementedError\n\n    def deserialize(self, data: str) -> Optional[TreeNode]:\n        raise NotImplementedError\n",
      "set-matrix-zeroes": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def setZeroes(self, matrix: List[List[int]]) -> None:\n        raise NotImplementedError\n",
      "single-number": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def singleNumber(self, nums: List[int]) -> int:\n        raise NotImplementedError\n",
      "sliding-window-maximum": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:\n        raise NotImplementedError\n",
      "spiral-matrix": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:\n        raise NotImplementedError\n",
      "subsets": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def subsets(self, nums: List[int]) -> List[List[int]]:\n        raise NotImplementedError\n",
      "subsets-ii": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def subsetsWithDup(self, nums: List[int]) -> List[List[int]]:\n        raise NotImplementedError\n",
      "subtree-of-another-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:\n        raise NotImplementedError\n",
      "sum-of-two-integers": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def getSum(self, a: int, b: int) -> int:\n        raise NotImplementedError\n",
      "surrounded-regions": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def solve(self, board: List[List[str]]) -> None:\n        raise NotImplementedError\n",
      "swim-in-rising-water": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def swimInWater(self, grid: List[List[int]]) -> int:\n        raise NotImplementedError\n",
      "target-sum": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findTargetSumWays(self, nums: List[int], target: int) -> int:\n        raise NotImplementedError\n",
      "task-scheduler": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def leastInterval(self, tasks: List[str], n: int) -> int:\n        raise NotImplementedError\n",
      "time-based-key-value-store": "class TimeMap:\n    def __init__(self):\n        raise NotImplementedError\n\n    def set(self, key: str, value: str, timestamp: int) -> None:\n        raise NotImplementedError\n\n    def get(self, key: str, timestamp: int) -> str:\n        raise NotImplementedError\n",
      "top-k-frequent-elements": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def topKFrequent(self, nums: List[int], k: int) -> List[int]:\n        raise NotImplementedError\n",
      "trapping-rain-water": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def trap(self, height: List[int]) -> int:\n        raise NotImplementedError\n",
      "two-sum": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        raise NotImplementedError\n",
      "two-sum-ii-input-array-is-sorted": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def twoSum(self, numbers: List[int], target: int) -> List[int]:\n        raise NotImplementedError\n",
      "unique-paths": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def uniquePaths(self, m: int, n: int) -> int:\n        raise NotImplementedError\n",
      "valid-anagram": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        raise NotImplementedError\n",
      "valid-palindrome": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def isPalindrome(self, s: str) -> bool:\n        raise NotImplementedError\n",
      "valid-parentheses": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def isValid(self, s: str) -> bool:\n        raise NotImplementedError\n",
      "valid-parenthesis-string": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def checkValidString(self, s: str) -> bool:\n        raise NotImplementedError\n",
      "valid-sudoku": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def isValidSudoku(self, board: List[List[str]]) -> bool:\n        raise NotImplementedError\n",
      "validate-binary-search-tree": "from __future__ import annotations\nfrom typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def isValidBST(self, root: Optional[TreeNode]) -> bool:\n        raise NotImplementedError\n",
      "walls-and-gates": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def islandsAndTreasure(self, grid: List[List[int]]) -> None:\n        raise NotImplementedError\n",
      "word-break": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def wordBreak(self, s: str, wordDict: List[str]) -> bool:\n        raise NotImplementedError\n",
      "word-ladder": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def ladderLength(self, beginWord: str, endWord: str, wordList: List[str]) -> int:\n        raise NotImplementedError\n",
      "word-search": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def exist(self, board: List[List[str]], word: str) -> bool:\n        raise NotImplementedError\n",
      "word-search-ii": "from __future__ import annotations\nfrom typing import List, Optional\n\nclass Solution:\n    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:\n        raise NotImplementedError\n"
    }
  }
};
