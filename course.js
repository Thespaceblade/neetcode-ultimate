const COURSES = window.COURSES || [];
const DEFAULT_COURSE_ID = COURSES[0]?.id || "dsa-beginners";
let activeCourseId = DEFAULT_COURSE_ID;
function currentCourse() {
  return COURSES.find((course) => course.id === activeCourseId) || COURSES[0];
}
let LESSONS = currentCourse()?.lessons || [];

// Legacy DSA LESSONS literal moved to data/courses.js. The block below is kept commented
// out for reference only; the live data is the COURSES array from data/courses.js.
/*
const _LEGACY_DSA_LESSONS = [
  {
    number: 1,
    slug: "01-about",
    module: "01 ABOUT",
    title: "About",
    video: "assets/videos/01-about.mp4",
    notes: "lessons/01-about/01-about/notes.md",
    implementation: null,
    reference: null,
    problems: [],
  },
  {
    number: 2,
    slug: "02-ram",
    module: "02 ARRAYS",
    title: "RAM",
    video: "assets/videos/02-ram.mp4",
    notes: "lessons/02-arrays/02-ram/notes.md",
    implementation: null,
    reference: null,
    problems: [],
  },
  {
    number: 3,
    slug: "03-static-arrays",
    module: "02 ARRAYS",
    title: "Static Arrays",
    video: "assets/videos/03-static-arrays.mp4",
    notes: "lessons/02-arrays/03-static-arrays/notes.md",
    implementation: "lessons/02-arrays/03-static-arrays/implementation.py",
    reference: "reference/python/03-static-arrays.txt",
    problems: [
      problem("Remove Duplicates From Sorted Array", "remove-duplicates-from-sorted-array"),
      problem("Remove Element", "remove-element"),
      problem("Shuffle The Array", "shuffle-the-array"),
    ],
  },
  {
    number: 4,
    slug: "04-dynamic-arrays",
    module: "02 ARRAYS",
    title: "Dynamic Arrays",
    video: "assets/videos/04-dynamic-arrays.mp4",
    notes: "lessons/02-arrays/04-dynamic-arrays/notes.md",
    implementation: "lessons/02-arrays/04-dynamic-arrays/implementation.py",
    reference: "reference/python/04-dynamic-arrays.txt",
    problems: [problem("Concatenation Of Array", "concatenation-of-array")],
  },
  {
    number: 5,
    slug: "05-stacks",
    module: "02 ARRAYS",
    title: "Stacks",
    video: "assets/videos/05-stacks.mp4",
    notes: "lessons/02-arrays/05-stacks/notes.md",
    implementation: "lessons/02-arrays/05-stacks/implementation.py",
    reference: "reference/python/05-stacks.txt",
    problems: [
      problem("Baseball Game", "baseball-game"),
      problem("Valid Parentheses", "valid-parentheses"),
      problem("Min Stack", "min-stack"),
    ],
  },
  {
    number: 6,
    slug: "06-singly-linked-lists",
    module: "03 LINKED LISTS",
    title: "Singly Linked Lists",
    video: "assets/videos/06-singly-linked-lists.mp4",
    notes: "lessons/03-linked-lists/06-singly-linked-lists/notes.md",
    implementation: "lessons/03-linked-lists/06-singly-linked-lists/implementation.py",
    reference: "reference/python/06-singly-linked-lists.txt",
    problems: [
      problem("Reverse Linked List", "reverse-linked-list"),
      problem("Merge Two Sorted Lists", "merge-two-sorted-lists"),
    ],
  },
  {
    number: 7,
    slug: "07-doubly-linked-lists",
    module: "03 LINKED LISTS",
    title: "Doubly Linked Lists",
    video: "assets/videos/07-doubly-linked-lists.mp4",
    notes: "lessons/03-linked-lists/07-doubly-linked-lists/notes.md",
    implementation: "lessons/03-linked-lists/07-doubly-linked-lists/implementation.py",
    reference: "reference/python/07-doubly-linked-lists.txt",
    problems: [
      problem("Design Linked List", "design-linked-list"),
      problem("Design Browser History", "design-browser-history"),
    ],
  },
  {
    number: 8,
    slug: "08-queues",
    module: "03 LINKED LISTS",
    title: "Queues",
    video: "assets/videos/08-queues.mp4",
    notes: "lessons/03-linked-lists/08-queues/notes.md",
    implementation: "lessons/03-linked-lists/08-queues/implementation.py",
    reference: "reference/python/08-queues.txt",
    problems: [
      problem("Number Of Students Unable To Eat Lunch", "number-of-students-unable-to-eat-lunch"),
      problem("Implement Stack Using Queues", "implement-stack-using-queues"),
    ],
  },
  {
    number: 9,
    slug: "09-factorial",
    module: "04 RECURSION",
    title: "Factorial",
    video: "assets/videos/09-factorial.mp4",
    notes: "lessons/04-recursion/09-factorial/notes.md",
    implementation: "lessons/04-recursion/09-factorial/implementation.py",
    reference: "reference/python/09-factorial.txt",
    problems: [problem("Reverse Linked List", "reverse-linked-list")],
  },
  {
    number: 10,
    slug: "10-fibonacci",
    module: "04 RECURSION",
    title: "Fibonacci",
    video: "assets/videos/10-fibonacci.mp4",
    notes: "lessons/04-recursion/10-fibonacci/notes.md",
    implementation: "lessons/04-recursion/10-fibonacci/implementation.py",
    reference: "reference/python/10-fibonacci.txt",
    problems: [
      problem("Fibonacci Number", "fibonacci-number"),
      problem("Climbing Stairs", "climbing-stairs"),
    ],
  },
  {
    number: 11,
    slug: "11-insertion-sort",
    module: "05 SORTING",
    title: "Insertion Sort",
    video: "assets/videos/11-insertion-sort.mp4",
    notes: "lessons/05-sorting/11-insertion-sort/notes.md",
    implementation: "lessons/05-sorting/11-insertion-sort/implementation.py",
    reference: "reference/python/11-insertion-sort.txt",
    problems: [problem("Sort An Array", "sort-an-array")],
  },
  {
    number: 12,
    slug: "12-merge-sort",
    module: "05 SORTING",
    title: "Merge Sort",
    video: "assets/videos/12-merge-sort.mp4",
    notes: "lessons/05-sorting/12-merge-sort/notes.md",
    implementation: "lessons/05-sorting/12-merge-sort/implementation.py",
    reference: "reference/python/12-merge-sort.txt",
    problems: [
      problem("Sort An Array", "sort-an-array"),
      problem("Merge K Sorted Lists", "merge-k-sorted-lists"),
    ],
  },
  {
    number: 13,
    slug: "13-quick-sort",
    module: "05 SORTING",
    title: "Quick Sort",
    video: "assets/videos/13-quick-sort.mp4",
    notes: "lessons/05-sorting/13-quick-sort/notes.md",
    implementation: "lessons/05-sorting/13-quick-sort/implementation.py",
    reference: "reference/python/13-quick-sort.txt",
    problems: [
      problem("Sort An Array", "sort-an-array"),
      problem("Kth Largest Element In An Array", "kth-largest-element-in-an-array"),
    ],
  },
  {
    number: 14,
    slug: "14-bucket-sort",
    module: "05 SORTING",
    title: "Bucket Sort",
    video: "assets/videos/14-bucket-sort.mp4",
    notes: "lessons/05-sorting/14-bucket-sort/notes.md",
    implementation: "lessons/05-sorting/14-bucket-sort/implementation.py",
    reference: "reference/python/14-bucket-sort.txt",
    problems: [problem("Sort Colors", "sort-colors")],
  },
  {
    number: 15,
    slug: "15-search-array",
    module: "06 BINARY SEARCH",
    title: "Search Array",
    video: "assets/videos/15-search-array.mp4",
    notes: "lessons/06-binary-search/15-search-array/notes.md",
    implementation: "lessons/06-binary-search/15-search-array/implementation.py",
    reference: "reference/python/15-search-array.txt",
    problems: [
      problem("Binary Search", "binary-search"),
      problem("Search A 2D Matrix", "search-a-2d-matrix"),
    ],
  },
  {
    number: 16,
    slug: "16-search-range",
    module: "06 BINARY SEARCH",
    title: "Search Range",
    video: "assets/videos/16-search-range.mp4",
    notes: "lessons/06-binary-search/16-search-range/notes.md",
    implementation: "lessons/06-binary-search/16-search-range/implementation.py",
    reference: null,
    problems: [],
  },
  {
    number: 17,
    slug: "17-binary-tree",
    module: "07 TREES",
    title: "Binary Tree",
    video: "assets/videos/17-binary-tree.mp4",
    notes: "lessons/07-trees/17-binary-tree/notes.md",
    implementation: "lessons/07-trees/17-binary-tree/implementation.py",
    reference: null,
    problems: [],
  },
  {
    number: 18,
    slug: "18-binary-search-trees",
    module: "07 TREES",
    title: "Binary Search Trees",
    video: "assets/videos/18-binary-search-trees.mp4",
    notes: "lessons/07-trees/18-binary-search-trees/notes.md",
    implementation: "lessons/07-trees/18-binary-search-trees/implementation.py",
    reference: "reference/python/18-binary-search-trees.txt",
    problems: [
      problem("Search In A Binary Search Tree", "search-in-a-binary-search-tree"),
      problem("Lowest Common Ancestor Of A Binary Search Tree", "lowest-common-ancestor-of-a-binary-search-tree"),
    ],
  },
  {
    number: 19,
    slug: "19-bst-insert-and-remove",
    module: "07 TREES",
    title: "BST Insert And Remove",
    video: "assets/videos/19-bst-insert-and-remove.mp4",
    notes: "lessons/07-trees/19-bst-insert-and-remove/notes.md",
    implementation: "lessons/07-trees/19-bst-insert-and-remove/implementation.py",
    reference: "reference/python/19-bst-insert-and-remove.txt",
    problems: [
      problem("Insert Into A Binary Search Tree", "insert-into-a-binary-search-tree"),
      problem("Delete Node In A BST", "delete-node-in-a-bst"),
    ],
  },
  {
    number: 20,
    slug: "20-depth-first-search",
    module: "07 TREES",
    title: "Depth First Search",
    video: "assets/videos/20-depth-first-search.mp4",
    notes: "lessons/07-trees/20-depth-first-search/notes.md",
    implementation: "lessons/07-trees/20-depth-first-search/implementation.py",
    reference: "reference/python/20-depth-first-search.txt",
    problems: [
      problem("Binary Tree Inorder Traversal", "binary-tree-inorder-traversal"),
      problem("Kth Smallest Element In A BST", "kth-smallest-element-in-a-bst"),
      problem("Construct Binary Tree From Preorder And Inorder Traversal", "construct-binary-tree-from-preorder-and-inorder-traversal"),
    ],
  },
  {
    number: 21,
    slug: "21-breadth-first-search",
    module: "07 TREES",
    title: "Breadth First Search",
    video: "assets/videos/21-breadth-first-search.mp4",
    notes: "lessons/07-trees/21-breadth-first-search/notes.md",
    implementation: "lessons/07-trees/21-breadth-first-search/implementation.py",
    reference: "reference/python/21-breadth-first-search.txt",
    problems: [
      problem("Binary Tree Level Order Traversal", "binary-tree-level-order-traversal"),
      problem("Binary Tree Right Side View", "binary-tree-right-side-view"),
    ],
  },
  {
    number: 22,
    slug: "22-bst-sets-and-maps",
    module: "07 TREES",
    title: "BST Sets And Maps",
    video: "assets/videos/22-bst-sets-and-maps.mp4",
    notes: "lessons/07-trees/22-bst-sets-and-maps/notes.md",
    implementation: "lessons/07-trees/22-bst-sets-and-maps/implementation.py",
    reference: null,
    problems: [],
  },
  {
    number: 23,
    slug: "23-tree-maze",
    module: "08 BACKTRACKING",
    title: "Tree Maze",
    video: "assets/videos/23-tree-maze.mp4",
    notes: "lessons/08-backtracking/23-tree-maze/notes.md",
    implementation: "lessons/08-backtracking/23-tree-maze/implementation.py",
    reference: "reference/python/23-tree-maze.txt",
    problems: [
      problem("Path Sum", "path-sum"),
      problem("Subsets", "subsets"),
      problem("Combination Sum", "combination-sum"),
    ],
  },
  {
    number: 24,
    slug: "24-heap-properties",
    module: "09 HEAP PRIORITY QUEUE",
    title: "Heap Properties",
    video: "assets/videos/24-heap-properties.mp4",
    notes: "lessons/09-heap-priority-queue/24-heap-properties/notes.md",
    implementation: null,
    reference: null,
    problems: [],
  },
  {
    number: 25,
    slug: "25-push-and-pop",
    module: "09 HEAP PRIORITY QUEUE",
    title: "Push And Pop",
    video: "assets/videos/25-push-and-pop.mp4",
    notes: "lessons/09-heap-priority-queue/25-push-and-pop/notes.md",
    implementation: "lessons/09-heap-priority-queue/25-push-and-pop/implementation.py",
    reference: "reference/python/25-push-and-pop.txt",
    problems: [problem("Kth Largest Element In A Stream", "kth-largest-element-in-a-stream")],
  },
  {
    number: 26,
    slug: "26-heapify",
    module: "09 HEAP PRIORITY QUEUE",
    title: "Heapify",
    video: "assets/videos/26-heapify.mp4",
    notes: "lessons/09-heap-priority-queue/26-heapify/notes.md",
    implementation: "lessons/09-heap-priority-queue/26-heapify/implementation.py",
    reference: "reference/python/26-heapify.txt",
    problems: [
      problem("Last Stone Weight", "last-stone-weight"),
      problem("K Closest Points To Origin", "k-closest-points-to-origin"),
      problem("Kth Largest Element In An Array", "kth-largest-element-in-an-array"),
    ],
  },
  {
    number: 27,
    slug: "27-hash-usage",
    module: "10 HASHING",
    title: "Hash Usage",
    video: "assets/videos/27-hash-usage.mp4",
    notes: "lessons/10-hashing/27-hash-usage/notes.md",
    implementation: "lessons/10-hashing/27-hash-usage/implementation.py",
    reference: "reference/python/27-hash-usage.txt",
    problems: [
      problem("Contains Duplicate", "contains-duplicate"),
      problem("Two Sum", "two-sum"),
      problem("LRU Cache", "lru-cache"),
    ],
  },
  {
    number: 28,
    slug: "28-hash-implementation",
    module: "10 HASHING",
    title: "Hash Implementation",
    video: "assets/videos/28-hash-implementation.mp4",
    notes: "lessons/10-hashing/28-hash-implementation/notes.md",
    implementation: "lessons/10-hashing/28-hash-implementation/implementation.py",
    reference: "reference/python/28-hash-implementation.txt",
    problems: [
      problem("Design HashSet", "design-hashset"),
      problem("Design HashMap", "design-hashmap"),
    ],
  },
  {
    number: 29,
    slug: "29-intro-to-graphs",
    module: "11 GRAPHS",
    title: "Intro To Graphs",
    video: "assets/videos/29-intro-to-graphs.mp4",
    notes: "lessons/11-graphs/29-intro-to-graphs/notes.md",
    implementation: null,
    reference: null,
    problems: [],
  },
  {
    number: 30,
    slug: "30-matrix-dfs",
    module: "11 GRAPHS",
    title: "Matrix DFS",
    video: "assets/videos/30-matrix-dfs.mp4",
    notes: "lessons/11-graphs/30-matrix-dfs/notes.md",
    implementation: "lessons/11-graphs/30-matrix-dfs/implementation.py",
    reference: "reference/python/30-matrix-dfs.txt",
    problems: [
      problem("Number Of Islands", "number-of-islands"),
      problem("Max Area Of Island", "max-area-of-island"),
    ],
  },
  {
    number: 31,
    slug: "31-matrix-bfs",
    module: "11 GRAPHS",
    title: "Matrix BFS",
    video: "assets/videos/31-matrix-bfs.mp4",
    notes: "lessons/11-graphs/31-matrix-bfs/notes.md",
    implementation: "lessons/11-graphs/31-matrix-bfs/implementation.py",
    reference: "reference/python/31-matrix-bfs.txt",
    problems: [
      problem("Shortest Path In Binary Matrix", "shortest-path-in-binary-matrix"),
      problem("Rotting Oranges", "rotting-oranges"),
    ],
  },
  {
    number: 32,
    slug: "32-adjacency-list",
    module: "11 GRAPHS",
    title: "Adjacency List",
    video: "assets/videos/32-adjacency-list.mp4",
    notes: "lessons/11-graphs/32-adjacency-list/notes.md",
    implementation: "lessons/11-graphs/32-adjacency-list/implementation.py",
    reference: "reference/python/32-adjacency-list.txt",
    problems: [
      problem("Clone Graph", "clone-graph"),
      problem("Course Schedule", "course-schedule"),
    ],
  },
  {
    number: 33,
    slug: "33-1-dimension-dp",
    module: "12 DYNAMIC PROGRAMMING",
    title: "1 Dimension DP",
    video: "assets/videos/33-1-dimension-dp.mp4",
    notes: "lessons/12-dynamic-programming/33-1-dimension-dp/notes.md",
    implementation: "lessons/12-dynamic-programming/33-1-dimension-dp/implementation.py",
    reference: "reference/python/33-1-dimension-dp.txt",
    problems: [
      problem("Climbing Stairs", "climbing-stairs"),
      problem("House Robber", "house-robber"),
    ],
  },
  {
    number: 34,
    slug: "34-2-dimension-dp",
    module: "12 DYNAMIC PROGRAMMING",
    title: "2 Dimension DP",
    video: "assets/videos/34-2-dimension-dp.mp4",
    notes: "lessons/12-dynamic-programming/34-2-dimension-dp/notes.md",
    implementation: "lessons/12-dynamic-programming/34-2-dimension-dp/implementation.py",
    reference: "reference/python/34-2-dimension-dp.txt",
    problems: [
      problem("Unique Paths", "unique-paths"),
      problem("Unique Paths II", "unique-paths-ii"),
      problem("Longest Common Subsequence", "longest-common-subsequence"),
    ],
  },
  {
    number: 35,
    slug: "35-bit-operator",
    module: "13 BIT MANIPULATION",
    title: "Bit Operator",
    video: "assets/videos/35-bit-operator.mp4",
    notes: "lessons/13-bit-manipulation/35-bit-operator/notes.md",
    implementation: "lessons/13-bit-manipulation/35-bit-operator/implementation.py",
    reference: "reference/python/35-bit-operator.txt",
    problems: [
      problem("Number Of 1 Bits", "number-of-1-bits"),
      problem("Counting Bits", "counting-bits"),
      problem("Reverse Bits", "reverse-bits"),
    ],
  },
];
*/

const LESSON_DURATIONS = {
  "01-about": "1 min",
  "02-ram": "6 min",
  "03-static-arrays": "15 min",
  "04-dynamic-arrays": "16 min",
  "05-stacks": "4 min",
  "06-singly-linked-lists": "12 min",
  "07-doubly-linked-lists": "10 min",
  "08-queues": "4 min",
  "09-factorial": "11 min",
  "10-fibonacci": "13 min",
  "11-insertion-sort": "19 min",
  "12-merge-sort": "22 min",
  "13-quick-sort": "17 min",
  "14-bucket-sort": "14 min",
  "15-search-array": "16 min",
  "16-search-range": "8 min",
  "17-binary-tree": "11 min",
  "18-binary-search-trees": "15 min",
  "19-bst-insert-and-remove": "22 min",
  "20-depth-first-search": "15 min",
  "21-breadth-first-search": "11 min",
  "22-bst-sets-and-maps": "6 min",
  "23-tree-maze": "14 min",
  "24-heap-properties": "14 min",
  "25-push-and-pop": "18 min",
  "26-heapify": "15 min",
  "27-hash-usage": "10 min",
  "28-hash-implementation": "29 min",
  "29-intro-to-graphs": "22 min",
  "30-matrix-dfs": "22 min",
  "31-matrix-bfs": "14 min",
  "32-adjacency-list": "20 min",
  "33-1-dimension-dp": "20 min",
  "34-2-dimension-dp": "22 min",
  "35-bit-operator": "17 min",
};

const PROBLEM_DIFFICULTY = {
  "baseball-game": "Easy",
  "binary-search": "Easy",
  "binary-tree-inorder-traversal": "Easy",
  "binary-tree-level-order-traversal": "Medium",
  "binary-tree-right-side-view": "Medium",
  "climbing-stairs": "Easy",
  "clone-graph": "Medium",
  "combination-sum": "Medium",
  "concatenation-of-array": "Easy",
  "construct-binary-tree-from-preorder-and-inorder-traversal": "Medium",
  "contains-duplicate": "Easy",
  "counting-bits": "Easy",
  "course-schedule": "Medium",
  "delete-node-in-a-bst": "Medium",
  "design-browser-history": "Medium",
  "design-hashmap": "Easy",
  "design-hashset": "Easy",
  "design-linked-list": "Medium",
  "fibonacci-number": "Easy",
  "house-robber": "Medium",
  "implement-stack-using-queues": "Easy",
  "insert-into-a-binary-search-tree": "Medium",
  "k-closest-points-to-origin": "Medium",
  "kth-largest-element-in-a-stream": "Easy",
  "kth-largest-element-in-an-array": "Medium",
  "kth-smallest-element-in-a-bst": "Medium",
  "last-stone-weight": "Easy",
  "longest-common-subsequence": "Medium",
  "lowest-common-ancestor-of-a-binary-search-tree": "Medium",
  "lru-cache": "Medium",
  "max-area-of-island": "Medium",
  "merge-k-sorted-lists": "Hard",
  "merge-two-sorted-lists": "Easy",
  "min-stack": "Medium",
  "number-of-1-bits": "Easy",
  "number-of-islands": "Medium",
  "number-of-students-unable-to-eat-lunch": "Easy",
  "path-sum": "Easy",
  "remove-duplicates-from-sorted-array": "Easy",
  "remove-element": "Easy",
  "reverse-bits": "Easy",
  "reverse-linked-list": "Easy",
  "rotting-oranges": "Medium",
  "search-a-2d-matrix": "Medium",
  "search-in-a-binary-search-tree": "Easy",
  "shortest-path-in-binary-matrix": "Medium",
  "shuffle-the-array": "Easy",
  "sort-an-array": "Medium",
  "sort-colors": "Medium",
  "subsets": "Medium",
  "two-sum": "Easy",
  "unique-paths": "Medium",
  "unique-paths-ii": "Medium",
  "valid-parentheses": "Easy",
};

