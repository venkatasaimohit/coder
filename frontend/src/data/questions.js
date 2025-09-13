// src/data/questions.js
const questions = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "easy",
    tags: ["Array", "HashMap"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
    ],
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9.",
      },
    ],
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { input: [[3, 2, 4], 6], expected: [1, 2] },
    ],
    starterCode: {
      javascript: `function solve(nums, target) {
  // write your JS solution here and return [i, j]
}`,
      python: `def solve(nums, target):
    # write your python solution here and return a list like [i, j]
    pass`,
      java: `import java.util.*;
public class Solution {
    public static int[] solve(int[] nums, int target) {
        // write solution and return int[] of size 2
        return new int[]{0,0};
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
vector<int> solve(vector<int> nums, int target) {
    // write C++ solution and return vector<int> of size 2
    return {0,0};
}`,
    },
  },

  {
    id: 2,
    title: "Valid Parentheses",
    difficulty: "easy",
    tags: ["Stack", "String"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    constraints: ["1 <= s.length <= 10^4", "s consists of parentheses only."],
    examples: [
      { input: "s = '()[]{}'", output: "true", explanation: "All brackets match properly." },
    ],
    testCases: [
      { input: ["()[]{}"], expected: true },
      { input: ["(]"], expected: false },
    ],
    starterCode: {
      javascript: `function solve(s) {
  // return true if valid else false
}`,
      python: `def solve(s: str) -> bool:
    # implement validity check
    pass`,
      java: `public class Solution {
    public static boolean solve(String s) {
        // implement check
        return false;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
bool solve(string s) {
    // implement check
    return false;
}`,
    },
  },

  {
    id: 3,
    title: "Merge Intervals",
    difficulty: "medium",
    tags: ["Array", "Sorting"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description:
      "Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals and return an array of the non-overlapping intervals.",
    constraints: ["1 <= intervals.length <= 10^4", "intervals[i].length == 2"],
    examples: [
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]" },
    ],
    testCases: [
      { input: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { input: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
    ],
    starterCode: {
      javascript: `function solve(intervals) {
  // merge intervals and return result
}`,
      python: `def solve(intervals):
    # merge intervals and return result
    pass`,
      java: `import java.util.*;
public class Solution {
    public static int[][] solve(int[][] intervals) {
        // merge and return
        return new int[][]{};
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
vector<vector<int>> solve(vector<vector<int>> intervals) {
    // merge and return
    return {};
}`,
    },
  },

  {
    id: 4,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "medium",
    tags: ["HashMap", "Sliding Window"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description:
      "Given a string s, find the length of the longest substring without repeating characters.",
    constraints: ["0 <= s.length <= 5 * 10^4", "s consists of English letters, digits, symbols and spaces."],
    examples: [
      { input: "s = 'abcabcbb'", output: "3", explanation: "The answer is 'abc'." },
    ],
    testCases: [
      { input: ["abcabcbb"], expected: 3 },
      { input: ["bbbbb"], expected: 1 },
    ],
    starterCode: {
      javascript: `function solve(s) {
  // return length of longest substring without repeating
}`,
      python: `def solve(s: str) -> int:
    # implement sliding window
    pass`,
      java: `public class Solution {
    public static int solve(String s) {
        // implement sliding window
        return 0;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int solve(string s) {
    // implement sliding window
    return 0;
}`,
    },
  },

  {
    id: 5,
    title: "Unique Paths",
    difficulty: "medium",
    tags: ["Dynamic Programming"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description:
      "A robot is located at the top-left corner of an m x n grid. The robot can only move either down or right. Count the number of possible unique paths.",
    constraints: ["1 <= m, n <= 100"],
    examples: [{ input: "m = 3, n = 2", output: "3" }],
    testCases: [
      { input: [3, 2], expected: 3 },
      { input: [3, 7], expected: 28 },
    ],
    starterCode: {
      javascript: `function solve(m, n) {
  // return number of unique paths
}`,
      python: `def solve(m, n):
    # dp approach
    pass`,
      java: `public class Solution {
    public static int solve(int m, int n) {
        // implement DP
        return 0;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int solve(int m, int n) {
    // implement DP
    return 0;
}`,
    },
  },

  {
    id: 6,
    title: "LRU Cache",
    difficulty: "hard",
    tags: ["Design", "HashMap", "DoublyLinkedList"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description:
      "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.",
    constraints: ["1 <= capacity <= 3000", "Operations count <= 3 * 10^4"],
    examples: [
      {
        input: "LRUCache cache = new LRUCache(2); cache.put(1,1); cache.put(2,2); cache.get(1); cache.put(3,3); cache.get(2);",
        output: "[1,-1]",
      },
    ],
    testCases: [
      { input: ["put", [1,1]], expected: null },
      { input: ["get", [1]], expected: 1 },
    ],
    starterCode: {
      javascript: `class LRUCache {
  constructor(capacity) {
    // init
  }
  get(key) {}
  put(key, value) {}
}`,
      python: `class LRUCache:
    def __init__(self, capacity: int):
        pass
    def get(self, key: int) -> int:
        pass
    def put(self, key: int, value: int) -> None:
        pass`,
      java: `import java.util.*;
class LRUCache {
    public LRUCache(int capacity) {}
    public int get(int key) { return -1; }
    public void put(int key, int value) {}
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class LRUCache {
public:
    LRUCache(int capacity) {}
    int get(int key) { return -1; }
    void put(int key, int value) {}
};`,
    },
  },

  {
    id: 7,
    title: "Word Ladder",
    difficulty: "hard",
    tags: ["Graph", "BFS"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description:
      "Given two words and a dictionary, return the length of shortest transformation sequence from beginWord to endWord.",
    constraints: ["1 <= wordList.length <= 5000"],
    examples: [{ input: "begin = hit, end = cog, wordList = [hot,dot,dog,lot,log,cog]", output: "5" }],
    testCases: [
      { input: ["hit", "cog", ["hot","dot","dog","lot","log","cog"]], expected: 5 },
    ],
    starterCode: {
      javascript: `function solve(beginWord, endWord, wordList) {
  // BFS approach
}`,
      python: `def solve(beginWord, endWord, wordList):
    # BFS
    pass`,
      java: `public class Solution {
    public static int solve(String begin, String end, java.util.List<String> wordList) {
        return 0;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int solve(string beginWord, string endWord, vector<string> wordList) {
    return 0;
}`,
    },
  },

  {
    id: 8,
    title: "Maximum Subarray",
    difficulty: "easy",
    tags: ["Array", "Dynamic Programming"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Find the contiguous subarray with the largest sum.",
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    examples: [{ input: "[-2,1,-3,4,-1,2,1,-5,4]", output: "6" }],
    testCases: [
      { input: [[-2,1,-3,4,-1,2,1,-5,4]], expected: 6 },
    ],
    starterCode: {
      javascript: `function solve(nums) {
  // Kadane's algorithm
}`,
      python: `def solve(nums):
    # Kadane's algorithm
    pass`,
      java: `public class Solution {
    public static int solve(int[] nums) {
        return 0;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int solve(vector<int> nums) {
    return 0;
}`,
    },
  },

  {
    id: 9,
    title: "Climbing Stairs",
    difficulty: "easy",
    tags: ["Dynamic Programming"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps.",
    constraints: ["1 <= n <= 45"],
    examples: [{ input: "n=2", output: "2" }],
    testCases: [
      { input: [2], expected: 2 },
      { input: [3], expected: 3 },
    ],
    starterCode: {
      javascript: `function solve(n) {
  // dp or recursion
}`,
      python: `def solve(n):
    # dp or recursion
    pass`,
      java: `public class Solution {
    public static int solve(int n) {
        return 0;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int solve(int n) {
    return 0;
}`,
    },
  },

  {
    id: 10,
    title: "Trapping Rain Water",
    difficulty: "hard",
    tags: ["Array", "Two Pointers"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Given n non-negative integers representing an elevation map, compute how much water it can trap after raining.",
    constraints: ["n == height.length", "0 <= n <= 2*10^4"],
    examples: [{ input: "[0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" }],
    testCases: [
      { input: [[0,1,0,2,1,0,1,3,2,1,2,1]], expected: 6 },
    ],
    starterCode: {
      javascript: `function solve(height) {
  // two pointers
}`,
      python: `def solve(height):
    # two pointers
    pass`,
      java: `public class Solution {
    public static int solve(int[] height) {
        return 0;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int solve(vector<int> height) {
    return 0;
}`,
    },
  },
  {
    id: 11,
    title: "Sock Merchant",
    difficulty: "easy",
    tags: ["HashMap", "Counting"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description:
      "John has a collection of socks. Each sock has a color represented by an integer. Determine how many pairs of socks with matching colors there are.",
    constraints: ["1 <= n <= 100", "1 <= ar[i] <= 100"],
    examples: [
      {
        input: "n = 7, ar = [1,2,1,2,1,3,2]",
        output: "2",
        explanation: "There are 2 pairs: (1,1) and (2,2)."
      }
    ],
    testCases: [
      { input: [7, [1,2,1,2,1,3,2]], expected: 2 },
      { input: [5, [10,20,20,10,10]], expected: 2 }
    ],
    starterCode: {
      javascript: `function solve(n, ar) {
  return 0;
}`,
      python: `def solve(n, ar):
    return 0`,
      java: `public class Solution {
    public static int solve(int n, int[] ar) {
        return 0;
    }
}`,
      cpp: `int solve(int n, vector<int> ar) {
    return 0;
}`
    }
  },

  {
    id: 12,
    title: "Climbing the Leaderboard",
    difficulty: "medium",
    tags: ["Sorting", "Binary Search"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description:
      "Alice is playing an arcade game. Given the leaderboard scores and Alice's scores, determine her rank after each game.",
    constraints: ["1 <= scores.length, alice.length <= 2 * 10^5"],
    examples: [
      {
        input: "scores = [100,90,90,80], alice = [70,80,105]",
        output: "[4,3,1]"
      }
    ],
    testCases: [
      { input: [[100,90,90,80], [70,80,105]], expected: [4,3,1] },
      { input: [[100,100,50,40], [20,50,120]], expected: [4,2,1] }
    ],
    starterCode: {
      javascript: `function solve(scores, alice) {
  return [];
}`,
      python: `def solve(scores, alice):
    return []`,
      java: `public class Solution {
    public static int[] solve(int[] scores, int[] alice) {
        return new int[]{};
    }
}`,
      cpp: `vector<int> solve(vector<int> scores, vector<int> alice) {
    return {};
}`
    }
  },

  {
    id:13,
    title: "Sherlock and Anagrams",
    difficulty: "hard",
    tags: ["HashMap", "String"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description:
      "Determine the number of unordered anagrammatic pairs of substrings in a given string.",
    constraints: ["1 <= |s| <= 100"],
    examples: [
      { input: "s = 'abba'", output: "4" },
      { input: "s = 'abcd'", output: "0" }
    ],
    testCases: [
      { input: ["abba"], expected: 4 },
      { input: ["abcd"], expected: 0 }
    ],
    starterCode: {
      javascript: `function solve(s) {
  return 0;
}`,
      python: `def solve(s):
    return 0`,
      java: `public class Solution {
    public static int solve(String s) {
        return 0;
    }
}`,
      cpp: `int solve(string s) {
    return 0;
}`
    }
  },

  // ---------------- Codeforces ----------------
  {
    id: 14,
    title: "Way Too Long Words",
    difficulty: "easy",
    tags: ["Strings"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description:
      "If the word’s length is strictly more than 10 characters, abbreviate it by writing the first letter, then the number of letters between the first and last letter, and finally the last letter.",
    constraints: ["1 <= word.length <= 100"],
    examples: [
      { input: "word = 'localization'", output: "l10n" },
      { input: "word = 'word'", output: "word" }
    ],
    testCases: [
      { input: ["localization"], expected: "l10n" },
      { input: ["word"], expected: "word" }
    ],
    starterCode: {
      javascript: `function solve(word) {
  return "";
}`,
      python: `def solve(word):
    return ""`,
      java: `public class Solution {
    public static String solve(String word) {
        return "";
    }
}`,
      cpp: `string solve(string word) {
    return "";
}`
    }
  },

  {
    id: 15,
    title: "Beautiful Matrix",
    difficulty: "easy",
    tags: ["Matrix", "Math"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description:
      "You are given a 5×5 matrix. Find the minimum number of moves to bring the single '1' to the center (3,3).",
    constraints: ["Matrix always contains exactly one '1'"],
    examples: [
      { input: "matrix = [... with 1 at (1,2)]", output: "2" }
    ],
    testCases: [
      { input: [[[0,0,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]]], expected: 1 },
      { input: [[[0,0,0,0,0],[0,0,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0]]], expected: 0 }
    ],
    starterCode: {
      javascript: `function solve(matrix) {
  return 0;
}`,
      python: `def solve(matrix):
    return 0`,
      java: `public class Solution {
    public static int solve(int[][] matrix) {
        return 0;
    }
}`,
      cpp: `int solve(vector<vector<int>> matrix) {
    return 0;
}`
    }
  },

  {
    id: 16,
    title: "Next Round",
    difficulty: "medium",
    tags: ["Implementation"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description:
      "Given the scores of participants and a position k, determine how many participants advance to the next round. A participant advances if they have a positive score and a score at least equal to the kth participant.",
    constraints: ["1 <= n, k <= 50", "0 <= score <= 100"],
    examples: [
      {
        input: "n = 8, k = 5, scores = [10,9,8,7,7,7,5,5]",
        output: "6"
      }
    ],
    testCases: [
      { input: [8, 5, [10,9,8,7,7,7,5,5]], expected: 6 },
      { input: [4, 2, [0,0,0,0]], expected: 0 }
    ],
    starterCode: {
      javascript: `function solve(n, k, scores) {
  return 0;
}`,
      python: `def solve(n, k, scores):
    return 0`,
      java: `public class Solution {
    public static int solve(int n, int k, int[] scores) {
        return 0;
    }
}`,
      cpp: `int solve(int n, int k, vector<int> scores) {
    return 0;
}`
    }
  }
];

export default questions;
