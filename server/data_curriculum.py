"""Curriculum, Assessments, Aptitude, Projects, Internships & Interview Prep Data for SkillPath AI."""

COURSES = [
    {
        "slug": "c-programming",
        "title": "C Programming",
        "category": "Core Systems",
        "difficulty": "Beginner",
        "estimatedHours": 14,
        "description": "Master memory, pointers, arrays, structures, and low-level problem solving in C.",
        "topics": [
            {
                "slug": "variables-and-loops",
                "title": "Variables, Data Types & Loops",
                "explanation": "C is a strongly typed, procedural language. Every variable declares its type (int, float, char) before use. Loops like for and while repeat operations with minimal memory overhead.",
                "codeExample": '#include <stdio.h>\n\nint main() {\n    int n = 5, sum = 0;\n    for (int i = 1; i <= n; i++) {\n        sum += i;\n    }\n    printf("Sum of first %d natural numbers = %d\\n", n, sum);\n    return 0;\n}',
                "expectedOutput": "Sum of first 5 natural numbers = 15",
                "practiceQuestions": [
                    {
                        "question": "What is the typical size of an `int` on a 64-bit system in C?",
                        "hint": "Think about standard 32-bit integer representation.",
                        "answer": "4 bytes (32 bits), storing values from -2,147,483,648 to 2,147,483,647."
                    },
                    {
                        "question": "Write a for-loop condition to print even numbers from 2 to 10.",
                        "hint": "Increment the loop counter by 2 each iteration.",
                        "answer": 'for (int i = 2; i <= 10; i += 2) { printf("%d ", i); }'
                    }
                ]
            },
            {
                "slug": "pointers-and-memory",
                "title": "Pointers & Memory Addresses",
                "explanation": "A pointer stores the memory address of another variable. Using & (address-of) and * (dereference), C lets functions modify caller variables directly and manage dynamic memory.",
                "codeExample": '#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 10, y = 25;\n    swap(&x, &y);\n    printf("After swap: x = %d, y = %d\\n", x, y);\n    return 0;\n}',
                "expectedOutput": "After swap: x = 25, y = 10",
                "practiceQuestions": [
                    {
                        "question": "Why does `swap(&x, &y)` modify `x` and `y` in `main`?",
                        "hint": "Compare pass-by-value vs passing memory addresses.",
                        "answer": "Because memory addresses are passed, allowing `swap` to dereference and update the original variables."
                    },
                    {
                        "question": "What should an unused pointer be initialized to?",
                        "hint": "Avoid wild/dangling pointers.",
                        "answer": "Initialize it to `NULL` so you can safely check it before dereferencing."
                    }
                ]
            },
            {
                "slug": "arrays-and-strings",
                "title": "Arrays, Strings & Structures",
                "explanation": "Arrays store contiguous elements of the same type, while strings in C are char arrays ending with '\\0'. Structures (struct) group related fields of different types into one custom record.",
                "codeExample": '#include <stdio.h>\n#include <string.h>\n\nstruct Student {\n    char name[30];\n    int score;\n};\n\nint main() {\n    struct Student s1;\n    strcpy(s1.name, "Ananya");\n    s1.score = 92;\n    printf("Student: %s | Score: %d\\n", s1.name, s1.score);\n    return 0;\n}',
                "expectedOutput": "Student: Ananya | Score: 92",
                "practiceQuestions": [
                    {
                        "question": 'How many bytes are needed to store "Hello" in a C char array?',
                        "hint": "Include the null terminator.",
                        "answer": "6 bytes: 5 characters plus 1 byte for '\\0'."
                    }
                ]
            }
        ]
    },
    {
        "slug": "cpp-programming",
        "title": "C++ Programming",
        "category": "Systems & Competitive",
        "difficulty": "Intermediate",
        "estimatedHours": 16,
        "description": "Learn Object-Oriented Programming, STL containers, iterators, and fast algorithms in C++.",
        "topics": [
            {
                "slug": "oop-classes-objects",
                "title": "Classes, Objects & Constructors",
                "explanation": "C++ adds Object-Oriented Programming to C. A class bundles data members and methods using access specifiers (private, public) and constructors to initialize objects cleanly.",
                "codeExample": '#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Course {\nprivate:\n    string title;\n    int modules;\npublic:\n    Course(string t, int m) : title(t), modules(m) {}\n    void display() {\n        cout << title << " (" << modules << " modules)" << endl;\n    }\n};\n\nint main() {\n    Course c("Data Structures", 8);\n    c.display();\n    return 0;\n}',
                "expectedOutput": "Data Structures (8 modules)",
                "practiceQuestions": [
                    {
                        "question": "What is the benefit of a constructor initializer list?",
                        "hint": "Direct initialization vs assignment.",
                        "answer": "It initializes members directly in one step, which is faster and required for const/reference members."
                    }
                ]
            },
            {
                "slug": "stl-vectors-maps",
                "title": "STL Vectors, Maps & Sorting",
                "explanation": "The Standard Template Library (STL) provides dynamic arrays (vector), hash maps (unordered_map), and algorithms like sort().",
                "codeExample": '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {40, 10, 30, 20};\n    sort(nums.begin(), nums.end());\n    for (int x : nums) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
                "expectedOutput": "10 20 30 40",
                "practiceQuestions": [
                    {
                        "question": "What is the time complexity of `std::sort` on a vector of size N?",
                        "hint": "Introsort algorithm.",
                        "answer": "O(N log N) average and worst-case time complexity."
                    }
                ]
            }
        ]
    },
    {
        "slug": "python-programming",
        "title": "Python Programming",
        "category": "General & AI",
        "difficulty": "Beginner",
        "estimatedHours": 12,
        "description": "Write clean, Pythonic code covering data structures, OOP, file handling, and modules.",
        "topics": [
            {
                "slug": "python-basics-functions",
                "title": "Variables, Functions & F-Strings",
                "explanation": "Python uses dynamic typing and indentation blocks. Functions are defined with `def`, support default parameters, and f-strings format output cleanly.",
                "codeExample": 'def calculate_grade(score, max_score=100):\n    pct = (score / max_score) * 100\n    status = "Pass" if pct >= 40 else "Review"\n    return f"Score: {pct:.1f}% ({status})"\n\nprint(calculate_grade(86))\nprint(calculate_grade(35, 50))',
                "expectedOutput": "Score: 86.0% (Pass)\nScore: 70.0% (Pass)",
                "practiceQuestions": [
                    {
                        "question": "Why should you avoid `items=[]` as a default parameter in Python?",
                        "hint": "Default values are evaluated once at function definition.",
                        "answer": "The same list object is shared across calls. Use `items=None` and create a new list inside the function."
                    }
                ]
            },
            {
                "slug": "lists-dicts-comprehensions",
                "title": "Lists, Dictionaries & Comprehensions",
                "explanation": "Lists store ordered sequences, dictionaries map keys to values in O(1) average time, and comprehensions transform collections concisely.",
                "codeExample": 'scores = {"Alice": 88, "Bob": 64, "Clara": 95}\ntop_students = [name for name, mark in scores.items() if mark >= 80]\n\nprint("Top Performers:", top_students)\nprint("Average:", round(sum(scores.values()) / len(scores), 2))',
                "expectedOutput": "Top Performers: ['Alice', 'Clara']\nAverage: 82.33",
                "practiceQuestions": [
                    {
                        "question": "How do you safely read a key from dictionary `d` without KeyError?",
                        "hint": "Use a built-in dictionary method.",
                        "answer": "Use `d.get(key, default_value)`."
                    }
                ]
            }
        ]
    },
    {
        "slug": "java-programming",
        "title": "Java Programming",
        "category": "Enterprise & Backend",
        "difficulty": "Intermediate",
        "estimatedHours": 16,
        "description": "Build strong foundations in JVM, OOP, Collections Framework, and exception handling.",
        "topics": [
            {
                "slug": "java-oop-inheritance",
                "title": "Classes, Inheritance & Polymorphism",
                "explanation": "Java runs on the JVM and uses classes and interfaces. Inheritance (`extends`) enables reuse while `@Override` provides runtime polymorphism.",
                "codeExample": 'class Developer {\n    String role() { return "Software Developer"; }\n}\n\nclass BackendDeveloper extends Developer {\n    @Override\n    String role() { return "Backend Java Engineer"; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Developer dev = new BackendDeveloper();\n        System.out.println("Role: " + dev.role());\n    }\n}',
                "expectedOutput": "Role: Backend Java Engineer",
                "practiceQuestions": [
                    {
                        "question": "Why does `dev.role()` print 'Backend Java Engineer'?",
                        "hint": "Dynamic method dispatch.",
                        "answer": "At runtime, the JVM invokes the overridden method on the actual object (`BackendDeveloper`)."
                    }
                ]
            },
            {
                "slug": "java-collections",
                "title": "Collections Framework (List & HashMap)",
                "explanation": "Java Collections provides `ArrayList`, `HashSet`, and `HashMap` inside `java.util` with compile-time generic type safety.",
                "codeExample": 'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> skills = new HashMap<>();\n        skills.put("Java", 85);\n        skills.put("SQL", 90);\n        for (String key : skills.keySet()) {\n            System.out.println(key + " -> " + skills.get(key) + "%");\n        }\n    }\n}',
                "expectedOutput": "Java -> 85%\nSQL -> 90%",
                "practiceQuestions": [
                    {
                        "question": "What is the main difference between `ArrayList` and `HashSet`?",
                        "hint": "Ordering and duplicates.",
                        "answer": "`ArrayList` keeps insertion order and allows duplicates; `HashSet` stores unique elements with O(1) average lookup."
                    }
                ]
            }
        ]
    },
    {
        "slug": "dsa",
        "title": "Data Structures & Algorithms",
        "category": "Problem Solving",
        "difficulty": "Intermediate",
        "estimatedHours": 24,
        "description": "Crack technical interviews with Arrays, Linked Lists, Stacks, Trees, Graphs, and DP.",
        "topics": [
            {
                "slug": "arrays-and-two-pointers",
                "title": "Arrays, Two Pointers & Sliding Window",
                "explanation": "Two Pointers and Sliding Window reduce nested O(N^2) loops into O(N) linear scans for sorted arrays and contiguous subarrays.",
                "codeExample": 'def max_subarray_sum_k(nums, k):\n    window_sum = sum(nums[:k])\n    best = window_sum\n    for i in range(k, len(nums)):\n        window_sum += nums[i] - nums[i - k]\n        best = max(best, window_sum)\n    return best\n\nprint("Max sum of size 3:", max_subarray_sum_k([2, 1, 5, 1, 3, 2], 3))',
                "expectedOutput": "Max sum of size 3: 9",
                "practiceQuestions": [
                    {
                        "question": "What is the time and space complexity of fixed-size Sliding Window?",
                        "hint": "Each element enters and leaves once.",
                        "answer": "O(N) time and O(1) auxiliary space."
                    }
                ]
            },
            {
                "slug": "stacks-queues-hashing",
                "title": "Stacks, Queues & Hash Tables",
                "explanation": "Stacks follow LIFO (Last-In, First-Out) for bracket matching and DFS; Queues follow FIFO (First-In, First-Out) for BFS.",
                "codeExample": 'def is_balanced(expr):\n    stack = []\n    pairs = {")": "(", "]": "[", "}": "{"}\n    for ch in expr:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return len(stack) == 0\n\nprint(is_balanced("{[()]}"))',
                "expectedOutput": "True",
                "practiceQuestions": [
                    {
                        "question": "Why is a stack ideal for balanced parentheses?",
                        "hint": "Most recent opening bracket.",
                        "answer": "The most recently opened bracket must close first, matching LIFO order."
                    }
                ]
            }
        ]
    },
    {
        "slug": "sql-dbms",
        "title": "SQL & DBMS",
        "category": "Databases",
        "difficulty": "Beginner",
        "estimatedHours": 12,
        "description": "Design normalized schemas, write complex JOINs, aggregations, indexing, and transactions.",
        "topics": [
            {
                "slug": "select-joins-aggregations",
                "title": "SELECT, JOINs & GROUP BY",
                "explanation": "JOINs combine rows across related tables using primary/foreign keys, while GROUP BY with aggregate functions summarizes data.",
                "codeExample": "SELECT s.full_name, COUNT(a.id) AS attempts, ROUND(AVG(a.percentage), 1) AS avg_pct\nFROM students s\nLEFT JOIN assessment_attempts a ON s.id = a.student_id\nGROUP BY s.id, s.full_name\nHAVING AVG(a.percentage) >= 75\nORDER BY avg_pct DESC;",
                "expectedOutput": "full_name: Arjun Mehta | attempts: 3 | avg_pct: 81.0",
                "practiceQuestions": [
                    {
                        "question": "What is the difference between `WHERE` and `HAVING`?",
                        "hint": "Before vs after GROUP BY.",
                        "answer": "`WHERE` filters rows before grouping; `HAVING` filters groups after `GROUP BY`."
                    }
                ]
            },
            {
                "slug": "normalization-and-acid",
                "title": "Normalization (1NF-3NF) & ACID",
                "explanation": "Normalization removes redundancy (1NF atomic values, 2NF no partial dependency, 3NF no transitive dependency). ACID guarantees reliable transactions.",
                "codeExample": "START TRANSACTION;\nUPDATE accounts SET balance = balance - 500 WHERE id = 1;\nUPDATE accounts SET balance = balance + 500 WHERE id = 2;\nCOMMIT;",
                "expectedOutput": "Transaction committed atomically",
                "practiceQuestions": [
                    {
                        "question": "Which ACID property ensures all-or-nothing execution?",
                        "hint": "Starts with A.",
                        "answer": "Atomicity."
                    }
                ]
            }
        ]
    }
]