const STORAGE_KEY = "neetcode-dsa-beginners-player-v1";
const DEFAULT_PRACTICE_FILTERS = {
  match: "all",
  difficulty: { mode: "is", values: [] },
  status: { mode: "is", values: [] },
  topics: { mode: "is", values: [] },
  starred: { mode: "is", values: [] },
};
const DEFAULT_STATE = {
  version: 3,
  tasks: {},
  problems: {},
  stars: {},
  videoPositions: {},
  settings: {
    editorFontSize: "14",
    editorTabSize: "4",
    celebrationAnimation: true,
    workspaceLeftPercent: 45,
    consoleHeight: 240,
  },
  calendar: null,
  streak: { dates: {} },
  practiceFilters: structuredClone(DEFAULT_PRACTICE_FILTERS),
};
const state = loadState();
const NEETCODE = window.NEETCODE_150 || { counts: { easy: 28, medium: 101, hard: 21 }, edges: [], topics: [] };
const LANGUAGE_LABELS = {
  java: "Java 21",
  python: "Python 3",
};
const PROBLEM_DETAILS = {
  "contains-duplicate": {
    title: "Contains Duplicate",
    difficulty: "Easy",
    topics: ["Array", "Hash Table", "Sorting"],
    acceptance: "72.7%",
    prompt: "Given an integer array nums, return true if any value appears more than once in the array, otherwise return false.",
    examples: [
      { input: "nums = [1, 2, 3, 3]", output: "true" },
      { input: "nums = [1, 2, 3, 4]", output: "false" },
    ],
    constraints: ["0 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    target: "You should aim for a solution with O(n) time and O(n) space, where n is the size of the input array.",
    hints: [
      "A brute force solution would be to check every element against every other element in the array.",
      "Use a hash structure so you can check membership without comparing against every other value.",
      "Store elements you have already seen, and return true when a value is already present.",
    ],
    caseLabel: "nums =",
    sampleCase: "[1,2,3,3]",
  },
  "valid-anagram": {
    title: "Valid Anagram",
    difficulty: "Easy",
    topics: ["Hash Table", "String", "Sorting"],
    prompt: "Given two strings s and t, return true if the two strings are anagrams of each other, otherwise return false.",
    examples: [
      { input: 's = "racecar", t = "carrace"', output: "true" },
      { input: 's = "jar", t = "jam"', output: "false" },
    ],
    constraints: ["s and t consist of lowercase English letters.", "0 <= s.length, t.length <= 5 * 10^4"],
    target: "You should aim for O(n) time and O(1) extra space when the alphabet is fixed.",
    hints: ["Anagrams have the same character counts.", "A length mismatch can return false immediately.", "Count each character in one string and subtract counts using the other string."],
    caseLabel: "s, t =",
    sampleCase: '"racecar", "carrace"',
  },
  "two-sum": {
    title: "Two Sum",
    difficulty: "Easy",
    topics: ["Array", "Hash Table"],
    prompt: "Given an array of integers nums and an integer target, return the indices i and j such that nums[i] + nums[j] == target and i != j.",
    examples: [
      { input: "nums = [3,4,5,6], target = 7", output: "[0,1]" },
      { input: "nums = [4,5,6], target = 10", output: "[0,2]" },
    ],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i], target <= 10^9", "Exactly one valid answer exists."],
    target: "Use a hash map for O(n) time and O(n) space.",
    hints: ["For each number, compute the complement target - nums[i].", "A hash map can remember the index of values you have already seen.", "Check for the complement before storing the current index."],
    caseLabel: "nums, target =",
    sampleCase: "[3,4,5,6], 7",
  },
  "group-anagrams": {
    title: "Group Anagrams",
    difficulty: "Medium",
    topics: ["Array", "Hash Table", "String", "Sorting"],
    prompt: "Given an array of strings strs, group all anagrams together and return the groups in any order.",
    examples: [
      { input: 'strs = ["act","pots","tops","cat","stop","hat"]', output: '[["act","cat"],["pots","tops","stop"],["hat"]]' },
    ],
    constraints: ["1 <= strs.length <= 1000", "0 <= strs[i].length <= 100", "strs[i] consists of lowercase English letters."],
    target: "Use a hash map from an anagram signature to a list of words.",
    hints: ["Every anagram group shares a signature.", "A sorted string works as a signature.", "For better asymptotic behavior, use a 26-count tuple as the key."],
    caseLabel: "strs =",
    sampleCase: '["act","pots","tops","cat","stop","hat"]',
  },
  "top-k-frequent-elements": {
    title: "Top K Frequent Elements",
    difficulty: "Medium",
    topics: ["Array", "Hash Table", "Heap", "Bucket Sort"],
    prompt: "Given an integer array nums and an integer k, return the k most frequent elements in any order.",
    examples: [
      { input: "nums = [1,2,2,3,3,3], k = 2", output: "[2,3]" },
    ],
    constraints: ["1 <= nums.length <= 10^5", "1 <= k <= number of unique elements in nums"],
    target: "Aim for better than O(n log n), typically O(n) with buckets or O(n log k) with a heap.",
    hints: ["Count each value first.", "Frequencies range from 1 to nums.length.", "Bucket values by frequency and read from the highest bucket down."],
    caseLabel: "nums, k =",
    sampleCase: "[1,2,2,3,3,3], 2",
  },
  "encode-and-decode-strings": {
    title: "Encode and Decode Strings",
    difficulty: "Medium",
    topics: ["Array", "String", "Design"],
    prompt: "Design an algorithm to encode a list of strings to a single string and decode that string back to the original list.",
    examples: [
      { input: 'strs = ["neet","code","love","you"]', output: '["neet","code","love","you"]' },
    ],
    constraints: ["0 <= strs.length <= 100", "0 <= strs[i].length <= 200", "Strings may contain any valid characters."],
    target: "Use a length-prefixed encoding so delimiters inside strings do not break decoding.",
    hints: ["Joining with a normal delimiter fails when a string contains that delimiter.", "Prefix each word with its length and a separator.", "Decode by reading the length, skipping the separator, then slicing that many characters."],
    caseLabel: "strs =",
    sampleCase: '["neet","code","love","you"]',
  },
  "product-of-array-except-self": {
    title: "Product of Array Except Self",
    difficulty: "Medium",
    topics: ["Array", "Prefix Product"],
    prompt: "Given an integer array nums, return an array output where output[i] is the product of all elements of nums except nums[i]. Do this without using division.",
    examples: [
      { input: "nums = [1,2,4,6]", output: "[48,24,12,8]" },
    ],
    constraints: ["2 <= nums.length <= 1000", "-20 <= nums[i] <= 20"],
    target: "Use prefix and postfix products for O(n) time and O(1) extra space outside the output array.",
    hints: ["For each index, multiply everything to the left by everything to the right.", "One pass can store prefix products in the output.", "A reverse pass can multiply in postfix products."],
    caseLabel: "nums =",
    sampleCase: "[1,2,4,6]",
  },
  "valid-sudoku": {
    title: "Valid Sudoku",
    difficulty: "Medium",
    topics: ["Array", "Hash Set", "Matrix"],
    prompt: "Determine if a 9 x 9 Sudoku board is valid. Only filled cells need to be validated.",
    examples: [
      { input: "board = 9x9 grid", output: "true when rows, columns, and boxes contain no duplicate digits" },
    ],
    constraints: ["board.length == 9", "board[i].length == 9", 'board[i][j] is a digit "1"-"9" or "."'],
    target: "Check rows, columns, and 3 x 3 boxes in one O(81) scan.",
    hints: ["Each filled cell belongs to one row, one column, and one 3 x 3 box.", "Store seen triples like row/value, col/value, and box/value.", "The box index is (r // 3, c // 3)."],
    caseLabel: "board =",
    sampleCase: "[]",
  },
  "longest-consecutive-sequence": {
    title: "Longest Consecutive Sequence",
    difficulty: "Medium",
    topics: ["Array", "Hash Set"],
    prompt: "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.",
    examples: [
      { input: "nums = [2,20,4,10,3,4,5]", output: "4" },
    ],
    constraints: ["0 <= nums.length <= 1000", "-10^9 <= nums[i] <= 10^9"],
    target: "Use a hash set and only start counting from sequence starts for O(n) time.",
    hints: ["A sequence start is a value whose previous value is absent.", "Put all numbers in a set for O(1) membership checks.", "Only expand forward from starts to avoid repeated work."],
    caseLabel: "nums =",
    sampleCase: "[2,20,4,10,3,4,5]",
  },
  "remove-duplicates-from-sorted-array": {
    title: "Remove Duplicates From Sorted Array",
    difficulty: "Easy",
    topics: ["Array", "Two Pointers"],
    prompt: "Given a sorted array nums, remove duplicates in place so each element appears once and return the new length k. The first k slots of nums must hold the unique values.",
    examples: [{ input: "nums = [1,1,2,3,4]", output: "k = 4, nums = [1,2,3,4,_]" }],
    constraints: ["1 <= nums.length <= 3 * 10^4", "nums is sorted in non-decreasing order."],
    target: "Use two pointers for O(n) time and O(1) extra space.",
    hints: ["The array is sorted, so duplicates are always adjacent.", "Keep a write pointer for the next unique slot.", "Advance the write pointer only when nums[i] differs from nums[i-1]."],
    caseLabel: "nums =",
    sampleCase: "[1,1,2,3,4]",
  },
  "remove-element": {
    title: "Remove Element",
    difficulty: "Easy",
    topics: ["Array", "Two Pointers"],
    prompt: "Given an array nums and a value val, remove all occurrences of val in place and return the new length. Order of the remaining elements can change.",
    examples: [{ input: "nums = [1,1,2,3,4], val = 1", output: "k = 3, nums = [2,3,4,_,_]" }],
    constraints: ["0 <= nums.length <= 100", "0 <= val <= 100"],
    target: "Use two pointers for O(n) time and O(1) extra space.",
    hints: ["Keep a write index that only advances when the current value should stay.", "Overwrite in place; never allocate a second array.", "Order does not matter, so you can also swap from the end."],
    caseLabel: "nums, val =",
    sampleCase: "[1,1,2,3,4], 1",
  },
  "shuffle-the-array": {
    title: "Shuffle The Array",
    difficulty: "Easy",
    topics: ["Array"],
    prompt: "Given an array nums of length 2n, return [x1, y1, x2, y2, ...], i.e. interleave the first n and second n elements.",
    examples: [{ input: "nums = [1,2,3,4,4,3,2,1], n = 4", output: "[1,4,2,3,3,2,4,1]" }],
    constraints: ["1 <= n <= 500", "nums.length == 2n"],
    target: "Straightforward O(n) walk; aim for O(1) extra space if you can.",
    hints: ["The answer at index 2*i is nums[i]; the answer at 2*i+1 is nums[n+i].", "An output array is fine for a clean O(n) solution.", "For O(1) extra space, encode both numbers into one slot using bit packing."],
    caseLabel: "nums, n =",
    sampleCase: "[1,2,3,4,4,3,2,1], 4",
  },
  "concatenation-of-array": {
    title: "Concatenation Of Array",
    difficulty: "Easy",
    topics: ["Array"],
    prompt: "Given an array nums of length n, return ans of length 2n where ans[i] == nums[i] and ans[i + n] == nums[i] for 0 <= i < n.",
    examples: [{ input: "nums = [1,2,3]", output: "[1,2,3,1,2,3]" }],
    constraints: ["1 <= nums.length <= 1000", "1 <= nums[i] <= 1000"],
    target: "O(n) time and O(n) output space.",
    hints: ["Allocate an output of length 2n.", "Fill ans[i] and ans[i + n] in the same loop.", "Or just return nums + nums in languages that support list concatenation."],
    caseLabel: "nums =",
    sampleCase: "[1,2,3]",
  },
  "baseball-game": {
    title: "Baseball Game",
    difficulty: "Easy",
    topics: ["Array", "Stack"],
    prompt: "Replay a list of operations on a scoreboard. Each token is an integer, '+', 'D', or 'C' and modifies a stack of recent scores. Return the total sum at the end.",
    examples: [{ input: 'ops = ["5","2","C","D","+"]', output: "30" }],
    constraints: ["1 <= ops.length <= 1000", "Each op is a valid token."],
    target: "One pass with a stack: O(n) time, O(n) space.",
    hints: ["A stack of past scores is exactly what the rules describe.", "'+' uses the last two scores; 'D' uses just the last one; 'C' pops.", "After processing all ops, sum what remains on the stack."],
    caseLabel: "ops =",
    sampleCase: '["5","2","C","D","+"]',
  },
  "valid-parentheses": {
    title: "Valid Parentheses",
    difficulty: "Easy",
    topics: ["String", "Stack"],
    prompt: "Given a string s of brackets '()[]{}', return true if every opening bracket is closed by the same type of bracket in the correct order.",
    examples: [{ input: 's = "([{}])"', output: "true" }],
    constraints: ["1 <= s.length <= 10^4", "s consists of bracket characters only."],
    target: "Single pass with a stack: O(n) time, O(n) space.",
    hints: ["Push every opening bracket onto a stack.", "On a closing bracket, the stack top must be its matching opener.", "The string is valid only if the stack ends empty."],
    caseLabel: "s =",
    sampleCase: '"([{}])"',
  },
  "min-stack": {
    title: "Min Stack",
    difficulty: "Medium",
    topics: ["Stack", "Design"],
    prompt: "Design a stack that supports push, pop, top, and getMin all in O(1) time.",
    examples: [{ input: "push(-2); push(0); push(-3); getMin()", output: "-3" }],
    constraints: ["At most 3 * 10^4 calls total.", "Pop, top, and getMin only run on non-empty stacks."],
    target: "All operations O(1).",
    hints: ["Use a second stack that always holds the current minimum.", "On push, also push min(value, currentMin) onto the second stack.", "On pop, pop both stacks together."],
    caseLabel: "ops =",
    sampleCase: '["push","push","push","getMin"], [[-2],[0],[-3],[]]',
  },
  "reverse-linked-list": {
    title: "Reverse Linked List",
    difficulty: "Easy",
    topics: ["Linked List", "Recursion"],
    prompt: "Given the head of a singly linked list, reverse the list and return the new head.",
    examples: [{ input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" }],
    constraints: ["0 <= number of nodes <= 5000"],
    target: "O(n) time and O(1) extra space iteratively.",
    hints: ["Walk the list with three pointers: prev, curr, next.", "On each step, point curr.next at prev, then advance.", "Recursion also works but uses O(n) call stack."],
    caseLabel: "head =",
    sampleCase: "[1,2,3,4,5]",
  },
  "merge-two-sorted-lists": {
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    topics: ["Linked List", "Recursion"],
    prompt: "Merge two sorted linked lists into one sorted list by splicing existing nodes together.",
    examples: [{ input: "list1 = [1,2,4], list2 = [1,3,5]", output: "[1,1,2,3,4,5]" }],
    constraints: ["Total nodes <= 100", "Lists are sorted in non-decreasing order."],
    target: "O(n + m) time, O(1) extra space using a dummy head.",
    hints: ["Use a dummy head to simplify the first append.", "Walk both lists with a tail pointer, attaching the smaller node.", "When one list runs out, attach whatever remains in the other."],
    caseLabel: "list1, list2 =",
    sampleCase: "[1,2,4], [1,3,5]",
  },
  "design-linked-list": {
    title: "Design Linked List",
    difficulty: "Medium",
    topics: ["Linked List", "Design"],
    prompt: "Design and implement a linked list class supporting get(i), addAtHead, addAtTail, addAtIndex, deleteAtIndex.",
    examples: [{ input: "addAtHead(1); addAtTail(3); addAtIndex(1,2); get(1)", output: "2" }],
    constraints: ["At most 2000 calls.", "0 <= index <= length"],
    target: "Each op should be O(n) at worst and O(1) at the head.",
    hints: ["A doubly linked list with sentinel head/tail simplifies edge cases.", "Walk from whichever end is closer to index.", "Always update both .prev and .next when inserting or deleting."],
    caseLabel: "ops =",
    sampleCase: '["addAtHead","addAtTail","addAtIndex","get"], [[1],[3],[1,2],[1]]',
  },
  "design-browser-history": {
    title: "Design Browser History",
    difficulty: "Medium",
    topics: ["Stack", "Doubly Linked List", "Design"],
    prompt: "Design a browser history supporting visit(url), back(steps), and forward(steps), where visiting a new URL clears the forward history.",
    examples: [{ input: 'visit("a"); visit("b"); back(1); forward(1)', output: '"b"' }],
    constraints: ["At most 5000 total calls.", "1 <= steps <= 100"],
    target: "Each op O(1) (linked list) or O(steps) (array with pointer).",
    hints: ["Keep a cursor that points at the current page.", "back/forward just move the cursor; clamp at the ends.", "visit truncates any forward entries before appending the new page."],
    caseLabel: "ops =",
    sampleCase: '["visit","visit","back","forward"], [["a"],["b"],[1],[1]]',
  },
  "number-of-students-unable-to-eat-lunch": {
    title: "Number Of Students Unable To Eat Lunch",
    difficulty: "Easy",
    topics: ["Array", "Queue", "Counting"],
    prompt: "Given students (queue of preferences) and sandwiches (stack), simulate the lunch line and return how many students never get their preferred sandwich.",
    examples: [{ input: "students = [1,1,0,0], sandwiches = [0,1,0,1]", output: "0" }],
    constraints: ["1 <= length <= 100", "Each value is 0 or 1."],
    target: "O(n) using counts of 0s and 1s among the remaining students.",
    hints: ["Simulation works but a counting approach is cleaner.", "Count how many students want 0 vs 1.", "For each sandwich on the stack, decrement the matching count; stop when no students want the current top."],
    caseLabel: "students, sandwiches =",
    sampleCase: "[1,1,0,0], [0,1,0,1]",
  },
  "implement-stack-using-queues": {
    title: "Implement Stack Using Queues",
    difficulty: "Easy",
    topics: ["Stack", "Queue", "Design"],
    prompt: "Implement a LIFO stack using only queue operations (push, peek, pop, empty).",
    examples: [{ input: "push(1); push(2); top(); pop()", output: "2, 2" }],
    constraints: ["At most 100 calls."],
    target: "Push or pop runs in O(n); the other op is O(1).",
    hints: ["One queue is enough: after pushing the new element, rotate the queue by size-1.", "That puts the latest element at the front so peek/pop are O(1).", "Two-queue variants also work but are bulkier."],
    caseLabel: "ops =",
    sampleCase: '["push","push","top","pop"], [[1],[2],[],[]]',
  },
  "fibonacci-number": {
    title: "Fibonacci Number",
    difficulty: "Easy",
    topics: ["Math", "Recursion", "Dynamic Programming"],
    prompt: "Return the n-th Fibonacci number where F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).",
    examples: [{ input: "n = 5", output: "5" }],
    constraints: ["0 <= n <= 30"],
    target: "O(n) time and O(1) space iteratively.",
    hints: ["Plain recursion is exponential; cache results or iterate.", "Only the previous two values matter.", "Track two variables and slide them forward in a loop."],
    caseLabel: "n =",
    sampleCase: "5",
  },
  "climbing-stairs": {
    title: "Climbing Stairs",
    difficulty: "Easy",
    topics: ["Math", "Dynamic Programming"],
    prompt: "You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach the top of an n-step staircase.",
    examples: [{ input: "n = 3", output: "3" }],
    constraints: ["1 <= n <= 45"],
    target: "O(n) time and O(1) space.",
    hints: ["Ways(n) = Ways(n-1) + Ways(n-2) — it is just Fibonacci shifted.", "Base cases: Ways(1) = 1, Ways(2) = 2.", "Roll two variables forward instead of allocating an array."],
    caseLabel: "n =",
    sampleCase: "3",
  },
  "sort-an-array": {
    title: "Sort An Array",
    difficulty: "Medium",
    topics: ["Array", "Divide and Conquer", "Sorting"],
    prompt: "Sort an integer array in ascending order without using the language's built-in sort.",
    examples: [{ input: "nums = [5,2,3,1]", output: "[1,2,3,5]" }],
    constraints: ["1 <= nums.length <= 5 * 10^4", "-5 * 10^4 <= nums[i] <= 5 * 10^4"],
    target: "O(n log n) time. Stable sort with O(n) space is fine.",
    hints: ["Merge sort is a safe default: predictable O(n log n) and easy to reason about.", "Quick sort works but needs a randomized pivot to dodge worst case.", "Bucket sort is possible because the value range is small (~10^5)."],
    caseLabel: "nums =",
    sampleCase: "[5,2,3,1]",
  },
  "merge-k-sorted-lists": {
    title: "Merge K Sorted Lists",
    difficulty: "Hard",
    topics: ["Linked List", "Heap", "Divide and Conquer"],
    prompt: "Merge k sorted linked lists into one sorted list and return its head.",
    examples: [{ input: "lists = [[1,4,5],[1,3,4],[2,6]]", output: "[1,1,2,3,4,4,5,6]" }],
    constraints: ["k == lists.length", "Total nodes <= 10^4"],
    target: "O(n log k) time, where n is the total number of nodes.",
    hints: ["A min-heap of the current head of each list gives O(n log k).", "Alternatively, pair-merge lists in a divide-and-conquer style.", "Avoid the O(n*k) approach of merging one list at a time."],
    caseLabel: "lists =",
    sampleCase: "[[1,4,5],[1,3,4],[2,6]]",
  },
  "kth-largest-element-in-an-array": {
    title: "Kth Largest Element In An Array",
    difficulty: "Medium",
    topics: ["Array", "Heap", "Quickselect"],
    prompt: "Return the k-th largest element in an unsorted array, treating duplicates as separate values.",
    examples: [{ input: "nums = [3,2,1,5,6,4], k = 2", output: "5" }],
    constraints: ["1 <= k <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    target: "O(n log k) with a heap, or O(n) average with quickselect.",
    hints: ["A min-heap of size k keeps the k largest seen so far.", "Quickselect picks a pivot and recurses on the side that contains the k-th index.", "Sorting is the simplest baseline but uses O(n log n)."],
    caseLabel: "nums, k =",
    sampleCase: "[3,2,1,5,6,4], 2",
  },
  "sort-colors": {
    title: "Sort Colors",
    difficulty: "Medium",
    topics: ["Array", "Two Pointers", "Sorting"],
    prompt: "Sort an array of 0s, 1s, and 2s in place so the colors are grouped in order, using only one pass and constant extra space.",
    examples: [{ input: "nums = [2,0,2,1,1,0]", output: "[0,0,1,1,2,2]" }],
    constraints: ["1 <= nums.length <= 300", "nums[i] is 0, 1, or 2."],
    target: "O(n) time, O(1) space (Dutch National Flag).",
    hints: ["Bucket sort by counting 0s, 1s, 2s and overwriting is the easy two-pass solution.", "For one pass, keep three pointers: low, mid, high.", "Swap 0s to the low end and 2s to the high end; advance mid past 1s."],
    caseLabel: "nums =",
    sampleCase: "[2,0,2,1,1,0]",
  },
  "binary-search": {
    title: "Binary Search",
    difficulty: "Easy",
    topics: ["Array", "Binary Search"],
    prompt: "Given a sorted array nums and a target, return the index of the target or -1 if it is not present.",
    examples: [{ input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" }],
    constraints: ["1 <= nums.length <= 10^4", "nums is sorted ascending with unique values."],
    target: "O(log n) time, O(1) space.",
    hints: ["Maintain a closed range [lo, hi] of possible indices.", "Compute mid as lo + (hi - lo) / 2 to avoid overflow.", "Each iteration must shrink the range or you will loop forever."],
    caseLabel: "nums, target =",
    sampleCase: "[-1,0,3,5,9,12], 9",
  },
  "search-a-2d-matrix": {
    title: "Search A 2D Matrix",
    difficulty: "Medium",
    topics: ["Array", "Binary Search", "Matrix"],
    prompt: "Given an m x n matrix where each row is sorted and the first value of each row is greater than the last value of the previous row, determine if target exists.",
    examples: [{ input: "matrix = [[1,3,5],[7,10,11]], target = 10", output: "true" }],
    constraints: ["1 <= m, n <= 100", "-10^4 <= matrix[i][j], target <= 10^4"],
    target: "O(log(m * n)) time by treating the matrix as a flat sorted array.",
    hints: ["Index k in the flat array maps to (k / n, k % n).", "Binary search on the flat range [0, m*n).", "Alternatively, search the first column for the right row, then the row itself."],
    caseLabel: "matrix, target =",
    sampleCase: "[[1,3,5],[7,10,11]], 10",
  },
  "search-in-a-binary-search-tree": {
    title: "Search In A Binary Search Tree",
    difficulty: "Easy",
    topics: ["Tree", "BST", "Recursion"],
    prompt: "Given the root of a BST and a value, return the subtree rooted at the matching node, or null if not found.",
    examples: [{ input: "root = [4,2,7,1,3], val = 2", output: "[2,1,3]" }],
    constraints: ["1 <= number of nodes <= 5000", "0 <= node.val, val <= 10^7"],
    target: "O(h) time where h is height (O(log n) balanced).",
    hints: ["Compare val to root.val and descend only into the matching side.", "If val < root.val, recurse left; otherwise recurse right.", "Iteration also works and uses O(1) space."],
    caseLabel: "root, val =",
    sampleCase: "[4,2,7,1,3], 2",
  },
  "lowest-common-ancestor-of-a-binary-search-tree": {
    title: "Lowest Common Ancestor Of A Binary Search Tree",
    difficulty: "Medium",
    topics: ["Tree", "BST", "Recursion"],
    prompt: "Given a BST and two of its nodes p and q, return their lowest common ancestor.",
    examples: [{ input: "root = [6,2,8,0,4,7,9], p = 2, q = 8", output: "6" }],
    constraints: ["All node values are unique.", "p and q exist in the tree."],
    target: "O(h) time, O(1) iterative space.",
    hints: ["Use the BST ordering: if both p and q are less than node, go left.", "If both are greater, go right.", "The first node that splits p and q (or equals one of them) is the LCA."],
    caseLabel: "root, p, q =",
    sampleCase: "[6,2,8,0,4,7,9], 2, 8",
  },
  "insert-into-a-binary-search-tree": {
    title: "Insert Into A Binary Search Tree",
    difficulty: "Medium",
    topics: ["Tree", "BST"],
    prompt: "Insert a new value into a BST and return the root. Any valid BST result is accepted.",
    examples: [{ input: "root = [4,2,7,1,3], val = 5", output: "[4,2,7,1,3,5]" }],
    constraints: ["-10^8 <= val <= 10^8", "val does not already exist in the tree."],
    target: "O(h) time, O(h) recursion stack.",
    hints: ["Walk down using BST comparisons until you find an empty slot.", "Return the (possibly new) subtree root from each recursive call.", "If root is null, return a fresh node — that is the new leaf."],
    caseLabel: "root, val =",
    sampleCase: "[4,2,7,1,3], 5",
  },
  "delete-node-in-a-bst": {
    title: "Delete Node In A BST",
    difficulty: "Medium",
    topics: ["Tree", "BST"],
    prompt: "Delete the node with the given key in a BST and return the (possibly new) root.",
    examples: [{ input: "root = [5,3,6,2,4,_,7], key = 3", output: "[5,4,6,2,_,_,7]" }],
    constraints: ["-10^5 <= key <= 10^5", "All node values are unique."],
    target: "O(h) time.",
    hints: ["Recurse left or right until you find the target.", "If the node has zero or one child, splice in the child.", "If it has two children, replace it with its inorder successor (leftmost of right subtree), then delete that successor."],
    caseLabel: "root, key =",
    sampleCase: "[5,3,6,2,4,null,7], 3",
  },
  "binary-tree-inorder-traversal": {
    title: "Binary Tree Inorder Traversal",
    difficulty: "Easy",
    topics: ["Tree", "DFS", "Stack"],
    prompt: "Return the inorder traversal of a binary tree's node values.",
    examples: [{ input: "root = [1,null,2,3]", output: "[1,3,2]" }],
    constraints: ["0 <= number of nodes <= 100"],
    target: "O(n) time, O(h) space.",
    hints: ["Recursive: visit left, append root, visit right.", "Iterative: push all left descendants onto a stack, then pop, visit, and go right.", "For a BST this produces values in sorted order."],
    caseLabel: "root =",
    sampleCase: "[1,null,2,3]",
  },
  "kth-smallest-element-in-a-bst": {
    title: "Kth Smallest Element In A BST",
    difficulty: "Medium",
    topics: ["Tree", "BST", "DFS"],
    prompt: "Given the root of a BST, return the k-th smallest value (1-indexed).",
    examples: [{ input: "root = [3,1,4,null,2], k = 1", output: "1" }],
    constraints: ["1 <= k <= number of nodes <= 10^4"],
    target: "O(h + k) time, O(h) space.",
    hints: ["Inorder traversal of a BST yields values in sorted order.", "Stop as soon as you have visited k nodes.", "An iterative stack-based inorder makes early stopping clean."],
    caseLabel: "root, k =",
    sampleCase: "[3,1,4,null,2], 1",
  },
  "construct-binary-tree-from-preorder-and-inorder-traversal": {
    title: "Construct Binary Tree From Preorder And Inorder Traversal",
    difficulty: "Medium",
    topics: ["Tree", "Array", "Hash Table", "Divide and Conquer"],
    prompt: "Given preorder and inorder traversals of a tree with unique values, reconstruct and return the tree.",
    examples: [{ input: "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]", output: "[3,9,20,null,null,15,7]" }],
    constraints: ["1 <= length <= 3000", "All values are unique."],
    target: "O(n) using an index map on the inorder array.",
    hints: ["The first preorder value is always the current subtree's root.", "Its index in inorder splits the inorder array into left and right subtrees.", "Build an index map of value -> inorder index to find that split in O(1)."],
    caseLabel: "preorder, inorder =",
    sampleCase: "[3,9,20,15,7], [9,3,15,20,7]",
  },
  "binary-tree-level-order-traversal": {
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    topics: ["Tree", "BFS"],
    prompt: "Return the level order traversal of a binary tree as a list of lists, one per level.",
    examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" }],
    constraints: ["0 <= number of nodes <= 2000"],
    target: "O(n) time, O(w) space where w is the maximum width.",
    hints: ["Use a queue seeded with the root.", "Snapshot the queue size at the start of each iteration — that is the current level.", "Process exactly that many nodes before moving on."],
    caseLabel: "root =",
    sampleCase: "[3,9,20,null,null,15,7]",
  },
  "binary-tree-right-side-view": {
    title: "Binary Tree Right Side View",
    difficulty: "Medium",
    topics: ["Tree", "BFS", "DFS"],
    prompt: "Return the values of the nodes visible from the right side of the tree, ordered top to bottom.",
    examples: [{ input: "root = [1,2,3,null,5,null,4]", output: "[1,3,4]" }],
    constraints: ["0 <= number of nodes <= 100"],
    target: "O(n) time, O(h) space.",
    hints: ["Level-order BFS: take the last node of every level.", "DFS variant: visit right before left and record the first node seen at each depth.", "Track depth to know when you have entered a new level."],
    caseLabel: "root =",
    sampleCase: "[1,2,3,null,5,null,4]",
  },
  "path-sum": {
    title: "Path Sum",
    difficulty: "Easy",
    topics: ["Tree", "DFS", "Recursion"],
    prompt: "Given a binary tree and a target sum, return true if any root-to-leaf path sums to the target.",
    examples: [{ input: "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22", output: "true" }],
    constraints: ["0 <= number of nodes <= 5000"],
    target: "O(n) time, O(h) space.",
    hints: ["Subtract the current node's value from the remaining target and recurse.", "Base case: a leaf node with remaining target equal to its value.", "Return true if either left or right subtree returns true."],
    caseLabel: "root, targetSum =",
    sampleCase: "[5,4,8,11,null,13,4,7,2,null,null,null,1], 22",
  },
  "subsets": {
    title: "Subsets",
    difficulty: "Medium",
    topics: ["Array", "Backtracking", "Bit Manipulation"],
    prompt: "Given an array of unique integers nums, return all possible subsets (the power set) in any order.",
    examples: [{ input: "nums = [1,2,3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]" }],
    constraints: ["1 <= nums.length <= 10", "All elements unique."],
    target: "O(n * 2^n) time and output size.",
    hints: ["At each index, choose to include nums[i] or skip it.", "Backtrack: push, recurse, pop.", "Iterative bitmask variant: each integer 0..2^n - 1 represents a subset."],
    caseLabel: "nums =",
    sampleCase: "[1,2,3]",
  },
  "combination-sum": {
    title: "Combination Sum",
    difficulty: "Medium",
    topics: ["Array", "Backtracking"],
    prompt: "Given distinct positive candidates and a target, return all unique combinations whose values sum to target. The same number may be chosen unlimited times.",
    examples: [{ input: "candidates = [2,3,6,7], target = 7", output: "[[2,2,3],[7]]" }],
    constraints: ["1 <= candidates.length <= 30", "1 <= target <= 500"],
    target: "Backtracking with pruning.",
    hints: ["Recurse with (start index, current path, remaining target).", "Stay on the same index so the candidate can be reused; advance to avoid permutations.", "Prune when remaining target goes negative."],
    caseLabel: "candidates, target =",
    sampleCase: "[2,3,6,7], 7",
  },
  "kth-largest-element-in-a-stream": {
    title: "Kth Largest Element In A Stream",
    difficulty: "Easy",
    topics: ["Heap", "Design", "Stream"],
    prompt: "Design a class that returns the k-th largest element after each add(val) call.",
    examples: [{ input: "k = 3, nums = [4,5,8,2]; add(3); add(5)", output: "4, 5" }],
    constraints: ["1 <= k <= 10^4", "At most 10^4 add calls."],
    target: "Each add in O(log k).",
    hints: ["Maintain a min-heap of size k of the largest values seen.", "On add: push, then pop while size > k.", "The heap top is always the k-th largest."],
    caseLabel: "k, nums =",
    sampleCase: "3, [4,5,8,2]",
  },
  "last-stone-weight": {
    title: "Last Stone Weight",
    difficulty: "Easy",
    topics: ["Array", "Heap", "Simulation"],
    prompt: "Repeatedly smash the two heaviest stones; if they differ, the difference re-enters the pile. Return the weight of the last stone (0 if none).",
    examples: [{ input: "stones = [2,7,4,1,8,1]", output: "1" }],
    constraints: ["1 <= stones.length <= 30", "1 <= stones[i] <= 1000"],
    target: "O(n log n) using a max-heap.",
    hints: ["A max-heap lets you grab the two biggest stones in O(log n).", "Languages with only min-heaps can negate values to simulate a max-heap.", "Loop until 0 or 1 stones remain."],
    caseLabel: "stones =",
    sampleCase: "[2,7,4,1,8,1]",
  },
  "k-closest-points-to-origin": {
    title: "K Closest Points To Origin",
    difficulty: "Medium",
    topics: ["Array", "Heap", "Quickselect"],
    prompt: "Given an array of points, return the k closest to the origin by Euclidean distance.",
    examples: [{ input: "points = [[1,3],[-2,2]], k = 1", output: "[[-2,2]]" }],
    constraints: ["1 <= k <= points.length <= 10^4"],
    target: "O(n log k) with a heap, or O(n) average with quickselect.",
    hints: ["Compare by squared distance (x*x + y*y) to avoid sqrt.", "A max-heap of size k keeps the k closest seen so far.", "Quickselect partitions on the (k-1)-th smallest squared distance."],
    caseLabel: "points, k =",
    sampleCase: "[[1,3],[-2,2]], 1",
  },
  "lru-cache": {
    title: "LRU Cache",
    difficulty: "Medium",
    topics: ["Hash Table", "Doubly Linked List", "Design"],
    prompt: "Design a cache with get and put that evicts the least recently used key when capacity is exceeded. Both ops must run in O(1).",
    examples: [{ input: "LRUCache(2); put(1,1); put(2,2); get(1); put(3,3); get(2)", output: "1, -1" }],
    constraints: ["1 <= capacity <= 3000", "At most 2 * 10^5 calls."],
    target: "All operations O(1).",
    hints: ["Combine a hash map (key -> node) with a doubly linked list ordered by recency.", "get: move the node to the front (most recently used).", "put: insert or update; evict the tail if size exceeds capacity."],
    caseLabel: "ops =",
    sampleCase: '["put","put","get","put","get"], [[1,1],[2,2],[1],[3,3],[2]]',
  },
  "design-hashset": {
    title: "Design HashSet",
    difficulty: "Easy",
    topics: ["Hash Table", "Design"],
    prompt: "Implement a HashSet supporting add(key), remove(key), contains(key) without using built-in hash sets.",
    examples: [{ input: "add(1); add(2); contains(1); remove(1); contains(1)", output: "true, false" }],
    constraints: ["0 <= key <= 10^6", "At most 10^4 calls."],
    target: "Average O(1) per operation.",
    hints: ["Allocate an array of buckets sized to a prime or power of two.", "Hash the key (key % capacity) to find its bucket.", "Use separate chaining: each bucket is a small list."],
    caseLabel: "ops =",
    sampleCase: '["add","add","contains","remove","contains"], [[1],[2],[1],[1],[1]]',
  },
  "design-hashmap": {
    title: "Design HashMap",
    difficulty: "Easy",
    topics: ["Hash Table", "Design"],
    prompt: "Implement a HashMap supporting put(key, value), get(key), remove(key) without using built-in hash maps.",
    examples: [{ input: "put(1,10); get(1); remove(1); get(1)", output: "10, -1" }],
    constraints: ["0 <= key, value <= 10^6", "At most 10^4 calls."],
    target: "Average O(1) per operation.",
    hints: ["Same skeleton as HashSet but each bucket entry is a (key, value) pair.", "On put, update the value if the key already exists.", "On get, scan the bucket's chain for the matching key."],
    caseLabel: "ops =",
    sampleCase: '["put","get","remove","get"], [[1,10],[1],[1],[1]]',
  },
  "number-of-islands": {
    title: "Number Of Islands",
    difficulty: "Medium",
    topics: ["Grid", "DFS", "BFS", "Union Find"],
    prompt: "Given an m x n grid of '1' (land) and '0' (water), return the number of islands (groups of 4-directionally connected land).",
    examples: [{ input: 'grid = [["1","1","0"],["0","1","0"],["0","0","1"]]', output: "2" }],
    constraints: ["1 <= m, n <= 300", "grid[i][j] is '0' or '1'."],
    target: "O(m * n) time.",
    hints: ["Scan every cell; when you hit unvisited land, increment the island count.", "Flood that island with DFS or BFS, marking visited cells.", "You can mutate the grid in place ('1' -> '0') to skip the visited set."],
    caseLabel: "grid =",
    sampleCase: '[["1","1","0"],["0","1","0"],["0","0","1"]]',
  },
  "max-area-of-island": {
    title: "Max Area Of Island",
    difficulty: "Medium",
    topics: ["Grid", "DFS", "BFS"],
    prompt: "Given a binary grid, return the largest area of any island, where area is the number of connected 1-cells.",
    examples: [{ input: "grid = [[0,1,1],[1,1,0],[0,0,1]]", output: "4" }],
    constraints: ["1 <= m, n <= 50"],
    target: "O(m * n) time.",
    hints: ["For each unvisited land cell, run DFS that returns the area of that island.", "Inside DFS, return 1 plus the sum of the four neighbor calls.", "Track the running max across all DFS calls."],
    caseLabel: "grid =",
    sampleCase: "[[0,1,1],[1,1,0],[0,0,1]]",
  },
  "shortest-path-in-binary-matrix": {
    title: "Shortest Path In Binary Matrix",
    difficulty: "Medium",
    topics: ["Grid", "BFS"],
    prompt: "In a 0/1 grid, return the length of the shortest 8-directional path from top-left to bottom-right through 0-cells. Return -1 if no path exists.",
    examples: [{ input: "grid = [[0,1],[1,0]]", output: "2" }],
    constraints: ["1 <= n <= 100"],
    target: "O(n^2) time with BFS.",
    hints: ["BFS from (0, 0) treating each 0-cell as a node.", "Use an 8-element direction array for diagonal moves.", "Mark visited at enqueue time; return the level when you dequeue (n-1, n-1)."],
    caseLabel: "grid =",
    sampleCase: "[[0,1],[1,0]]",
  },
  "rotting-oranges": {
    title: "Rotting Oranges",
    difficulty: "Medium",
    topics: ["Grid", "BFS"],
    prompt: "Each minute, every rotten orange (cell = 2) rots its 4-directional fresh neighbors (cell = 1). Return the minutes until no fresh oranges remain, or -1 if impossible.",
    examples: [{ input: "grid = [[2,1,1],[1,1,0],[0,1,1]]", output: "4" }],
    constraints: ["1 <= m, n <= 10"],
    target: "Multi-source BFS in O(m * n).",
    hints: ["Seed the queue with every initially rotten orange.", "Each BFS layer represents one minute.", "After BFS, if any fresh oranges remain return -1; otherwise return the layer count."],
    caseLabel: "grid =",
    sampleCase: "[[2,1,1],[1,1,0],[0,1,1]]",
  },
  "clone-graph": {
    title: "Clone Graph",
    difficulty: "Medium",
    topics: ["Graph", "DFS", "BFS", "Hash Map"],
    prompt: "Given a reference to a node in a connected undirected graph, return a deep copy of the entire graph.",
    examples: [{ input: "adjList = [[2,4],[1,3],[2,4],[1,3]]", output: "[[2,4],[1,3],[2,4],[1,3]]" }],
    constraints: ["0 <= number of nodes <= 100", "No self loops or repeated edges."],
    target: "O(V + E) time.",
    hints: ["Keep a hash map from original node to its copy.", "DFS or BFS the graph; create the clone the first time you see a node.", "For each neighbor, recurse to get its clone and add it to the new node's neighbor list."],
    caseLabel: "adjList =",
    sampleCase: "[[2,4],[1,3],[2,4],[1,3]]",
  },
  "course-schedule": {
    title: "Course Schedule",
    difficulty: "Medium",
    topics: ["Graph", "Topological Sort", "DFS"],
    prompt: "Given numCourses and prerequisite pairs [a, b] meaning b must come before a, return true if you can finish all courses.",
    examples: [{ input: "numCourses = 2, prerequisites = [[1,0]]", output: "true" }],
    constraints: ["1 <= numCourses <= 2000", "0 <= prerequisites.length <= 5000"],
    target: "O(V + E) using cycle detection.",
    hints: ["Build an adjacency list from the prerequisite pairs.", "DFS while tracking node colors (unseen, visiting, done).", "If you revisit a 'visiting' node you have a cycle, so return false."],
    caseLabel: "numCourses, prerequisites =",
    sampleCase: "2, [[1,0]]",
  },
  "house-robber": {
    title: "House Robber",
    difficulty: "Medium",
    topics: ["Array", "Dynamic Programming"],
    prompt: "You cannot rob two adjacent houses. Given non-negative house values, return the maximum amount you can rob.",
    examples: [{ input: "nums = [2,7,9,3,1]", output: "12" }],
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 400"],
    target: "O(n) time, O(1) space.",
    hints: ["For each house: max of (skip and take dp[i-1]) or (take nums[i] + dp[i-2]).", "Only the previous two dp values matter.", "Roll two variables forward to drop the array."],
    caseLabel: "nums =",
    sampleCase: "[2,7,9,3,1]",
  },
  "unique-paths": {
    title: "Unique Paths",
    difficulty: "Medium",
    topics: ["Math", "Dynamic Programming", "Combinatorics"],
    prompt: "From the top-left of an m x n grid, return the number of unique paths to the bottom-right when you can only move right or down.",
    examples: [{ input: "m = 3, n = 7", output: "28" }],
    constraints: ["1 <= m, n <= 100"],
    target: "O(m * n) DP, or O(min(m, n)) using combinatorics.",
    hints: ["dp[i][j] = dp[i-1][j] + dp[i][j-1].", "First row and first column are all 1.", "Closed form: C(m + n - 2, m - 1)."],
    caseLabel: "m, n =",
    sampleCase: "3, 7",
  },
  "unique-paths-ii": {
    title: "Unique Paths II",
    difficulty: "Medium",
    topics: ["Array", "Dynamic Programming"],
    prompt: "Same grid as Unique Paths, but some cells are blocked (1). Return the number of paths around the obstacles.",
    examples: [{ input: "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]", output: "2" }],
    constraints: ["1 <= m, n <= 100", "obstacleGrid[i][j] is 0 or 1."],
    target: "O(m * n) DP, optionally O(n) space.",
    hints: ["Same recurrence as Unique Paths, but treat obstacle cells as 0 paths.", "Watch out for the first row and column: an obstacle blocks everything after it.", "You can compute in place on the obstacle grid to save space."],
    caseLabel: "obstacleGrid =",
    sampleCase: "[[0,0,0],[0,1,0],[0,0,0]]",
  },
  "longest-common-subsequence": {
    title: "Longest Common Subsequence",
    difficulty: "Medium",
    topics: ["String", "Dynamic Programming"],
    prompt: "Given two strings text1 and text2, return the length of their longest common subsequence (not substring).",
    examples: [{ input: 'text1 = "abcde", text2 = "ace"', output: "3" }],
    constraints: ["1 <= text1.length, text2.length <= 1000"],
    target: "O(m * n) DP.",
    hints: ["dp[i][j] is the LCS of text1[:i] and text2[:j].", "If the current characters match, dp[i][j] = dp[i-1][j-1] + 1.", "Otherwise dp[i][j] = max(dp[i-1][j], dp[i][j-1])."],
    caseLabel: "text1, text2 =",
    sampleCase: '"abcde", "ace"',
  },
  "number-of-1-bits": {
    title: "Number Of 1 Bits",
    difficulty: "Easy",
    topics: ["Bit Manipulation"],
    prompt: "Return the number of set bits (popcount) in the binary representation of an unsigned integer.",
    examples: [{ input: "n = 11", output: "3" }],
    constraints: ["0 <= n <= 2^32 - 1"],
    target: "O(set bits) using Brian Kernighan's trick.",
    hints: ["The loop n & (n - 1) clears the lowest set bit each iteration.", "Count iterations until n becomes 0.", "A naive 32-iteration shift-and-mask loop also works."],
    caseLabel: "n =",
    sampleCase: "11",
  },
  "counting-bits": {
    title: "Counting Bits",
    difficulty: "Easy",
    topics: ["Dynamic Programming", "Bit Manipulation"],
    prompt: "Return an array ans of length n + 1 where ans[i] is the number of set bits in i.",
    examples: [{ input: "n = 5", output: "[0,1,1,2,1,2]" }],
    constraints: ["0 <= n <= 10^5"],
    target: "O(n) using DP on bits.",
    hints: ["Calling popcount per index gives O(n log n); DP can do O(n).", "Recurrence: ans[i] = ans[i >> 1] + (i & 1).", "Alternative: ans[i] = ans[i & (i - 1)] + 1."],
    caseLabel: "n =",
    sampleCase: "5",
  },
  "reverse-bits": {
    title: "Reverse Bits",
    difficulty: "Easy",
    topics: ["Bit Manipulation"],
    prompt: "Reverse the bits of a given 32-bit unsigned integer and return the result.",
    examples: [{ input: "n = 0b00000010100101000001111010011100", output: "0b00111001011110000010100101000000" }],
    constraints: ["Input is a 32-bit integer."],
    target: "O(32) time, O(1) space.",
    hints: ["Loop 32 times: shift the result left by 1 and OR in the lowest bit of n.", "After OR-ing the bit, shift n right by 1.", "Java users: use >>> (unsigned shift) so the sign bit does not leak in."],
    caseLabel: "n =",
    sampleCase: "43261596",
  },
};

const STARTER_SIGNATURES = {
  python: {
    "contains-duplicate": "    def hasDuplicate(self, nums: list[int]) -> bool:\n        raise NotImplementedError\n\n    def containsDuplicate(self, nums: list[int]) -> bool:\n        return self.hasDuplicate(nums)\n",
    "valid-anagram": "    def isAnagram(self, s: str, t: str) -> bool:\n        raise NotImplementedError\n",
    "two-sum": "    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        raise NotImplementedError\n",
    "group-anagrams": "    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:\n        raise NotImplementedError\n",
    "top-k-frequent-elements": "    def topKFrequent(self, nums: list[int], k: int) -> list[int]:\n        raise NotImplementedError\n",
    "encode-and-decode-strings": "    def encode(self, strs: list[str]) -> str:\n        raise NotImplementedError\n\n    def decode(self, s: str) -> list[str]:\n        raise NotImplementedError\n",
    "product-of-array-except-self": "    def productExceptSelf(self, nums: list[int]) -> list[int]:\n        raise NotImplementedError\n",
    "valid-sudoku": "    def isValidSudoku(self, board: list[list[str]]) -> bool:\n        raise NotImplementedError\n",
    "longest-consecutive-sequence": "    def longestConsecutive(self, nums: list[int]) -> int:\n        raise NotImplementedError\n",
  },
  java: {
    "contains-duplicate": "    public boolean hasDuplicate(int[] nums) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n\n    public boolean containsDuplicate(int[] nums) {\n        return hasDuplicate(nums);\n    }\n",
    "valid-anagram": "    public boolean isAnagram(String s, String t) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n",
    "two-sum": "    public int[] twoSum(int[] nums, int target) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n",
    "group-anagrams": "    public List<List<String>> groupAnagrams(String[] strs) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n",
    "top-k-frequent-elements": "    public int[] topKFrequent(int[] nums, int k) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n",
    "encode-and-decode-strings": "    public String encode(List<String> strs) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n\n    public List<String> decode(String str) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n",
    "product-of-array-except-self": "    public int[] productExceptSelf(int[] nums) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n",
    "valid-sudoku": "    public boolean isValidSudoku(char[][] board) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n",
    "longest-consecutive-sequence": "    public int longestConsecutive(int[] nums) {\n        throw new UnsupportedOperationException(\"Not implemented\");\n    }\n",
  },
};

const STARTER_TEMPLATES = { python: {}, java: {} };
const NEETCODE_FRONTEND_SPECS = window.NEETCODE_150_SPECS || {};
Object.assign(PROBLEM_DETAILS, NEETCODE_FRONTEND_SPECS.details || {});
Object.assign(STARTER_TEMPLATES.python, NEETCODE_FRONTEND_SPECS.starterTemplates?.python || {});
Object.assign(STARTER_TEMPLATES.java, NEETCODE_FRONTEND_SPECS.starterTemplates?.java || {});

const els = {
  appShell: document.getElementById("appShell"),
  lessonList: document.getElementById("lessonList"),
  lessonSearch: document.getElementById("lessonSearch"),
  moduleFilter: document.getElementById("moduleFilter"),
  courseView: document.getElementById("courseView"),
  catalogView: document.getElementById("catalogView"),
  catalogGrid: document.getElementById("catalogGrid"),
  sidebarCourseTitle: document.getElementById("sidebarCourseTitle"),
  backToCatalog: document.getElementById("backToCatalog"),
  homeView: document.getElementById("homeView"),
  homeHeroTitle: document.getElementById("homeHeroTitle"),
  homeHeroSubtitle: document.getElementById("homeHeroSubtitle"),
  homeContinueLabel: document.getElementById("homeContinueLabel"),
  homeProgressLessons: document.getElementById("homeProgressLessons"),
  homeProgressProblems: document.getElementById("homeProgressProblems"),
  homeProgressMeter: document.getElementById("homeProgressMeter"),
  homeProgressPercent: document.getElementById("homeProgressPercent"),
  homeQuickCourses: document.getElementById("homeQuickCourses"),
  homeQuickPractice: document.getElementById("homeQuickPractice"),
  homeQuickRoadmap: document.getElementById("homeQuickRoadmap"),
  homePathwayList: document.getElementById("homePathwayList"),
  homePathwaySummary: document.getElementById("homePathwaySummary"),
  homeRoadmapSvg: document.getElementById("homeRoadmapSvg"),
  homeRoadmapOpen: document.getElementById("homeRoadmapOpen"),
  homeCalendarMonth: document.getElementById("homeCalendarMonth"),
  homeCalendarGrid: document.getElementById("homeCalendarGrid"),
  homeStreakDay: document.getElementById("homeStreakDay"),
  homeStreakTime: document.getElementById("homeStreakTime"),
  homeCurrentStreak: document.getElementById("homeCurrentStreak"),
  homeBestStreak: document.getElementById("homeBestStreak"),
  homePrevMonth: document.getElementById("homePrevMonth"),
  homeNextMonth: document.getElementById("homeNextMonth"),
  roadmapView: document.getElementById("roadmapView"),
  practiceView: document.getElementById("practiceView"),
  practiceSearch: document.getElementById("practiceSearch"),
  practiceFiltersBtn: document.getElementById("practiceFiltersBtn"),
  practiceClearBtn: document.getElementById("practiceClearBtn"),
  practiceFilterCount: document.getElementById("practiceFilterCount"),
  practiceFilterPopover: document.getElementById("practiceFilterPopover"),
  practiceMatchMode: document.getElementById("practiceMatchMode"),
  practiceActiveFilters: document.getElementById("practiceActiveFilters"),
  practiceFilterClearAll: document.getElementById("practiceFilterClearAll"),
  practiceFilterDone: document.getElementById("practiceFilterDone"),
  filterRowDifficulty: document.getElementById("filterRowDifficulty"),
  filterRowStatus: document.getElementById("filterRowStatus"),
  filterRowTopics: document.getElementById("filterRowTopics"),
  filterRowStarred: document.getElementById("filterRowStarred"),
  practiceAccordion: document.getElementById("practiceAccordion"),
  problemWorkspace: document.getElementById("problemWorkspace"),
  navLinks: document.querySelectorAll("[data-route]"),
  historyBack: document.getElementById("historyBack"),
  historyForward: document.getElementById("historyForward"),
  roadmapSvg: document.getElementById("roadmapSvg"),
  roadmapEasyCount: document.getElementById("roadmapEasyCount"),
  roadmapMediumCount: document.getElementById("roadmapMediumCount"),
  roadmapHardCount: document.getElementById("roadmapHardCount"),
  roadmapSolvedCount: document.getElementById("roadmapSolvedCount"),
  roadmapRingEasy: document.getElementById("roadmapRingEasy"),
  roadmapRingMedium: document.getElementById("roadmapRingMedium"),
  roadmapRingHard: document.getElementById("roadmapRingHard"),
  roadmapReset: document.getElementById("roadmapReset"),
  roadmapAbout: document.getElementById("roadmapAbout"),
  roadmapSettings: document.getElementById("roadmapSettings"),
  calendarMonth: document.getElementById("calendarMonth"),
  prevMonth: document.getElementById("prevMonth"),
  nextMonth: document.getElementById("nextMonth"),
  calendarGrid: document.getElementById("calendarGrid"),
  streakDay: document.getElementById("streakDay"),
  streakTime: document.getElementById("streakTime"),
  currentStreak: document.getElementById("currentStreak"),
  bestStreak: document.getElementById("bestStreak"),
  topicDrawer: document.getElementById("topicDrawer"),
  closeTopicDrawer: document.getElementById("closeTopicDrawer"),
  topicTitle: document.getElementById("topicTitle"),
  topicProgress: document.getElementById("topicProgress"),
  topicMeter: document.getElementById("topicMeter"),
  topicPrereqs: document.getElementById("topicPrereqs"),
  topicProblemList: document.getElementById("topicProblemList"),
  problemContent: document.getElementById("problemContent"),
  problemTabs: document.querySelectorAll("[data-problem-tab]"),
  languageSelect: document.getElementById("languageSelect"),
  languageInfo: document.getElementById("languageInfo"),
  workspaceEditor: document.getElementById("workspaceEditor"),
  workspaceOutput: document.getElementById("workspaceOutput"),
  caseInputLabel: document.getElementById("caseInputLabel"),
  caseInput: document.getElementById("caseInput"),
  cursorPosition: document.getElementById("cursorPosition"),
  runWorkspaceCode: document.getElementById("runWorkspaceCode"),
  submitWorkspaceCode: document.getElementById("submitWorkspaceCode"),
  formatCode: document.getElementById("formatCode"),
  resetWorkspaceCode: document.getElementById("resetWorkspaceCode"),
  workspaceSettings: document.getElementById("workspaceSettings"),
  workspaceFullscreen: document.getElementById("workspaceFullscreen"),
  screenshotButton: document.getElementById("screenshotButton"),
  screenshotToast: document.getElementById("screenshotToast"),
  workspaceResizer: document.getElementById("workspaceResizer"),
  consoleResizer: document.getElementById("consoleResizer"),
  addSolutionTab: document.getElementById("addSolutionTab"),
  neetBotButton: document.getElementById("neetBotButton"),
  hintButton: document.getElementById("hintButton"),
  hintPanel: document.getElementById("hintPanel"),
  hintCounter: document.getElementById("hintCounter"),
  hintText: document.getElementById("hintText"),
  prevHintBtn: document.getElementById("prevHint"),
  nextHintBtn: document.getElementById("nextHint"),
  closeHintBtn: document.getElementById("closeHint"),
  foldConsole: document.getElementById("foldConsole"),
  editorSettingsDialog: document.getElementById("editorSettingsDialog"),
  editorFontSize: document.getElementById("editorFontSize"),
  editorTabSize: document.getElementById("editorTabSize"),
  celebrationToggle: document.getElementById("celebrationToggle"),
  roadmapDialog: document.getElementById("roadmapDialog"),
  roadmapDialogTitle: document.getElementById("roadmapDialogTitle"),
  roadmapDialogBody: document.getElementById("roadmapDialogBody"),
  roadmapDialogConfirm: document.getElementById("roadmapDialogConfirm"),
  confettiLayer: document.getElementById("confettiLayer"),
  lessonModule: document.getElementById("lessonModule"),
  lessonTitle: document.getElementById("lessonTitle"),
  lessonVideo: document.getElementById("lessonVideo"),
  taskList: document.getElementById("taskList"),
  fileLinks: document.getElementById("fileLinks"),
  articleLinks: document.getElementById("articleLinks"),
  problemList: document.getElementById("problemList"),
  codingPanel: document.getElementById("codingPanel"),
  codingTitle: document.getElementById("codingTitle"),
  codingMeta: document.getElementById("codingMeta"),
  codeEditor: document.getElementById("codeEditor"),
  saveCode: document.getElementById("saveCode"),
  runTests: document.getElementById("runTests"),
  openCodeFile: document.getElementById("openCodeFile"),
  openLeetcode: document.getElementById("openLeetcode"),
  testOutput: document.getElementById("testOutput"),
  overallText: document.getElementById("overallText"),
  problemText: document.getElementById("problemText"),
  overallMeter: document.getElementById("overallMeter"),
  prevLesson: document.getElementById("prevLesson"),
  nextLesson: document.getElementById("nextLesson"),
  markLessonDone: document.getElementById("markLessonDone"),
  resetLesson: document.getElementById("resetLesson"),
};

let activeView = "course";
let activeIndex = getInitialIndex();
let activeProblemSlug = null;
let activeTopicTitle = null;
let activeWorkspaceSlug = "contains-duplicate";
let activeProblemTab = "question";
let activeLanguage = localStorage.getItem(`${STORAGE_KEY}:language`) || "java";
let editorLoadToken = 0;
let workspaceLoadKey = "";
let roadmapRendered = false;
let activeCalendar = state.calendar || currentCalendar();
let solutionTabCount = 1;
let hintCursor = 0;
let videoSaveTimer = null;
let collapsedModules = new Set();
const viewHistory = { stack: [], cursor: -1, navigating: false };

function pushView(hash) {
  if (viewHistory.navigating) return;
  const normalized = hash || "";
  if (viewHistory.stack[viewHistory.cursor] === normalized) return;
  viewHistory.stack = viewHistory.stack.slice(0, viewHistory.cursor + 1);
  viewHistory.stack.push(normalized);
  viewHistory.cursor = viewHistory.stack.length - 1;
  updateHistoryButtons();
}

function goHistory(delta) {
  const next = viewHistory.cursor + delta;
  if (next < 0 || next >= viewHistory.stack.length) return;
  viewHistory.navigating = true;
  viewHistory.cursor = next;
  location.hash = viewHistory.stack[next];
}

function updateHistoryButtons() {
  if (!els.historyBack || !els.historyForward) return;
  els.historyBack.disabled = viewHistory.cursor <= 0;
  els.historyForward.disabled = viewHistory.cursor >= viewHistory.stack.length - 1;
}

function problem(title, slug) {
  return {
    title,
    slug,
    url: `https://leetcode.com/problems/${slug}/`,
    solution: `practice/leetcode/${slug}.py`,
  };
}

function init() {
  syncRouteFromHash();
  buildModuleFilter();
  bindEvents();
  setupWorkspaceResizer();
  setupConsoleResizer();
  render();
  pushView(location.hash.replace(/^#/, ""));
  updateHistoryButtons();
  updateClock();
  setInterval(updateClock, 1000);
  prewarmRoadmap();
}

function prewarmRoadmap() {
  if (roadmapRendered) return;
  const run = () => {
    if (roadmapRendered) return;
    renderRoadmapSvg();
    roadmapRendered = true;
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(run, { timeout: 1500 });
  } else {
    setTimeout(run, 0);
  }
}

function bindEvents() {
  els.navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const route = link.dataset.route;
      if (route === "home") {
        location.hash = "home";
      } else if (route === "catalog") {
        location.hash = "catalog";
      } else if (route === "course") {
        const lesson = LESSONS[activeIndex];
        location.hash = lesson ? `${activeCourseId}/${lesson.slug}` : "catalog";
      } else if (route === "roadmap") {
        location.hash = "roadmap";
      } else if (route === "practice") {
        location.hash = "practice";
      }
    });
  });
  els.lessonSearch.addEventListener("input", renderLessonList);
  els.moduleFilter.addEventListener("change", renderLessonList);
  els.prevLesson.addEventListener("click", () => setActiveLesson(Math.max(0, activeIndex - 1)));
  els.nextLesson.addEventListener("click", () => setActiveLesson(Math.min(LESSONS.length - 1, activeIndex + 1)));
  els.markLessonDone.addEventListener("change", () => {
    if (els.markLessonDone.checked) {
      markActiveLessonDone();
    } else {
      resetActiveLesson();
    }
  });
  els.resetLesson.addEventListener("click", resetActiveLesson);
  els.saveCode.addEventListener("click", () => saveActiveProblemCode());
  els.runTests.addEventListener("click", runActiveProblemTests);
  els.openCodeFile.addEventListener("click", openActiveProblemFile);
  els.openLeetcode.addEventListener("click", openActiveProblemLeetcode);
  els.closeTopicDrawer.addEventListener("click", closeTopicDrawer);
  els.roadmapReset.addEventListener("click", confirmResetRoadmap);
  els.roadmapAbout.addEventListener("click", showRoadmapAbout);
  els.roadmapSettings.addEventListener("click", showRoadmapSettings);
  els.prevMonth.addEventListener("click", () => moveCalendar(-1));
  els.nextMonth.addEventListener("click", () => moveCalendar(1));
  if (els.homePrevMonth) els.homePrevMonth.addEventListener("click", () => moveCalendar(-1));
  if (els.homeNextMonth) els.homeNextMonth.addEventListener("click", () => moveCalendar(1));
  if (els.homeQuickCourses) els.homeQuickCourses.addEventListener("click", () => { location.hash = "catalog"; });
  if (els.homeQuickPractice) els.homeQuickPractice.addEventListener("click", () => { location.hash = "practice"; });
  if (els.homeQuickRoadmap) els.homeQuickRoadmap.addEventListener("click", () => { location.hash = "roadmap"; });
  if (els.homeRoadmapOpen) els.homeRoadmapOpen.addEventListener("click", () => { location.hash = "roadmap"; });
  els.problemTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeProblemTab = tab.dataset.problemTab;
      renderProblemWorkspace();
    });
  });
  els.languageSelect.addEventListener("change", () => {
    activeLanguage = els.languageSelect.value;
    localStorage.setItem(`${STORAGE_KEY}:language`, activeLanguage);
    if (workspaceEditor) workspaceEditor.setLanguage(activeLanguage);
    workspaceLoadKey = "";
    renderProblemWorkspace();
  });
  els.languageInfo.addEventListener("click", showLanguageInfo);
  mountEditors();
  els.formatCode.addEventListener("click", formatWorkspaceCode);
  els.resetWorkspaceCode.addEventListener("click", resetWorkspaceCode);
  els.workspaceSettings.addEventListener("click", showEditorSettings);
  els.workspaceFullscreen.addEventListener("click", toggleWorkspaceFullscreen);
  if (els.screenshotButton) {
    els.screenshotButton.addEventListener("click", copyWorkspaceScreenshot);
  }
  els.addSolutionTab.addEventListener("click", addSolutionTab);
  els.neetBotButton.addEventListener("click", showNeetBotTip);
  els.hintButton.addEventListener("click", openHintPanel);
  els.prevHintBtn.addEventListener("click", () => { hintCursor = Math.max(0, hintCursor - 1); renderHintPanel(); });
  els.nextHintBtn.addEventListener("click", () => {
    const hints = (problemDetails(findProblem(activeWorkspaceSlug)) || {}).hints || [];
    hintCursor = Math.min(hints.length - 1, hintCursor + 1);
    renderHintPanel();
  });
  els.closeHintBtn.addEventListener("click", () => { els.hintPanel.hidden = true; hintCursor = 0; });
  els.foldConsole.addEventListener("click", toggleConsoleFold);
  els.practiceSearch.addEventListener("input", renderPracticeView);
  wirePracticeFilterUi();
  els.editorFontSize.addEventListener("change", applyEditorSettingsFromControls);
  els.editorTabSize.addEventListener("change", applyEditorSettingsFromControls);
  els.celebrationToggle.addEventListener("change", applyEditorSettingsFromControls);
  els.runWorkspaceCode.addEventListener("click", () => runWorkspaceProblem("run"));
  els.submitWorkspaceCode.addEventListener("click", () => runWorkspaceProblem("submit"));
  els.lessonVideo.addEventListener("ended", () => {
    setTaskComplete(LESSONS[activeIndex], "watch", true);
    render();
  });
  els.lessonVideo.addEventListener("timeupdate", saveVideoPosition);
  if (els.historyBack) els.historyBack.addEventListener("click", () => goHistory(-1));
  if (els.historyForward) els.historyForward.addEventListener("click", () => goHistory(1));
  window.addEventListener("hashchange", () => {
    const wasNavigating = viewHistory.navigating;
    if (!wasNavigating) {
      pushView(location.hash.replace(/^#/, ""));
    }
    viewHistory.navigating = false;
    syncRouteFromHash();
    render();
    updateHistoryButtons();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !els.topicDrawer.hidden) {
      closeTopicDrawer();
    }
    handleGlobalShortcut(event);
  });
  initializeEditorSettingsControls();
}

