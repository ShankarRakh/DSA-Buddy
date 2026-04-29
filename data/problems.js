// Striver's A2Z DSA Sheet — Complete Problem Database
// Topics EXCLUDED: Graphs (Step 15), DP (Step 16), Tries (Step 17), Heaps (Step 11)

const problems = [
  // ═══════════════════════════════════════════════════
  // STEP 1: LEARN THE BASICS
  // ═══════════════════════════════════════════════════

  // 1.3 — Basic Maths
  { id: "s1-1", name: "Count Digits", topic: "Basics", subtopic: "Basic Maths", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/count-digits5716/1" },
  { id: "s1-2", name: "Reverse a Number", topic: "Basics", subtopic: "Basic Maths", difficulty: "Easy", leetcode: "https://leetcode.com/problems/reverse-integer/", gfg: "" },
  { id: "s1-3", name: "Check Palindrome Number", topic: "Basics", subtopic: "Basic Maths", difficulty: "Easy", leetcode: "https://leetcode.com/problems/palindrome-number/", gfg: "" },
  { id: "s1-4", name: "GCD / HCF", topic: "Basics", subtopic: "Basic Maths", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/gcd-of-two-numbers3459/1" },
  { id: "s1-5", name: "Armstrong Number", topic: "Basics", subtopic: "Basic Maths", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/armstrong-numbers2727/1" },
  { id: "s1-6", name: "Print All Divisors", topic: "Basics", subtopic: "Basic Maths", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/sum-of-all-divisors-from-1-to-n4738/1" },
  { id: "s1-7", name: "Check for Prime", topic: "Basics", subtopic: "Basic Maths", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/prime-number2314/1" },

  // 1.4 — Basic Recursion
  { id: "s1-8", name: "Reverse a String", topic: "Basics", subtopic: "Basic Recursion", difficulty: "Easy", leetcode: "https://leetcode.com/problems/reverse-string/", gfg: "" },
  { id: "s1-9", name: "Check if String is Palindrome", topic: "Basics", subtopic: "Basic Recursion", difficulty: "Easy", leetcode: "https://leetcode.com/problems/valid-palindrome/", gfg: "" },
  { id: "s1-10", name: "Fibonacci Number", topic: "Basics", subtopic: "Basic Recursion", difficulty: "Easy", leetcode: "https://leetcode.com/problems/fibonacci-number/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 2: SORTING TECHNIQUES
  // ═══════════════════════════════════════════════════
  { id: "s2-1", name: "Selection Sort", topic: "Sorting", subtopic: "Sorting Techniques", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/selection-sort/1" },
  { id: "s2-2", name: "Bubble Sort", topic: "Sorting", subtopic: "Sorting Techniques", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/bubble-sort/1" },
  { id: "s2-3", name: "Insertion Sort", topic: "Sorting", subtopic: "Sorting Techniques", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/insertion-sort/1" },
  { id: "s2-4", name: "Merge Sort", topic: "Sorting", subtopic: "Sorting Techniques", difficulty: "Medium", leetcode: "https://leetcode.com/problems/sort-an-array/", gfg: "" },
  { id: "s2-5", name: "Quick Sort", topic: "Sorting", subtopic: "Sorting Techniques", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/quick-sort/1" },

  // ═══════════════════════════════════════════════════
  // STEP 3: ARRAYS
  // ═══════════════════════════════════════════════════

  // 3.1 — Easy
  { id: "s3-1", name: "Largest Element in Array", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/largest-element-in-array4009/0" },
  { id: "s3-2", name: "Second Largest Element", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/second-largest3735/1" },
  { id: "s3-3", name: "Check if Array is Sorted", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/", gfg: "" },
  { id: "s3-4", name: "Remove Duplicates from Sorted Array", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", gfg: "" },
  { id: "s3-5", name: "Left Rotate Array by One", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/cyclically-rotate-an-array-by-one2614/1" },
  { id: "s3-6", name: "Left Rotate Array by D Places", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "https://leetcode.com/problems/rotate-array/", gfg: "" },
  { id: "s3-7", name: "Move Zeros to End", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "https://leetcode.com/problems/move-zeroes/", gfg: "" },
  { id: "s3-8", name: "Union of Two Sorted Arrays", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1" },
  { id: "s3-9", name: "Find Missing Number", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "https://leetcode.com/problems/missing-number/", gfg: "" },
  { id: "s3-10", name: "Max Consecutive Ones", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "https://leetcode.com/problems/max-consecutive-ones/", gfg: "" },
  { id: "s3-11", name: "Single Number", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "https://leetcode.com/problems/single-number/", gfg: "" },
  { id: "s3-12", name: "Longest Subarray with Sum K (Positives)", topic: "Arrays", subtopic: "Easy", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1" },
  { id: "s3-13", name: "Longest Subarray with Sum K (Pos + Neg)", topic: "Arrays", subtopic: "Easy", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1" },

  // 3.2 — Medium
  { id: "s3-14", name: "Two Sum", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/two-sum/", gfg: "" },
  { id: "s3-15", name: "Sort Array of 0s, 1s, 2s", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/sort-colors/", gfg: "" },
  { id: "s3-16", name: "Majority Element (> n/2)", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/majority-element/", gfg: "" },
  { id: "s3-17", name: "Kadane's Algorithm (Max Subarray Sum)", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/maximum-subarray/", gfg: "" },
  { id: "s3-18", name: "Stock Buy and Sell", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", gfg: "" },
  { id: "s3-19", name: "Rearrange Array Elements by Sign", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/rearrange-array-elements-by-sign/", gfg: "" },
  { id: "s3-20", name: "Next Permutation", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/next-permutation/", gfg: "" },
  { id: "s3-21", name: "Leaders in an Array", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1" },
  { id: "s3-22", name: "Longest Consecutive Sequence", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/longest-consecutive-sequence/", gfg: "" },
  { id: "s3-23", name: "Set Matrix Zeroes", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/set-matrix-zeroes/", gfg: "" },
  { id: "s3-24", name: "Rotate Image", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/rotate-image/", gfg: "" },
  { id: "s3-25", name: "Spiral Traversal of Matrix", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/spiral-matrix/", gfg: "" },
  { id: "s3-26", name: "Count Subarrays with Sum K", topic: "Arrays", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/subarray-sum-equals-k/", gfg: "" },

  // 3.3 — Hard
  { id: "s3-27", name: "Pascal's Triangle", topic: "Arrays", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/pascals-triangle/", gfg: "" },
  { id: "s3-28", name: "Majority Element II (> n/3)", topic: "Arrays", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/majority-element-ii/", gfg: "" },
  { id: "s3-29", name: "3-Sum Problem", topic: "Arrays", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/3sum/", gfg: "" },
  { id: "s3-30", name: "4-Sum Problem", topic: "Arrays", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/4sum/", gfg: "" },
  { id: "s3-31", name: "Longest Subarray with Zero Sum", topic: "Arrays", subtopic: "Hard", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1" },
  { id: "s3-32", name: "Count Subarrays with XOR = K", topic: "Arrays", subtopic: "Hard", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/count-subarray-with-given-xor/1" },
  { id: "s3-33", name: "Merge Overlapping Subintervals", topic: "Arrays", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/merge-intervals/", gfg: "" },
  { id: "s3-34", name: "Merge Two Sorted Arrays Without Extra Space", topic: "Arrays", subtopic: "Hard", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/merge-two-sorted-arrays-1587115620/1" },
  { id: "s3-35", name: "Missing and Repeating Numbers", topic: "Arrays", subtopic: "Hard", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1" },
  { id: "s3-36", name: "Count Inversions", topic: "Arrays", subtopic: "Hard", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1" },
  { id: "s3-37", name: "Reverse Pairs", topic: "Arrays", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/reverse-pairs/", gfg: "" },
  { id: "s3-38", name: "Maximum Product Subarray", topic: "Arrays", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/maximum-product-subarray/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 4: BINARY SEARCH
  // ═══════════════════════════════════════════════════

  // 4.1 — BS on 1D Arrays
  { id: "s4-1", name: "Binary Search", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Easy", leetcode: "https://leetcode.com/problems/binary-search/", gfg: "" },
  { id: "s4-2", name: "Implement Lower Bound", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/floor-in-a-sorted-array-1587115620/1" },
  { id: "s4-3", name: "Search Insert Position", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Easy", leetcode: "https://leetcode.com/problems/search-insert-position/", gfg: "" },
  { id: "s4-4", name: "Floor / Ceil in Sorted Array", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/ceil-the-floor2802/1" },
  { id: "s4-5", name: "First and Last Occurrence", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Medium", leetcode: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/", gfg: "" },
  { id: "s4-6", name: "Count Occurrences in Sorted Array", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1" },
  { id: "s4-7", name: "Search in Rotated Sorted Array I", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Medium", leetcode: "https://leetcode.com/problems/search-in-rotated-sorted-array/", gfg: "" },
  { id: "s4-8", name: "Search in Rotated Sorted Array II", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Medium", leetcode: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/", gfg: "" },
  { id: "s4-9", name: "Find Minimum in Rotated Sorted Array", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Medium", leetcode: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", gfg: "" },
  { id: "s4-10", name: "Single Element in Sorted Array", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Medium", leetcode: "https://leetcode.com/problems/single-element-in-a-sorted-array/", gfg: "" },
  { id: "s4-11", name: "Find Peak Element", topic: "Binary Search", subtopic: "1D Arrays", difficulty: "Medium", leetcode: "https://leetcode.com/problems/find-peak-element/", gfg: "" },

  // 4.2 — BS on Answers
  { id: "s4-12", name: "Find Sqrt of a Number", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Easy", leetcode: "https://leetcode.com/problems/sqrtx/", gfg: "" },
  { id: "s4-13", name: "Find Nth Root of a Number", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/find-nth-root-of-m5843/1" },
  { id: "s4-14", name: "Koko Eating Bananas", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Medium", leetcode: "https://leetcode.com/problems/koko-eating-bananas/", gfg: "" },
  { id: "s4-15", name: "Minimum Days to Make M Bouquets", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Medium", leetcode: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/", gfg: "" },
  { id: "s4-16", name: "Find the Smallest Divisor", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Medium", leetcode: "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/", gfg: "" },
  { id: "s4-17", name: "Capacity to Ship Packages", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Medium", leetcode: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/", gfg: "" },
  { id: "s4-18", name: "Kth Missing Positive Number", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Easy", leetcode: "https://leetcode.com/problems/kth-missing-positive-number/", gfg: "" },
  { id: "s4-19", name: "Aggressive Cows", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/aggressive-cows/0" },
  { id: "s4-20", name: "Book Allocation Problem", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1" },
  { id: "s4-21", name: "Split Array Largest Sum", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Hard", leetcode: "https://leetcode.com/problems/split-array-largest-sum/", gfg: "" },
  { id: "s4-22", name: "Minimize Max Distance to Gas Station", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/minimize-max-distance-to-gas-station/1" },
  { id: "s4-23", name: "Median of Two Sorted Arrays", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Hard", leetcode: "https://leetcode.com/problems/median-of-two-sorted-arrays/", gfg: "" },
  { id: "s4-24", name: "Kth Element of Two Sorted Arrays", topic: "Binary Search", subtopic: "BS on Answers", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/k-th-element-of-two-sorted-array1317/1" },

  // 4.3 — BS on 2D Arrays
  { id: "s4-25", name: "Find Row with Maximum 1s", topic: "Binary Search", subtopic: "2D Arrays", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/row-with-max-1s0023/1" },
  { id: "s4-26", name: "Search in a 2D Matrix", topic: "Binary Search", subtopic: "2D Arrays", difficulty: "Medium", leetcode: "https://leetcode.com/problems/search-a-2d-matrix/", gfg: "" },
  { id: "s4-27", name: "Search in a 2D Matrix II", topic: "Binary Search", subtopic: "2D Arrays", difficulty: "Medium", leetcode: "https://leetcode.com/problems/search-a-2d-matrix-ii/", gfg: "" },
  { id: "s4-28", name: "Find Peak Element in 2D Matrix", topic: "Binary Search", subtopic: "2D Arrays", difficulty: "Hard", leetcode: "https://leetcode.com/problems/find-a-peak-element-ii/", gfg: "" },
  { id: "s4-29", name: "Median in Row-wise Sorted Matrix", topic: "Binary Search", subtopic: "2D Arrays", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1" },

  // ═══════════════════════════════════════════════════
  // STEP 5: STRINGS
  // ═══════════════════════════════════════════════════
  { id: "s5-1", name: "Remove Outermost Parentheses", topic: "Strings", subtopic: "Basic", difficulty: "Easy", leetcode: "https://leetcode.com/problems/remove-outermost-parentheses/", gfg: "" },
  { id: "s5-2", name: "Reverse Words in a String", topic: "Strings", subtopic: "Basic", difficulty: "Medium", leetcode: "https://leetcode.com/problems/reverse-words-in-a-string/", gfg: "" },
  { id: "s5-3", name: "Largest Odd Number in String", topic: "Strings", subtopic: "Basic", difficulty: "Easy", leetcode: "https://leetcode.com/problems/largest-odd-number-in-string/", gfg: "" },
  { id: "s5-4", name: "Longest Common Prefix", topic: "Strings", subtopic: "Basic", difficulty: "Easy", leetcode: "https://leetcode.com/problems/longest-common-prefix/", gfg: "" },
  { id: "s5-5", name: "Isomorphic Strings", topic: "Strings", subtopic: "Basic", difficulty: "Easy", leetcode: "https://leetcode.com/problems/isomorphic-strings/", gfg: "" },
  { id: "s5-6", name: "Rotate String", topic: "Strings", subtopic: "Basic", difficulty: "Easy", leetcode: "https://leetcode.com/problems/rotate-string/", gfg: "" },
  { id: "s5-7", name: "Check if Two Strings are Anagram", topic: "Strings", subtopic: "Basic", difficulty: "Easy", leetcode: "https://leetcode.com/problems/valid-anagram/", gfg: "" },
  { id: "s5-8", name: "Sort Characters by Frequency", topic: "Strings", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/sort-characters-by-frequency/", gfg: "" },
  { id: "s5-9", name: "Max Nesting Depth of Parentheses", topic: "Strings", subtopic: "Medium", difficulty: "Easy", leetcode: "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/", gfg: "" },
  { id: "s5-10", name: "Roman to Integer", topic: "Strings", subtopic: "Medium", difficulty: "Easy", leetcode: "https://leetcode.com/problems/roman-to-integer/", gfg: "" },
  { id: "s5-11", name: "Integer to Roman", topic: "Strings", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/integer-to-roman/", gfg: "" },
  { id: "s5-12", name: "String to Integer (atoi)", topic: "Strings", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/string-to-integer-atoi/", gfg: "" },
  { id: "s5-13", name: "Count and Say", topic: "Strings", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/count-and-say/", gfg: "" },
  { id: "s5-14", name: "Longest Palindromic Substring", topic: "Strings", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/longest-palindromic-substring/", gfg: "" },
  { id: "s5-15", name: "Sum of Beauty of All Substrings", topic: "Strings", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 6: LINKED LIST
  // ═══════════════════════════════════════════════════
  { id: "s6-1", name: "Delete Node in a Linked List", topic: "Linked List", subtopic: "1D LL", difficulty: "Medium", leetcode: "https://leetcode.com/problems/delete-node-in-a-linked-list/", gfg: "" },
  { id: "s6-2", name: "Middle of the Linked List", topic: "Linked List", subtopic: "Medium", difficulty: "Easy", leetcode: "https://leetcode.com/problems/middle-of-the-linked-list/", gfg: "" },
  { id: "s6-3", name: "Reverse a Linked List", topic: "Linked List", subtopic: "Medium", difficulty: "Easy", leetcode: "https://leetcode.com/problems/reverse-linked-list/", gfg: "" },
  { id: "s6-4", name: "Detect a Loop in LL", topic: "Linked List", subtopic: "Medium", difficulty: "Easy", leetcode: "https://leetcode.com/problems/linked-list-cycle/", gfg: "" },
  { id: "s6-5", name: "Find Starting Point of Loop", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/linked-list-cycle-ii/", gfg: "" },
  { id: "s6-6", name: "Length of Loop in LL", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/find-length-of-loop/1" },
  { id: "s6-7", name: "Check if LL is Palindrome", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/palindrome-linked-list/", gfg: "" },
  { id: "s6-8", name: "Segregate Odd and Even Nodes", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/odd-even-linked-list/", gfg: "" },
  { id: "s6-9", name: "Remove Nth Node from End", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", gfg: "" },
  { id: "s6-10", name: "Delete the Middle Node", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/", gfg: "" },
  { id: "s6-11", name: "Sort a Linked List", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/sort-list/", gfg: "" },
  { id: "s6-12", name: "Sort LL of 0s, 1s, 2s", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1" },
  { id: "s6-13", name: "Intersection of Two Linked Lists", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/intersection-of-two-linked-lists/", gfg: "" },
  { id: "s6-14", name: "Add 1 to a LL Number", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/add-1-to-a-number-represented-as-linked-list/1" },
  { id: "s6-15", name: "Add Two Numbers in LL", topic: "Linked List", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/add-two-numbers/", gfg: "" },
  { id: "s6-16", name: "Reverse a Doubly Linked List", topic: "Linked List", subtopic: "DLL", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/reverse-a-doubly-linked-list/1" },
  { id: "s6-17", name: "Delete All Occurrences in DLL", topic: "Linked List", subtopic: "DLL Medium", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/delete-all-occurrences-of-a-given-key-in-a-doubly-linked-list/1" },
  { id: "s6-18", name: "Find Pairs with Given Sum in DLL", topic: "Linked List", subtopic: "DLL Medium", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/find-pairs-with-given-sum-in-doubly-linked-list/1" },
  { id: "s6-19", name: "Remove Duplicates from Sorted DLL", topic: "Linked List", subtopic: "DLL Medium", difficulty: "Easy", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/remove-duplicates-from-a-sorted-doubly-linked-list/1" },
  { id: "s6-20", name: "Reverse Nodes in k-Group", topic: "Linked List", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/reverse-nodes-in-k-group/", gfg: "" },
  { id: "s6-21", name: "Rotate a Linked List", topic: "Linked List", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/rotate-list/", gfg: "" },
  { id: "s6-22", name: "Flattening a Linked List", topic: "Linked List", subtopic: "Hard", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1" },
  { id: "s6-23", name: "Clone LL with Random Pointer", topic: "Linked List", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/copy-list-with-random-pointer/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 7: RECURSION & BACKTRACKING
  // ═══════════════════════════════════════════════════
  { id: "s7-1", name: "Pow(x, n)", topic: "Recursion", subtopic: "Strong Hold", difficulty: "Medium", leetcode: "https://leetcode.com/problems/powx-n/", gfg: "" },
  { id: "s7-2", name: "Count Good Numbers", topic: "Recursion", subtopic: "Strong Hold", difficulty: "Medium", leetcode: "https://leetcode.com/problems/count-good-numbers/", gfg: "" },
  { id: "s7-3", name: "Sort a Stack using Recursion", topic: "Recursion", subtopic: "Strong Hold", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/sort-a-stack/1" },
  { id: "s7-4", name: "Reverse a Stack using Recursion", topic: "Recursion", subtopic: "Strong Hold", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/reverse-a-stack/1" },
  { id: "s7-5", name: "Generate Parentheses", topic: "Recursion", subtopic: "Subsequences", difficulty: "Medium", leetcode: "https://leetcode.com/problems/generate-parentheses/", gfg: "" },
  { id: "s7-6", name: "Print All Subsequences (Power Set)", topic: "Recursion", subtopic: "Subsequences", difficulty: "Medium", leetcode: "https://leetcode.com/problems/subsets/", gfg: "" },
  { id: "s7-7", name: "Combination Sum I", topic: "Recursion", subtopic: "Subsequences", difficulty: "Medium", leetcode: "https://leetcode.com/problems/combination-sum/", gfg: "" },
  { id: "s7-8", name: "Combination Sum II", topic: "Recursion", subtopic: "Subsequences", difficulty: "Medium", leetcode: "https://leetcode.com/problems/combination-sum-ii/", gfg: "" },
  { id: "s7-9", name: "Subset Sum I", topic: "Recursion", subtopic: "Subsequences", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/subset-sums2234/1" },
  { id: "s7-10", name: "Subsets II", topic: "Recursion", subtopic: "Subsequences", difficulty: "Medium", leetcode: "https://leetcode.com/problems/subsets-ii/", gfg: "" },
  { id: "s7-11", name: "Combination Sum III", topic: "Recursion", subtopic: "Subsequences", difficulty: "Medium", leetcode: "https://leetcode.com/problems/combination-sum-iii/", gfg: "" },
  { id: "s7-12", name: "Letter Combinations of Phone Number", topic: "Recursion", subtopic: "Subsequences", difficulty: "Medium", leetcode: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", gfg: "" },
  { id: "s7-13", name: "Palindrome Partitioning", topic: "Recursion", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/palindrome-partitioning/", gfg: "" },
  { id: "s7-14", name: "Word Search", topic: "Recursion", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/word-search/", gfg: "" },
  { id: "s7-15", name: "N-Queens", topic: "Recursion", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/n-queens/", gfg: "" },
  { id: "s7-16", name: "Rat in a Maze", topic: "Recursion", subtopic: "Hard", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1" },
  { id: "s7-17", name: "Word Break", topic: "Recursion", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/word-break/", gfg: "" },
  { id: "s7-18", name: "M-Coloring Problem", topic: "Recursion", subtopic: "Hard", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1" },
  { id: "s7-19", name: "Sudoku Solver", topic: "Recursion", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/sudoku-solver/", gfg: "" },
  { id: "s7-20", name: "Expression Add Operators", topic: "Recursion", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/expression-add-operators/", gfg: "" },
  { id: "s7-21", name: "Permutations", topic: "Recursion", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/permutations/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 8: BIT MANIPULATION
  // ═══════════════════════════════════════════════════
  { id: "s8-1", name: "Check if Power of 2", topic: "Bit Manipulation", subtopic: "Learn", difficulty: "Easy", leetcode: "https://leetcode.com/problems/power-of-two/", gfg: "" },
  { id: "s8-2", name: "Count Set Bits (Number of 1 Bits)", topic: "Bit Manipulation", subtopic: "Learn", difficulty: "Easy", leetcode: "https://leetcode.com/problems/number-of-1-bits/", gfg: "" },
  { id: "s8-3", name: "Minimum Bit Flips to Convert Number", topic: "Bit Manipulation", subtopic: "Interview", difficulty: "Easy", leetcode: "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/", gfg: "" },
  { id: "s8-4", name: "Single Number I", topic: "Bit Manipulation", subtopic: "Interview", difficulty: "Easy", leetcode: "https://leetcode.com/problems/single-number/", gfg: "" },
  { id: "s8-5", name: "Single Number II", topic: "Bit Manipulation", subtopic: "Interview", difficulty: "Medium", leetcode: "https://leetcode.com/problems/single-number-ii/", gfg: "" },
  { id: "s8-6", name: "Single Number III", topic: "Bit Manipulation", subtopic: "Interview", difficulty: "Medium", leetcode: "https://leetcode.com/problems/single-number-iii/", gfg: "" },
  { id: "s8-7", name: "XOR of Numbers in Given Range", topic: "Bit Manipulation", subtopic: "Interview", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/xor-of-a-number3017/1" },
  { id: "s8-8", name: "Power Set (using bits)", topic: "Bit Manipulation", subtopic: "Advanced", difficulty: "Medium", leetcode: "https://leetcode.com/problems/subsets/", gfg: "" },
  { id: "s8-9", name: "XOR Queries of a Subarray", topic: "Bit Manipulation", subtopic: "Advanced", difficulty: "Medium", leetcode: "https://leetcode.com/problems/xor-queries-of-a-subarray/", gfg: "" },
  { id: "s8-10", name: "Divide Two Integers", topic: "Bit Manipulation", subtopic: "Advanced", difficulty: "Medium", leetcode: "https://leetcode.com/problems/divide-two-integers/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 9: STACK AND QUEUES
  // ═══════════════════════════════════════════════════
  { id: "s9-1", name: "Implement Stack using Queues", topic: "Stacks & Queues", subtopic: "Learning", difficulty: "Easy", leetcode: "https://leetcode.com/problems/implement-stack-using-queues/", gfg: "" },
  { id: "s9-2", name: "Implement Queue using Stacks", topic: "Stacks & Queues", subtopic: "Learning", difficulty: "Easy", leetcode: "https://leetcode.com/problems/implement-queue-using-stacks/", gfg: "" },
  { id: "s9-3", name: "Valid Parentheses", topic: "Stacks & Queues", subtopic: "Learning", difficulty: "Easy", leetcode: "https://leetcode.com/problems/valid-parentheses/", gfg: "" },
  { id: "s9-4", name: "Implement Min Stack", topic: "Stacks & Queues", subtopic: "Learning", difficulty: "Medium", leetcode: "https://leetcode.com/problems/min-stack/", gfg: "" },
  { id: "s9-5", name: "Infix to Postfix", topic: "Stacks & Queues", subtopic: "Conversion", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1" },
  { id: "s9-6", name: "Next Greater Element I", topic: "Stacks & Queues", subtopic: "Monotonic Stack", difficulty: "Medium", leetcode: "https://leetcode.com/problems/next-greater-element-i/", gfg: "" },
  { id: "s9-7", name: "Next Greater Element II", topic: "Stacks & Queues", subtopic: "Monotonic Stack", difficulty: "Medium", leetcode: "https://leetcode.com/problems/next-greater-element-ii/", gfg: "" },
  { id: "s9-8", name: "Next Smaller Element", topic: "Stacks & Queues", subtopic: "Monotonic Stack", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/next-smaller-element/1" },
  { id: "s9-9", name: "Trapping Rain Water", topic: "Stacks & Queues", subtopic: "Monotonic Stack", difficulty: "Hard", leetcode: "https://leetcode.com/problems/trapping-rain-water/", gfg: "" },
  { id: "s9-10", name: "Sum of Subarray Minimums", topic: "Stacks & Queues", subtopic: "Monotonic Stack", difficulty: "Medium", leetcode: "https://leetcode.com/problems/sum-of-subarray-minimums/", gfg: "" },
  { id: "s9-11", name: "Asteroid Collision", topic: "Stacks & Queues", subtopic: "Monotonic Stack", difficulty: "Medium", leetcode: "https://leetcode.com/problems/asteroid-collision/", gfg: "" },
  { id: "s9-12", name: "Sum of Subarray Ranges", topic: "Stacks & Queues", subtopic: "Monotonic Stack", difficulty: "Medium", leetcode: "https://leetcode.com/problems/sum-of-subarray-ranges/", gfg: "" },
  { id: "s9-13", name: "Stock Span Problem", topic: "Stacks & Queues", subtopic: "Monotonic Stack", difficulty: "Medium", leetcode: "https://leetcode.com/problems/online-stock-span/", gfg: "" },
  { id: "s9-14", name: "Sliding Window Maximum", topic: "Stacks & Queues", subtopic: "Implementation", difficulty: "Hard", leetcode: "https://leetcode.com/problems/sliding-window-maximum/", gfg: "" },
  { id: "s9-15", name: "Celebrity Problem", topic: "Stacks & Queues", subtopic: "Implementation", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/the-celebrity-problem/1" },
  { id: "s9-16", name: "LRU Cache", topic: "Stacks & Queues", subtopic: "Implementation", difficulty: "Hard", leetcode: "https://leetcode.com/problems/lru-cache/", gfg: "" },
  { id: "s9-17", name: "LFU Cache", topic: "Stacks & Queues", subtopic: "Implementation", difficulty: "Hard", leetcode: "https://leetcode.com/problems/lfu-cache/", gfg: "" },
  { id: "s9-18", name: "Largest Rectangle in Histogram", topic: "Stacks & Queues", subtopic: "Implementation", difficulty: "Hard", leetcode: "https://leetcode.com/problems/largest-rectangle-in-histogram/", gfg: "" },
  { id: "s9-19", name: "Maximal Rectangle", topic: "Stacks & Queues", subtopic: "Implementation", difficulty: "Hard", leetcode: "https://leetcode.com/problems/maximal-rectangle/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 10: SLIDING WINDOW & TWO POINTER
  // ═══════════════════════════════════════════════════
  { id: "s10-1", name: "Longest Substring Without Repeating Characters", topic: "Sliding Window", subtopic: "Combined", difficulty: "Medium", leetcode: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", gfg: "" },
  { id: "s10-2", name: "Max Consecutive Ones III", topic: "Sliding Window", subtopic: "Combined", difficulty: "Medium", leetcode: "https://leetcode.com/problems/max-consecutive-ones-iii/", gfg: "" },
  { id: "s10-3", name: "Fruit Into Baskets", topic: "Sliding Window", subtopic: "Combined", difficulty: "Medium", leetcode: "https://leetcode.com/problems/fruit-into-baskets/", gfg: "" },
  { id: "s10-4", name: "Longest Repeating Character Replacement", topic: "Sliding Window", subtopic: "Combined", difficulty: "Medium", leetcode: "https://leetcode.com/problems/longest-repeating-character-replacement/", gfg: "" },
  { id: "s10-5", name: "Binary Subarrays with Sum", topic: "Sliding Window", subtopic: "Combined", difficulty: "Medium", leetcode: "https://leetcode.com/problems/binary-subarrays-with-sum/", gfg: "" },
  { id: "s10-6", name: "Count Nice Subarrays", topic: "Sliding Window", subtopic: "Combined", difficulty: "Medium", leetcode: "https://leetcode.com/problems/count-number-of-nice-subarrays/", gfg: "" },
  { id: "s10-7", name: "Number of Substrings Containing All Three Characters", topic: "Sliding Window", subtopic: "Combined", difficulty: "Medium", leetcode: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/", gfg: "" },
  { id: "s10-8", name: "Maximum Points from Cards", topic: "Sliding Window", subtopic: "Combined", difficulty: "Medium", leetcode: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/", gfg: "" },
  { id: "s10-9", name: "Longest Substring with At Most K Distinct Characters", topic: "Sliding Window", subtopic: "Combined", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/longest-k-unique-characters-substring0853/1" },
  { id: "s10-10", name: "Subarrays with K Different Integers", topic: "Sliding Window", subtopic: "Combined", difficulty: "Hard", leetcode: "https://leetcode.com/problems/subarrays-with-k-different-integers/", gfg: "" },
  { id: "s10-11", name: "Minimum Window Substring", topic: "Sliding Window", subtopic: "Combined", difficulty: "Hard", leetcode: "https://leetcode.com/problems/minimum-window-substring/", gfg: "" },
  { id: "s10-12", name: "Minimum Window Subsequence", topic: "Sliding Window", subtopic: "Combined", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/minimum-window-subsequence/1" },

  // ═══════════════════════════════════════════════════
  // STEP 12: GREEDY ALGORITHMS
  // ═══════════════════════════════════════════════════
  { id: "s12-1", name: "Assign Cookies", topic: "Greedy", subtopic: "Easy", difficulty: "Easy", leetcode: "https://leetcode.com/problems/assign-cookies/", gfg: "" },
  { id: "s12-2", name: "Fractional Knapsack", topic: "Greedy", subtopic: "Easy", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1" },
  { id: "s12-3", name: "Lemonade Change", topic: "Greedy", subtopic: "Easy", difficulty: "Easy", leetcode: "https://leetcode.com/problems/lemonade-change/", gfg: "" },
  { id: "s12-4", name: "Valid Parenthesis String", topic: "Greedy", subtopic: "Easy", difficulty: "Medium", leetcode: "https://leetcode.com/problems/valid-parenthesis-string/", gfg: "" },
  { id: "s12-5", name: "N Meetings in One Room", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1" },
  { id: "s12-6", name: "Jump Game", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/jump-game/", gfg: "" },
  { id: "s12-7", name: "Jump Game II", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/jump-game-ii/", gfg: "" },
  { id: "s12-8", name: "Minimum Platforms", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1" },
  { id: "s12-9", name: "Job Sequencing Problem", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1" },
  { id: "s12-10", name: "Candy", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/candy/", gfg: "" },
  { id: "s12-11", name: "Insert Interval", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/insert-interval/", gfg: "" },
  { id: "s12-12", name: "Merge Intervals", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/merge-intervals/", gfg: "" },
  { id: "s12-13", name: "Non-overlapping Intervals", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/non-overlapping-intervals/", gfg: "" },
  { id: "s12-14", name: "Gas Station", topic: "Greedy", subtopic: "Medium/Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/gas-station/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 13: BINARY TREES
  // ═══════════════════════════════════════════════════
  { id: "s13-1", name: "Preorder Traversal", topic: "Binary Trees", subtopic: "Traversals", difficulty: "Easy", leetcode: "https://leetcode.com/problems/binary-tree-preorder-traversal/", gfg: "" },
  { id: "s13-2", name: "Inorder Traversal", topic: "Binary Trees", subtopic: "Traversals", difficulty: "Easy", leetcode: "https://leetcode.com/problems/binary-tree-inorder-traversal/", gfg: "" },
  { id: "s13-3", name: "Postorder Traversal", topic: "Binary Trees", subtopic: "Traversals", difficulty: "Easy", leetcode: "https://leetcode.com/problems/binary-tree-postorder-traversal/", gfg: "" },
  { id: "s13-4", name: "Level Order Traversal", topic: "Binary Trees", subtopic: "Traversals", difficulty: "Medium", leetcode: "https://leetcode.com/problems/binary-tree-level-order-traversal/", gfg: "" },
  { id: "s13-5", name: "Height of Binary Tree", topic: "Binary Trees", subtopic: "Medium", difficulty: "Easy", leetcode: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", gfg: "" },
  { id: "s13-6", name: "Check if Balanced Binary Tree", topic: "Binary Trees", subtopic: "Medium", difficulty: "Easy", leetcode: "https://leetcode.com/problems/balanced-binary-tree/", gfg: "" },
  { id: "s13-7", name: "Diameter of Binary Tree", topic: "Binary Trees", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/diameter-of-binary-tree/", gfg: "" },
  { id: "s13-8", name: "Maximum Path Sum", topic: "Binary Trees", subtopic: "Medium", difficulty: "Hard", leetcode: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", gfg: "" },
  { id: "s13-9", name: "Same Tree", topic: "Binary Trees", subtopic: "Medium", difficulty: "Easy", leetcode: "https://leetcode.com/problems/same-tree/", gfg: "" },
  { id: "s13-10", name: "Zigzag Level Order Traversal", topic: "Binary Trees", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", gfg: "" },
  { id: "s13-11", name: "Boundary Traversal", topic: "Binary Trees", subtopic: "Medium", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1" },
  { id: "s13-12", name: "Vertical Order Traversal", topic: "Binary Trees", subtopic: "Medium", difficulty: "Hard", leetcode: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/", gfg: "" },
  { id: "s13-13", name: "Top View of Binary Tree", topic: "Binary Trees", subtopic: "Medium", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1" },
  { id: "s13-14", name: "Bottom View of Binary Tree", topic: "Binary Trees", subtopic: "Medium", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1" },
  { id: "s13-15", name: "Right Side View", topic: "Binary Trees", subtopic: "Medium", difficulty: "Medium", leetcode: "https://leetcode.com/problems/binary-tree-right-side-view/", gfg: "" },
  { id: "s13-16", name: "Symmetric Tree", topic: "Binary Trees", subtopic: "Medium", difficulty: "Easy", leetcode: "https://leetcode.com/problems/symmetric-tree/", gfg: "" },
  { id: "s13-17", name: "Lowest Common Ancestor", topic: "Binary Trees", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", gfg: "" },
  { id: "s13-18", name: "Max Width of Binary Tree", topic: "Binary Trees", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/maximum-width-of-binary-tree/", gfg: "" },
  { id: "s13-19", name: "Print Nodes at Distance K", topic: "Binary Trees", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/", gfg: "" },
  { id: "s13-20", name: "Count Total Nodes in Complete BT", topic: "Binary Trees", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/count-complete-tree-nodes/", gfg: "" },
  { id: "s13-21", name: "Construct BT from Inorder & Preorder", topic: "Binary Trees", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", gfg: "" },
  { id: "s13-22", name: "Construct BT from Inorder & Postorder", topic: "Binary Trees", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/", gfg: "" },
  { id: "s13-23", name: "Serialize and Deserialize BT", topic: "Binary Trees", subtopic: "Hard", difficulty: "Hard", leetcode: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", gfg: "" },
  { id: "s13-24", name: "Flatten Binary Tree to Linked List", topic: "Binary Trees", subtopic: "Hard", difficulty: "Medium", leetcode: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 14: BINARY SEARCH TREES
  // ═══════════════════════════════════════════════════
  { id: "s14-1", name: "Search in BST", topic: "BST", subtopic: "Concept", difficulty: "Easy", leetcode: "https://leetcode.com/problems/search-in-a-binary-search-tree/", gfg: "" },
  { id: "s14-2", name: "Ceil in BST", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/implementing-ceil-in-bst/1" },
  { id: "s14-3", name: "Floor in BST", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/floor-in-bst/1" },
  { id: "s14-4", name: "Insert a Node in BST", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "https://leetcode.com/problems/insert-into-a-binary-search-tree/", gfg: "" },
  { id: "s14-5", name: "Delete a Node in BST", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "https://leetcode.com/problems/delete-node-in-a-bst/", gfg: "" },
  { id: "s14-6", name: "Kth Smallest in BST", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", gfg: "" },
  { id: "s14-7", name: "Validate BST", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "https://leetcode.com/problems/validate-binary-search-tree/", gfg: "" },
  { id: "s14-8", name: "LCA of BST", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", gfg: "" },
  { id: "s14-9", name: "Construct BST from Preorder", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/", gfg: "" },
  { id: "s14-10", name: "Inorder Successor in BST", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/inorder-successor-in-bst/1" },
  { id: "s14-11", name: "BST Iterator", topic: "BST", subtopic: "Practice", difficulty: "Medium", leetcode: "https://leetcode.com/problems/binary-search-tree-iterator/", gfg: "" },
  { id: "s14-12", name: "Two Sum IV - Input is a BST", topic: "BST", subtopic: "Practice", difficulty: "Easy", leetcode: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/", gfg: "" },
  { id: "s14-13", name: "Recover BST (Swap Two Nodes)", topic: "BST", subtopic: "Practice", difficulty: "Hard", leetcode: "https://leetcode.com/problems/recover-binary-search-tree/", gfg: "" },

  // ═══════════════════════════════════════════════════
  // STEP 18: STRINGS (ADVANCED)
  // ═══════════════════════════════════════════════════
  { id: "s18-1", name: "KMP Algorithm / Pattern Searching", topic: "Strings (Advanced)", subtopic: "Algorithms", difficulty: "Hard", leetcode: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", gfg: "" },
  { id: "s18-2", name: "Shortest Palindrome", topic: "Strings (Advanced)", subtopic: "Algorithms", difficulty: "Hard", leetcode: "https://leetcode.com/problems/shortest-palindrome/", gfg: "" },
  { id: "s18-3", name: "Longest Happy Prefix", topic: "Strings (Advanced)", subtopic: "Algorithms", difficulty: "Hard", leetcode: "https://leetcode.com/problems/longest-happy-prefix/", gfg: "" },
  { id: "s18-4", name: "Compare Version Numbers", topic: "Strings (Advanced)", subtopic: "Algorithms", difficulty: "Medium", leetcode: "https://leetcode.com/problems/compare-version-numbers/", gfg: "" },
  { id: "s18-5", name: "Min Characters to Make Palindrome", topic: "Strings (Advanced)", subtopic: "Algorithms", difficulty: "Hard", leetcode: "", gfg: "https://www.geeksforgeeks.org/problems/minimum-characters-to-be-added-at-front-to-make-string-palindrome/1" },
];

export default problems;
