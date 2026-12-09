import { defineRoadmap, r, t } from './build';

const NEET = r('NeetCode Roadmap', 'https://neetcode.io/roadmap', 'course');
const LC = r('LeetCode Explore', 'https://leetcode.com/explore/', 'interactive');
const VISU = r('VisuAlgo', 'https://visualgo.net/en', 'interactive');
const WIKI = 'https://en.wikipedia.org/wiki';

export const dsaInterview = defineRoadmap(
  {
    id: 'dsa-interview',
    title: 'DSA & Interview Prep',
    description:
      'Build real problem-solving skill with data structures and algorithms, then practise the patterns that show up in coding interviews.',
    icon: 'binary',
    color: '#7c3aed',
    category: 'Computer Science',
  },
  [
    {
      title: 'Foundations',
      description: 'Complexity analysis and the problem-solving habits that make everything else easier.',
      topics: [
        t('Big-O Notation', 'Algorithms', 60, 'Analyse time and space complexity of loops and recursive code.', 'Annotate ten of your old functions with their time and space complexity.', [
          r('Big-O Cheat Sheet', 'https://www.bigocheatsheet.com/', 'article'),
          r('Wikipedia: Big O notation', `${WIKI}/Big_O_notation`, 'article'),
        ]),
        t('Problem-Solving Framework', 'Algorithms', 45, 'Clarify, plan with examples, code, then test edge cases — every time.', 'Solve three easy problems while writing out each step of the framework.', [
          r('Tech Interview Handbook', 'https://www.techinterviewhandbook.org/', 'article'),
        ]),
        t('Recursion', 'Algorithms', 75, 'Think in base cases and recursive steps, and trace the call stack.', 'Implement power set, permutations and fibonacci recursively.', [
          r('Wikipedia: Recursion (computer science)', `${WIKI}/Recursion_(computer_science)`, 'article'),
        ]),
      ],
    },
    {
      title: 'Arrays, Strings & Hashing',
      description: 'The most common interview data structures and their go-to patterns.',
      topics: [
        t('Arrays & Strings', 'Data Structures', 60, 'Index, iterate and manipulate arrays and strings in place.', 'Solve reverse string, rotate array and valid anagram.', [NEET, LC]),
        t('Hash Maps & Sets', 'Data Structures', 60, 'Trade memory for O(1) lookups to count, dedupe and match.', 'Solve two sum, group anagrams and contains duplicate.', [
          NEET,
          r('Wikipedia: Hash table', `${WIKI}/Hash_table`, 'article'),
        ]),
        t('Two Pointers', 'Algorithms', 60, 'Scan from both ends or at different speeds to avoid nested loops.', 'Solve valid palindrome, 3Sum and container with most water.', [NEET]),
        t('Sliding Window', 'Algorithms', 75, 'Maintain a moving window to solve subarray and substring problems in O(n).', 'Solve longest substring without repeating characters and max sum subarray of size k.', [NEET]),
        t('Prefix Sums', 'Algorithms', 45, 'Precompute running totals to answer range queries instantly.', 'Solve range sum query and subarray sum equals k.', [LC]),
      ],
    },
    {
      title: 'Linked Lists, Stacks & Queues',
      description: 'Pointer-based structures and LIFO/FIFO processing.',
      topics: [
        t('Linked Lists', 'Data Structures', 75, 'Insert, delete and reverse nodes, and use fast/slow pointers.', 'Implement a linked list class, then solve reverse list and detect cycle.', [VISU, NEET]),
        t('Stacks', 'Data Structures', 45, 'Use LIFO order for matching, undo and monotonic-stack problems.', 'Solve valid parentheses and daily temperatures.', [NEET]),
        t('Queues & Deques', 'Data Structures', 45, 'Use FIFO order and double-ended queues for scheduling and windows.', 'Implement a queue using two stacks and solve sliding window maximum.', [VISU]),
      ],
    },
    {
      title: 'Searching & Sorting',
      description: 'Classic algorithms and the binary search pattern.',
      after: [1],
      topics: [
        t('Binary Search', 'Algorithms', 75, 'Halve the search space on sorted data or on the answer itself.', 'Solve search in rotated sorted array and koko eating bananas.', [
          NEET,
          r('Wikipedia: Binary search', `${WIKI}/Binary_search_algorithm`, 'article'),
        ]),
        t('Sorting Algorithms', 'Algorithms', 90, 'Understand merge sort, quicksort and their trade-offs.', 'Implement merge sort and quicksort and compare them on large inputs.', [VISU]),
        t('Intervals', 'Algorithms', 45, 'Sort by start time to merge, insert and schedule intervals.', 'Solve merge intervals and meeting rooms.', [NEET]),
      ],
    },
    {
      title: 'Trees & Heaps',
      description: 'Hierarchical data, traversals and priority queues.',
      after: [2],
      topics: [
        t('Binary Trees & Traversals', 'Data Structures', 90, 'Traverse trees with DFS (pre/in/post-order) and BFS.', 'Solve max depth, invert tree and level order traversal.', [VISU, NEET]),
        t('Binary Search Trees', 'Data Structures', 60, 'Use ordering to search, insert and validate efficiently.', 'Solve validate BST and kth smallest element in a BST.', [VISU]),
        t('Heaps & Priority Queues', 'Data Structures', 60, 'Repeatedly get the min or max element in O(log n).', 'Solve kth largest element and merge k sorted lists.', [
          NEET,
          r('Python heapq', 'https://docs.python.org/3/library/heapq.html'),
        ]),
        t('Tries', 'Data Structures', 45, 'Store strings by prefix for fast autocomplete and word search.', 'Implement a trie with insert, search and startsWith.', [NEET]),
      ],
    },
    {
      title: 'Graphs',
      description: 'Model relationships and search through connected data.',
      topics: [
        t('Graph Representations & BFS/DFS', 'Algorithms', 90, 'Represent graphs with adjacency lists and explore them with BFS and DFS.', 'Solve number of islands and clone graph.', [VISU, NEET]),
        t('Topological Sort', 'Algorithms', 60, 'Order tasks with dependencies and detect cycles in directed graphs.', 'Solve course schedule I and II.', [NEET]),
        t('Shortest Paths', 'Algorithms', 75, 'Use BFS for unweighted and Dijkstra for weighted shortest paths.', 'Solve network delay time with Dijkstra.', [
          r('Wikipedia: Dijkstra’s algorithm', `${WIKI}/Dijkstra%27s_algorithm`, 'article'),
          VISU,
        ]),
        t('Union-Find', 'Data Structures', 45, 'Track connected components efficiently with disjoint sets.', 'Solve number of connected components and redundant connection.', [VISU]),
      ],
    },
    {
      title: 'Backtracking & Dynamic Programming',
      description: 'Systematically explore choices, then optimise with memoisation.',
      after: [0, 4],
      topics: [
        t('Backtracking', 'Algorithms', 90, 'Build solutions step by step and undo choices that fail.', 'Solve subsets, combination sum and N-Queens.', [NEET]),
        t('1-D Dynamic Programming', 'Algorithms', 120, 'Define states and transitions, then memoise or tabulate.', 'Solve climbing stairs, house robber and coin change.', [
          NEET,
          r('Wikipedia: Dynamic programming', `${WIKI}/Dynamic_programming`, 'article'),
        ]),
        t('2-D Dynamic Programming', 'Algorithms', 120, 'Handle problems over grids and pairs of sequences.', 'Solve unique paths and longest common subsequence.', [NEET]),
        t('Greedy Algorithms', 'Algorithms', 60, 'Make locally optimal choices when you can prove they are globally optimal.', 'Solve jump game and gas station.', [NEET]),
      ],
    },
    {
      title: 'Interview Readiness',
      description: 'Practise under realistic conditions and prepare beyond coding.',
      topics: [
        t('Mock Interviews', 'Interviewing', 120, 'Solve problems out loud under time pressure with feedback.', 'Do three timed mocks with a friend and review each recording.', [
          r('Tech Interview Handbook', 'https://www.techinterviewhandbook.org/', 'article'),
        ]),
        t('System Design Basics', 'System Design', 120, 'Discuss scalability, caching, databases and trade-offs at a high level.', 'Design a URL shortener and write up your trade-offs.', [
          r('System Design Primer', 'https://github.com/donnemartin/system-design-primer', 'article'),
        ]),
        t('Behavioral Interviews', 'Interviewing', 60, 'Tell clear stories about your work using the STAR format.', 'Write five STAR stories covering conflict, failure, leadership and impact.', [
          r('Tech Interview Handbook', 'https://www.techinterviewhandbook.org/', 'article'),
        ]),
        t('Pattern Review Sprint', 'Algorithms', 180, 'Revisit every pattern and redo problems you previously got wrong.', 'Re-solve 20 problems from your mistakes list without hints.', [NEET, LC]),
      ],
    },
  ],
);