function buildModuleFilter() {
  if (!els.moduleFilter) return;
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All modules";
  els.moduleFilter.replaceChildren(allOption);
  moduleNames().forEach((moduleName) => {
    const option = document.createElement("option");
    option.value = moduleName;
    option.textContent = moduleLabel(moduleName);
    els.moduleFilter.append(option);
  });
}

function render() {
  renderShell();
  renderNav();
  updateSidebarCourseHeader();

  if (activeView === "home") {
    document.title = "Home - NeetCode Ultimate";
    if (location.hash && location.hash !== "#home") {
      history.replaceState(null, "", "#home");
    } else if (!location.hash) {
      history.replaceState(null, "", "#home");
    }
    renderHome();
    return;
  }

  if (activeView === "catalog") {
    document.title = "Courses - NeetCode Ultimate";
    if (location.hash !== "#catalog") {
      history.replaceState(null, "", "#catalog");
    }
    renderCatalog();
    return;
  }

  if (activeView === "roadmap") {
    document.title = "Roadmap - DSA Course";
    renderRoadmap();
    return;
  }

  if (activeView === "practice") {
    document.title = "Practice - DSA Course";
    renderPracticeView();
    return;
  }

  if (activeView === "problem") {
    renderProblemWorkspace();
    return;
  }

  const lesson = LESSONS[activeIndex];
  if (!lesson) {
    activeView = "catalog";
    render();
    return;
  }
  document.title = `${lesson.number}. ${lesson.title} - ${currentCourse().title}`;
  const expectedHash = `${activeCourseId}/${lesson.slug}`;
  if (location.hash !== `#${expectedHash}`) {
    history.replaceState(null, "", `#${expectedHash}`);
  }
  renderLessonList();
  renderStats();
  renderActiveLesson(lesson);
}

