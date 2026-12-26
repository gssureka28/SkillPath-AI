const COURSES = [
  {
    slug: 'c-programming',
    title: 'C Programming',
    category: 'Core Systems',
    difficulty: 'Beginner',
    estimatedHours: 14,
    description: 'Master memory, pointers, arrays, structures, and low-level problem solving in C.',
    topics: [
      {
        slug: 'variables-and-loops',
        title: 'Variables, Data Types & Loops',
        explanation:
          'C is a strongly typed, procedural language. Every variable must declare its type (such as int, float, or char) before use. Loops like for and while allow you to repeat operations efficiently with minimal memory overhead.',
        codeExample: `#include <stdio.h>

int main() {
    int n = 5;
    int sum = 0;

    for (int i = 1; i <= n; i++) {
        sum += i;
    }

    printf("Sum of first %d natural numbers = %d\\n", n, sum);
    return 0;
}`,
        expectedOutput: `Sum of first 5 natural numbers = 15`,
        practiceQuestions: [
          {
            question: 'What is the size of an `int` typically on a 64-bit system in C?',
            hint: 'Think about standard 4-byte integer representation.',
            answer: '4 bytes (32 bits), capable of storing values from -2,147,483,648 to 2,147,483,647.',
          },
          {
            question: 'Write a for-loop condition to print even numbers from 2 to 10.',
            hint: 'Increment the loop counter by 2 on each iteration.',
            answer: 'for (int i = 2; i <= 10; i += 2) { printf("%d ", i); }',
          },
        ],
      },
      {
        slug: 'pointers-and-memory',
        title: 'Pointers & Memory Addresses',
        explanation:
          'A pointer is a variable that stores the memory address of another variable. Using & (address-of) and * (dereference), C lets functions modify caller variables directly and manage dynamic memory.',
        codeExample: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 25;
    swap(&x, &y);
    printf("After swap: x = %d, y = %d\\n", x, y);
    return 0;
}`,
        expectedOutput: `After swap: x = 25, y = 10`,
        practiceQuestions: [
          {
            question: 'Why does `swap(&x, &y)` modify `x` and `y` in `main`?',
            hint: 'Compare pass-by-value vs passing memory addresses.',
            answer: 'Because their memory addresses are passed, allowing `swap` to dereference and update the original memory locations.',
          },
          {
            question: 'What should you initialize an unused pointer to?',
            hint: 'Avoid dangling or wild pointers.',
            answer: 'Initialize it to `NULL` so you can safely check it before dereferencing.',
          },
        ],
      },
      {
        slug: 'arrays-and-strings',
        title: 'Arrays, Strings & Structures',
        explanation:
          'Arrays store contiguous elements of the same type, while strings in C are character arrays terminated by a null character (\\0). Structures (struct) group related fields of different types into a single custom record.',
        codeExample: `#include <stdio.h>
#include <string.h>

struct Student {
    char name[30];
    int score;
};

int main() {
    struct Student s1;
    strcpy(s1.name, "Ananya");
    s1.score = 92;

    printf("Student: %s | Score: %d\\n", s1.name, s1.score);
    return 0;
}`,
        expectedOutput: `Student: Ananya | Score: 92`,
        practiceQuestions: [
          {
            question: 'How many bytes are needed to store the string "Hello" in a C char array?',
            hint: 'Do not forget the null terminator.',
            answer: '6 bytes: 5 characters for H-e-l-l-o plus 1 byte for the null terminator \\0.',
          },
        ],
      },
    ],
  },
  {
    slug: 'cpp-programming',
    title: 'C++ Programming',
    category: 'Systems & Competitive',
    difficulty: 'Intermediate',
    estimatedHours: 16,
    description: 'Learn Object-Oriented Programming, STL containers, iterators, and fast algorithms in C++.',
    topics: [
      {
        slug: 'oop-classes-objects',
        title: 'Classes, Objects & Constructors',
        explanation:
          'C++ brings Object-Oriented Programming to C. A class bundles data members and member functions together, using access specifiers (private, public) for encapsulation and constructors to initialize objects cleanly.',
        codeExample: `#include <iostream>
#include <string>
using namespace std;

class Course {
private:
    string title;
    int modules;
public:
    Course(string t, int m) : title(t), modules(m) {}
    void display() {
        cout << title << " (" << modules << " modules)" << endl;
    }
};

int main() {
    Course c("Data Structures", 8);
    c.display();
    return 0;
}`,
        expectedOutput: `Data Structures (8 modules)`,
        practiceQuestions: [
          {
            question: 'What is the purpose of a constructor initializer list (`: title(t), modules(m)`)?',
            hint: 'Think about efficiency vs default-constructing then assigning.',
            answer: 'It initializes member variables directly in a single step, which is faster and required for const or reference members.',
          },
        ],
      },
      {
        slug: 'stl-vectors-maps',
        title: 'STL Vectors, Maps & Sorting',
        explanation:
          'The Standard Template Library (STL) provides battle-tested containers like vector (dynamic array), unordered_map (hash map), and algorithms like sort(). Mastering STL dramatically speeds up coding interviews.',
        codeExample: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {40, 10, 30, 20};
    sort(nums.begin(), nums.end());

    for (int x : nums) {
        cout << x << " ";
    }
    cout << endl;
    return 0;
}`,
        expectedOutput: `10 20 30 40 `,
        practiceQuestions: [
          {
            question: 'What is the time complexity of `std::sort` on a vector of size N?',
            hint: 'STL sort uses Introsort.',
            answer: 'O(N log N) average and worst-case time complexity.',
          },
        ],
      },
      {
        slug: 'references-and-templates',
        title: 'References & Function Templates',
        explanation:
          'References (&) act as safe aliases to existing variables without pointer syntax. Templates allow you to write generic functions and classes that work across multiple data types.',
        codeExample: `#include <iostream>
using namespace std;

template <typename T>
T getMax(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    cout << getMax(12, 27) << endl;
    cout << getMax(4.5, 2.8) << endl;
    return 0;
}`,
        expectedOutput: `27
4.5`,
        practiceQuestions: [
          {
            question: 'How does passing a large `vector<int>&` by const reference help performance?',
            hint: 'Avoids copying all elements.',
            answer: 'It avoids an O(N) deep copy while preventing accidental modification inside the function.',
          },
        ],
      },
    ],
  },
  {
    slug: 'python-programming',
    title: 'Python Programming',
    category: 'General & AI',
    difficulty: 'Beginner',
    estimatedHours: 12,
    description: 'Write clean, Pythonic code covering data structures, OOP, file handling, and modules.',
    topics: [
      {
        slug: 'python-basics-functions',
        title: 'Variables, Functions & F-Strings',
        explanation:
          'Python uses dynamic typing and indentation-based blocks. Functions are defined with `def`, support default parameters, and return values cleanly. F-strings (`f"..."`) make string formatting readable and fast.',
        codeExample: `def calculate_grade(score, max_score=100):
    pct = (score / max_score) * 100
    status = "Pass" if pct >= 40 else "Review"
    return f"Score: {pct:.1f}% ({status})"

print(calculate_grade(86))
print(calculate_grade(35, 50))`,
        expectedOutput: `Score: 86.0% (Pass)
Score: 70.0% (Pass)`,
        practiceQuestions: [
          {
            question: 'What happens if a mutable list `[]` is used as a default argument in a Python function?',
            hint: 'Default arguments are evaluated once at function definition time.',
            answer: 'The same list object is shared across calls! Always use `None` as default and create a new list inside the function.',
          },
        ],
      },
      {
        slug: 'lists-dicts-comprehensions',
        title: 'Lists, Dictionaries & Comprehensions',
        explanation:
          'Lists store ordered sequences, while dictionaries map keys to values in O(1) average lookup time. List and dict comprehensions express transformations concisely in one line.',
        codeExample: `scores = {"Alice": 88, "Bob": 64, "Clara": 95}
top_students = [name for name, mark in scores.items() if mark >= 80]

print("Top Performers:", top_students)
print("Average:", round(sum(scores.values()) / len(scores), 2))`,
        expectedOutput: `Top Performers: ['Alice', 'Clara']
Average: 82.33`,
        practiceQuestions: [
          {
            question: 'How do you safely read a key from a dictionary `d` without raising `KeyError`?',
            hint: 'Use a built-in dictionary method.',
            answer: 'Use `d.get(key, default_value)`.',
          },
        ],
      },
      {
        slug: 'oop-and-exceptions',
        title: 'Python OOP & Exception Handling',
        explanation:
          'Python classes use `__init__` to initialize attributes and `try/except` blocks to handle runtime errors gracefully without crashing the application.',
        codeExample: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("Insufficient balance")
        self.balance -= amount
        return self.balance

acc = BankAccount("Rohan", 500)
try:
    print("Remaining:", acc.withdraw(200))
    print("Remaining:", acc.withdraw(400))
except ValueError as err:
    print("Error:", err)`,
        expectedOutput: `Remaining: 300
Error: Insufficient balance`,
        practiceQuestions: [
          {
            question: 'When does the `finally` block execute in a `try/except/finally` statement?',
            hint: 'Does it depend on whether an exception occurred?',
            answer: 'It always executes, whether an exception was raised or not, making it ideal for closing files or connections.',
          },
        ],
      },
    ],
  },
  {
    slug: 'java-programming',
    title: 'Java Programming',
    category: 'Enterprise & Backend',
    difficulty: 'Intermediate',
    estimatedHours: 16,
    description: 'Build strong foundations in JVM, OOP, Collections Framework, and exception handling.',
    topics: [
      {
        slug: 'java-oop-inheritance',
        title: 'Classes, Inheritance & Polymorphism',
        explanation:
          'Java is an object-oriented language running on the JVM. Inheritance (`extends`) enables code reuse, while method overriding (`@Override`) allows subclasses to provide specialized behavior at runtime.',
        codeExample: `class Developer {
    String role() {
        return "Software Developer";
    }
}

class BackendDeveloper extends Developer {
    @Override
    String role() {
        return "Backend Java Engineer";
    }
}

public class Main {
    public static void main(String[] args) {
        Developer dev = new BackendDeveloper();
        System.out.println("Role: " + dev.role());
    }
}`,
        expectedOutput: `Role: Backend Java Engineer`,
        practiceQuestions: [
          {
            question: 'Why does `dev.role()` print "Backend Java Engineer" even though the reference type is `Developer`?',
            hint: 'Think about runtime polymorphism.',
            answer: 'Java uses dynamic method dispatch—at runtime, the JVM calls the overridden method of the actual object (`BackendDeveloper`).',
          },
        ],
      },
      {
        slug: 'java-collections',
        title: 'Collections Framework (List & HashMap)',
        explanation:
          'Java Collections provides `ArrayList`, `HashSet`, and `HashMap` inside `java.util`. Generics (`<String, Integer>`) ensure compile-time type safety.',
        codeExample: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> skills = new HashMap<>();
        skills.put("Java", 85);
        skills.put("SQL", 90);

        for (String key : skills.keySet()) {
            System.out.println(key + " -> " + skills.get(key) + "%");
        }
    }
}`,
        expectedOutput: `Java -> 85%
SQL -> 90%`,
        practiceQuestions: [
          {
            question: 'What is the main difference between `ArrayList` and `HashSet`?',
            hint: 'Think about ordering and duplicates.',
            answer: '`ArrayList` maintains insertion order and allows duplicates; `HashSet` stores unique elements with O(1) average lookup.',
          },
        ],
      },
    ],
  },
  {
    slug: 'dsa',
    title: 'Data Structures & Algorithms',
    category: 'Problem Solving',
    difficulty: 'Intermediate',
    estimatedHours: 24,
    description: 'Crack technical interviews with Arrays, Linked Lists, Stacks, Trees, Graphs, and DP.',
    topics: [
      {
        slug: 'arrays-and-two-pointers',
        title: 'Arrays, Two Pointers & Sliding Window',
        explanation:
          'Two Pointers and Sliding Window reduce nested O(N²) loops into O(N) linear scans. Use Two Pointers on sorted arrays (like Two Sum sorted) and Sliding Window for contiguous subarray problems.',
        codeExample: `def max_subarray_sum_k(nums, k):
    window_sum = sum(nums[:k])
    best = window_sum
    for i in range(k, len(nums)):
        window_sum += nums[i] - nums[i - k]
        best = max(best, window_sum)
    return best

print("Max sum of size 3:", max_subarray_sum_k([2, 1, 5, 1, 3, 2], 3))`,
        expectedOutput: `Max sum of size 3: 9`,
        practiceQuestions: [
          {
            question: 'What is the time and space complexity of the fixed-size Sliding Window above?',
            hint: 'Each element enters and leaves the window once.',
            answer: 'Time complexity is O(N) and auxiliary space complexity is O(1).',
          },
        ],
      },
      {
        slug: 'stacks-queues-hashing',
        title: 'Stacks, Queues & Hash Tables',
        explanation:
          'A Stack follows LIFO (Last-In, First-Out) and is ideal for parentheses matching, undo history, and DFS. A Queue follows FIFO (First-In, First-Out) and powers BFS level-order traversal.',
        codeExample: `def is_balanced(expr):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for ch in expr:
        if ch in '([{':
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0

print(is_balanced("{[()]}"))
print(is_balanced("{[(])}"))`,
        expectedOutput: `True
False`,
        practiceQuestions: [
          {
            question: 'Why is a stack ideal for checking balanced brackets?',
            hint: 'Think about which bracket must close first.',
            answer: 'The most recently opened bracket must be closed first, which matches Stack LIFO order.',
          },
        ],
      },
      {
        slug: 'trees-and-bst',
        title: 'Binary Trees & Binary Search Trees',
        explanation:
          'In a Binary Search Tree (BST), all left descendants are smaller than the node and all right descendants are larger. An Inorder traversal (Left → Root → Right) of a BST always yields sorted values.',
        codeExample: `class Node:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def inorder(root, out):
    if not root:
        return
    inorder(root.left, out)
    out.append(root.val)
    inorder(root.right, out)

root = Node(20)
root.left = Node(10)
root.right = Node(30)
res = []
inorder(root, res)
print("Inorder BST:", res)`,
        expectedOutput: `Inorder BST: [10, 20, 30]`,
        practiceQuestions: [
          {
            question: 'What is the average time complexity of searching in a balanced BST?',
            hint: 'Half of the tree is eliminated at each step.',
            answer: 'O(log N) in a balanced BST (and O(N) worst case if skewed).',
          },
        ],
      },
    ],
  },
  {
    slug: 'sql-dbms',
    title: 'SQL & DBMS',
    category: 'Databases',
    difficulty: 'Beginner',
    estimatedHours: 12,
    description: 'Design normalized schemas, write complex JOINs, aggregations, indexing, and transactions.',
    topics: [
      {
        slug: 'select-joins-aggregations',
        title: 'SELECT, JOINs & GROUP BY',
        explanation:
          'Relational databases store normalized tables connected by primary and foreign keys. JOINs combine related rows across tables, while GROUP BY with aggregate functions (COUNT, AVG, SUM) summarizes datasets.',
        codeExample: `SELECT s.full_name, COUNT(a.id) AS attempts, ROUND(AVG(a.percentage), 1) AS avg_pct
FROM students s
LEFT JOIN assessment_attempts a ON s.id = a.student_id
GROUP BY s.id, s.full_name
HAVING AVG(a.percentage) >= 75
ORDER BY avg_pct DESC;`,
        expectedOutput: `+-------------+----------+---------+
| full_name   | attempts | avg_pct |
+-------------+----------+---------+
| Arjun Mehta |        3 |    80.7 |
+-------------+----------+---------+`,
        practiceQuestions: [
          {
            question: 'What is the difference between `WHERE` and `HAVING` in SQL?',
            hint: 'One filters before grouping, the other after.',
            answer: '`WHERE` filters individual rows before `GROUP BY`; `HAVING` filters grouped/aggregated results after `GROUP BY`.',
          },
        ],
      },
      {
        slug: 'normalization-and-acid',
        title: 'Normalization (1NF–3NF) & ACID Properties',
        explanation:
          'Normalization organizes tables to reduce redundancy: 1NF ensures atomic values, 2NF removes partial dependencies, and 3NF removes transitive dependencies. ACID (Atomicity, Consistency, Isolation, Durability) guarantees reliable transactions.',
        codeExample: `START TRANSACTION;

UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;

COMMIT;`,
        expectedOutput: `Query OK, 0 rows affected (Transaction committed atomically)`,
        practiceQuestions: [
          {
            question: 'Which ACID property ensures that a transfer either completes both debit and credit or neither?',
            hint: 'All-or-nothing execution.',
            answer: 'Atomicity.',
          },
        ],
      },
    ],
  },
];

module.exports = { COURSES };
