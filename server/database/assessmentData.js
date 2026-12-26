const ASSESSMENTS = [
  {
    slug: 'c-pointers-assessment',
    title: 'C Programming: Pointers, Loops & Memory',
    courseSlug: 'c-programming',
    topicSlug: 'pointers-and-memory',
    difficulty: 'Beginner',
    durationMinutes: 15,
    description: 'Test your understanding of C pointers, memory addresses, loop control, and debugging.',
    questions: [
      {
        id: 'c-q1',
        type: 'mcq',
        topicTag: 'Pointers & Memory',
        prompt: 'Which operator is used to obtain the memory address of a variable in C?',
        options: ['*', '&', '->', 'sizeof'],
        correctAnswer: '&',
        explanation: 'The address-of operator `&` returns the memory address of a variable.',
        marks: 10,
      },
      {
        id: 'c-q2',
        type: 'output',
        topicTag: 'Pointers & Memory',
        prompt: 'What is the output of the following C code?',
        codeSnippet: `int x = 5;
int *p = &x;
*p = *p + 7;
printf("%d", x);`,
        options: ['5', '7', '12', 'Compilation Error'],
        correctAnswer: '12',
        explanation: '`p` points to `x`, so modifying `*p` directly updates `x` to 5 + 7 = 12.',
        marks: 10,
      },
      {
        id: 'c-q3',
        type: 'debugging',
        topicTag: 'Variables & Loops',
        prompt: 'Identify the bug in this C loop that is supposed to print numbers 1 to 5:',
        codeSnippet: `for (int i = 1; i <= 5; i++); {
    printf("%d ", i);
}`,
        options: [
          'Extra semicolon after the for(...) statement',
          'i should start at 0',
          'printf needs &i instead of i',
          'Loop condition should be i < 5',
        ],
        correctAnswer: 'Extra semicolon after the for(...) statement',
        explanation: 'The trailing semicolon creates an empty loop body, and `i` is out of scope in the block below.',
        marks: 15,
      },
      {
        id: 'c-q4',
        type: 'coding',
        topicTag: 'Functions & Loops',
        prompt: 'Write a function `sum_even(n)` (or JS/C-style logic) that returns the sum of all even numbers from 1 to n (inclusive). Example: sum_even(6) -> 12 (2 + 4 + 6).',
        starterCode: `function sum_even(n) {
  // Write your logic here
  let sum = 0;
  for (let i = 2; i <= n; i += 2) {
    sum += i;
  }
  return sum;
}`,
        testCases: [
          { input: 6, expected: 12 },
          { input: 10, expected: 30 },
          { input: 1, expected: 0 },
        ],
        fnName: 'sum_even',
        correctAnswer: 'Returns sum of even numbers from 2 to n using step 2',
        explanation: 'Looping from 2 to n with step 2 accumulates all even numbers in O(n) time.',
        marks: 15,
      },
    ],
  },
  {
    slug: 'python-core-quiz',
    title: 'Python Fundamentals & Data Structures',
    courseSlug: 'python-programming',
    topicSlug: 'lists-dicts-comprehensions',
    difficulty: 'Beginner',
    durationMinutes: 15,
    description: 'Assess Python functions, comprehensions, dictionaries, and debugging skills.',
    questions: [
      {
        id: 'py-q1',
        type: 'output',
        topicTag: 'Lists & Comprehensions',
        prompt: 'Predict the output of the Python snippet:',
        codeSnippet: `nums = [1, 2, 3, 4, 5]
res = [x * 2 for x in nums if x % 2 == 1]
print(res)`,
        options: ['[2, 6, 10]', '[4, 8]', '[1, 3, 5]', '[2, 4, 6, 8, 10]'],
        correctAnswer: '[2, 6, 10]',
        explanation: 'Odd numbers (1, 3, 5) are selected and multiplied by 2 -> [2, 6, 10].',
        marks: 10,
      },
      {
        id: 'py-q2',
        type: 'debugging',
        topicTag: 'Functions & Defaults',
        prompt: 'Why does calling `add_item(1)` then `add_item(2)` return `[1, 2]` instead of `[2]`?',
        codeSnippet: `def add_item(val, items=[]):
    items.append(val)
    return items`,
        options: [
          'Mutable default argument `items=[]` is shared across calls',
          'append() modifies global scope',
          'Python lists cannot be returned from functions',
          'Missing `self` parameter',
        ],
        correctAnswer: 'Mutable default argument `items=[]` is shared across calls',
        explanation: 'Default argument values are evaluated once when `def` executes. Use `items=None` instead.',
        marks: 15,
      },
      {
        id: 'py-q3',
        type: 'mcq',
        topicTag: 'Dictionaries & Hashing',
        prompt: 'What is the average time complexity of checking `key in my_dict` in Python?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctAnswer: 'O(1)',
        explanation: 'Python dictionaries use hash tables, providing O(1) average-case key lookup.',
        marks: 10,
      },
      {
        id: 'py-q4',
        type: 'coding',
        topicTag: 'Lists & Algorithms',
        prompt: 'Implement `count_vowels(str)` to return the total number of vowels (a, e, i, o, u, case-insensitive) in a string.',
        starterCode: `function count_vowels(str) {
  let count = 0;
  const vowels = "aeiouAEIOU";
  for (const ch of str) {
    if (vowels.includes(ch)) count++;
  }
  return count;
}`,
        testCases: [
          { input: 'SkillPath', expected: 2 },
          { input: 'AEIOU', expected: 5 },
          { input: 'rhythm', expected: 0 },
        ],
        fnName: 'count_vowels',
        correctAnswer: 'Counts characters present in aeiouAEIOU',
        explanation: 'Iterating over each character and checking membership in a vowel set runs in O(n) time.',
        marks: 15,
      },
    ],
  },
  {
    slug: 'dsa-arrays-strings',
    title: 'DSA: Arrays, Sliding Window & Stacks',
    courseSlug: 'dsa',
    topicSlug: 'arrays-and-two-pointers',
    difficulty: 'Intermediate',
    durationMinutes: 20,
    description: 'Practice sliding window, stack lifo behavior, complexity analysis, and coding challenges.',
    questions: [
      {
        id: 'dsa-q1',
        type: 'mcq',
        topicTag: 'Sliding Window',
        prompt: 'When is the Sliding Window technique most effective?',
        options: [
          'Finding optimal contiguous subarrays or substrings',
          'Traversing disconnected graphs',
          'Sorting linked lists',
          'Building binary heaps',
        ],
        correctAnswer: 'Finding optimal contiguous subarrays or substrings',
        explanation: 'Sliding Window maintains a contiguous range [left..right] in O(n) time.',
        marks: 10,
      },
      {
        id: 'dsa-q2',
        type: 'output',
        topicTag: 'Stacks & Queues',
        prompt: 'What will be printed after executing these stack operations?',
        codeSnippet: `stack = []
stack.append(10)
stack.append(20)
stack.pop()
stack.append(30)
print(stack[-1])`,
        options: ['10', '20', '30', 'Empty'],
        correctAnswer: '30',
        explanation: '20 is popped, then 30 is pushed to the top (`stack[-1]`).',
        marks: 10,
      },
      {
        id: 'dsa-q3',
        type: 'debugging',
        topicTag: 'Two Pointers',
        prompt: 'What is missing in this Two-Pointer palindrome check?',
        codeSnippet: `function isPalindrome(s) {
  let l = 0, r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) return false;
  }
  return true;
}`,
        options: [
          'Pointers l++ and r-- are never updated inside the while loop',
          'Condition should be l <= r + 1',
          'Return true should be inside the while loop',
          'r should start at s.length',
        ],
        correctAnswer: 'Pointers l++ and r-- are never updated inside the while loop',
        explanation: 'Without `l++` and `r--`, the loop runs infinitely whenever `s[l] === s[r]`.',
        marks: 15,
      },
      {
        id: 'dsa-q4',
        type: 'coding',
        topicTag: 'Arrays & Prefix Sums',
        prompt: 'Implement `max_element(arr)` to return the largest number in a non-empty array of integers.',
        starterCode: `function max_element(arr) {
  let best = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > best) best = arr[i];
  }
  return best;
}`,
        testCases: [
          { input: [3, 9, 2, 7], expected: 9 },
          { input: [-5, -1, -10], expected: -1 },
          { input: [42], expected: 42 },
        ],
        fnName: 'max_element',
        correctAnswer: 'Linear scan tracking maximum element in O(n) time',
        explanation: 'Initializing `best = arr[0]` handles negative numbers cleanly.',
        marks: 15,
      },
    ],
  },
  {
    slug: 'sql-joins-mastery',
    title: 'SQL Queries, Joins & Normalization',
    courseSlug: 'sql-dbms',
    topicSlug: 'select-joins-aggregations',
    difficulty: 'Beginner',
    durationMinutes: 15,
    description: 'Validate your SQL JOINs, GROUP BY filtering, and DBMS normalization fundamentals.',
    questions: [
      {
        id: 'sql-q1',
        type: 'mcq',
        topicTag: 'SQL JOINs',
        prompt: 'Which JOIN returns all rows from the left table even if there is no match in the right table?',
        options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN'],
        correctAnswer: 'LEFT JOIN',
        explanation: 'LEFT JOIN preserves every row from the left table and fills unmatched right columns with NULL.',
        marks: 10,
      },
      {
        id: 'sql-q2',
        type: 'debugging',
        topicTag: 'Aggregations',
        prompt: 'Why does this SQL query fail in MySQL?',
        codeSnippet: `SELECT department, COUNT(*)
FROM employees
WHERE COUNT(*) > 5
GROUP BY department;`,
        options: [
          'Aggregate functions like COUNT(*) must be filtered with HAVING, not WHERE',
          'GROUP BY must come before FROM',
          'COUNT(*) cannot be used with department',
          'Missing ORDER BY clause',
        ],
        correctAnswer: 'Aggregate functions like COUNT(*) must be filtered with HAVING, not WHERE',
        explanation: '`WHERE` filters rows before grouping; `HAVING` filters groups after `GROUP BY`.',
        marks: 15,
      },
      {
        id: 'sql-q3',
        type: 'mcq',
        topicTag: 'Normalization & ACID',
        prompt: 'Which normal form eliminates transitive dependencies between non-key attributes?',
        options: ['1NF', '2NF', '3NF', 'Unnormalized'],
        correctAnswer: '3NF',
        explanation: 'Third Normal Form (3NF) requires 2NF plus no transitive dependencies on the primary key.',
        marks: 10,
      },
    ],
  },
  {
    slug: 'cpp-java-oop-quiz',
    title: 'C++ & Java: OOP, STL & Collections',
    courseSlug: 'cpp-programming',
    topicSlug: 'oop-classes-objects',
    difficulty: 'Intermediate',
    durationMinutes: 15,
    description: 'Check your command of polymorphism, constructors, C++ STL, and Java Collections.',
    questions: [
      {
        id: 'oop-q1',
        type: 'mcq',
        topicTag: 'OOP Principles',
        prompt: 'Which OOP concept allows a subclass to provide a specific implementation of a parent method?',
        options: ['Method Overriding', 'Encapsulation', 'Abstraction only', 'Static Binding'],
        correctAnswer: 'Method Overriding',
        explanation: 'Method overriding enables runtime polymorphism when a subclass redefines a base class method.',
        marks: 10,
      },
      {
        id: 'oop-q2',
        type: 'output',
        topicTag: 'C++ STL',
        prompt: 'What does `v.size()` print after these C++ vector operations?',
        codeSnippet: `vector<int> v = {10, 20, 30};
v.push_back(40);
v.pop_back();
cout << v.size();`,
        options: ['2', '3', '4', '0'],
        correctAnswer: '3',
        explanation: 'Starting with 3 elements, push_back makes it 4, and pop_back brings it back to 3.',
        marks: 10,
      },
      {
        id: 'oop-q3',
        type: 'mcq',
        topicTag: 'Java Collections',
        prompt: 'Which Java collection stores unique keys and allows fast O(1) average lookup?',
        options: ['HashMap', 'ArrayList', 'LinkedList', 'Stack'],
        correctAnswer: 'HashMap',
        explanation: 'HashMap stores key-value pairs backed by a hash table.',
        marks: 10,
      },
    ],
  },
];