ASSESSMENTS = [
    {
        "slug": "c-pointers-assessment",
        "title": "C Programming: Pointers, Loops & Memory",
        "courseSlug": "c-programming",
        "difficulty": "Beginner",
        "durationMinutes": 15,
        "description": "Test your understanding of C pointers, memory addresses, loop control, and debugging.",
        "questions": [
            {
                "id": "c-q1",
                "type": "mcq",
                "topicTag": "Pointers & Memory",
                "prompt": "Which operator returns the memory address of a variable in C?",
                "options": ["*", "&", "->", "sizeof"],
                "correctAnswer": "&",
                "explanation": "The address-of operator `&` returns the memory address of a variable.",
                "marks": 10
            },
            {
                "id": "c-q2",
                "type": "output",
                "topicTag": "Pointers & Memory",
                "prompt": "What is the output of the following C code?",
                "codeSnippet": 'int x = 5;\nint *p = &x;\n*p = *p + 7;\nprintf("%d", x);',
                "options": ["5", "7", "12", "Compilation Error"],
                "correctAnswer": "12",
                "explanation": "`p` points to `x`, so modifying `*p` updates `x` to 12.",
                "marks": 10
            },
            {
                "id": "c-q3",
                "type": "debugging",
                "topicTag": "Variables & Loops",
                "prompt": "Identify the bug in this C loop intended to print 1 to 5:",
                "codeSnippet": 'for (int i = 1; i <= 5; i++); {\n    printf("%d ", i);\n}',
                "options": [
                    "Extra semicolon after the for(...) statement",
                    "i should start at 0",
                    "printf needs &i instead of i",
                    "Loop condition should be i < 5"
                ],
                "correctAnswer": "Extra semicolon after the for(...) statement",
                "explanation": "The trailing semicolon creates an empty loop body, leaving `i` out of scope below.",
                "marks": 15
            },
            {
                "id": "c-q4",
                "type": "coding",
                "topicTag": "Functions & Loops",
                "prompt": "Write a Python function `sum_even(n)` that returns the sum of all even numbers from 1 to n (inclusive). Example: sum_even(6) -> 12.",
                "starterCode": "def sum_even(n):\n    total = 0\n    for i in range(2, n + 1, 2):\n        total += i\n    return total\n",
                "fnName": "sum_even",
                "testCases": [{"input": 6, "expected": 12}, {"input": 10, "expected": 30}, {"input": 1, "expected": 0}],
                "correctAnswer": "Returns sum of even numbers from 2 to n",
                "explanation": "Stepping by 2 from 2 to n accumulates all even numbers in O(n) time.",
                "marks": 15
            }
        ]
    },
    {
        "slug": "python-core-quiz",
        "title": "Python Fundamentals & Data Structures",
        "courseSlug": "python-programming",
        "difficulty": "Beginner",
        "durationMinutes": 15,
        "description": "Assess Python functions, comprehensions, dictionaries, and debugging skills.",
        "questions": [
            {
                "id": "py-q1",
                "type": "output",
                "topicTag": "Lists & Comprehensions",
                "prompt": "Predict the output of the Python snippet:",
                "codeSnippet": "nums = [1, 2, 3, 4, 5]\nres = [x * 2 for x in nums if x % 2 == 1]\nprint(res)",
                "options": ["[2, 6, 10]", "[4, 8]", "[1, 3, 5]", "[2, 4, 6, 8, 10]"],
                "correctAnswer": "[2, 6, 10]",
                "explanation": "Odd numbers (1, 3, 5) are multiplied by 2 -> [2, 6, 10].",
                "marks": 10
            },
            {
                "id": "py-q2",
                "type": "debugging",
                "topicTag": "Functions & Defaults",
                "prompt": "Why does calling `add_item(1)` then `add_item(2)` return `[1, 2]` instead of `[2]`?",
                "codeSnippet": "def add_item(val, items=[]):\n    items.append(val)\n    return items",
                "options": [
                    "Mutable default argument `items=[]` is shared across calls",
                    "append() modifies global scope",
                    "Python lists cannot be returned",
                    "Missing self parameter"
                ],
                "correctAnswer": "Mutable default argument `items=[]` is shared across calls",
                "explanation": "Default arguments are evaluated once when `def` executes. Use `items=None`.",
                "marks": 15
            },
            {
                "id": "py-q3",
                "type": "mcq",
                "topicTag": "Dictionaries & Hashing",
                "prompt": "What is the average time complexity of `key in my_dict` in Python?",
                "options": ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
                "correctAnswer": "O(1)",
                "explanation": "Python dictionaries use hash tables for O(1) average lookup.",
                "marks": 10
            },
            {
                "id": "py-q4",
                "type": "coding",
                "topicTag": "Strings & Loops",
                "prompt": "Write a Python function `count_vowels(s)` returning the number of vowels (a, e, i, o, u, case-insensitive) in string `s`.",
                "starterCode": "def count_vowels(s):\n    count = 0\n    for ch in s.lower():\n        if ch in 'aeiou':\n            count += 1\n    return count\n",
                "fnName": "count_vowels",
                "testCases": [{"input": "SkillPath", "expected": 2}, {"input": "AEIOU", "expected": 5}, {"input": "rhythm", "expected": 0}],
                "correctAnswer": "Counts vowels in s.lower()",
                "explanation": "Iterating through `s.lower()` and checking `'aeiou'` runs in O(n) time.",
                "marks": 15
            }
        ]
    },
    {
        "slug": "dsa-arrays-strings",
        "title": "DSA: Arrays, Sliding Window & Stacks",
        "courseSlug": "dsa",
        "difficulty": "Intermediate",
        "durationMinutes": 20,
        "description": "Practice sliding window, stack LIFO behavior, complexity analysis, and coding challenges.",
        "questions": [
            {
                "id": "dsa-q1",
                "type": "mcq",
                "topicTag": "Sliding Window",
                "prompt": "When is the Sliding Window technique most effective?",
                "options": [
                    "Finding optimal contiguous subarrays or substrings",
                    "Traversing disconnected graphs",
                    "Sorting linked lists",
                    "Building binary heaps"
                ],
                "correctAnswer": "Finding optimal contiguous subarrays or substrings",
                "explanation": "Sliding Window maintains a contiguous range [left..right] in O(n) time.",
                "marks": 10
            },
            {
                "id": "dsa-q2",
                "type": "output",
                "topicTag": "Stacks & Queues",
                "prompt": "What is printed after these stack operations?",
                "codeSnippet": "stack = []\nstack.append(10)\nstack.append(20)\nstack.pop()\nstack.append(30)\nprint(stack[-1])",
                "options": ["10", "20", "30", "Empty"],
                "correctAnswer": "30",
                "explanation": "20 is popped, then 30 is pushed to the top.",
                "marks": 10
            },
            {
                "id": "dsa-q3",
                "type": "coding",
                "topicTag": "Arrays & Prefix Sums",
                "prompt": "Write a Python function `max_element(arr)` that returns the largest integer in a non-empty list `arr`.",
                "starterCode": "def max_element(arr):\n    best = arr[0]\n    for x in arr[1:]:\n        if x > best:\n            best = x\n    return best\n",
                "fnName": "max_element",
                "testCases": [{"input": [3, 9, 2, 7], "expected": 9}, {"input": [-5, -1, -10], "expected": -1}, {"input": [42], "expected": 42}],
                "correctAnswer": "Linear scan tracking maximum element",
                "explanation": "Initializing `best = arr[0]` handles negative numbers cleanly.",
                "marks": 15
            }
        ]
    },
    {
        "slug": "sql-joins-mastery",
        "title": "SQL Queries, Joins & Normalization",
        "courseSlug": "sql-dbms",
        "difficulty": "Beginner",
        "durationMinutes": 15,
        "description": "Validate your SQL JOINs, GROUP BY filtering, and DBMS normalization fundamentals.",
        "questions": [
            {
                "id": "sql-q1",
                "type": "mcq",
                "topicTag": "SQL JOINs",
                "prompt": "Which JOIN returns all rows from the left table even without a match in the right table?",
                "options": ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"],
                "correctAnswer": "LEFT JOIN",
                "explanation": "LEFT JOIN preserves every row from the left table and fills unmatched right columns with NULL.",
                "marks": 10
            },
            {
                "id": "sql-q2",
                "type": "debugging",
                "topicTag": "Aggregations",
                "prompt": "Why does this SQL query fail?",
                "codeSnippet": "SELECT department, COUNT(*)\nFROM employees\nWHERE COUNT(*) > 5\nGROUP BY department;",
                "options": [
                    "Aggregate functions like COUNT(*) must use HAVING, not WHERE",
                    "GROUP BY must come before FROM",
                    "COUNT(*) cannot be used with department",
                    "Missing ORDER BY"
                ],
                "correctAnswer": "Aggregate functions like COUNT(*) must use HAVING, not WHERE",
                "explanation": "`WHERE` filters rows before grouping; `HAVING` filters groups after `GROUP BY`.",
                "marks": 15
            },
            {
                "id": "sql-q3",
                "type": "mcq",
                "topicTag": "Normalization & ACID",
                "prompt": "Which normal form eliminates transitive dependencies between non-key attributes?",
                "options": ["1NF", "2NF", "3NF", "Unnormalized"],
                "correctAnswer": "3NF",
                "explanation": "Third Normal Form (3NF) removes transitive dependencies on the primary key.",
                "marks": 10
            }
        ]
    }
]

