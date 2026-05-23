const LESSONS = [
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

const STORAGE_KEY = "neetcode-dsa-beginners-player-v1";
const state = loadState();

const els = {
  lessonList: document.getElementById("lessonList"),
  lessonSearch: document.getElementById("lessonSearch"),
  moduleFilter: document.getElementById("moduleFilter"),
  lessonModule: document.getElementById("lessonModule"),
  lessonTitle: document.getElementById("lessonTitle"),
  lessonVideo: document.getElementById("lessonVideo"),
  taskList: document.getElementById("taskList"),
  fileLinks: document.getElementById("fileLinks"),
  problemList: document.getElementById("problemList"),
  overallText: document.getElementById("overallText"),
  problemText: document.getElementById("problemText"),
  overallMeter: document.getElementById("overallMeter"),
  prevLesson: document.getElementById("prevLesson"),
  nextLesson: document.getElementById("nextLesson"),
  markLessonDone: document.getElementById("markLessonDone"),
  resetLesson: document.getElementById("resetLesson"),
};

let activeIndex = getInitialIndex();

init();

function problem(title, slug) {
  return {
    title,
    slug,
    url: `https://leetcode.com/problems/${slug}/`,
    solution: `practice/leetcode/${slug}.py`,
  };
}

function init() {
  buildModuleFilter();
  bindEvents();
  render();
}

function bindEvents() {
  els.lessonSearch.addEventListener("input", renderLessonList);
  els.moduleFilter.addEventListener("change", renderLessonList);
  els.prevLesson.addEventListener("click", () => setActiveLesson(Math.max(0, activeIndex - 1)));
  els.nextLesson.addEventListener("click", () => setActiveLesson(Math.min(LESSONS.length - 1, activeIndex + 1)));
  els.markLessonDone.addEventListener("click", markActiveLessonDone);
  els.resetLesson.addEventListener("click", resetActiveLesson);
  els.lessonVideo.addEventListener("ended", () => {
    setTaskComplete(LESSONS[activeIndex], "watch", true);
    render();
  });
  window.addEventListener("hashchange", () => {
    const index = getInitialIndex();
    if (index !== activeIndex) {
      activeIndex = index;
      render();
    }
  });
}

function buildModuleFilter() {
  const modules = [...new Set(LESSONS.map((lesson) => lesson.module))];
  modules.forEach((moduleName) => {
    const option = document.createElement("option");
    option.value = moduleName;
    option.textContent = moduleName;
    els.moduleFilter.append(option);
  });
}

function render() {
  const lesson = LESSONS[activeIndex];
  document.title = `${lesson.number}. ${lesson.title} - DSA Course`;
  if (location.hash !== `#${lesson.slug}`) {
    history.replaceState(null, "", `#${lesson.slug}`);
  }
  renderLessonList();
  renderStats();
  renderActiveLesson(lesson);
}

function renderLessonList() {
  const query = els.lessonSearch.value.trim().toLowerCase();
  const moduleName = els.moduleFilter.value;
  els.lessonList.replaceChildren();

  LESSONS.forEach((lesson, index) => {
    const matchesQuery = `${lesson.number} ${lesson.title} ${lesson.module}`.toLowerCase().includes(query);
    const matchesModule = moduleName === "all" || lesson.module === moduleName;
    if (!matchesQuery || !matchesModule) return;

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
    num.textContent = String(lesson.number).padStart(2, "0");

    const label = document.createElement("span");
    label.className = "lesson-name";
    const title = document.createElement("strong");
    title.textContent = lesson.title;
    const module = document.createElement("span");
    module.textContent = lesson.module;
    label.append(title, module);

    const status = document.createElement("span");
    status.className = "lesson-status";
    status.textContent = lessonStatusText(lesson);

    button.append(num, label, status);
    els.lessonList.append(button);
  });
}

function renderStats() {
  const completedLessons = LESSONS.filter(isLessonComplete).length;
  const allProblems = LESSONS.flatMap((lesson) => lesson.problems.map((problemItem) => ({ lesson, problemItem })));
  const completedProblems = allProblems.filter(({ lesson, problemItem }) => isProblemComplete(lesson, problemItem)).length;
  const percent = Math.round((completedLessons / LESSONS.length) * 100);

  els.overallText.textContent = `${completedLessons} / ${LESSONS.length} lessons`;
  els.problemText.textContent = `${completedProblems} / ${allProblems.length} problems`;
  els.overallMeter.style.width = `${percent}%`;
}

function renderActiveLesson(lesson) {
  els.lessonModule.textContent = lesson.module;
  els.lessonTitle.textContent = `${String(lesson.number).padStart(2, "0")}. ${lesson.title}`;
  els.lessonVideo.src = lesson.video;
  els.prevLesson.disabled = activeIndex === 0;
  els.nextLesson.disabled = activeIndex === LESSONS.length - 1;
  renderTasks(lesson);
  renderFiles(lesson);
  renderProblems(lesson);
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
  els.fileLinks.append(
    fileButton("Video", lesson.video, true),
    fileButton("Notes", lesson.notes, true),
    fileButton("Code", lesson.implementation, Boolean(lesson.implementation)),
    fileButton("Reference", lesson.reference, Boolean(lesson.reference)),
  );
}

function renderProblems(lesson) {
  els.problemList.replaceChildren();

  if (!lesson.problems.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No LeetCode problems were bundled for this lesson.";
    els.problemList.append(empty);
    return;
  }

  lesson.problems.forEach((problemItem) => {
    const row = document.createElement("div");
    row.className = "problem-row";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isProblemComplete(lesson, problemItem);
    checkbox.addEventListener("change", () => {
      setProblemComplete(lesson, problemItem, checkbox.checked);
      render();
    });

    const title = document.createElement("div");
    title.className = "row-title";
    const strong = document.createElement("strong");
    strong.textContent = problemItem.title;
    const detail = document.createElement("span");
    detail.textContent = problemItem.slug;
    title.append(strong, detail);

    const actions = document.createElement("div");
    actions.className = "problem-actions";
    actions.append(
      linkButton("LeetCode", problemItem.url, "primary", true),
      linkButton("Solution", problemItem.solution, "", false),
    );

    row.append(checkbox, title, actions);
    els.problemList.append(row);
  });
}

function fileButton(label, href, enabled) {
  if (!enabled) {
    const span = document.createElement("span");
    span.className = "file-button disabled";
    span.textContent = label;
    return span;
  }
  return linkButton(label, href, label === "Video" ? "primary file-button" : "file-button", false);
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

function getTasks(lesson) {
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
  activeIndex = index;
  render();
}

function markActiveLessonDone() {
  const lesson = LESSONS[activeIndex];
  getTasks(lesson).forEach((task) => setTaskComplete(lesson, task.key, true));
  lesson.problems.forEach((problemItem) => setProblemComplete(lesson, problemItem, true));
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
  return getTasks(lesson).every((task) => isTaskComplete(lesson, task.key))
    && lesson.problems.every((problemItem) => isProblemComplete(lesson, problemItem));
}

function taskStorageKey(lesson, taskKey) {
  return `${lesson.slug}:task:${taskKey}`;
}

function problemStorageKey(lesson, problemItem) {
  return `${lesson.slug}:problem:${problemItem.slug}`;
}

function isTaskComplete(lesson, taskKey) {
  return Boolean(state.tasks[taskStorageKey(lesson, taskKey)]);
}

function setTaskComplete(lesson, taskKey, value) {
  state.tasks[taskStorageKey(lesson, taskKey)] = value;
  saveState();
}

function isProblemComplete(lesson, problemItem) {
  return Boolean(state.problems[problemStorageKey(lesson, problemItem)]);
}

function setProblemComplete(lesson, problemItem, value) {
  state.problems[problemStorageKey(lesson, problemItem)] = value;
  saveState();
}

function getInitialIndex() {
  const slug = location.hash.replace("#", "");
  const index = LESSONS.findIndex((lesson) => lesson.slug === slug);
  if (index >= 0) return index;
  const nextIncomplete = LESSONS.findIndex((lesson) => !isLessonComplete(lesson));
  return nextIncomplete >= 0 ? nextIncomplete : 0;
}

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      tasks: parsed?.tasks ?? {},
      problems: parsed?.problems ?? {},
    };
  } catch {
    return { tasks: {}, problems: {} };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