const APTITUDE_QUESTIONS = [
  {
    id: 'apt-1',
    category: 'Quantitative Aptitude',
    prompt: 'A train 150m long passes a pole in 15 seconds. What is its speed in km/hr?',
    options: ['32 km/hr', '36 km/hr', '40 km/hr', '45 km/hr'],
    correctAnswer: '36 km/hr',
    explanation: 'Speed = 150 / 15 = 10 m/s. Convert to km/hr: 10 × (18 / 5) = 36 km/hr.',
  },
  {
    id: 'apt-2',
    category: 'Quantitative Aptitude',
    prompt: 'If 20% of a number is 45, what is 60% of the same number?',
    options: ['90', '120', '135', '150'],
    correctAnswer: '135',
    explanation: '60% is 3 times 20%, so 45 × 3 = 135.',
  },
  {
    id: 'apt-3',
    category: 'Logical Reasoning',
    prompt: 'Find the next number in the series: 3, 7, 15, 31, 63, ?',
    options: ['95', '125', '127', '131'],
    correctAnswer: '127',
    explanation: 'Each term follows `prev × 2 + 1`: 63 × 2 + 1 = 127.',
  },
  {
    id: 'apt-4',
    category: 'Logical Reasoning',
    prompt: 'If ALL CODERS are PROBLEM SOLVERS and SOME PROBLEM SOLVERS are DESIGNERS, which statement MUST be true?',
    options: [
      'All coders are designers',
      'Some coders are problem solvers',
      'No designer is a coder',
      'All designers are coders',
    ],
    correctAnswer: 'Some coders are problem solvers',
    explanation: 'Since all coders are problem solvers, it is guaranteed that some coders are problem solvers.',
  },
  {
    id: 'apt-5',
    category: 'Data Interpretation',
    prompt: 'A student solved 12, 18, 15, 25, and 30 problems across 5 days. What is the daily average?',
    options: ['18', '19', '20', '22'],
    correctAnswer: '20',
    explanation: 'Total = 12 + 18 + 15 + 25 + 30 = 100. Average = 100 / 5 = 20.',
  },
  {
    id: 'apt-6',
    category: 'Verbal & Analytical',
    prompt: 'Choose the word closest in meaning to "CONCISE":',
    options: ['Verbose', 'Brief', 'Ambiguous', 'Complex'],
    correctAnswer: 'Brief',
    explanation: 'Concise means giving a lot of information clearly and in a few words (brief).',
  },
];