function syncRouteFromHash() {
  const rawHash = decodeURIComponent(location.hash.replace(/^#/, ""));

  if (!rawHash || rawHash === "home") {
    activeView = "home";
    return;
  }

  if (rawHash === "catalog" || rawHash === "courses") {
    activeView = "catalog";
    return;
  }

  if (rawHash === "roadmap") {
    activeView = "roadmap";
    return;
  }

  if (rawHash === "practice") {
    activeView = "practice";
    return;
  }

  if (rawHash.startsWith("problem/")) {
    activeView = "problem";
    activeWorkspaceSlug = rawHash.split("/")[1] || "contains-duplicate";
    return;
  }

  // Course-prefixed lesson route: #<courseId>/<lessonSlug>
  const slashIndex = rawHash.indexOf("/");
  if (slashIndex > 0) {
    const courseId = rawHash.slice(0, slashIndex);
    const lessonSlug = rawHash.slice(slashIndex + 1);
    const course = COURSES.find((c) => c.id === courseId);
    if (course) {
      if (courseId !== activeCourseId) {
        applyActiveCourse(courseId);
      }
      const index = LESSONS.findIndex((lesson) => lesson.slug === lessonSlug);
      if (index >= 0) {
        activeIndex = index;
      }
      activeView = "course";
      return;
    }
  }

  // Legacy un-prefixed DSA lesson slug: #<lessonSlug>
  const dsaCourse = COURSES.find((c) => c.id === "dsa-beginners");
  if (dsaCourse) {
    const legacyIndex = dsaCourse.lessons.findIndex((lesson) => lesson.slug === rawHash);
    if (legacyIndex >= 0) {
      if (activeCourseId !== "dsa-beginners") applyActiveCourse("dsa-beginners");
      activeIndex = legacyIndex;
      activeView = "course";
      return;
    }
  }

  activeView = "catalog";
}

function applyActiveCourse(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return;
  activeCourseId = courseId;
  LESSONS = course.lessons;
  activeIndex = 0;
  collapsedModules = new Set();
  buildModuleFilter();
  updateSidebarCourseHeader();
}

function setActiveCourse(courseId, lessonSlug = null) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return;
  const targetSlug = lessonSlug || firstIncompleteSlug(course) || course.lessons[0]?.slug;
  if (!targetSlug) {
    location.hash = "catalog";
    return;
  }
  location.hash = `${courseId}/${targetSlug}`;
}

function firstIncompleteSlug(course) {
  for (const lesson of course.lessons) {
    if (!lessonCompleteForCourse(course.id, lesson)) return lesson.slug;
  }
  return null;
}

function lessonCompleteForCourse(courseId, lesson) {
  const tasks = tasksForLesson(lesson, courseId);
  if (!tasks.length) return false;
  return tasks.every((task) => Boolean(state.tasks[`${courseId}:${lesson.slug}:task:${task.key}`]));
}

function updateSidebarCourseHeader() {
  const course = currentCourse();
  if (!course) return;
  if (els.sidebarCourseTitle) {
    els.sidebarCourseTitle.textContent = course.title;
  }
  if (els.problemText) {
    if (course.kind === "video") {
      els.problemText.hidden = true;
    } else {
      els.problemText.hidden = false;
    }
  }
}

let lastActiveView = null;

function renderShell() {
  els.appShell.dataset.view = activeView;
  const viewChanged = activeView !== lastActiveView;
  const viewMap = [
    ["home", els.homeView, "view-entering-fast"],
    ["catalog", els.catalogView, "view-entering-fast"],
    ["course", els.courseView, "view-entering"],
    ["roadmap", els.roadmapView, "view-entering-fast"],
    ["practice", els.practiceView, "view-entering-fast"],
    ["problem", els.problemWorkspace, "view-entering-fast"],
  ];
  viewMap.forEach(([name, el, cls]) => {
    const shouldShow = name === activeView;
    if (shouldShow && el.hidden) {
      el.hidden = false;
      if (viewChanged) {
        el.classList.remove(cls);
        void el.offsetWidth; // eslint-disable-line no-void
        el.classList.add(cls);
        el.addEventListener("animationend", () => el.classList.remove(cls), { once: true });
      }
    } else if (!shouldShow) {
      el.hidden = true;
      el.classList.remove(cls);
    }
  });
  lastActiveView = activeView;
}

function renderNav() {
  els.navLinks.forEach((link) => {
    const route = link.dataset.route;
    const active = route === activeView;
    const isActive = link.classList.contains("active");
    if (active && !isActive) {
      link.classList.add("active");
    } else if (!active && isActive) {
      link.classList.remove("active");
    }
  });
}

function renderLessonList() {
  const query = els.lessonSearch.value.trim().toLowerCase();
  const moduleName = els.moduleFilter.value;
  els.lessonList.replaceChildren();

  moduleNames().forEach((module) => {
    const moduleLessons = LESSONS
      .map((lesson, index) => ({ lesson, index }))
      .filter(({ lesson }) => lesson.module === module)
      .filter(({ lesson }) => {
        const matchesQuery = `${lesson.number} ${lesson.title} ${lesson.module}`.toLowerCase().includes(query);
        const matchesModule = moduleName === "all" || lesson.module === moduleName;
        return matchesQuery && matchesModule;
      });

    if (!moduleLessons.length) return;

    const group = document.createElement("section");
    group.className = "module-group";
    group.classList.toggle("collapsed", collapsedModules.has(module));

    const header = document.createElement("button");
    header.type = "button";
    header.className = "module-header";
    const label = document.createElement("span");
    label.textContent = moduleLabel(module);
    header.append(label, chevronDownIcon());
    header.addEventListener("click", () => {
      if (collapsedModules.has(module)) {
        collapsedModules.delete(module);
      } else {
        collapsedModules.add(module);
      }
      renderLessonList();
    });
    group.append(header);

    moduleLessons.forEach(({ lesson, index }) => {
      group.append(lessonListItem(lesson, index, query));
    });

    els.lessonList.append(group);
  });
}

function lessonListItem(lesson, index, query = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = [
    "lesson-item",
    index === activeIndex ? "active" : "",
    isLessonComplete(lesson) ? "done" : "",
  ].filter(Boolean).join(" ");
  button.addEventListener("click", () => setActiveLesson(index));

  const num = document.createElement("span");
  num.className = "lesson-num";
  num.textContent = String(lesson.number);

  const label = document.createElement("span");
  label.className = "lesson-name";
  const title = document.createElement("strong");
  title.append(highlightMatch(displayLessonTitle(lesson), query));
  const module = document.createElement("span");
  module.textContent = moduleLabel(lesson.module);
  label.append(title, module);

  const status = document.createElement("span");
  status.className = "lesson-status";
  status.textContent = lessonDuration(lesson);

  button.append(num, label, status);
  return button;
}

function renderStats() {
  const completedLessons = LESSONS.filter(isLessonComplete).length;
  const allProblems = LESSONS.flatMap((lesson) => lesson.problems.map((problemItem) => ({ lesson, problemItem })));
  const completedProblems = allProblems.filter(({ lesson, problemItem }) => isProblemComplete(lesson, problemItem)).length;
  const percent = Math.round((completedLessons / LESSONS.length) * 100);

  els.overallText.textContent = `${completedLessons}/${LESSONS.length}`;
  els.problemText.textContent = `${completedProblems} / ${allProblems.length} problems`;
  els.overallMeter.style.width = `${percent}%`;
}

const PRACTICE_FILTER_DIMENSIONS = ["difficulty", "status", "topics", "starred"];
const PRACTICE_FILTER_LABELS = {
  difficulty: "Difficulty",
  status: "Status",
  topics: "Topics",
  starred: "Starred",
};
const PRACTICE_FILTER_FIXED_OPTIONS = {
  difficulty: ["Easy", "Medium", "Hard"],
  status: ["Solved", "Unsolved"],
  starred: ["Starred", "Unstarred"],
};
let practiceFilterMenuOpen = null;

function practiceFilterOptions(dimension) {
  if (dimension === "topics") {
    return (window.NEETCODE_150?.topics || []).map((t) => t.title);
  }
  return PRACTICE_FILTER_FIXED_OPTIONS[dimension] || [];
}

function activePracticeFilterDimensions() {
  return PRACTICE_FILTER_DIMENSIONS.filter((dim) => state.practiceFilters[dim].values.length > 0);
}

function buildPracticePredicate() {
  const f = state.practiceFilters;
  const dims = [];

  if (f.difficulty.values.length) {
    const set = new Set(f.difficulty.values);
    const isNot = f.difficulty.mode === "isNot";
    dims.push((p) => set.has(p.difficulty) !== isNot);
  }
  if (f.status.values.length) {
    const set = new Set(f.status.values);
    const isNot = f.status.mode === "isNot";
    dims.push((p) => {
      const item = findProblem(p.slug);
      const label = item && isRoadmapProblemSolved(item) ? "Solved" : "Unsolved";
      return set.has(label) !== isNot;
    });
  }
  if (f.topics.values.length) {
    const set = new Set(f.topics.values);
    const isNot = f.topics.mode === "isNot";
    dims.push((p, topicTitle) => set.has(topicTitle) !== isNot);
  }
  if (f.starred.values.length) {
    const set = new Set(f.starred.values);
    const isNot = f.starred.mode === "isNot";
    dims.push((p) => {
      const item = findProblem(p.slug);
      const label = item && isProblemStarred(item) ? "Starred" : "Unstarred";
      return set.has(label) !== isNot;
    });
  }
  if (!dims.length) return () => true;
  if (f.match === "any") return (p, topicTitle) => dims.some((fn) => fn(p, topicTitle));
  return (p, topicTitle) => dims.every((fn) => fn(p, topicTitle));
}

function renderChipMultiselect(container, dimension) {
  if (!container) return;
  container.replaceChildren();
  const values = state.practiceFilters[dimension].values;
  const options = practiceFilterOptions(dimension);

  if (!values.length) {
    const placeholder = document.createElement("span");
    placeholder.className = "placeholder";
    placeholder.textContent = options.length ? "Select…" : "—";
    container.append(placeholder);
  } else {
    values.forEach((value) => {
      const chip = document.createElement("span");
      chip.className = "chip-multiselect-chip";
      const label = document.createElement("span");
      label.textContent = value;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.setAttribute("aria-label", `Remove ${value}`);
      remove.textContent = "×";
      remove.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePracticeFilterValue(dimension, value, false);
      });
      chip.append(label, remove);
      container.append(chip);
    });
  }

  if (practiceFilterMenuOpen === dimension) {
    container.classList.add("open");
    const menu = document.createElement("div");
    menu.className = "chip-multiselect-menu";
    menu.addEventListener("click", (e) => e.stopPropagation());
    options.forEach((opt) => {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = values.includes(opt);
      checkbox.addEventListener("change", () => {
        togglePracticeFilterValue(dimension, opt, checkbox.checked);
      });
      const span = document.createElement("span");
      span.textContent = opt;
      label.append(checkbox, span);
      menu.append(label);
    });
    if (!options.length) {
      const empty = document.createElement("span");
      empty.className = "placeholder";
      empty.style.padding = "8px";
      empty.textContent = "No options";
      menu.append(empty);
    }
    container.append(menu);
  } else {
    container.classList.remove("open");
  }
}

function togglePracticeFilterValue(dimension, value, on) {
  const slot = state.practiceFilters[dimension];
  const set = new Set(slot.values);
  if (on) set.add(value); else set.delete(value);
  slot.values = Array.from(set);
  saveState();
  renderPracticeView();
}

function setPracticeFilterMode(dimension, mode) {
  state.practiceFilters[dimension].mode = mode === "isNot" ? "isNot" : "is";
  saveState();
  renderPracticeView();
}

function setPracticeMatchMode(mode) {
  state.practiceFilters.match = mode === "any" ? "any" : "all";
  saveState();
  renderPracticeView();
}

function clearAllPracticeFilters() {
  state.practiceFilters = structuredClone(DEFAULT_PRACTICE_FILTERS);
  practiceFilterMenuOpen = null;
  saveState();
  renderPracticeView();
}

function closePracticeFilterPopover() {
  if (!els.practiceFilterPopover) return;
  els.practiceFilterPopover.hidden = true;
  if (els.practiceFiltersBtn) els.practiceFiltersBtn.setAttribute("aria-expanded", "false");
  practiceFilterMenuOpen = null;
  renderPracticeFilterUi();
}

function togglePracticeFilterPopover() {
  if (!els.practiceFilterPopover) return;
  const willOpen = els.practiceFilterPopover.hidden;
  els.practiceFilterPopover.hidden = !willOpen;
  if (els.practiceFiltersBtn) els.practiceFiltersBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
  if (!willOpen) practiceFilterMenuOpen = null;
  renderPracticeFilterUi();
}

function renderPracticeFilterUi() {
  if (!els.practiceFilterPopover) return;
  const f = state.practiceFilters;

  if (els.practiceMatchMode) els.practiceMatchMode.value = f.match;

  PRACTICE_FILTER_DIMENSIONS.forEach((dim) => {
    const rowEl = els[`filterRow${dim.charAt(0).toUpperCase()}${dim.slice(1)}`];
    if (!rowEl) return;
    const toggle = rowEl.querySelector(".is-isnot-toggle");
    if (toggle) toggle.textContent = f[dim].mode === "isNot" ? "is not" : "is";
    const chipBox = rowEl.querySelector(".chip-multiselect");
    renderChipMultiselect(chipBox, dim);
  });

  const dimsActive = activePracticeFilterDimensions();
  if (els.practiceFilterCount) {
    if (dimsActive.length) {
      els.practiceFilterCount.hidden = false;
      els.practiceFilterCount.textContent = String(dimsActive.length);
    } else {
      els.practiceFilterCount.hidden = true;
    }
  }

  const chipStrip = els.practiceActiveFilters;
  if (chipStrip) {
    chipStrip.replaceChildren();
    let anyValue = false;
    PRACTICE_FILTER_DIMENSIONS.forEach((dim) => {
      const slot = f[dim];
      if (!slot.values.length) return;
      const verb = slot.mode === "isNot" ? "is not" : "is";
      slot.values.forEach((value) => {
        anyValue = true;
        const chip = document.createElement("span");
        chip.className = "active-filter-chip";
        const dimLabel = document.createElement("span");
        dimLabel.className = "chip-dim";
        dimLabel.textContent = `${PRACTICE_FILTER_LABELS[dim]} ${verb}:`;
        const valLabel = document.createElement("span");
        valLabel.textContent = value;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.setAttribute("aria-label", `Remove ${value}`);
        remove.textContent = "×";
        remove.addEventListener("click", () => togglePracticeFilterValue(dim, value, false));
        chip.append(dimLabel, valLabel, remove);
        chipStrip.append(chip);
      });
    });
    if (anyValue) {
      const clearLink = document.createElement("button");
      clearLink.type = "button";
      clearLink.className = "clear-all-link";
      clearLink.textContent = "Clear all";
      clearLink.addEventListener("click", clearAllPracticeFilters);
      chipStrip.append(clearLink);
      chipStrip.hidden = false;
    } else {
      chipStrip.hidden = true;
    }
  }
}