APTITUDE_QUESTIONS = [
    {
        "id": "apt-1",
        "category": "Quantitative Aptitude",
        "prompt": "A train 150m long passes a pole in 15 seconds. What is its speed in km/hr?",
        "options": ["32 km/hr", "36 km/hr", "40 km/hr", "45 km/hr"],
        "correctAnswer": "36 km/hr",
        "explanation": "Speed = 150 / 15 = 10 m/s. 10 * (18 / 5) = 36 km/hr."
    },
    {
        "id": "apt-2",
        "category": "Quantitative Aptitude",
        "prompt": "If 20% of a number is 45, what is 60% of the same number?",
        "options": ["90", "120", "135", "150"],
        "correctAnswer": "135",
        "explanation": "60% is 3 times 20%, so 45 * 3 = 135."
    },
    {
        "id": "apt-3",
        "category": "Logical Reasoning",
        "prompt": "Find the next number in the series: 3, 7, 15, 31, 63, ?",
        "options": ["95", "125", "127", "131"],
        "correctAnswer": "127",
        "explanation": "Each term is prev * 2 + 1: 63 * 2 + 1 = 127."
    },
    {
        "id": "apt-4",
        "category": "Logical Reasoning",
        "prompt": "If ALL CODERS are PROBLEM SOLVERS and SOME PROBLEM SOLVERS are DESIGNERS, which MUST be true?",
        "options": [
            "All coders are designers",
            "Some coders are problem solvers",
            "No designer is a coder",
            "All designers are coders"
        ],
        "correctAnswer": "Some coders are problem solvers",
        "explanation": "Since all coders are problem solvers, some coders are guaranteed to be problem solvers."
    },
    {
        "id": "apt-5",
        "category": "Data Interpretation",
        "prompt": "A student solved 12, 18, 15, 25, and 30 problems across 5 days. What is the daily average?",
        "options": ["18", "19", "20", "22"],
        "correctAnswer": "20",
        "explanation": "Total = 100. Average = 100 / 5 = 20."
    },
    {
        "id": "apt-6",
        "category": "Verbal & Analytical",
        "prompt": 'Choose the word closest in meaning to "CONCISE":',
        "options": ["Verbose", "Brief", "Ambiguous", "Complex"],
        "correctAnswer": "Brief",
        "explanation": "Concise means clear and brief."
    }
]