const PROJECT_RECOMMENDATIONS = [
  {
    id: 'proj-1',
    title: 'Smart Expense & Budget Tracker',
    track: 'Python & SQL',
    difficulty: 'Beginner',
    duration: '1–2 Weeks',
    skills: ['Python', 'SQL', 'Data Visualization'],
    description: 'Build a CLI or web-based personal finance tracker that categorizes expenses, enforces monthly budgets, and exports CSV summaries.',
    deliverables: ['Normalized MySQL schema', 'Category-wise monthly summary report', 'Clean README with screenshots'],
  },
  {
    id: 'proj-2',
    title: 'Real-Time Code Snippet & Quiz Portal',
    track: 'Full-Stack Web',
    difficulty: 'Intermediate',
    duration: '2–3 Weeks',
    skills: ['React', 'Node.js', 'MySQL', 'REST APIs'],
    description: 'Create a student quiz platform with JWT authentication, timed assessments, and instant score analytics.',
    deliverables: ['JWT Auth flow', 'Protected REST endpoints', 'Responsive dashboard'],
  },
  {
    id: 'proj-3',
    title: 'Pathfinding & Sorting Algorithm Visualizer',
    track: 'DSA & C++/JS',
    difficulty: 'Intermediate',
    duration: '2 Weeks',
    skills: ['Data Structures', 'Algorithms', 'BFS/DFS'],
    description: 'Visualize Merge Sort, Quick Sort, Dijkstra, and BFS step-by-step on an interactive grid.',
    deliverables: ['Speed & array size controls', 'Time complexity comparison', 'Interactive obstacle grid'],
  },
  {
    id: 'proj-4',
    title: 'University Course & Placement DBMS',
    track: 'SQL & Java',
    difficulty: 'Beginner',
    duration: '1–2 Weeks',
    skills: ['Java', 'SQL', 'DBMS', 'OOP'],
    description: 'Design a relational database and Java console/API layer to manage student enrollments, grades, and placement drives.',
    deliverables: ['ER Diagram & 3NF Schema', 'Stored procedures / JOIN queries', 'Unit-tested service layer'],
  },
  {
    id: 'proj-5',
    title: 'AI Resume Screener & Skill Matcher',
    track: 'Python & AI',
    difficulty: 'Advanced',
    duration: '3 Weeks',
    skills: ['Python', 'NLP', 'Flask', 'React'],
    description: 'Parse job descriptions and student resumes to compute keyword match scores and suggest missing skills.',
    deliverables: ['TF-IDF / keyword similarity engine', 'Skill gap breakdown UI', 'Sample test dataset'],
  },
];