function wirePracticeFilterUi() {
  if (els.practiceFiltersBtn) {
    els.practiceFiltersBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePracticeFilterPopover();
    });
  }
  if (els.practiceClearBtn) {
    els.practiceClearBtn.addEventListener("click", clearAllPracticeFilters);
  }
  if (els.practiceMatchMode) {
    els.practiceMatchMode.addEventListener("change", () => setPracticeMatchMode(els.practiceMatchMode.value));
  }
  if (els.practiceFilterClearAll) {
    els.practiceFilterClearAll.addEventListener("click", clearAllPracticeFilters);
  }
  if (els.practiceFilterDone) {
    els.practiceFilterDone.addEventListener("click", closePracticeFilterPopover);
  }
  PRACTICE_FILTER_DIMENSIONS.forEach((dim) => {
    const rowEl = els[`filterRow${dim.charAt(0).toUpperCase()}${dim.slice(1)}`];
    if (!rowEl) return;
    const toggle = rowEl.querySelector(".is-isnot-toggle");
    if (toggle) {
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        const next = state.practiceFilters[dim].mode === "is" ? "isNot" : "is";
        setPracticeFilterMode(dim, next);
      });
    }
    const chipBox = rowEl.querySelector(".chip-multiselect");
    if (chipBox) {
      chipBox.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        if (e.target.closest(".chip-multiselect-menu")) return;
        e.stopPropagation();
        practiceFilterMenuOpen = practiceFilterMenuOpen === dim ? null : dim;
        renderPracticeFilterUi();
      });
    }
  });

  document.addEventListener("click", (e) => {
    if (!els.practiceFilterPopover) return;
    if (els.practiceFilterPopover.hidden && practiceFilterMenuOpen === null) return;
    const inPopover = els.practiceFilterPopover.contains(e.target);
    const onBtn = els.practiceFiltersBtn && els.practiceFiltersBtn.contains(e.target);
    if (inPopover || onBtn) {
      if (inPopover && practiceFilterMenuOpen && !e.target.closest(".chip-multiselect") && !e.target.closest(".chip-multiselect-menu")) {
        practiceFilterMenuOpen = null;
        renderPracticeFilterUi();
      }
      return;
    }
    if (practiceFilterMenuOpen) {
      practiceFilterMenuOpen = null;
      renderPracticeFilterUi();
    }
    if (!els.practiceFilterPopover.hidden) {
      closePracticeFilterPopover();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (practiceFilterMenuOpen) {
        practiceFilterMenuOpen = null;
        renderPracticeFilterUi();
      } else if (els.practiceFilterPopover && !els.practiceFilterPopover.hidden) {
        closePracticeFilterPopover();
      }
    }
  });
}

function renderPracticeView() {
  if (!window.NEETCODE_150) return;
  const query = (els.practiceSearch.value || "").trim().toLowerCase();

  if (!state.practiceOpenTopics) state.practiceOpenTopics = [];
  const openSet = new Set(state.practiceOpenTopics);

  renderPracticeFilterUi();
  const predicate = buildPracticePredicate();

  const accordion = els.practiceAccordion;
  accordion.replaceChildren();

  let anyVisible = false;

  (window.NEETCODE_150.topics || []).forEach((topic) => {
    const filteredProblems = topic.problems.filter((p) => {
      if (query && !p.title.toLowerCase().includes(query)) return false;
      return predicate(p, topic.title);
    });

    if (!filteredProblems.length) return;
    anyVisible = true;

    // Count solved
    const solved = filteredProblems.filter((p) => {
      const item = findProblem(p.slug);
      return item && isRoadmapProblemSolved(item);
    }).length;

    const isOpen = openSet.has(topic.title);

    const section = document.createElement("div");
    section.className = `practice-topic${isOpen ? " open" : ""}`;

    const header = document.createElement("div");
    header.className = "practice-topic-header";
    header.setAttribute("role", "button");
    header.setAttribute("tabindex", "0");

    const chevron = document.createElement("span");
    chevron.className = "practice-topic-chevron";
    chevron.textContent = "›";

    const title = document.createElement("h4");
    title.textContent = topic.title;

    const progress = document.createElement("span");
    progress.className = "practice-topic-progress";
    progress.textContent = `${solved} / ${filteredProblems.length}`;

    header.append(chevron, title, progress);

    const toggleOpen = () => {
      const nowOpen = section.classList.toggle("open");
      if (nowOpen) {
        openSet.add(topic.title);
      } else {
        openSet.delete(topic.title);
      }
      state.practiceOpenTopics = Array.from(openSet);
      saveState();
    };
    header.addEventListener("click", toggleOpen);
    header.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleOpen(); } });

    // Body — problem table
    const body = document.createElement("div");
    body.className = "practice-topic-body";

    const tableShell = document.createElement("div");
    tableShell.className = "problem-table-shell";

    const table = document.createElement("table");
    table.className = "problem-table";
    table.innerHTML = `<thead><tr>
      <th>Status</th><th>Star</th><th>Problem</th><th>Difficulty</th><th>Solution</th>
    </tr></thead>`;

    const tbody = document.createElement("tbody");
    filteredProblems.forEach((p) => {
      const item = findProblem(p.slug);
      const isSolved = item && isRoadmapProblemSolved(item);
      const isStarred = item ? isProblemStarred(item) : false;

      const tr = document.createElement("tr");
      tr.className = "problem-row";

      // Status
      const tdStatus = document.createElement("td");
      const statusBtn = document.createElement("button");
      statusBtn.className = `problem-status${isSolved ? " solved" : ""}`;
      statusBtn.type = "button";
      statusBtn.title = isSolved ? "Mark unsolved" : "Mark solved";
      statusBtn.setAttribute("aria-label", isSolved ? "Mark unsolved" : "Mark solved");
      statusBtn.setAttribute("aria-pressed", isSolved ? "true" : "false");
      statusBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (item) {
          setRoadmapProblemSolved(item, !isSolved);
          markCourseProblemSolved(item);
          renderRoadmapStats();
          renderStats();
          renderPracticeView();
        }
      });
      tdStatus.append(statusBtn);

      // Star
      const tdStar = document.createElement("td");
      const starBtn = document.createElement("button");
      starBtn.className = `star-button${isStarred ? " starred" : ""}`;
      starBtn.type = "button";
      starBtn.title = isStarred ? "Unstar" : "Star";
      starBtn.textContent = isStarred ? "★" : "☆";
      starBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (item) setProblemStarred(item, !isStarred);
        renderPracticeView();
      });
      tdStar.append(starBtn);

      // Problem name
      const tdName = document.createElement("td");
      const nameLink = document.createElement("button");
      nameLink.type = "button";
      nameLink.className = "problem-link";
      nameLink.textContent = p.title;
      nameLink.addEventListener("click", () => openProblemWorkspace(p.slug));
      tdName.append(nameLink);

      // Difficulty
      const tdDiff = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `difficulty ${p.difficulty.toLowerCase()}`;
      badge.textContent = p.difficulty;
      tdDiff.append(badge);

      // Solution
      const tdSolution = document.createElement("td");
      if (item && item.solution) {
        const solutionBtn = document.createElement("button");
        solutionBtn.type = "button";
        solutionBtn.className = "solution-link";
        solutionBtn.textContent = "Solution";
        solutionBtn.addEventListener("click", () => openProblemWorkspace(p.slug, "solution"));
        tdSolution.append(solutionBtn);
      }

      tr.append(tdStatus, tdStar, tdName, tdDiff, tdSolution);
      tbody.append(tr);
    });

    table.append(tbody);
    tableShell.append(table);
    body.append(tableShell);
    section.append(header, body);
    accordion.append(section);
  });

  if (!anyVisible) {
    const empty = document.createElement("p");
    empty.className = "practice-no-results";
    empty.textContent = "No problems match your search.";
    accordion.append(empty);
  }
}

function renderRoadmap() {
  renderRoadmapStats();
  renderCalendar(activeCalendar.year, activeCalendar.month, roadmapCalendarTargets());
  if (!roadmapRendered) {
    renderRoadmapSvg();
    roadmapRendered = true;
  }

  if (activeTopicTitle) {
    renderTopicDrawer(topicByTitle(activeTopicTitle));
  } else {
    els.topicDrawer.hidden = true;
  }
}

function findNextIncompleteLessonIndex() {
  const idx = LESSONS.findIndex((lesson) => !isLessonComplete(lesson));
  return idx >= 0 ? idx : 0;
}

function continueFromHome() {
  const nextIndex = findNextIncompleteLessonIndex();
  activeIndex = nextIndex;
  const target = LESSONS[nextIndex];
  if (target) {
    location.hash = `${activeCourseId}/${target.slug}`;
  } else {
    location.hash = "catalog";
  }
}

function renderHome() {
  if (!els.homeView) return;
  renderHomeHero();
  renderHomePathway();
  renderRoadmapSvg(els.homeRoadmapSvg, { mini: true });
  renderCalendar(activeCalendar.year, activeCalendar.month, homeCalendarTargets());
  updateClock();
}

function renderCatalog() {
  if (!els.catalogGrid) return;
  els.catalogGrid.replaceChildren();

  COURSES.forEach((course) => {
    els.catalogGrid.append(buildCatalogCard(course));
  });
}

function buildCatalogCard(course) {
  const card = document.createElement("article");
  card.className = `catalog-card catalog-card-${course.kind}`;
  card.setAttribute("role", "listitem");

  const totalLessons = course.lessons.length;
  let completedLessons = 0;
  for (const lesson of course.lessons) {
    if (lessonCompleteForCourse(course.id, lesson)) completedLessons += 1;
  }
  const percent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const thumb = document.createElement("div");
  thumb.className = "catalog-thumb";
  if (course.cover) {
    thumb.classList.add("catalog-thumb-cover");
    if (course.cover.pattern) thumb.dataset.pattern = course.cover.pattern;
    if (course.cover.gradient) thumb.style.backgroundImage = course.cover.gradient;
    const glyph = document.createElement("span");
    glyph.className = "catalog-cover-glyph";
    glyph.textContent = course.cover.glyph || (course.cover.label || "").slice(0, 1) || "";
    glyph.setAttribute("aria-hidden", "true");
    thumb.append(glyph);
    if (course.cover.label) {
      const label = document.createElement("span");
      label.className = "catalog-cover-label";
      label.textContent = course.cover.label;
      thumb.append(label);
    }
  } else if (course.thumbnail) {
    const img = document.createElement("img");
    img.src = course.thumbnail;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    thumb.append(img);
  }
  const badge = document.createElement("span");
  badge.className = "catalog-badge";
  badge.textContent = course.kind === "dsa" ? "DSA + Practice" : "Video";
  thumb.append(badge);

  const body = document.createElement("div");
  body.className = "catalog-body";

  const eyebrow = document.createElement("p");
  eyebrow.className = "catalog-eyebrow";
  eyebrow.textContent = course.subtitle || "";

  const title = document.createElement("h2");
  title.className = "catalog-title";
  title.textContent = course.title;

  const description = document.createElement("p");
  description.className = "catalog-description";
  description.textContent = course.description || "";

  const meterShell = document.createElement("div");
  meterShell.className = "catalog-meter";
  const meterFill = document.createElement("span");
  meterFill.style.width = `${percent}%`;
  meterShell.append(meterFill);

  const meterMeta = document.createElement("p");
  meterMeta.className = "catalog-meter-meta";
  meterMeta.textContent = `${completedLessons} / ${totalLessons} lessons · ${percent}%`;

  const actions = document.createElement("div");
  actions.className = "catalog-actions";

  const openButton = document.createElement("button");
  openButton.type = "button";
  openButton.className = "catalog-open";
  openButton.textContent = completedLessons === 0
    ? "Start course"
    : completedLessons === totalLessons
      ? "Review course"
      : "Continue course";
  openButton.addEventListener("click", () => setActiveCourse(course.id));

  actions.append(openButton);

  body.append(eyebrow, title, description, meterShell, meterMeta, actions);
  card.append(thumb, body);

  if (course.id === activeCourseId) {
    card.classList.add("active");
  }

  return card;
}

function renderHomeHero() {
  const completedLessons = LESSONS.filter(isLessonComplete).length;
  const totalLessons = LESSONS.length;
  const allProblems = LESSONS.flatMap((lesson) => lesson.problems.map((problemItem) => ({ lesson, problemItem })));
  const completedProblems = allProblems.filter(({ lesson, problemItem }) => isProblemComplete(lesson, problemItem)).length;
  const percent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const nextIndex = findNextIncompleteLessonIndex();
  const nextLesson = LESSONS[nextIndex];
  const allDone = completedLessons === totalLessons && totalLessons > 0;

  if (els.homeHeroTitle) {
    els.homeHeroTitle.textContent = allDone
      ? "Course complete — keep practicing"
      : "Pick up where you left off";
  }
  if (els.homeHeroSubtitle) {
    els.homeHeroSubtitle.textContent = allDone
      ? "You have finished every lesson. Open Practice or Roadmap to keep your streak going."
      : `Next up: ${nextLesson.module ? moduleLabel(nextLesson.module) + " · " : ""}${nextLesson.title}`;
  }
  if (els.homeContinueLabel) {
    els.homeContinueLabel.textContent = allDone
      ? "Open Practice"
      : `Lesson ${nextLesson.number} · ${nextLesson.title}`;
  }
  if (els.homeProgressLessons) els.homeProgressLessons.textContent = `${completedLessons} / ${totalLessons}`;
  if (els.homeProgressProblems) els.homeProgressProblems.textContent = `${completedProblems} / ${allProblems.length}`;
  if (els.homeProgressMeter) els.homeProgressMeter.style.width = `${percent}%`;
  if (els.homeProgressPercent) els.homeProgressPercent.textContent = `${percent}%`;
}

function renderHomePathway() {
  if (!els.homePathwayList) return;
  els.homePathwayList.replaceChildren();

  const modules = moduleNames();
  let totalDone = 0;
  let totalLessons = 0;
  const candidates = [];

  modules.forEach((moduleName) => {
    const moduleLessons = LESSONS
      .map((lesson, index) => ({ lesson, index }))
      .filter(({ lesson }) => lesson.module === moduleName);
    if (!moduleLessons.length) return;

    const done = moduleLessons.filter(({ lesson }) => isLessonComplete(lesson)).length;
    const total = moduleLessons.length;
    totalDone += done;
    totalLessons += total;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const isModuleDone = done === total && total > 0;
    const firstIncomplete = moduleLessons.find(({ lesson }) => !isLessonComplete(lesson));

    candidates.push({
      moduleName,
      moduleLessons,
      firstIncomplete,
      done,
      total,
      percent,
      isModuleDone,
      orderIndex: candidates.length,
    });
  });

  const inProgress = candidates
    .filter((c) => c.done > 0 && !c.isModuleDone)
    .sort((a, b) => (b.percent - a.percent) || ((b.total - b.done) - (a.total - a.done)));

  let displayed;
  if (inProgress.length >= 2) {
    displayed = inProgress.slice(0, 2);
  } else if (inProgress.length === 1) {
    displayed = inProgress;
  } else {
    const fresh = candidates.find((c) => c.done === 0 && c.total > 0);
    if (fresh) {
      displayed = [fresh];
    } else {
      const lastDone = [...candidates].reverse().find((c) => c.isModuleDone);
      displayed = lastDone ? [lastDone] : [];
    }
  }

  displayed.forEach(({ moduleName, moduleLessons, firstIncomplete, done, total, percent, isModuleDone }) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = `home-pathway-row${isModuleDone ? " done" : ""}`;

    const title = document.createElement("strong");
    title.textContent = moduleLabel(moduleName);

    const count = document.createElement("span");
    count.className = "home-pathway-count";
    count.textContent = `${done} / ${total}`;

    const nextLesson = firstIncomplete || moduleLessons[0];
    const next = document.createElement("span");
    next.className = "home-pathway-next";
    const nextLabel = nextLesson?.lesson?.title || "All complete";
    const truncated = nextLabel.length > 36 ? `${nextLabel.slice(0, 33)}…` : nextLabel;
    next.textContent = isModuleDone ? "All complete" : `Next: ${truncated}`;

    const meter = document.createElement("div");
    meter.className = "meter";
    meter.dataset.thin = "";
    const fill = document.createElement("span");
    fill.style.width = `${percent}%`;
    meter.append(fill);

    row.append(title, count, next, meter);
    row.addEventListener("click", () => {
      const target = firstIncomplete || moduleLessons[0];
      activeIndex = target.index;
      location.hash = `${activeCourseId}/${target.lesson.slug}`;
    });

    els.homePathwayList.append(row);
  });

  if (els.homePathwaySummary) {
    els.homePathwaySummary.textContent = `${totalDone} / ${totalLessons} lessons done`;
  }
}

function renderRoadmapStats() {
  const problems = allRoadmapProblems();
  const solved = problems.filter(isRoadmapProblemSolved);
  const byDifficulty = (difficulty) => solved.filter((problemItem) => problemDifficulty(problemItem).toLowerCase() === difficulty).length;
  const counts = NEETCODE.counts;
  const total = problems.length || 150;

  els.roadmapEasyCount.textContent = `${byDifficulty("easy")}/${counts.easy}`;
  els.roadmapMediumCount.textContent = `${byDifficulty("medium")}/${counts.medium}`;
  els.roadmapHardCount.textContent = `${byDifficulty("hard")}/${counts.hard}`;
  els.roadmapSolvedCount.textContent = String(solved.length);
  setRing(els.roadmapRingEasy, byDifficulty("easy"), counts.easy, 52);
  setRing(els.roadmapRingMedium, byDifficulty("medium"), counts.medium, 46);
  setRing(els.roadmapRingHard, byDifficulty("hard"), counts.hard, 40);

  if (total !== 150) {
    els.roadmapSolvedCount.nextElementSibling.textContent = `/${total} Solved`;
  }
}

const ROADMAP_NODE_WIDTH = 196;
const ROADMAP_NODE_HEIGHT = 60;
const ROADMAP_COL_GAP = 32;
const ROADMAP_ROW_GAP = 40;
const ROADMAP_PADDING_X = 32;
const ROADMAP_PADDING_Y = 32;
const ROADMAP_STAGGER_THRESHOLD = 3;
const ROADMAP_STAGGER_OFFSET_Y = 16;

function computeRoadmapLayout(topics, edges) {
  const positions = new Map();
  if (!topics || !topics.length) {
    return { positions, width: 1240, height: 1120 };
  }

  const titles = topics.map((topic) => topic.title);
  const titleSet = new Set(titles);
  const adjacency = new Map(titles.map((title) => [title, []]));
  const reverse = new Map(titles.map((title) => [title, []]));
  edges.forEach(([from, to]) => {
    if (!titleSet.has(from) || !titleSet.has(to)) return;
    adjacency.get(from).push(to);
    reverse.get(to).push(from);
  });

  const depth = new Map();
  const queue = [];
  titles.forEach((title) => {
    if (reverse.get(title).length === 0) {
      depth.set(title, 0);
      queue.push(title);
    }
  });
  if (!queue.length) {
    depth.set(titles[0], 0);
    queue.push(titles[0]);
  }
  while (queue.length) {
    const current = queue.shift();
    const currentDepth = depth.get(current) ?? 0;
    adjacency.get(current).forEach((child) => {
      const candidate = currentDepth + 1;
      if (!depth.has(child) || candidate > depth.get(child)) {
        depth.set(child, candidate);
        queue.push(child);
      }
    });
  }
  titles.forEach((title) => {
    if (!depth.has(title)) depth.set(title, 0);
  });

  const rows = [];
  titles.forEach((title) => {
    const row = depth.get(title);
    if (!rows[row]) rows[row] = [];
    rows[row].push(title);
  });

  rows[0].sort((a, b) => titles.indexOf(a) - titles.indexOf(b));
  for (let r = 1; r < rows.length; r += 1) {
    const previousIndex = new Map(rows[r - 1].map((title, index) => [title, index]));
    rows[r].sort((a, b) => {
      const aParents = reverse.get(a).filter((parent) => previousIndex.has(parent));
      const bParents = reverse.get(b).filter((parent) => previousIndex.has(parent));
      const aKey = aParents.length
        ? aParents.reduce((sum, parent) => sum + previousIndex.get(parent), 0) / aParents.length
        : titles.indexOf(a);
      const bKey = bParents.length
        ? bParents.reduce((sum, parent) => sum + previousIndex.get(parent), 0) / bParents.length
        : titles.indexOf(b);
      if (aKey === bKey) return titles.indexOf(a) - titles.indexOf(b);
      return aKey - bKey;
    });
  }

  const isRowStaggered = (count) => count > ROADMAP_STAGGER_THRESHOLD;
  const staggerStep = Math.round(ROADMAP_NODE_WIDTH * 0.6) + Math.round(ROADMAP_COL_GAP / 2);
  const rowWidthFor = (count) => {
    if (!isRowStaggered(count)) {
      return count * ROADMAP_NODE_WIDTH + Math.max(0, count - 1) * ROADMAP_COL_GAP;
    }
    return (count - 1) * staggerStep + ROADMAP_NODE_WIDTH;
  };
  const rowThicknessFor = (count) => {
    if (!isRowStaggered(count)) return ROADMAP_NODE_HEIGHT;
    return ROADMAP_NODE_HEIGHT * 2 + ROADMAP_STAGGER_OFFSET_Y;
  };

  const widestRowWidth = rows.reduce((max, row) => Math.max(max, rowWidthFor(row.length)), 0);
  const canvasWidth = widestRowWidth + ROADMAP_PADDING_X * 2;

  const rowMeta = [];
  let cursorY = ROADMAP_PADDING_Y;
  rows.forEach((rowTitles, rowIndex) => {
    const count = rowTitles.length;
    const staggered = isRowStaggered(count);
    const rowWidth = rowWidthFor(count);
    const startX = (canvasWidth - rowWidth) / 2;
    rowTitles.forEach((title, columnIndex) => {
      let x;
      let y = cursorY;
      if (!staggered) {
        x = startX + columnIndex * (ROADMAP_NODE_WIDTH + ROADMAP_COL_GAP);
      } else {
        x = startX + columnIndex * staggerStep;
        if (columnIndex % 2 === 1) y = cursorY + ROADMAP_NODE_HEIGHT + ROADMAP_STAGGER_OFFSET_Y;
      }
      positions.set(title, [x, y]);
    });
    rowMeta.push({ staggered, startY: cursorY, thickness: rowThicknessFor(count) });
    cursorY += rowThicknessFor(count) + ROADMAP_ROW_GAP;
  });

  for (let r = 1; r < rows.length; r += 1) {
    const rowTitles = rows[r];
    if (rowMeta[r].staggered) continue;
    rowTitles.forEach((title, columnIndex) => {
      const parents = reverse.get(title).filter((parent) => positions.has(parent));
      if (!parents.length) return;
      const parentCenter = parents.reduce((sum, parent) => sum + positions.get(parent)[0], 0) / parents.length;
      const current = positions.get(title);
      const leftLimit = columnIndex === 0
        ? ROADMAP_PADDING_X
        : positions.get(rowTitles[columnIndex - 1])[0] + ROADMAP_NODE_WIDTH + ROADMAP_COL_GAP;
      const rightLimit = columnIndex === rowTitles.length - 1
        ? canvasWidth - ROADMAP_PADDING_X - ROADMAP_NODE_WIDTH
        : positions.get(rowTitles[columnIndex + 1])[0] - ROADMAP_NODE_WIDTH - ROADMAP_COL_GAP;
      const desired = parentCenter;
      const maxShift = 80;
      const minX = Math.max(leftLimit, current[0] - maxShift);
      const maxX = Math.min(rightLimit, current[0] + maxShift);
      const clamped = Math.min(Math.max(desired, minX), maxX);
      positions.set(title, [clamped, current[1]]);
    });
  }

  const canvasHeight = cursorY - ROADMAP_ROW_GAP + ROADMAP_PADDING_Y;

  return { positions, width: canvasWidth, height: canvasHeight };
}

let roadmapLayout = null;

function renderRoadmapSvg(svgEl = els.roadmapSvg, opts = {}) {
  if (!svgEl) return;
  svgEl.replaceChildren();
  if (!roadmapLayout) {
    roadmapLayout = computeRoadmapLayout(NEETCODE.topics, NEETCODE.edges);
  }
  const { positions, width, height } = roadmapLayout;
  svgEl.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svgEl.style.setProperty("--roadmap-width", `${width}px`);
  svgEl.style.setProperty("--roadmap-height", `${height}px`);

  NEETCODE.edges.forEach(([from, to]) => {
    const start = positions.get(from);
    const end = positions.get(to);
    if (!start || !end) return;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const x1 = start[0] + ROADMAP_NODE_WIDTH / 2;
    const y1 = start[1] + ROADMAP_NODE_HEIGHT;
    const x2 = end[0] + ROADMAP_NODE_WIDTH / 2;
    const y2 = end[1];
    const midY = (y1 + y2) / 2;
    path.setAttribute("class", "roadmap-edge");
    path.setAttribute("d", `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`);
    svgEl.append(path);
  });

  NEETCODE.topics.forEach((topic) => {
    const coords = positions.get(topic.title);
    if (!coords) return;
    const [x, y] = coords;
    const object = document.createElementNS("http://www.w3.org/2000/svg", "foreignObject");
    object.setAttribute("x", x);
    object.setAttribute("y", y);
    object.setAttribute("width", String(ROADMAP_NODE_WIDTH));
    object.setAttribute("height", String(ROADMAP_NODE_HEIGHT + 8));
    object.classList.add("roadmap-node");
    object.setAttribute("data-topic", topic.title);

    const card = document.createElement("button");
    card.type = "button";
    card.className = "roadmap-node-card";
    if (opts.mini) {
      card.addEventListener("click", () => {
        activeTopicTitle = topic.title;
        location.hash = "roadmap";
      });
    } else {
      card.addEventListener("click", () => openTopicDrawer(topic.title));
    }

    const label = document.createElement("strong");
    label.textContent = topic.label;
    const progress = document.createElement("progress");
    progress.max = topic.problems.length;
    progress.value = topic.problems.filter(isRoadmapProblemSolved).length;
    card.append(label, progress);
    object.append(card);
    svgEl.append(object);
  });
}

function renderTopicDrawer(topic) {
  if (!topic) {
    els.topicDrawer.hidden = true;
    return;
  }

  const solved = topic.problems.filter(isRoadmapProblemSolved).length;
  els.topicDrawer.hidden = false;
  els.topicTitle.textContent = topic.label;
  els.topicProgress.textContent = `(${solved} / ${topic.problems.length})`;
  els.topicMeter.style.width = `${topic.problems.length ? (solved / topic.problems.length) * 100 : 0}%`;
  renderPrereqs(topic);
  renderTopicProblems(topic);
}

function renderPrereqs(topic) {
  const prereqs = prerequisitesForTopic(topic.title);
  els.topicPrereqs.replaceChildren();
  prereqs.forEach((item) => {
    const card = document.createElement("label");
    card.className = "prereq-card";
    const title = document.createElement("strong");
    title.textContent = item.title;
    const course = document.createElement("span");
    course.textContent = item.course;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(state.tasks[`prereq:${topic.title}:${item.title}`]);
    checkbox.addEventListener("change", () => {
      state.tasks[`prereq:${topic.title}:${item.title}`] = checkbox.checked;
      saveState();
    });
    card.append(title, course, checkbox);
    els.topicPrereqs.append(card);
  });
}