PROJECT_RECOMMENDATIONS = [
    {
        "id": "proj-1",
        "title": "Smart Expense & Budget Tracker",
        "track": "Python & SQL",
        "difficulty": "Beginner",
        "duration": "1-2 Weeks",
        "skills": ["Python", "SQL", "Data Visualization"],
        "description": "Build a finance tracker that categorizes expenses, enforces monthly budgets, and exports CSV summaries.",
        "deliverables": ["Normalized MySQL schema", "Category-wise monthly summary", "Clean README"]
    },
    {
        "id": "proj-2",
        "title": "Real-Time Quiz & Assessment Portal",
        "track": "Full-Stack Web",
        "difficulty": "Intermediate",
        "duration": "2-3 Weeks",
        "skills": ["HTML/CSS", "JavaScript", "SQL", "REST APIs"],
        "description": "Create a student quiz platform with authentication, timed assessments, and weak-topic analytics.",
        "deliverables": ["Auth flow", "Protected REST endpoints", "Responsive dashboard"]
    },
    {
        "id": "proj-3",
        "title": "Pathfinding & Sorting Visualizer",
        "track": "DSA & Algorithms",
        "difficulty": "Intermediate",
        "duration": "2 Weeks",
        "skills": ["Data Structures", "Algorithms", "BFS/DFS"],
        "description": "Visualize Merge Sort, Quick Sort, Dijkstra, and BFS step-by-step on an interactive grid.",
        "deliverables": ["Speed controls", "Complexity comparison", "Interactive obstacle grid"]
    },
    {
        "id": "proj-4",
        "title": "AI Resume Screener & Skill Matcher",
        "track": "Python & AI",
        "difficulty": "Advanced",
        "duration": "3 Weeks",
        "skills": ["Python", "NLP", "APIs"],
        "description": "Match student resumes against job descriptions to compute skill scores and missing keywords.",
        "deliverables": ["Keyword similarity engine", "Skill gap breakdown UI", "Sample dataset"]
    }
]