const INTERNSHIP_AND_CERTIFICATIONS = {
  internships: [
    {
      id: 'int-1',
      role: 'Software Engineering Intern',
      organization: 'Product & SaaS Startups (Summer / Winter Cohorts)',
      type: 'Remote / Hybrid',
      stipend: '₹15,000 – ₹45,000 / month',
      eligibility: '2nd / 3rd Year CS & IT Students with DSA + 1 Full-Stack Project',
      applyUrl: 'https://internshala.com',
      tips: 'Include 2 deployed GitHub projects and highlight measurable metrics on your resume.',
    },
    {
      id: 'int-2',
      role: 'Backend & Database Engineering Intern',
      organization: 'FinTech & Cloud Companies',
      type: 'On-site / Hybrid',
      stipend: '₹20,000 – ₹50,000 / month',
      eligibility: 'Strong SQL, Node.js/Java/Python, and REST API fundamentals',
      applyUrl: 'https://www.linkedin.com/jobs',
      tips: 'Be ready to explain database indexing, JOINs, and HTTP status codes.',
    },
    {
      id: 'int-3',
      role: 'Open Source Fellowship (GSoC / Outreachy)',
      organization: 'Global Open Source Communities',
      type: 'Remote',
      stipend: '$1,500 – $3,000 Stipend',
      eligibility: 'University students contributing to open-source repositories',
      applyUrl: 'https://summerofcode.withgoogle.com',
      tips: 'Start with "good first issue" pull requests 2–3 months before applications open.',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      title: 'CS50x: Introduction to Computer Science',
      provider: 'Harvard University (edX)',
      cost: 'Free to audit & free certificate option via CS50',
      skills: ['C', 'Python', 'SQL', 'Web'],
      url: 'https://cs50.harvard.edu/x/',
    },
    {
      id: 'cert-2',
      title: 'Relational Databases & SQL Certification',
      provider: 'freeCodeCamp',
      cost: '100% Free',
      skills: ['SQL', 'PostgreSQL', 'Bash', 'Git'],
      url: 'https://www.freecodecamp.org/learn/',
    },
    {
      id: 'cert-3',
      title: 'Python & Problem Solving Skill Certificates',
      provider: 'HackerRank',
      cost: '100% Free (Timed Assessment)',
      skills: ['Python', 'Problem Solving', 'SQL'],
      url: 'https://www.hackerrank.com/skills-verification',
    },
    {
      id: 'cert-4',
      title: 'NPTEL Programming, Data Structures & Algorithms',
      provider: 'IIT / NPTEL',
      cost: 'Free Learning (Optional nominal exam fee)',
      skills: ['C', 'Python', 'DSA'],
      url: 'https://nptel.ac.in/',
    },
  ],
};