function renderTopicProblems(topic) {
  els.topicProblemList.replaceChildren();
  topic.problems.forEach((problemItem) => {
    const row = document.createElement("tr");
    if (isRoadmapProblemSolved(problemItem)) {
      row.className = "active-problem-row";
    }

    const statusCell = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isRoadmapProblemSolved(problemItem);
    checkbox.addEventListener("change", () => {
      setRoadmapProblemSolved(problemItem, checkbox.checked);
      renderRoadmapStats();
      renderCalendar();
      renderTopicDrawer(topic);
      updateNodeProgress(topic.title);
    });
    statusCell.append(checkbox);

    const starCell = document.createElement("td");
    const star = document.createElement("button");
    star.type = "button";
    star.className = `star-button ${isProblemStarred(problemItem) ? "active" : ""}`;
    star.append(starIcon());
    star.addEventListener("click", () => {
      setProblemStarred(problemItem, !isProblemStarred(problemItem));
      renderTopicDrawer(topic);
    });
    starCell.append(star);

    const problemCell = document.createElement("td");
    const problemButton = document.createElement("button");
    problemButton.type = "button";
    problemButton.className = "problem-title-link";
    problemButton.textContent = displayProblemTitle(problemItem);
    problemButton.addEventListener("click", () => openProblemWorkspace(problemItem.slug));
    problemCell.append(problemButton);

    const difficultyCell = document.createElement("td");
    const difficulty = document.createElement("span");
    difficulty.className = `difficulty ${problemDifficulty(problemItem).toLowerCase()}`;
    difficulty.textContent = problemDifficulty(problemItem);
    difficultyCell.append(difficulty);

    const solutionCell = document.createElement("td");
    const solutionButton = document.createElement("button");
    solutionButton.type = "button";
    solutionButton.className = "problem-file-button";
    solutionButton.append(fileIcon());
    solutionButton.addEventListener("click", () => openProblemWorkspace(problemItem.slug, "solution"));
    solutionCell.append(solutionButton);

    row.append(statusCell, starCell, problemCell, difficultyCell, solutionCell);
    els.topicProblemList.append(row);
  });
}

function roadmapCalendarTargets() {
  return {
    grid: els.calendarGrid,
    month: els.calendarMonth,
    day: els.streakDay,
    current: els.currentStreak,
    best: els.bestStreak,
  };
}

function homeCalendarTargets() {
  return {
    grid: els.homeCalendarGrid,
    month: els.homeCalendarMonth,
    day: els.homeStreakDay,
    current: els.homeCurrentStreak,
    best: els.homeBestStreak,
  };
}

function activeCalendarTargets() {
  if (activeView === "home") return homeCalendarTargets();
  return roadmapCalendarTargets();
}

function renderCalendar(year = activeCalendar.year, month = activeCalendar.month, targets = activeCalendarTargets()) {
  if (!targets || !targets.grid) return;
  targets.grid.replaceChildren();
  const today = new Date();
  const displayed = new Date(year, month, 1);
  const monthLabel = displayed.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  if (targets.month) targets.month.textContent = monthLabel;
  if (targets.day) targets.day.textContent = `Day ${today.getDate()}`;
  const streak = streakStats();
  if (targets.current) targets.current.textContent = String(streak.current);
  if (targets.best) targets.best.textContent = String(streak.best);

  const labels = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  labels.forEach((label, columnIndex) => {
    const headerCell = document.createElement("span");
    headerCell.className = `cal-header${columnIndex === 0 || columnIndex === 6 ? " weekend" : ""}`;
    headerCell.textContent = label;
    targets.grid.append(headerCell);
  });

  const firstDay = displayed.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  for (let index = 0; index < firstDay; index += 1) {
    const cell = document.createElement("span");
    const dayNumber = prevMonthDays - firstDay + 1 + index;
    cell.textContent = String(dayNumber);
    cell.className = `out-of-month${index === 0 || index === 6 ? " weekend" : ""}`;
    targets.grid.append(cell);
  }

  for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber += 1) {
    const cell = document.createElement("span");
    cell.textContent = String(dayNumber);
    const columnIndex = (firstDay + dayNumber - 1) % 7;
    const cellDate = new Date(year, month, dayNumber);
    const dateKey = localDateKey(cellDate);
    const classes = [];
    if (columnIndex === 0 || columnIndex === 6) classes.push("weekend");
    if (state.streak.dates[dateKey]) classes.push("cal-active");
    if (year === today.getFullYear() && month === today.getMonth() && dayNumber === today.getDate()) {
      classes.push("today");
    }
    if (classes.length) cell.className = classes.join(" ");
    cell.dataset.date = dateKey;
    if (classes.includes("cal-active")) {
      cell.title = `${cellDate.toLocaleDateString(undefined, { dateStyle: "medium" })} — active`;
    }
    targets.grid.append(cell);
  }

  const usedCells = firstDay + daysInMonth;
  const trailing = Math.max(0, 42 - usedCells);
  for (let index = 0; index < trailing; index += 1) {
    const cell = document.createElement("span");
    cell.textContent = String(index + 1);
    const columnIndex = (usedCells + index) % 7;
    cell.className = `out-of-month${columnIndex === 0 || columnIndex === 6 ? " weekend" : ""}`;
    targets.grid.append(cell);
  }
}