INTERNSHIPS = [
    {
        "id": "int-1",
        "role": "Software Engineering Intern",
        "organization": "Product & SaaS Startups",
        "type": "Remote / Hybrid",
        "stipend": "Rs 15,000 - Rs 45,000 / month",
        "eligibility": "2nd / 3rd Year CS & IT Students with DSA + 1 Full-Stack Project",
        "applyUrl": "https://internshala.com",
        "tips": "Include 2 GitHub projects with measurable metrics on your resume."
    },
    {
        "id": "int-2",
        "role": "Backend & Database Intern",
        "organization": "FinTech & Cloud Companies",
        "type": "On-site / Hybrid",
        "stipend": "Rs 20,000 - Rs 50,000 / month",
        "eligibility": "Strong SQL, Python/Java, and REST API fundamentals",
        "applyUrl": "https://www.linkedin.com/jobs",
        "tips": "Be ready to explain indexing, JOINs, and HTTP status codes."
    },
    {
        "id": "int-3",
        "role": "Open Source Fellowship (GSoC / Outreachy)",
        "organization": "Global Open Source Communities",
        "type": "Remote",
        "stipend": "$1,500 - $3,000 Stipend",
        "eligibility": "University students contributing to open-source repos",
        "applyUrl": "https://summerofcode.withgoogle.com",
        "tips": "Start with 'good first issue' pull requests 2-3 months early."
    }
]