const INTERVIEW_PREP_DATA = [
  {
    category: 'Core CS: DBMS & SQL',
    questions: [
      {
        q: 'What is the difference between clustered and non-clustered indexes?',
        a: 'A clustered index determines the physical order of data rows in a table (only 1 per table). A non-clustered index stores a separate sorted structure with pointers back to the table rows.',
      },
      {
        q: 'Explain ACID properties with a real-world example.',
        a: 'In a bank transfer: Atomicity ensures both debit and credit succeed or fail together; Consistency keeps total balance valid; Isolation prevents concurrent transfers from interfering; Durability guarantees committed data survives crashes.',
      },
    ],
  },
  {
    category: 'Core CS: OOP & Operating Systems',
    questions: [
      {
        q: 'What is the difference between a Process and a Thread?',
        a: 'A process has its own isolated memory space, while threads within the same process share heap memory and code but maintain separate stacks and registers, making context switching faster.',
      },
      {
        q: 'Compare Abstraction vs Encapsulation.',
        a: 'Abstraction hides implementation complexity and exposes essential behavior (interfaces/abstract classes). Encapsulation bundles data and methods together while restricting direct access via private fields.',
      },
    ],
  },
  {
    category: 'Behavioral & HR',
    questions: [
      {
        q: 'Tell me about a challenging bug you solved.',
        a: 'Use the STAR method (Situation, Task, Action, Result): describe the symptom, how you isolated the root cause using logs/debugger, the fix you implemented, and what you learned.',
      },
      {
        q: 'Why should we hire you as a fresher/intern?',
        a: 'Highlight your strong CS fundamentals (DSA, SQL, OOP), proven self-learning via projects, and ability to quickly ramp up on team codebases.',
      },
    ],
  },
];

module.exports = {
  ASSESSMENTS,
  APTITUDE_QUESTIONS,
  PROJECT_RECOMMENDATIONS,
  INTERNSHIP_AND_CERTIFICATIONS,
  INTERVIEW_PREP_DATA,
};