function streakStats() {
  const dates = Object.keys(state.streak.dates).sort();
  const set = new Set(dates);
  let current = 0;
  const cursor = new Date();
  while (set.has(localDateKey(cursor))) {
    current += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  let best = 0;
  let run = 0;
  let previous = null;
  dates.forEach((date) => {
    const currentDate = new Date(`${date}T00:00:00`);
    const expected = previous ? new Date(previous) : null;
    if (expected) expected.setDate(expected.getDate() + 1);
    run = expected && currentDate.getTime() === expected.getTime() ? run + 1 : 1;
    best = Math.max(best, run);
    previous = currentDate;
  });
  return { current, best };
}

function updateClock() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const remaining = Math.max(0, end.getTime() - now.getTime());
  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  const text = `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
  if (els.streakTime) els.streakTime.textContent = text;
  if (els.homeStreakTime) els.homeStreakTime.textContent = text;
}

function setRing(circle, value, max, radius) {
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (max ? Math.min(value / max, 1) * circumference : 0);
  circle.style.strokeDasharray = `${circumference}`;
  circle.style.strokeDashoffset = `${offset}`;
}

function openTopicDrawer(topicTitle) {
  activeTopicTitle = topicTitle;
  renderTopicDrawer(topicByTitle(topicTitle));
}

function closeTopicDrawer() {
  activeTopicTitle = null;
  els.topicDrawer.hidden = true;
}

function updateNodeProgress(topicTitle) {
  const topic = topicByTitle(topicTitle);
  if (!topic) return;
  const progress = els.roadmapSvg.querySelector(`.roadmap-node[data-topic="${cssEscape(topicTitle)}"] progress`);
  if (progress) {
    progress.value = topic.problems.filter(isRoadmapProblemSolved).length;
  }
}

function currentCalendar() {
  const today = new Date();
  return { year: today.getFullYear(), month: today.getMonth() };
}

function moveCalendar(offset) {
  const next = new Date(activeCalendar.year, activeCalendar.month + offset, 1);
  activeCalendar = { year: next.getFullYear(), month: next.getMonth() };
  state.calendar = activeCalendar;
  saveState();
  renderCalendar(activeCalendar.year, activeCalendar.month, activeCalendarTargets());
}

function confirmResetRoadmap() {
  showRoadmapDialog(
    "Reset Roadmap",
    "This clears roadmap and course problem checkboxes plus prerequisite checkboxes. Course video/task progress and your saved code files stay untouched.",
    () => {
      const roadmapSlugs = new Set(allRoadmapProblems().map((problemItem) => problemItem.slug));
      Object.keys(state.problems).forEach((key) => {
        const lessonProblemSlug = key.split(":problem:")[1];
        if (key.startsWith("roadmap:problem:") || roadmapSlugs.has(lessonProblemSlug)) {
          delete state.problems[key];
        }
      });
      Object.keys(state.tasks).forEach((key) => {
        if (key.startsWith("prereq:")) {
          delete state.tasks[key];
        }
      });
      saveState();
      renderRoadmapStats();
      renderTopicDrawer(topicByTitle(activeTopicTitle));
      renderRoadmapSvg();
    },
  );
}

function showRoadmapAbout() {
  showRoadmapDialog(
    "About Roadmap",
    "This graph tracks the NeetCode 150 learning order. Click a topic node to open its prerequisites and problems, then click a problem to solve it in the local workspace.",
  );
}

function showRoadmapSettings() {
  showRoadmapDialog(
    "Roadmap Settings",
    "The local roadmap currently keeps the graph static so progress updates do not wipe your place. Drag, pan, and zoom controls can be added later without changing the problem data.",
  );
}

function showRoadmapDialog(title, text, onConfirm = null) {
  els.roadmapDialogTitle.textContent = title;
  els.roadmapDialogBody.textContent = text;
  els.roadmapDialogConfirm.hidden = !onConfirm;
  els.roadmapDialogConfirm.onclick = () => {
    if (onConfirm) {
      onConfirm();
    }
    els.roadmapDialog.close();
  };
  els.roadmapDialog.showModal();
}

function renderProblemWorkspace() {
  const problemItem = findProblem(activeWorkspaceSlug) || findProblem("contains-duplicate");
  if (!problemItem) return;

  activeWorkspaceSlug = problemItem.slug;
  document.title = `${displayProblemTitle(problemItem)} - Problem Workspace`;
  els.languageSelect.value = activeLanguage;
  els.problemTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.problemTab === activeProblemTab);
  });

  renderProblemContent(problemItem);
  renderWorkspaceCase(problemItem);
  loadWorkspaceCode(problemItem);
}

function renderProblemContent(problemItem) {
  const details = problemDetails(problemItem);
  els.problemContent.replaceChildren();

  if (activeProblemTab === "solution") {
    els.problemContent.append(solutionTabContent(problemItem, details));
    return;
  }

  if (activeProblemTab === "submissions") {
    els.problemContent.append(emptyPanel("No local submission history yet. Submit from the editor to mark this problem complete."));
    return;
  }

  if (activeProblemTab === "discuss") {
    els.problemContent.append(discussTabContent());
    return;
  }

  const fragment = document.createDocumentFragment();
  const title = document.createElement("h1");
  title.textContent = displayProblemTitle(problemItem);
  const meta = document.createElement("div");
  meta.className = "problem-meta-row";
  meta.append(tag(details.difficulty, details.difficulty.toLowerCase()));
  details.topics.forEach((topic) => meta.append(tag(topic)));
  if (details.acceptance) {
    meta.append(tag(`Acceptance ${details.acceptance}`));
  }

  const prompt = document.createElement("p");
  prompt.textContent = details.prompt;
  fragment.append(title, meta, prompt);

  details.examples.forEach((example, index) => {
    const block = document.createElement("section");
    block.className = "example-block";
    const heading = document.createElement("strong");
    heading.textContent = `Example ${index + 1}:`;
    const code = document.createElement("code");
    code.textContent = `Input: ${example.input}\nOutput: ${example.output}`;
    block.append(heading, code);
    fragment.append(block);
  });

  const constraintsTitle = document.createElement("h2");
  constraintsTitle.textContent = "Constraints";
  const list = document.createElement("ul");
  details.constraints.forEach((constraint) => {
    const item = document.createElement("li");
    const code = document.createElement("span");
    code.className = "inline-code";
    code.textContent = constraint;
    item.append(code);
    list.append(item);
  });
  fragment.append(constraintsTitle, list);
  fragment.append(
    accordionRow("Topics", details.topics.join(", ")),
    accordionRow("Recommended Time & Space Complexity", details.target),
    ...details.hints.map((hint, index) => accordionRow(`Hint ${index + 1}`, hint)),
  );
  els.problemContent.append(fragment);
}

function solutionTabContent(problemItem, details) {
  const wrap = document.createElement("div");
  const title = document.createElement("h1");
  title.textContent = "Solution";
  const prereq = document.createElement("section");
  prereq.className = "solution-card";
  const prereqTopic = roadmapTopicForProblem(problemItem)?.title || details.topics[0] || "DSA";
  const prereqItems = prerequisitesForTopic(prereqTopic).map((item) => `${item.title} - ${item.course}`).join("; ");
  const prereqHeading = document.createElement("strong");
  prereqHeading.textContent = "Prerequisites";
  const prereqText = document.createElement("p");
  prereqText.textContent = prereqItems;
  prereq.append(prereqHeading, prereqText);
  const approach = document.createElement("section");
  approach.className = "solution-card";
  const heading = document.createElement("h2");
  heading.textContent = details.solutionTitle || `${details.topics[0] || "Problem"} approach`;
  const text = document.createElement("p");
  text.textContent = details.explanation || details.target;
  const complexity = document.createElement("p");
  complexity.textContent = details.complexity || details.target;
  approach.append(heading, text, complexity);

  const code = document.createElement("section");
  code.className = "example-block";
  const label = document.createElement("strong");
  label.textContent = `${LANGUAGE_LABELS[activeLanguage]} starter`;
  const block = document.createElement("code");
  block.textContent = starterCode(problemItem, activeLanguage);
  code.append(label, block);
  wrap.append(title, prereq, approach, code);
  return wrap;
}

function discussTabContent() {
  const wrap = document.createElement("div");
  const title = document.createElement("h1");
  title.textContent = "Discuss";
  const prompt = document.createElement("section");
  prompt.className = "discussion-card";
  prompt.innerHTML = "<strong>Sign in to join the discussion</strong><p>This local build keeps discussion read-only for now.</p>";
  const row = document.createElement("section");
  row.className = "discussion-card";
  row.innerHTML = "<strong>Local note</strong><p>Use this tab later for your own comments, mistakes, and alternate solutions.</p>";
  wrap.append(title, prompt, row);
  return wrap;
}

function emptyPanel(text) {
  const panel = document.createElement("section");
  panel.className = "submission-empty";
  panel.textContent = text;
  return panel;
}

function renderWorkspaceCase(problemItem) {
  const details = problemDetails(problemItem);
  els.caseInputLabel.textContent = details.caseLabel;
  if (!els.caseInput.value || workspaceLoadKey === "") {
    els.caseInput.value = details.sampleCase;
  }
}

async function loadWorkspaceCode(problemItem) {
  const key = `${problemItem.slug}:${activeLanguage}`;
  if (workspaceLoadKey === key) return;
  workspaceLoadKey = key;
  els.workspaceOutput.textContent = "Loading local solution file...";
  const solutionPath = workspaceSolutionPath(problemItem, activeLanguage);

  try {
    const code = await readSolutionFile(solutionPath);
    if (workspaceLoadKey !== key) return;
    const starter = starterCode(problemItem, activeLanguage);
    if (workspaceEditor) workspaceEditor.setValue(codeForEditor(code, starter, problemItem, activeLanguage));
    els.workspaceOutput.textContent = "Ready. Run checks sample cases; Submit checks the local test suite.";
  } catch {
    if (workspaceLoadKey !== key) return;
    if (workspaceEditor) workspaceEditor.setValue(starterCode(problemItem, activeLanguage));
    els.workspaceOutput.textContent = "Ready. This starter will be saved when you run or submit.";
  }
  updateCursorPosition();
}

function codeForEditor(code, starter, problemItem, language) {
  const trimmed = code.trim();
  if (hasStarterMethod(code, problemItem, language)) return code;
  if (hasKnownStarter(problemItem, language)) return starter;
  return `${trimmed ? `${trimmed}\n\n` : ""}${starter}`;
}

function hasKnownStarter(problemItem, language) {
  return Boolean(
    STARTER_TEMPLATES[language]?.[problemItem.slug]
    || STARTER_SIGNATURES[language]?.[problemItem.slug]
  );
}

function hasStarterMethod(code, problemItem, language) {
  const starter = STARTER_SIGNATURES[language]?.[problemItem.slug] || STARTER_TEMPLATES[language]?.[problemItem.slug];
  if (!starter) return /\bclass\s+Solution\b/.test(code);
  const methodPattern = language === "java" ? /\bpublic\s+[\w<>\[\], ?]+\s+(\w+)\s*\(/g : /\bdef\s+(\w+)\s*\(/g;
  const classPattern = /\bclass\s+(\w+)\b/g;
  const methodNames = [...starter.matchAll(methodPattern)].map((match) => match[1]);
  const classNames = [...starter.matchAll(classPattern)]
    .map((match) => match[1])
    .filter((name) => !["ListNode", "TreeNode", "Node", "Interval", "Solution"].includes(name));
  return (
    methodNames.some((methodName) => new RegExp(`\\b${methodName}\\s*\\(`).test(code))
    || classNames.some((className) => new RegExp(`\\bclass\\s+${className}\\b`).test(code))
  );
}

async function saveWorkspaceCode(problemItem) {
  if (!desktopApi()) {
    els.workspaceOutput.textContent = "Saving and running are available in the desktop app.";
    return false;
  }

  try {
    const code = workspaceEditor ? workspaceEditor.getValue() : "";
    await window.dsaCourse.saveSolution(workspaceSolutionPath(problemItem, activeLanguage), code);
    return true;
  } catch (error) {
    els.workspaceOutput.textContent = `Save failed:\n${error.message}`;
    return false;
  }
}

async function runWorkspaceProblem(mode) {
  const problemItem = findProblem(activeWorkspaceSlug);
  if (!problemItem) return;
  const saved = await saveWorkspaceCode(problemItem);
  if (!saved) return;

  const workspaceCtx = {
    languageLabel: LANGUAGE_LABELS[activeLanguage],
    problemTitle: displayProblemTitle(problemItem),
    runningLabel: `${mode === "submit" ? "Submitting" : "Running"} ${displayProblemTitle(problemItem)}...`,
  };
  renderTestResults(els.workspaceOutput, { status: "running" }, workspaceCtx);
  try {
    const result = await window.dsaCourse.runTests(problemItem.slug, activeLanguage, mode);
    const parsed = parseTestRunOutput(result.output || "");
    if (!result.output && result.code !== 0 && result.code !== null) {
      parsed.extraLines.push(`Finished with exit code ${result.code}`);
      if (parsed.status === "pass") parsed.status = "error";
    }
    renderTestResults(els.workspaceOutput, parsed, workspaceCtx);
    if (result.ok && mode === "submit") {
      setRoadmapProblemSolved(problemItem, true);
      markCourseProblemSolved(problemItem);
      renderRoadmapStats();
      renderStats();
      renderCalendar();
      const topic = roadmapTopicForProblem(problemItem);
      if (topic) {
        updateNodeProgress(topic.title);
      }
      if (state.settings.celebrationAnimation) {
        launchConfetti();
      }
    }
  } catch (error) {
    renderTestResults(
      els.workspaceOutput,
      {
        status: "error",
        cases: [],
        extraLines: [error.message],
        runnerErrorMessage: error.message,
        raw: error.message,
      },
      workspaceCtx,
    );
  }
}

function openProblemWorkspace(slug, tab = "question") {
  activeProblemTab = tab;
  activeWorkspaceSlug = slug;
  workspaceLoadKey = "";
  hintCursor = 0;
  if (els.hintPanel) els.hintPanel.hidden = true;
  location.hash = `problem/${slug}`;
}

function formatWorkspaceCode() {
  if (!workspaceEditor) return;
  const tabSize = Number(state.settings.editorTabSize) || 4;
  const tab = " ".repeat(tabSize);
  const current = workspaceEditor.getValue();
  const lines = current.replace(/\t/g, tab).split("\n");
  const cleaned = lines.map((line) => line.replace(/\s+$/, "")).join("\n").trimEnd() + "\n";
  if (cleaned !== current) workspaceEditor.setValue(cleaned);
  updateCursorPosition();
}

function resetWorkspaceCode() {
  const problemItem = findProblem(activeWorkspaceSlug);
  if (!problemItem) return;
  if (workspaceEditor) workspaceEditor.setValue(starterCode(problemItem, activeLanguage));
  els.workspaceOutput.textContent = "Starter restored. Run or Submit to save it.";
  updateCursorPosition();
}

function updateCursorPosition() {
  if (!els.cursorPosition) return;
  if (!workspaceEditor) {
    els.cursorPosition.textContent = "Ln 1, Col 1";
    return;
  }
  const cmState = workspaceEditor.view.state;
  const head = cmState.selection.main.head;
  const line = cmState.doc.lineAt(head);
  els.cursorPosition.textContent = `Ln ${line.number}, Col ${head - line.from + 1}`;
}

function handleGlobalShortcut(event) {
  if (activeView === "course" && event.altKey && event.key === "ArrowRight") {
    event.preventDefault();
    setActiveLesson(Math.min(LESSONS.length - 1, activeIndex + 1));
  }
  if (activeView === "course" && event.altKey && event.key === "ArrowLeft") {
    event.preventDefault();
    setActiveLesson(Math.max(0, activeIndex - 1));
  }
  if (activeView === "course" && event.altKey && event.key.toLowerCase() === "m") {
    event.preventDefault();
    els.markLessonDone.click();
  }
  if (activeView === "problem" && event.altKey && event.shiftKey && event.key.toLowerCase() === "f") {
    event.preventDefault();
    formatWorkspaceCode();
  }
  if (activeView === "problem" && event.altKey && event.key === "-") {
    event.preventDefault();
    toggleConsoleFold();
  }
}

function showEditorSettings() {
  initializeEditorSettingsControls();
  els.editorSettingsDialog.showModal();
}

function initializeEditorSettingsControls() {
  els.editorFontSize.value = state.settings.editorFontSize;
  els.editorTabSize.value = state.settings.editorTabSize;
  els.celebrationToggle.checked = state.settings.celebrationAnimation;
  applyEditorSettings();
}

function applyEditorSettingsFromControls() {
  state.settings.editorFontSize = els.editorFontSize.value;
  state.settings.editorTabSize = els.editorTabSize.value;
  state.settings.celebrationAnimation = els.celebrationToggle.checked;
  saveState();
  applyEditorSettings();
}

function applyEditorSettings() {
  const fontSize = Number(state.settings.editorFontSize) || 14;
  const tabSize = Number(state.settings.editorTabSize) || 4;
  if (workspaceEditor) {
    workspaceEditor.setFontSize(fontSize);
    workspaceEditor.setTabSize(tabSize);
  }
  if (lessonEditor) {
    lessonEditor.setFontSize(fontSize);
    lessonEditor.setTabSize(tabSize);
  }
}

function toggleWorkspaceFullscreen() {
  const isFull = els.problemWorkspace.classList.toggle("workspace-fullscreen");
  els.workspaceFullscreen.textContent = isFull ? "Split" : "Full";
}

let screenshotToastTimer = null;
let screenshotResetTimer = null;

function showScreenshotToast(message, isError = false) {
  const toast = els.screenshotToast;
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle("is-error", Boolean(isError));
  toast.hidden = false;
  requestAnimationFrame(() => {
    toast.setAttribute("data-visible", "true");
  });
  if (screenshotToastTimer) clearTimeout(screenshotToastTimer);
  screenshotToastTimer = setTimeout(() => {
    toast.removeAttribute("data-visible");
    setTimeout(() => { toast.hidden = true; }, 200);
  }, 1600);
}

async function copyWorkspaceScreenshot() {
  const button = els.screenshotButton;
  if (!button) return;
  const api = window.dsaCourse;
  if (!api || typeof api.copyScreenshot !== "function") {
    showScreenshotToast("Screenshot unavailable", true);
    return;
  }

  button.disabled = true;
  const originalLabel = button.querySelector(".screenshot-fab-label");
  const originalText = originalLabel ? originalLabel.textContent : "";
  if (originalLabel) originalLabel.textContent = "Capturing…";

  try {
    const result = await api.copyScreenshot();
    if (result && result.ok) {
      button.classList.add("is-success");
      if (originalLabel) originalLabel.textContent = "Copied";
      showScreenshotToast("Screenshot copied to clipboard");
    } else {
      if (originalLabel) originalLabel.textContent = originalText || "Screenshot";
      showScreenshotToast(
        (result && result.error) ? `Copy failed: ${result.error}` : "Copy failed",
        true,
      );
    }
  } catch (error) {
    if (originalLabel) originalLabel.textContent = originalText || "Screenshot";
    showScreenshotToast(`Copy failed: ${error && error.message ? error.message : error}`, true);
  } finally {
    if (screenshotResetTimer) clearTimeout(screenshotResetTimer);
    screenshotResetTimer = setTimeout(() => {
      button.disabled = false;
      button.classList.remove("is-success");
      if (originalLabel) originalLabel.textContent = originalText || "Screenshot";
    }, 1400);
  }
}

const WORKSPACE_MIN_PX = 420;
const WORKSPACE_NUDGE_PX = 24;

function setupWorkspaceResizer() {
  const resizer = els.workspaceResizer;
  const workspace = els.problemWorkspace;
  if (!resizer || !workspace) return;

  applyWorkspaceLeftPercent(getStoredWorkspacePercent());

  let dragPointerId = null;

  const onPointerMove = (event) => {
    if (event.pointerId !== dragPointerId) return;
    const rect = workspace.getBoundingClientRect();
    if (rect.width <= 0) return;
    const minPx = WORKSPACE_MIN_PX;
    const maxPx = Math.max(minPx + 1, rect.width - minPx);
    const rawPx = event.clientX - rect.left;
    const clampedPx = Math.min(Math.max(rawPx, minPx), maxPx);
    applyWorkspaceLeftPercent((clampedPx / rect.width) * 100, { persist: false });
  };

  const endDrag = (event) => {
    if (dragPointerId === null) return;
    if (event && event.pointerId !== undefined && event.pointerId !== dragPointerId) return;
    try { resizer.releasePointerCapture(dragPointerId); } catch { /* noop */ }
    dragPointerId = null;
    resizer.classList.remove("dragging");
    document.body.classList.remove("workspace-resizing");
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", endDrag);
    window.removeEventListener("pointercancel", endDrag);
    persistWorkspaceLeftPercent();
  };

  resizer.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (workspace.classList.contains("workspace-fullscreen")) return;
    dragPointerId = event.pointerId;
    try { resizer.setPointerCapture(event.pointerId); } catch { /* noop */ }
    resizer.classList.add("dragging");
    document.body.classList.add("workspace-resizing");
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    event.preventDefault();
  });

  resizer.addEventListener("dblclick", () => {
    applyWorkspaceLeftPercent(45);
  });

  resizer.addEventListener("keydown", (event) => {
    const rect = workspace.getBoundingClientRect();
    if (rect.width <= 0) return;
    let nextPercent = null;
    if (event.key === "ArrowLeft") {
      nextPercent = (currentLeftPx(rect) - WORKSPACE_NUDGE_PX) / rect.width * 100;
    } else if (event.key === "ArrowRight") {
      nextPercent = (currentLeftPx(rect) + WORKSPACE_NUDGE_PX) / rect.width * 100;
    } else if (event.key === "Home") {
      nextPercent = 35;
    } else if (event.key === "End") {
      nextPercent = 65;
    } else {
      return;
    }
    event.preventDefault();
    applyWorkspaceLeftPercent(nextPercent);
  });

  window.addEventListener("resize", clampWorkspaceLeftPercent);
}

function currentLeftPx(rect) {
  const percent = getStoredWorkspacePercent();
  return rect.width * (percent / 100);
}

function getStoredWorkspacePercent() {
  const raw = Number(state.settings.workspaceLeftPercent);
  return Number.isFinite(raw) ? raw : 45;
}

function applyWorkspaceLeftPercent(percent, { persist = true } = {}) {
  const workspace = els.problemWorkspace;
  if (!workspace) return;
  const rect = workspace.getBoundingClientRect();
  let next = Number(percent);
  if (!Number.isFinite(next)) next = 45;
  if (rect.width > 0) {
    const minPercent = (WORKSPACE_MIN_PX / rect.width) * 100;
    const maxPercent = 100 - minPercent;
    if (minPercent < maxPercent) {
      next = Math.min(Math.max(next, minPercent), maxPercent);
    } else {
      next = 50;
    }
  } else {
    next = Math.min(Math.max(next, 15), 85);
  }
  workspace.style.setProperty("--ws-left", `${next.toFixed(3)}%`);
  state.settings.workspaceLeftPercent = next;
  if (persist) saveState();
}

function persistWorkspaceLeftPercent() {
  saveState();
}

function clampWorkspaceLeftPercent() {
  applyWorkspaceLeftPercent(getStoredWorkspacePercent(), { persist: false });
}

const CONSOLE_MIN_PX = 96;
const CONSOLE_DEFAULT_PX = 240;
const CONSOLE_EDITOR_RESERVE_PX = 180;
const CONSOLE_NUDGE_PX = 20;

function getStoredConsoleHeight() {
  const raw = Number(state.settings.consoleHeight);
  return Number.isFinite(raw) && raw > 0 ? raw : CONSOLE_DEFAULT_PX;
}

function getConsolePanelEl() {
  return els.consoleResizer ? els.consoleResizer.nextElementSibling : null;
}

function getMaxConsoleHeight() {
  const panel = getConsolePanelEl();
  if (!panel) return CONSOLE_DEFAULT_PX;
  const idePane = panel.parentElement;
  if (!idePane) return CONSOLE_DEFAULT_PX;
  const paneRect = idePane.getBoundingClientRect();
  if (paneRect.height <= 0) return CONSOLE_DEFAULT_PX;
  return Math.max(CONSOLE_MIN_PX + 1, paneRect.height - CONSOLE_EDITOR_RESERVE_PX);
}

function applyConsoleHeight(heightPx, { persist = true } = {}) {
  const panel = getConsolePanelEl();
  if (!panel) return;
  let next = Number(heightPx);
  if (!Number.isFinite(next)) next = CONSOLE_DEFAULT_PX;
  const max = getMaxConsoleHeight();
  next = Math.min(Math.max(next, CONSOLE_MIN_PX), max);
  panel.style.setProperty("--console-height", `${next}px`);
  state.settings.consoleHeight = next;
  if (persist) saveState();
}

function setupConsoleResizer() {
  const resizer = els.consoleResizer;
  const panel = getConsolePanelEl();
  if (!resizer || !panel) return;

  applyConsoleHeight(getStoredConsoleHeight(), { persist: false });
  syncConsoleResizerVisibility();

  let dragPointerId = null;

  const onPointerMove = (event) => {
    if (event.pointerId !== dragPointerId) return;
    const idePane = panel.parentElement;
    if (!idePane) return;
    const paneRect = idePane.getBoundingClientRect();
    if (paneRect.height <= 0) return;
    const nextHeight = paneRect.bottom - event.clientY;
    applyConsoleHeight(nextHeight, { persist: false });
  };

  const endDrag = (event) => {
    if (dragPointerId === null) return;
    if (event && event.pointerId !== undefined && event.pointerId !== dragPointerId) return;
    try { resizer.releasePointerCapture(dragPointerId); } catch { /* noop */ }
    dragPointerId = null;
    resizer.classList.remove("dragging");
    document.body.classList.remove("console-resizing");
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", endDrag);
    window.removeEventListener("pointercancel", endDrag);
    saveState();
  };

  resizer.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (panel.classList.contains("folded")) return;
    const workspace = els.problemWorkspace;
    if (workspace && workspace.classList.contains("workspace-fullscreen")) return;
    dragPointerId = event.pointerId;
    try { resizer.setPointerCapture(event.pointerId); } catch { /* noop */ }
    resizer.classList.add("dragging");
    document.body.classList.add("console-resizing");
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    event.preventDefault();
  });

  resizer.addEventListener("dblclick", () => {
    applyConsoleHeight(CONSOLE_DEFAULT_PX);
  });

  resizer.addEventListener("keydown", (event) => {
    if (panel.classList.contains("folded")) return;
    let next = null;
    if (event.key === "ArrowUp") {
      next = getStoredConsoleHeight() + CONSOLE_NUDGE_PX;
    } else if (event.key === "ArrowDown") {
      next = getStoredConsoleHeight() - CONSOLE_NUDGE_PX;
    } else if (event.key === "Home") {
      next = CONSOLE_MIN_PX;
    } else if (event.key === "End") {
      next = getMaxConsoleHeight();
    } else {
      return;
    }
    event.preventDefault();
    applyConsoleHeight(next);
  });

  window.addEventListener("resize", () => {
    applyConsoleHeight(getStoredConsoleHeight(), { persist: false });
  });
}

function syncConsoleResizerVisibility() {
  const resizer = els.consoleResizer;
  const panel = getConsolePanelEl();
  if (!resizer || !panel) return;
  resizer.classList.toggle("is-hidden", panel.classList.contains("folded"));
}

function addSolutionTab() {
  solutionTabCount += 1;
  const tab = document.createElement("button");
  tab.type = "button";
  tab.textContent = `Solution ${solutionTabCount}`;
  tab.addEventListener("click", () => {
    document.querySelectorAll(".solution-tabs button").forEach((button) => {
      if (button.textContent.startsWith("Solution")) {
        button.classList.remove("active");
      }
    });
    tab.classList.add("active");
    els.workspaceOutput.textContent = `${tab.textContent} selected. This local build keeps one saved file per problem and language.`;
  });
  els.addSolutionTab.before(tab);
  tab.click();
}

function showNeetBotTip() {
  const problemItem = findProblem(activeWorkspaceSlug);
  if (!problemItem) return;
  const details = problemDetails(problemItem);
  els.workspaceOutput.textContent = [
    `NeetBot local guide: ${details.title}`,
    details.target,
    `First hint: ${details.hints[0]}`,
  ].join("\n");
}

function openHintPanel() {
  const problemItem = findProblem(activeWorkspaceSlug);
  if (!problemItem) return;
  const hints = (problemDetails(problemItem) || {}).hints || [];
  if (!hints.length) {
    els.hintPanel.hidden = false;
    els.hintCounter.textContent = "No hints available";
    els.hintText.textContent = "No hints have been added for this problem yet.";
    els.prevHintBtn.disabled = true;
    els.nextHintBtn.disabled = true;
    return;
  }
  hintCursor = Math.max(0, Math.min(hintCursor, hints.length - 1));
  els.hintPanel.hidden = false;
  renderHintPanel();
}

function renderHintPanel() {
  const problemItem = findProblem(activeWorkspaceSlug);
  if (!problemItem) return;
  const hints = (problemDetails(problemItem) || {}).hints || [];
  if (!hints.length) return;
  const index = Math.max(0, Math.min(hintCursor, hints.length - 1));
  els.hintCounter.textContent = `Hint ${index + 1} / ${hints.length}`;
  els.hintText.textContent = hints[index];
  els.prevHintBtn.disabled = index === 0;
  els.nextHintBtn.disabled = index === hints.length - 1;
}

function toggleConsoleFold() {
  const panel = els.foldConsole.closest(".console-panel");
  const folded = panel.classList.toggle("folded");
  els.foldConsole.textContent = folded ? "Console ▼" : "Console ▲";
  if (!folded) applyConsoleHeight(getStoredConsoleHeight(), { persist: false });
  syncConsoleResizerVisibility();
}

function showLanguageInfo() {
  const message = activeLanguage === "java"
    ? "Java runs with javac/java through the local test harness. Keep the class named Solution and use the method signature from the starter."
    : "Python runs through the local test harness. Keep the class named Solution and use the method signature from the starter.";
  els.workspaceOutput.textContent = message;
}

function launchConfetti() {
  els.confettiLayer.replaceChildren();
  const colors = ["#48c78e", "#627eff", "#f5a623", "#f87171", "#ffffff"];
  for (let index = 0; index < 72; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--x", `${Math.random() * 180 - 90}px`);
    piece.style.animationDelay = `${Math.random() * 220}ms`;
    els.confettiLayer.append(piece);
  }
  setTimeout(() => els.confettiLayer.replaceChildren(), 1700);
}

function renderActiveLesson(lesson) {
  const course = currentCourse();
  const isVideoCourse = course && course.kind === "video";

  els.lessonModule.textContent = lesson.module;
  els.lessonTitle.textContent = `${String(lesson.number)} - ${displayLessonTitle(lesson)}`;
  if (els.lessonVideo.dataset.lessonSlug !== lesson.slug) {
    els.lessonVideo.src = lesson.video;
    els.lessonVideo.dataset.lessonSlug = lesson.slug;
    restoreVideoPosition(lesson);
  }
  els.prevLesson.disabled = activeIndex === 0;
  els.nextLesson.disabled = activeIndex === LESSONS.length - 1;
  els.markLessonDone.checked = isLessonComplete(lesson);

  const problemsPanel = document.querySelector(".problems-panel");
  const articlePanel = document.querySelector(".article-panel");
  if (problemsPanel) problemsPanel.hidden = isVideoCourse;
  if (articlePanel) articlePanel.hidden = isVideoCourse;

  syncActiveProblem(lesson);
  renderTasks(lesson);
  renderFiles(lesson);
  if (isVideoCourse) {
    if (els.problemList) els.problemList.replaceChildren();
    if (els.codingPanel) els.codingPanel.hidden = true;
  } else {
    renderProblems(lesson);
    renderCodingPanel(lesson);
  }
  renderArticleLinks(lesson);
  if (!isVideoCourse) {
    renderArticleContent(lesson);
  } else {
    const existing = document.getElementById("articleContent");
    if (existing) existing.remove();
  }
}

function renderTasks(lesson) {
  els.taskList.replaceChildren();
  getTasks(lesson).forEach((task) => {
    const row = document.createElement("label");
    row.className = "task-row";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isTaskComplete(lesson, task.key);
    checkbox.addEventListener("change", () => {
      setTaskComplete(lesson, task.key, checkbox.checked);
      render();
    });

    const title = document.createElement("span");
    title.className = "row-title";
    const strong = document.createElement("strong");
    strong.textContent = task.label;
    const detail = document.createElement("span");
    detail.textContent = task.detail;
    title.append(strong, detail);

    row.append(checkbox, title, document.createElement("span"));
    els.taskList.append(row);
  });
}

function renderFiles(lesson) {
  els.fileLinks.replaceChildren();
  const course = currentCourse();
  if (course && course.kind === "video") {
    (lesson.references || []).forEach((reference) => {
      els.fileLinks.append(fileButton(reference.label, reference.path, true));
    });
    return;
  }
  els.fileLinks.append(
    fileButton("Notes", lesson.notes, Boolean(lesson.notes)),
    fileButton("Reference", lesson.reference, Boolean(lesson.reference)),
    codeYourselfControl(lesson),
  );
}

function renderArticleLinks(lesson) {
  els.articleLinks.replaceChildren();
  const course = currentCourse();
  if (course && course.kind === "video") {
    return;
  }
  els.articleLinks.append(
    fileButton("Article", lesson.notes, Boolean(lesson.notes), true),
    fileButton("Reference", lesson.reference, Boolean(lesson.reference)),
  );
}

async function renderArticleContent(lesson) {
  const existing = document.getElementById("articleContent");
  if (existing) existing.remove();
  const content = document.createElement("div");
  content.id = "articleContent";
  content.className = "article-content";
  if (!lesson.notes) {
    content.textContent = "No local notes file is bundled for this lesson.";
    document.querySelector(".article-panel").append(content);
    return;
  }

  content.textContent = "Loading notes...";
  document.querySelector(".article-panel").append(content);
  try {
    const markdown = await readSolutionFile(lesson.notes);
    if (LESSONS[activeIndex].slug !== lesson.slug) return;
    content.innerHTML = markdownToHtml(markdown);
  } catch (error) {
    content.textContent = `Could not load notes: ${error.message}`;
  }
}

function markdownToHtml(markdown) {
  const fragment = document.createDocumentFragment();
  let list = null;
  markdown.split(/\r?\n/).forEach((line) => {
    if (!line.trim()) {
      list = null;
      return;
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      list = null;
      const level = String(Math.min(heading[1].length + 2, 5));
      const element = document.createElement(`h${level}`);
      element.textContent = heading[2];
      fragment.append(element);
      return;
    }
    const bullet = line.match(/^-\s+(\[[ xX]\]\s+)?(.+)$/);
    if (bullet) {
      if (!list) {
        list = document.createElement("ul");
        fragment.append(list);
      }
      const item = document.createElement("li");
      if (bullet[1]) {
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.disabled = true;
        checkbox.checked = bullet[1].toLowerCase().includes("x");
        item.append(checkbox, document.createTextNode(` ${bullet[2]}`));
      } else {
        item.textContent = bullet[2];
      }
      list.append(item);
      return;
    }
    list = null;
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    fragment.append(paragraph);
  });
  const wrap = document.createElement("div");
  wrap.append(fragment);
  return wrap.innerHTML;
}

function renderProblems(lesson) {
  els.problemList.replaceChildren();

  if (!lesson.problems.length) {
    const row = document.createElement("tr");
    const empty = document.createElement("td");
    empty.colSpan = 5;
    empty.className = "empty-state";
    empty.textContent = "No LeetCode problems were bundled for this lesson.";
    row.append(empty);
    els.problemList.append(row);
    return;
  }

  lesson.problems.forEach((problemItem) => {
    const row = document.createElement("tr");

    const statusCell = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "problem-status";
    checkbox.setAttribute("aria-label", `Mark ${displayProblemTitle(problemItem)} complete`);
    checkbox.checked = isProblemComplete(lesson, problemItem);
    checkbox.addEventListener("change", () => {
      setProblemComplete(lesson, problemItem, checkbox.checked);
      render();
    });
    statusCell.append(checkbox);

    const starCell = document.createElement("td");
    const star = document.createElement("button");
    star.type = "button";
    star.className = `star-button ${isProblemStarred(problemItem) ? "active" : ""}`;
    star.setAttribute("aria-label", `Star ${displayProblemTitle(problemItem)}`);
    star.append(starIcon());
    star.addEventListener("click", () => {
      setProblemStarred(problemItem, !isProblemStarred(problemItem));
      render();
    });
    starCell.append(star);

    row.className = problemItem.slug === activeProblemSlug ? "active-problem-row" : "";

    const problemCell = document.createElement("td");
    const problemButton = document.createElement("button");
    problemButton.type = "button";
    problemButton.className = "problem-title-link";
    problemButton.textContent = displayProblemTitle(problemItem);
    problemButton.addEventListener("click", () => openProblemWorkspace(problemItem.slug));
    problemCell.append(problemButton);

    const difficultyCell = document.createElement("td");
    const difficulty = problemDifficulty(problemItem);
    const difficultyText = document.createElement("span");
    difficultyText.className = `difficulty ${difficulty.toLowerCase()}`;
    difficultyText.textContent = difficulty;
    difficultyCell.append(difficultyText);

    const solutionCell = document.createElement("td");
    const codeButton = document.createElement("button");
    codeButton.type = "button";
    codeButton.className = "problem-file-button";
    codeButton.setAttribute("aria-label", `Code ${displayProblemTitle(problemItem)} in the app`);
    codeButton.append(fileIcon());
    codeButton.addEventListener("click", () => openProblemWorkspace(problemItem.slug));
    solutionCell.append(codeButton);

    row.append(statusCell, starCell, problemCell, difficultyCell, solutionCell);
    els.problemList.append(row);
  });
}

function selectProblem(slug) {
  activeProblemSlug = slug;
  render();
  els.codingPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function syncActiveProblem(lesson) {
  if (!lesson.problems.length) {
    activeProblemSlug = null;
    return;
  }

  if (!lesson.problems.some((problemItem) => problemItem.slug === activeProblemSlug)) {
    activeProblemSlug = null;
  }
}

async function renderCodingPanel(lesson) {
  const problemItem = getActiveProblem(lesson);
  editorLoadToken += 1;
  const loadToken = editorLoadToken;

  if (!problemItem) {
    els.codingPanel.hidden = true;
    return;
  }

  const solutionPath = lessonProblemPath(lesson, problemItem);
  els.codingPanel.hidden = false;
  els.codingTitle.textContent = displayProblemTitle(problemItem);
  els.codingMeta.textContent = `${problemDifficulty(problemItem)} · ${problemItem.slug} · ${solutionPath}`;
  els.testOutput.textContent = "Loading local solution file...";

  try {
    const code = await readSolutionFile(solutionPath);
    if (loadToken !== editorLoadToken) return;
    if (lessonEditor) lessonEditor.setValue(code);
    els.testOutput.textContent = desktopApi()
      ? "Edit here, then Save or Run Tests."
      : "Preview only. Open the desktop app to save and run tests here.";
  } catch (error) {
    if (loadToken !== editorLoadToken) return;
    if (lessonEditor) lessonEditor.setValue("");
    els.testOutput.textContent = `Could not load solution file:\n${error.message}`;
  }
}

async function readSolutionFile(solutionPath) {
  if (desktopApi()) {
    return window.dsaCourse.readSolution(solutionPath);
  }

  const response = await fetch(solutionPath);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }
  return response.text();
}

async function saveActiveProblemCode(options = {}) {
  const silent = options.silent === true;
  const { problemItem, solutionPath } = activeProblemContext();
  if (!problemItem) return false;

  if (!desktopApi()) {
    els.testOutput.textContent = "Saving is available in the desktop app.";
    return false;
  }

  try {
    const code = lessonEditor ? lessonEditor.getValue() : "";
    await window.dsaCourse.saveSolution(solutionPath, code);
    if (!silent) {
      els.testOutput.textContent = `Saved ${solutionPath}`;
    }
    return true;
  } catch (error) {
    els.testOutput.textContent = `Save failed:\n${error.message}`;
    return false;
  }
}

async function runActiveProblemTests() {
  const { problemItem, solutionPath } = activeProblemContext();
  if (!problemItem) return;

  if (!desktopApi()) {
    els.testOutput.textContent = "Running tests is available in the desktop app.";
    return;
  }

  const saved = await saveActiveProblemCode({ silent: true });
  if (!saved) return;
  const lessonCtx = {
    languageLabel: "Python",
    problemTitle: displayProblemTitle(problemItem),
    runningLabel: `Running tests for ${displayProblemTitle(problemItem)}...`,
  };
  renderTestResults(els.testOutput, { status: "running" }, lessonCtx);

  try {
    const result = await window.dsaCourse.runTests(problemItem.slug);
    const parsed = parseTestRunOutput(result.output || "");
    if (!result.output && result.code !== 0 && result.code !== null) {
      parsed.extraLines.push(`Finished with exit code ${result.code}`);
      if (parsed.status === "pass") parsed.status = "error";
    }
    renderTestResults(els.testOutput, parsed, lessonCtx);
    if (result.ok) {
      setProblemComplete(LESSONS[activeIndex], problemItem, true);
      recordDailyActivity();
      saveState();
      renderStats();
      renderProblems(LESSONS[activeIndex]);
      renderCalendar();
    }
  } catch (error) {
    renderTestResults(
      els.testOutput,
      {
        status: "error",
        cases: [],
        extraLines: [error.message],
        runnerErrorMessage: error.message,
        raw: error.message,
      },
      lessonCtx,
    );
  }
}

async function openActiveProblemFile() {
  const { problemItem, solutionPath } = activeProblemContext();
  if (!problemItem) return;

  if (desktopApi()) {
    const result = await window.dsaCourse.openPath(solutionPath);
    if (!result.ok) {
      els.testOutput.textContent = `Could not open file:\n${result.error}`;
    }
    return;
  }

  window.open(solutionPath, "_blank");
}

function openActiveProblemLeetcode() {
  const { problemItem } = activeProblemContext();
  if (problemItem) {
    window.open(problemItem.url, "_blank", "noreferrer");
  }
}

function parseTestRunOutput(rawText) {
  const text = typeof rawText === "string" ? rawText : "";
  const lines = text.split(/\r?\n/);
  const cases = [];
  const extraLines = [];
  let summary = null;
  let runnerErrorMessage = null;

  const passRe = /^PASS\s+\S+\s+case\s+(\d+)\s*$/;
  const failRe = /^FAIL\s+\S+\s+case\s+(\d+)\s*$/;
  const errorCaseRe = /^ERROR\s+\S+\s+case\s+(\d+):\s*([\w.]+):\s*(.*)$/;
  const errorRunnerRe = /^ERROR\s+\S+:\s*(.*)$/;
  const summaryRe = /^(\d+)\/(\d+)\s+cases\s+passed\s*$/;
  const fieldRe = /^\s+(args|expected|actual):\s*(.*)$/;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line.trim()) continue;

    let match = line.match(passRe);
    if (match) {
      cases.push({ index: Number(match[1]), status: "pass" });
      continue;
    }

    match = line.match(failRe);
    if (match) {
      const failCase = { index: Number(match[1]), status: "fail" };
      while (i + 1 < lines.length) {
        const peek = lines[i + 1];
        const fieldMatch = peek.match(fieldRe);
        if (!fieldMatch) break;
        const [, key, value] = fieldMatch;
        failCase[key] = value;
        i += 1;
      }
      cases.push(failCase);
      continue;
    }

    match = line.match(errorCaseRe);
    if (match) {
      cases.push({
        index: Number(match[1]),
        status: "error",
        errorType: match[2],
        errorMessage: match[3],
      });
      continue;
    }

    match = line.match(errorRunnerRe);
    if (match) {
      runnerErrorMessage = match[1] || line;
      extraLines.push(line);
      continue;
    }

    match = line.match(summaryRe);
    if (match) {
      summary = { passed: Number(match[1]), total: Number(match[2]) };
      continue;
    }

    extraLines.push(line);
  }

  cases.sort((a, b) => a.index - b.index);

  let status;
  if (cases.some((c) => c.status === "error")) {
    status = "fail";
  } else if (cases.some((c) => c.status === "fail")) {
    status = "fail";
  } else if (cases.length > 0) {
    status = "pass";
  } else {
    status = extraLines.length || runnerErrorMessage ? "error" : "pass";
  }

  if (!summary && cases.length) {
    const passed = cases.filter((c) => c.status === "pass").length;
    summary = { passed, total: cases.length };
  }

  return {
    status,
    summary,
    cases,
    extraLines,
    runnerErrorMessage,
    raw: text,
  };
}

const TR_STATUS_LABEL = {
  pass: "Accepted",
  fail: "Wrong Answer",
  error: "Runtime Error",
  running: "Running",
};

function renderTestResults(host, model, ctx = {}) {
  if (!host) return;
  host.replaceChildren();
  host.classList.add("has-results");
  host.dataset.status = model.status;

  const panel = document.createElement("div");
  panel.className = "test-results";
  panel.dataset.status = model.status;

  const header = document.createElement("div");
  header.className = "tr-header";

  const pill = document.createElement("span");
  pill.className = "tr-status";
  pill.dataset.status = model.status;
  const pillIcon = document.createElement("span");
  pillIcon.className = "tr-status-icon";
  pillIcon.setAttribute("aria-hidden", "true");
  pillIcon.textContent = model.status === "pass" ? "\u2713" : model.status === "running" ? "\u25CB" : "\u2715";
  const pillLabel = document.createElement("span");
  pillLabel.className = "tr-status-label";
  pillLabel.textContent = TR_STATUS_LABEL[model.status] || "Result";
  pill.append(pillIcon, pillLabel);
  header.append(pill);

  if (model.summary && model.summary.total > 0) {
    const summary = document.createElement("span");
    summary.className = "tr-summary";
    summary.textContent = `${model.summary.passed} / ${model.summary.total} cases`;
    header.append(summary);
  } else if (model.status === "running") {
    const summary = document.createElement("span");
    summary.className = "tr-summary";
    summary.textContent = ctx.runningLabel || "Running tests...";
    header.append(summary);
  }

  const metaParts = [];
  if (ctx.languageLabel) metaParts.push(ctx.languageLabel);
  if (ctx.problemTitle) metaParts.push(ctx.problemTitle);
  if (metaParts.length) {
    const meta = document.createElement("span");
    meta.className = "tr-meta";
    meta.textContent = metaParts.join(" \u00B7 ");
    header.append(meta);
  }

  panel.append(header);

  let displayCases = model.cases || [];
  if (model.status === "error" && displayCases.length === 0) {
    const message =
      model.runnerErrorMessage ||
      (model.extraLines && model.extraLines.length ? model.extraLines.join("\n") : "The test runner returned no output.");
    displayCases = [
      {
        index: 1,
        status: "error",
        errorMessage: message,
        actual: message,
      },
    ];
  }

  if (model.status !== "running" && displayCases.length) {
    const chips = document.createElement("div");
    chips.className = "tr-cases";
    chips.setAttribute("role", "tablist");

    const detail = document.createElement("div");
    detail.className = "tr-detail";

    const renderDetail = (testCase) => {
      detail.replaceChildren();
      const fields = [];
      if (testCase.args !== undefined) {
        fields.push({ label: "Input", value: testCase.args, variant: "input" });
      }
      if (testCase.expected !== undefined) {
        fields.push({ label: "Expected", value: testCase.expected, variant: "expected" });
      }
      if (testCase.status === "error") {
        const errText =
          testCase.errorType && testCase.errorMessage
            ? `${testCase.errorType}: ${testCase.errorMessage}`
            : testCase.errorMessage || "Runtime error";
        fields.push({ label: "Error", value: errText, variant: "error" });
      } else if (testCase.actual !== undefined) {
        fields.push({
          label: "Output",
          value: testCase.actual,
          variant: testCase.status === "fail" ? "fail" : "actual",
        });
      } else if (testCase.status === "pass" && testCase.expected !== undefined) {
        fields.push({ label: "Output", value: testCase.expected, variant: "actual" });
      }

      if (!fields.length) {
        const empty = document.createElement("p");
        empty.className = "tr-empty";
        empty.textContent =
          testCase.status === "pass"
            ? "Case passed. No diagnostic output captured."
            : "No additional details captured for this case.";
        detail.append(empty);
        return;
      }

      for (const field of fields) {
        const row = document.createElement("div");
        row.className = `tr-field tr-field-${field.variant}`;
        const label = document.createElement("span");
        label.className = "tr-field-label";
        label.textContent = field.label;
        const value = document.createElement("pre");
        value.className = "tr-field-value";
        value.textContent = field.value;
        row.append(label, value);
        detail.append(row);
      }
    };

    const firstFailing = displayCases.findIndex((c) => c.status !== "pass");
    const initialIndex = firstFailing >= 0 ? firstFailing : 0;

    displayCases.forEach((testCase, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `tr-case is-${testCase.status}`;
      chip.dataset.index = String(idx);
      chip.setAttribute("role", "tab");
      const icon = document.createElement("span");
      icon.className = "tr-case-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = testCase.status === "pass" ? "\u2713" : "\u2715";
      const label = document.createElement("span");
      label.className = "tr-case-label";
      label.textContent = `Case ${testCase.index ?? idx + 1}`;
      chip.append(icon, label);
      if (idx === initialIndex) chip.classList.add("is-active");
      chip.addEventListener("click", () => {
        chips
          .querySelectorAll(".tr-case.is-active")
          .forEach((node) => node.classList.remove("is-active"));
        chip.classList.add("is-active");
        renderDetail(testCase);
      });
      chips.append(chip);
    });

    panel.append(chips, detail);
    renderDetail(displayCases[initialIndex]);
  } else if (model.status === "running") {
    const hint = document.createElement("p");
    hint.className = "tr-empty";
    hint.textContent = "Running your solution against the local test cases...";
    panel.append(hint);
  }

  if (model.status !== "running" && model.raw && model.raw.trim()) {
    const raw = document.createElement("details");
    raw.className = "tr-raw";
    const summary = document.createElement("summary");
    summary.textContent = "Raw output";
    const pre = document.createElement("pre");
    pre.className = "tr-raw-pre";
    pre.textContent = model.raw;
    raw.append(summary, pre);
    panel.append(raw);
  }

  host.append(panel);
}

function clearTestResults(host) {
  if (!host) return;
  host.classList.remove("has-results");
  delete host.dataset.status;
  host.replaceChildren();
}

function activeProblemContext() {
  const lesson = LESSONS[activeIndex];
  const problemItem = getActiveProblem(lesson);
  return {
    lesson,
    problemItem,
    solutionPath: problemItem ? lessonProblemPath(lesson, problemItem) : null,
  };
}

function getActiveProblem(lesson) {
  return lesson.problems.find((problemItem) => problemItem.slug === activeProblemSlug) || null;
}

function desktopApi() {
  return Boolean(window.dsaCourse);
}

function allRoadmapProblems() {
  return NEETCODE.topics.flatMap((topic) => topic.problems);
}

function topicByTitle(title) {
  return NEETCODE.topics.find((topic) => topic.title === title) || null;
}

function findProblem(slug) {
  const roadmapProblem = allRoadmapProblems().find((problemItem) => problemItem.slug === slug);
  if (roadmapProblem) return roadmapProblem;
  for (const lesson of LESSONS) {
    const found = lesson.problems.find((problemItem) => problemItem.slug === slug);
    if (found) return found;
  }
  return null;
}

function problemDetails(problemItem) {
  const details = PROBLEM_DETAILS[problemItem.slug] || {};
  return {
    title: details.title || problemItem.title,
    difficulty: details.difficulty || problemDifficulty(problemItem),
    topics: details.topics || [roadmapTopicForProblem(problemItem)?.label || "DSA"],
    acceptance: details.acceptance || "",
    prompt: details.prompt || "Solve this problem locally, then use Run for quick feedback and Submit to mark it complete when all bundled tests pass.",
    examples: details.examples || [{ input: "Use the editable test case panel on the right.", output: "Run results appear in the console." }],
    constraints: details.constraints || ["Local tests are bundled when available.", "For missing hidden tests, use the LeetCode button as a secondary check."],
    target: details.target || "Choose the clearest solution first, then improve time and space complexity.",
    solutionTitle: details.solutionTitle || "",
    explanation: details.explanation || "",
    complexity: details.complexity || "",
    hints: details.hints || ["Start with the direct approach.", "Look for the data structure suggested by the lesson or topic."],
    caseLabel: details.caseLabel || "input =",
    sampleCase: details.sampleCase || "[]",
  };
}

function roadmapTopicForProblem(problemItem) {
  return NEETCODE.topics.find((topic) => topic.problems.some((candidate) => candidate.slug === problemItem.slug)) || null;
}

function tag(text, variant = "") {
  const span = document.createElement("span");
  span.className = ["tag-pill", variant].filter(Boolean).join(" ");
  span.textContent = text;
  return span;
}

function accordionRow(text, content = "") {
  const wrap = document.createElement("section");
  wrap.className = "accordion-item";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "accordion-row";
  button.textContent = `▶ ${text}`;
  const body = document.createElement("div");
  body.className = "accordion-body";
  body.hidden = true;
  body.textContent = content || "No local content has been added for this section yet.";
  button.addEventListener("click", () => {
    body.hidden = !body.hidden;
    button.textContent = `${body.hidden ? "▶" : "▼"} ${text}`;
  });
  wrap.append(button, body);
  return wrap;
}

function workspaceSolutionPath(problemItem, language) {
  if (language === "java") {
    return `practice/java/${problemItem.slug}.java`;
  }
  return `practice/leetcode/${problemItem.slug}.py`;
}

function starterCode(problemItem, language) {
  const title = displayProblemTitle(problemItem);
  const template = STARTER_TEMPLATES[language]?.[problemItem.slug];
  if (template) return template;
  const signature = STARTER_SIGNATURES[language]?.[problemItem.slug];
  if (language === "python") {
    return `class Solution:\n${signature || `    # ${title}\n    def solve(self, *args):\n        raise NotImplementedError\n`}`;
  }

  return `import java.util.*;\n\nclass Solution {\n${signature || `    // ${title}\n`}}\n`;
}

function prerequisitesForTopic(topicTitle) {
  const defaults = [
    { title: "Dynamic Arrays", course: "Data Structures & Algorithms for Beginners" },
    { title: "Hash Usage", course: "Data Structures & Algorithms for Beginners" },
    { title: "Hash Implementation", course: "Data Structures & Algorithms for Beginners" },
    { title: "Prefix Sums", course: "Advanced Algorithms" },
  ];

  if (topicTitle === "Arrays & Hashing") return defaults;
  if (topicTitle === "Two Pointers") return [{ title: "Static Arrays", course: "Data Structures & Algorithms for Beginners" }];
  if (topicTitle === "Stack") return [{ title: "Stacks", course: "Data Structures & Algorithms for Beginners" }];
  if (topicTitle.includes("Dynamic")) return [{ title: "Fibonacci Sequence", course: "Data Structures & Algorithms for Beginners" }];
  if (topicTitle.includes("Graph")) return [{ title: "Adjacency List", course: "Data Structures & Algorithms for Beginners" }];
  return defaults.slice(0, 2);
}

function roadmapStorageKey(problemItem) {
  return `roadmap:problem:${problemItem.slug}`;
}

function isRoadmapProblemSolved(problemItem) {
  if (state.problems[roadmapStorageKey(problemItem)]) return true;
  return LESSONS.some((lesson) => (
    lesson.problems.some((candidate) => candidate.slug === problemItem.slug)
    && state.problems[problemStorageKey(lesson, problemItem)]
  ));
}

function setRoadmapProblemSolved(problemItem, value) {
  state.problems[roadmapStorageKey(problemItem)] = value;
  if (value) {
    recordDailyActivity();
  }
  saveState();
}

function recordDailyActivity() {
  const today = localDateKey(new Date());
  state.streak.dates[today] = true;
}

function localDateKey(date) {
  return [
    date.getFullYear(),
    pad2(date.getMonth() + 1),
    pad2(date.getDate()),
  ].join("-");
}

function markCourseProblemSolved(problemItem) {
  LESSONS.forEach((lesson) => {
    lesson.problems
      .filter((candidate) => candidate.slug === problemItem.slug)
      .forEach((candidate) => setProblemComplete(lesson, candidate, true));
  });
}

function videoPositionKey(lesson) {
  return `${activeCourseId}:${lesson.slug}`;
}

function saveVideoPosition() {
  const lesson = LESSONS[activeIndex];
  if (!lesson || !Number.isFinite(els.lessonVideo.currentTime) || els.lessonVideo.currentTime < 5) return;
  window.clearTimeout(videoSaveTimer);
  videoSaveTimer = window.setTimeout(() => {
    state.videoPositions[videoPositionKey(lesson)] = Math.floor(els.lessonVideo.currentTime);
    saveState();
  }, 600);
}

function restoreVideoPosition(lesson) {
  const saved = Number(state.videoPositions[videoPositionKey(lesson)] || state.videoPositions[lesson.slug] || 0);
  if (!saved || saved < 5) return;
  els.lessonVideo.addEventListener("loadedmetadata", () => {
    if (els.lessonVideo.dataset.lessonSlug === lesson.slug) {
      const maxTime = Number.isFinite(els.lessonVideo.duration) ? Math.max(0, els.lessonVideo.duration - 2) : saved;
      els.lessonVideo.currentTime = Math.min(saved, maxTime);
    }
  }, { once: true });
}

function cssEscape(value) {
  if (window.CSS?.escape) {
    return window.CSS.escape(value);
  }
  return String(value).replace(/["\\]/g, "\\$&");
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function fileButton(label, href, enabled, primary = false) {
  if (!enabled) {
    const span = document.createElement("span");
    span.className = "file-button disabled";
    span.textContent = label;
    return span;
  }
  const link = linkButton(label, href, primary ? "primary file-button" : "file-button", false);
  if (primary) {
    link.append(externalIcon());
  }
  return link;
}

function codeYourselfControl(lesson) {
  if (lesson.problems.length) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "primary file-button";
    button.textContent = "Code Yourself";
    button.append(fileIcon());
    button.addEventListener("click", () => {
      const problemItem = getActiveProblem(lesson) || lesson.problems[0];
      openProblemWorkspace(problemItem.slug);
    });
    return button;
  }

  return fileButton("Code Yourself", lesson.implementation, Boolean(lesson.implementation), true);
}

function linkButton(label, href, className = "", external = false) {
  const link = document.createElement("a");
  link.href = href;
  link.className = className;
  link.textContent = label;
  if (external) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
  return link;
}

function lessonProblemPath(lesson, problemItem) {
  if (!lesson.notes) return problemItem.solution;
  const lessonDir = lesson.notes.split("/").slice(0, -1).join("/");
  return `${lessonDir}/problems/${problemItem.slug}.py`;
}

function problemDifficulty(problemItem) {
  return PROBLEM_DETAILS[problemItem.slug]?.difficulty || problemItem.difficulty || PROBLEM_DIFFICULTY[problemItem.slug] || "Easy";
}

function lessonDuration(lesson) {
  return LESSON_DURATIONS[lesson.slug] || "";
}

function moduleNames() {
  return [...new Set(LESSONS.map((lesson) => lesson.module))];
}

function moduleLabel(moduleName) {
  return moduleName
    .replace(/^\d+\s+/, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function highlightMatch(text, query) {
  if (!query) return document.createTextNode(text);
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return document.createTextNode(text);
  const fragment = document.createDocumentFragment();
  fragment.append(document.createTextNode(text.slice(0, index)));
  const mark = document.createElement("mark");
  mark.textContent = text.slice(index, index + query.length);
  fragment.append(mark, document.createTextNode(text.slice(index + query.length)));
  return fragment;
}

function displayLessonTitle(lesson) {
  if (lesson.slug === "01-about") return "Introduction";
  if (lesson.slug === "10-fibonacci") return "Fibonacci Sequence";
  if (lesson.slug === "13-bit-operator") return "Bit Operations";
  return lesson.title;
}

function displayProblemTitle(problemItem) {
  return problemItem.title
    .replace(/\b(Of|In|To|From|And|A)\b/g, (word) => word.toLowerCase())
    .replace(/\bBst\b/g, "BST");
}

function starIcon() {
  const svg = svgIcon("0 0 24 24");
  svg.innerHTML = '<path d="m12 3 2.7 5.47 6.03.88-4.36 4.25 1.03 6-5.4-2.84-5.4 2.84 1.03-6-4.36-4.25 6.03-.88L12 3Z"/>';
  return svg;
}

function externalIcon() {
  const svg = svgIcon("0 0 24 24");
  svg.classList.add("external-icon");
  svg.innerHTML = '<path d="M14 4h6v6"/><path d="m10 14 10-10"/><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/>';
  return svg;
}

function fileIcon() {
  const svg = svgIcon("0 0 24 24");
  svg.classList.add("file-icon");
  svg.innerHTML = '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h6"/>';
  return svg;
}

function chevronDownIcon() {
  const svg = svgIcon("0 0 24 24");
  svg.innerHTML = '<path d="m6 9 6 6 6-6"/>';
  return svg;
}

function svgIcon(viewBox) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  return svg;
}

function getTasks(lesson) {
  return tasksForLesson(lesson, activeCourseId);
}

function tasksForLesson(lesson, courseId) {
  const course = COURSES.find((c) => c.id === courseId) || currentCourse();
  if (course && course.kind === "video") {
    return [{ key: "watch", label: "Watched", detail: "Mark when you've finished the video" }];
  }

  const tasks = [
    { key: "watch", label: "Watch", detail: "Finish the lesson video" },
    { key: "notes", label: "Notes", detail: "Fill the lesson note file" },
  ];

  if (lesson.implementation) {
    tasks.splice(1, 0, { key: "implement", label: "Implement", detail: "Write the code from memory" });
  }

  if (lesson.reference) {
    tasks.splice(tasks.length - 1, 0, { key: "compare", label: "Compare", detail: "Check your code against the reference" });
  }

  return tasks;
}

function setActiveLesson(index) {
  const target = LESSONS[index];
  if (!target) return;
  const expectedHash = `${activeCourseId}/${target.slug}`;
  if (location.hash === `#${expectedHash}` && activeView === "course") {
    activeIndex = index;
    render();
    return;
  }
  location.hash = expectedHash;
}