CERTIFICATIONS = [
    {
        "id": "cert-1",
        "title": "CS50x: Introduction to Computer Science",
        "provider": "Harvard University (edX)",
        "cost": "Free",
        "skills": ["C", "Python", "SQL", "Web"],
        "url": "https://cs50.harvard.edu/x/"
    },
    {
        "id": "cert-2",
        "title": "Relational Databases & SQL Certification",
        "provider": "freeCodeCamp",
        "cost": "100% Free",
        "skills": ["SQL", "PostgreSQL", "Git"],
        "url": "https://www.freecodecamp.org/learn/"
    },
    {
        "id": "cert-3",
        "title": "Python & Problem Solving Certificates",
        "provider": "HackerRank",
        "cost": "100% Free",
        "skills": ["Python", "Problem Solving", "SQL"],
        "url": "https://www.hackerrank.com/skills-verification"
    },
    {
        "id": "cert-4",
        "title": "NPTEL Programming, Data Structures & Algorithms",
        "provider": "IIT / NPTEL",
        "cost": "Free Learning",
        "skills": ["C", "Python", "DSA"],
        "url": "https://nptel.ac.in/"
    }
]

INTERVIEW_PREP = [
    {
        "category": "Core CS: DBMS & SQL",
        "questions": [
            {
                "q": "What is the difference between clustered and non-clustered indexes?",
                "a": "A clustered index determines the physical order of table rows (one per table). A non-clustered index stores a separate sorted structure with pointers back to the rows."
            },
            {
                "q": "Explain ACID properties with an example.",
                "a": "In a bank transfer: Atomicity ensures debit and credit both succeed or fail together; Consistency keeps total balance valid; Isolation prevents concurrent interference; Durability ensures committed data survives crashes."
            }
        ]
    },
    {
        "category": "Core CS: OOP & Operating Systems",
        "questions": [
            {
                "q": "What is the difference between a Process and a Thread?",
                "a": "A process has isolated memory, while threads within the same process share heap memory and code but have separate stacks, making context switching faster."
            },
            {
                "q": "Compare Abstraction vs Encapsulation.",
                "a": "Abstraction hides implementation complexity and exposes essential behavior. Encapsulation bundles data and methods while restricting direct access via private fields."
            }
        ]
    },
    {
        "category": "Behavioral & HR",
        "questions": [
            {
                "q": "Tell me about a challenging bug you solved.",
                "a": "Use the STAR method (Situation, Task, Action, Result): describe the symptom, how you isolated the root cause, the fix you implemented, and what you learned."
            }
        ]
    }
]