function markActiveLessonDone() {
  const lesson = LESSONS[activeIndex];
  getTasks(lesson).forEach((task) => setTaskComplete(lesson, task.key, true));
  render();
}

function resetActiveLesson() {
  const lesson = LESSONS[activeIndex];
  getTasks(lesson).forEach((task) => setTaskComplete(lesson, task.key, false));
  lesson.problems.forEach((problemItem) => setProblemComplete(lesson, problemItem, false));
  render();
}

function lessonStatusText(lesson) {
  const total = getTasks(lesson).length + lesson.problems.length;
  const done = getTasks(lesson).filter((task) => isTaskComplete(lesson, task.key)).length
    + lesson.problems.filter((problemItem) => isProblemComplete(lesson, problemItem)).length;
  return `${done}/${total}`;
}

function isLessonComplete(lesson) {
  return getTasks(lesson).every((task) => isTaskComplete(lesson, task.key));
}

function taskStorageKey(lesson, taskKey) {
  return `${activeCourseId}:${lesson.slug}:task:${taskKey}`;
}

function problemStorageKey(lesson, problemItem) {
  return `${activeCourseId}:${lesson.slug}:problem:${problemItem.slug}`;
}

function isTaskComplete(lesson, taskKey) {
  return Boolean(state.tasks[taskStorageKey(lesson, taskKey)]);
}

function setTaskComplete(lesson, taskKey, value) {
  state.tasks[taskStorageKey(lesson, taskKey)] = value;
  saveState();
}

function isProblemComplete(lesson, problemItem) {
  return Boolean(state.problems[problemStorageKey(lesson, problemItem)] || state.problems[roadmapStorageKey(problemItem)]);
}

function setProblemComplete(lesson, problemItem, value) {
  state.problems[problemStorageKey(lesson, problemItem)] = value;
  state.problems[roadmapStorageKey(problemItem)] = value;
  if (value) {
    recordDailyActivity();
  }
  saveState();
}

function problemStarStorageKey(problemItem) {
  return `star:${problemItem.slug}`;
}

function isProblemStarred(problemItem) {
  return Boolean(state.stars[problemStarStorageKey(problemItem)]);
}

function setProblemStarred(problemItem, value) {
  state.stars[problemStarStorageKey(problemItem)] = value;
  saveState();
}

function getInitialIndex() {
  const raw = decodeURIComponent(location.hash.replace(/^#/, ""));
  const slashIndex = raw.indexOf("/");
  const slug = slashIndex > 0 ? raw.slice(slashIndex + 1) : raw;
  const index = LESSONS.findIndex((lesson) => lesson.slug === slug);
  if (index >= 0) return index;
  const nextIncomplete = LESSONS.findIndex((lesson) => !isLessonComplete(lesson));
  return nextIncomplete >= 0 ? nextIncomplete : 0;
}

function mergePracticeFilters(saved) {
  const base = structuredClone(DEFAULT_PRACTICE_FILTERS);
  if (!saved || typeof saved !== "object") return base;
  if (saved.match === "all" || saved.match === "any") base.match = saved.match;
  ["difficulty", "status", "topics", "starred"].forEach((dim) => {
    const incoming = saved[dim];
    if (!incoming || typeof incoming !== "object") return;
    if (incoming.mode === "is" || incoming.mode === "isNot") base[dim].mode = incoming.mode;
    if (Array.isArray(incoming.values)) {
      base[dim].values = incoming.values.filter((v) => typeof v === "string");
    }
  });
  return base;
}

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const loaded = {
      version: parsed?.version ?? DEFAULT_STATE.version,
      tasks: parsed?.tasks ?? {},
      problems: parsed?.problems ?? {},
      stars: parsed?.stars ?? {},
      videoPositions: parsed?.videoPositions ?? {},
      settings: { ...DEFAULT_STATE.settings, ...(parsed?.settings ?? {}) },
      calendar: parsed?.calendar ?? null,
      streak: { dates: parsed?.streak?.dates ?? {} },
      practiceFilters: mergePracticeFilters(parsed?.practiceFilters),
    };
    migrateLegacyDsaKeys(loaded);
    return loaded;
  } catch {
    return {
      ...DEFAULT_STATE,
      tasks: {},
      problems: {},
      stars: {},
      videoPositions: {},
      settings: { ...DEFAULT_STATE.settings },
      streak: { dates: {} },
      practiceFilters: structuredClone(DEFAULT_PRACTICE_FILTERS),
    };
  }
}

// One-time migration: legacy DSA progress was stored without a courseId prefix.
// Copy any key shaped like "<slug>:task:..." or "<slug>:problem:..." to
// "dsa-beginners:<slug>:..." and any videoPosition slug to the namespaced key.
function migrateLegacyDsaKeys(loaded) {
  if (loaded.version >= 3) return;
  const dsaCourse = (window.COURSES || []).find((c) => c.id === "dsa-beginners");
  if (!dsaCourse) return;
  const dsaSlugs = new Set(dsaCourse.lessons.map((l) => l.slug));

  Object.keys(loaded.tasks).forEach((key) => {
    const parts = key.split(":");
    if (parts.length >= 3 && dsaSlugs.has(parts[0]) && parts[1] === "task") {
      const newKey = `dsa-beginners:${key}`;
      if (!(newKey in loaded.tasks)) loaded.tasks[newKey] = loaded.tasks[key];
    }
  });

  Object.keys(loaded.problems).forEach((key) => {
    const parts = key.split(":");
    if (parts.length >= 3 && dsaSlugs.has(parts[0]) && parts[1] === "problem") {
      const newKey = `dsa-beginners:${key}`;
      if (!(newKey in loaded.problems)) loaded.problems[newKey] = loaded.problems[key];
    }
  });

  Object.keys(loaded.videoPositions).forEach((key) => {
    if (dsaSlugs.has(key) && !(`dsa-beginners:${key}` in loaded.videoPositions)) {
      loaded.videoPositions[`dsa-beginners:${key}`] = loaded.videoPositions[key];
    }
  });

  loaded.version = 3;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ── Editor: CodeMirror 6 integration ──────────────────────────────────

let workspaceEditor = null;
let lessonEditor = null;

function buildIdeTheme(fontSize) {
  if (!window.CM) return [];
  return window.CM.EditorView.theme({
    "&": {
      height: "100%",
      fontSize: `${fontSize}px`,
      backgroundColor: "#1e1e1e",
      color: "#d4d4d4",
    },
    "&.cm-focused": {
      outline: "none",
    },
    ".cm-content": {
      caretColor: "#aeafad",
      fontFamily: "'Fira Code', 'JetBrains Mono', Menlo, Monaco, Consolas, 'Liberation Mono', monospace",
    },
    ".cm-scroller": {
      fontFamily: "'Fira Code', 'JetBrains Mono', Menlo, Monaco, Consolas, 'Liberation Mono', monospace",
      lineHeight: "1.55",
    },
    ".cm-gutters": {
      backgroundColor: "#1e1e1e",
      color: "#858585",
      border: "none",
    },
    ".cm-lineNumbers .cm-gutterElement": {
      padding: "0 12px 0 8px",
      minWidth: "28px",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "#2a2d2e",
      color: "#c6c6c6",
    },
    ".cm-activeLine": {
      backgroundColor: "#2a2d2e",
    },
    ".cm-foldGutter .cm-gutterElement": {
      color: "#858585",
      padding: "0 2px",
    },
    ".cm-foldGutter .cm-gutterElement:hover": {
      color: "#d4d4d4",
    },
    ".cm-cursor, .cm-dropCursor": {
      borderLeftColor: "#aeafad",
      borderLeftWidth: "2px",
    },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
      backgroundColor: "#264f78 !important",
    },
    ".cm-selectionMatch": {
      backgroundColor: "#3a3d41",
    },
    ".cm-matchingBracket, &.cm-focused .cm-matchingBracket": {
      backgroundColor: "rgba(255, 215, 0, 0.18)",
      outline: "1px solid rgba(255, 215, 0, 0.4)",
      color: "inherit",
    },
    ".cm-nonmatchingBracket": {
      color: "#f44747",
    },
    ".cm-searchMatch": {
      backgroundColor: "#613214",
      outline: "1px solid #a4631e",
    },
    ".cm-searchMatch.cm-searchMatch-selected": {
      backgroundColor: "#a4631e",
    },
    ".cm-panels": {
      backgroundColor: "#252526",
      color: "#cccccc",
    },
    ".cm-panels.cm-panels-top": {
      borderBottom: "1px solid #3c3c3c",
    },
    ".cm-panels.cm-panels-bottom": {
      borderTop: "1px solid #3c3c3c",
    },
    ".cm-textfield": {
      backgroundColor: "#3c3c3c",
      color: "#cccccc",
      border: "1px solid #3c3c3c",
    },
    ".cm-button": {
      backgroundColor: "#0e639c",
      color: "#ffffff",
      border: "none",
      backgroundImage: "none",
    },
    ".cm-button:hover": {
      backgroundColor: "#1177bb",
    },
    ".cm-tooltip": {
      backgroundColor: "#252526",
      color: "#cccccc",
      border: "1px solid #454545",
    },
    ".cm-tooltip.cm-tooltip-autocomplete > ul > li[aria-selected]": {
      backgroundColor: "#04395e",
      color: "#ffffff",
    },
    ".cm-tooltip-autocomplete ul li": {
      padding: "2px 8px",
    },
  }, { dark: true });
}

function ideLanguageExt(language) {
  if (!window.CM) return [];
  return language === "java" ? window.CM.java() : window.CM.python();
}

function ideTabConfig(tabSize) {
  if (!window.CM) return [];
  const size = Number(tabSize) || 4;
  return [
    window.CM.EditorState.tabSize.of(size),
    window.CM.indentUnit.of(" ".repeat(size)),
  ];
}

function createIdeEditor({ parent, language, value, onChange, onCursor }) {
  if (!window.CM) {
    console.error("CodeMirror bundle (window.CM) was not loaded");
    return null;
  }
  const CM = window.CM;
  const langCompartment = new CM.Compartment();
  const tabCompartment = new CM.Compartment();
  const themeCompartment = new CM.Compartment();

  const tabSize = Number(state.settings.editorTabSize) || 4;
  const fontSize = Number(state.settings.editorFontSize) || 14;

  const extensions = [
    CM.lineNumbers(),
    CM.highlightActiveLine(),
    CM.highlightActiveLineGutter(),
    CM.drawSelection(),
    CM.dropCursor(),
    CM.rectangularSelection(),
    CM.crosshairCursor(),
    CM.history(),
    CM.bracketMatching(),
    CM.closeBrackets(),
    CM.indentOnInput(),
    CM.foldGutter(),
    CM.highlightSelectionMatches(),
    CM.autocompletion(),
    CM.syntaxHighlighting(CM.vscodeDarkHighlight),
    CM.syntaxHighlighting(CM.defaultHighlightStyle, { fallback: true }),
    CM.EditorState.allowMultipleSelections.of(true),
    CM.keymap.of([
      ...CM.closeBracketsKeymap,
      ...CM.defaultKeymap,
      ...CM.historyKeymap,
      ...CM.foldKeymap,
      ...CM.completionKeymap,
      ...CM.searchKeymap,
      CM.indentWithTab,
    ]),
    langCompartment.of(ideLanguageExt(language)),
    tabCompartment.of(ideTabConfig(tabSize)),
    themeCompartment.of(buildIdeTheme(fontSize)),
    CM.EditorView.updateListener.of((u) => {
      if (u.docChanged && onChange) onChange(u.state.doc.toString());
      if ((u.selectionSet || u.docChanged) && onCursor) onCursor(u.state);
    }),
  ];

  const view = new CM.EditorView({
    doc: value || "",
    extensions,
    parent,
  });

  return {
    view,
    getValue() {
      return view.state.doc.toString();
    },
    setValue(next) {
      const text = next == null ? "" : String(next);
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: text },
      });
    },
    setLanguage(nextLang) {
      view.dispatch({
        effects: langCompartment.reconfigure(ideLanguageExt(nextLang)),
      });
    },
    setTabSize(nextSize) {
      view.dispatch({
        effects: tabCompartment.reconfigure(ideTabConfig(nextSize)),
      });
    },
    setFontSize(nextSize) {
      view.dispatch({
        effects: themeCompartment.reconfigure(buildIdeTheme(Number(nextSize) || 14)),
      });
    },
    focus() {
      view.focus();
    },
    destroy() {
      view.destroy();
    },
  };
}

function mountEditors() {
  if (!window.CM) {
    console.warn("CodeMirror bundle missing; editors will be inactive");
    return;
  }
  if (els.workspaceEditor && !workspaceEditor) {
    workspaceEditor = createIdeEditor({
      parent: els.workspaceEditor,
      language: activeLanguage,
      value: "",
      onCursor: () => updateCursorPosition(),
    });
  }
  if (els.codeEditor && !lessonEditor) {
    lessonEditor = createIdeEditor({
      parent: els.codeEditor,
      language: "python",
      value: "",
    });
  }
}

init();
