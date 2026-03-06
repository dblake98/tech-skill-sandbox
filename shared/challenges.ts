import type { Challenge } from "./schema";

export const challenges: Challenge[] = [
  // ===== SQL CHALLENGES =====
  {
    id: "sql-001",
    title: "Find Employees by Department",
    category: "SQL",
    difficulty: "Easy",
    description: `## Find Employees by Department

You have an **employees** table with the following schema:
\`\`\`sql
employees(id, name, department, salary, hire_date)
\`\`\`

**Task:** Write a query to retrieve the **name** and **salary** of all employees in the \`Engineering\` department, ordered by salary descending.

**Expected Output Columns:** \`name\`, \`salary\``,
    starterCode: `-- Write your SQL query here
`,
    solutionCode: `SELECT name, salary
FROM employees
WHERE department = 'Engineering'
ORDER BY salary DESC;`,
    hints: [
      "Use WHERE to filter rows by a specific column value",
      "String comparisons in SQL are case-sensitive — match exactly: 'Engineering'",
      "ORDER BY column DESC gives you highest values first",
    ],
    testSetupSql: `
      CREATE TABLE employees (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        department TEXT NOT NULL,
        salary REAL NOT NULL,
        hire_date TEXT NOT NULL
      );
      INSERT INTO employees VALUES
        (1, 'Alice Chen', 'Engineering', 125000, '2020-03-15'),
        (2, 'Bob Martinez', 'Marketing', 85000, '2019-07-20'),
        (3, 'Carol White', 'Engineering', 140000, '2018-01-10'),
        (4, 'David Kim', 'HR', 75000, '2021-05-01'),
        (5, 'Emma Davis', 'Engineering', 115000, '2022-09-12'),
        (6, 'Frank Wilson', 'Marketing', 95000, '2020-11-08'),
        (7, 'Grace Lee', 'Engineering', 160000, '2016-04-22'),
        (8, 'Henry Brown', 'Finance', 110000, '2019-02-28');
    `,
    tags: ["SELECT", "WHERE", "ORDER BY"],
    timeEstimate: "5 min",
  },
  {
    id: "sql-002",
    title: "JOIN Employees with Departments",
    category: "SQL",
    difficulty: "Easy",
    description: `## JOIN Employees with Departments

You have two tables:
\`\`\`sql
employees(id, name, dept_id, salary)
departments(id, name, location)
\`\`\`

**Task:** Write a query to get each employee's **name**, their **department name**, and **location**. Include only employees who have a matching department.

**Expected Output Columns:** \`employee_name\`, \`department_name\`, \`location\``,
    starterCode: `-- Write your SQL query here
`,
    solutionCode: `SELECT e.name AS employee_name, d.name AS department_name, d.location
FROM employees e
JOIN departments d ON e.dept_id = d.id;`,
    hints: [
      "Use table aliases (e and d) to avoid ambiguity when columns have the same name",
      "INNER JOIN returns only rows where the join condition matches in both tables",
      "The ON clause specifies which columns to match between the two tables",
      "Use AS to rename columns in the output",
    ],
    testSetupSql: `
      CREATE TABLE departments (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        location TEXT NOT NULL
      );
      CREATE TABLE employees (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        dept_id INTEGER,
        salary REAL NOT NULL
      );
      INSERT INTO departments VALUES
        (1, 'Engineering', 'San Francisco'),
        (2, 'Marketing', 'New York'),
        (3, 'Finance', 'Chicago'),
        (4, 'HR', 'Austin');
      INSERT INTO employees VALUES
        (1, 'Alice Chen', 1, 125000),
        (2, 'Bob Martinez', 2, 85000),
        (3, 'Carol White', 1, 140000),
        (4, 'David Kim', 4, 75000),
        (5, 'Emma Davis', 1, 115000),
        (6, 'Frank Wilson', 3, 110000),
        (7, 'Grace Lee', NULL, 95000);
    `,
    tags: ["JOIN", "INNER JOIN", "aliases"],
    timeEstimate: "8 min",
  },
  {
    id: "sql-003",
    title: "Department Salary Aggregation",
    category: "SQL",
    difficulty: "Medium",
    description: `## Department Salary Aggregation

Given the **employees** table:
\`\`\`sql
employees(id, name, department, salary)
\`\`\`

**Task:** Write a query that returns each **department**, the **number of employees**, the **average salary**, and the **maximum salary**. Only include departments with **more than 2 employees**. Order results by average salary descending.

**Expected Output Columns:** \`department\`, \`employee_count\`, \`avg_salary\`, \`max_salary\``,
    starterCode: `-- Write your SQL query here
`,
    solutionCode: `SELECT 
  department,
  COUNT(*) AS employee_count,
  ROUND(AVG(salary), 2) AS avg_salary,
  MAX(salary) AS max_salary
FROM employees
GROUP BY department
HAVING COUNT(*) > 2
ORDER BY avg_salary DESC;`,
    hints: [
      "GROUP BY aggregates rows with the same department into one row",
      "HAVING filters groups (like WHERE but for aggregate results)",
      "COUNT(*) counts all rows in each group",
      "AVG() and MAX() work on the grouped values within each department",
    ],
    testSetupSql: `
      CREATE TABLE employees (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        department TEXT NOT NULL,
        salary REAL NOT NULL
      );
      INSERT INTO employees VALUES
        (1, 'Alice Chen', 'Engineering', 125000),
        (2, 'Bob Martinez', 'Marketing', 85000),
        (3, 'Carol White', 'Engineering', 140000),
        (4, 'David Kim', 'HR', 75000),
        (5, 'Emma Davis', 'Engineering', 115000),
        (6, 'Frank Wilson', 'Marketing', 95000),
        (7, 'Grace Lee', 'Engineering', 160000),
        (8, 'Henry Brown', 'Finance', 110000),
        (9, 'Iris Chen', 'Engineering', 135000),
        (10, 'Jack Liu', 'Marketing', 80000);
    `,
    tags: ["GROUP BY", "HAVING", "COUNT", "AVG", "MAX"],
    timeEstimate: "10 min",
  },
  {
    id: "sql-004",
    title: "Salary Ranking with Window Functions",
    category: "SQL",
    difficulty: "Hard",
    description: `## Salary Ranking with Window Functions

Given the **employees** table:
\`\`\`sql
employees(id, name, department, salary)
\`\`\`

**Task:** Write a query that adds a **rank** to each employee based on their salary within their department (highest salary = rank 1). Return **name**, **department**, **salary**, and **dept_rank**.

Use the \`RANK()\` window function (ties get the same rank, next rank skips).

**Expected Output Columns:** \`name\`, \`department\`, \`salary\`, \`dept_rank\``,
    starterCode: `-- Write your SQL query here
`,
    solutionCode: `SELECT 
  name,
  department,
  salary,
  RANK() OVER (
    PARTITION BY department
    ORDER BY salary DESC
  ) AS dept_rank
FROM employees
ORDER BY department, dept_rank;`,
    hints: [
      "PARTITION BY divides the result set into groups — like GROUP BY but the rows aren't collapsed",
      "ORDER BY inside OVER() determines the ranking order within each partition",
      "RANK() gives tied values the same rank and skips the next rank(s)",
      "The outer ORDER BY sorts the final result, not the window",
    ],
    testSetupSql: `
      CREATE TABLE employees (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        department TEXT NOT NULL,
        salary REAL NOT NULL
      );
      INSERT INTO employees VALUES
        (1, 'Alice Chen', 'Engineering', 125000),
        (2, 'Bob Martinez', 'Marketing', 85000),
        (3, 'Carol White', 'Engineering', 140000),
        (4, 'David Kim', 'HR', 75000),
        (5, 'Emma Davis', 'Engineering', 115000),
        (6, 'Frank Wilson', 'Marketing', 95000),
        (7, 'Grace Lee', 'Engineering', 140000),
        (8, 'Henry Brown', 'HR', 82000);
    `,
    tags: ["WINDOW FUNCTIONS", "RANK()", "PARTITION BY"],
    timeEstimate: "15 min",
  },
  {
    id: "sql-005",
    title: "CTE: Find Nth Highest Salary",
    category: "SQL",
    difficulty: "Hard",
    description: `## CTE: Find Nth Highest Salary

Given the **employees** table:
\`\`\`sql
employees(id, name, department, salary)
\`\`\`

**Task:** Using a **Common Table Expression (CTE)**, find the **2nd highest distinct salary** across all employees. Return the salary value as \`second_highest_salary\`.

**Hint:** Use \`DENSE_RANK()\` to handle ties — employees with the same salary share the same rank.`,
    starterCode: `-- Write your SQL query here
`,
    solutionCode: `WITH ranked AS (
  SELECT DISTINCT
    salary,
    DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT salary AS second_highest_salary
FROM ranked
WHERE rnk = 2;`,
    hints: [
      "CTE (WITH clause) lets you write a named subquery you can reference later",
      "DENSE_RANK() doesn't skip ranks after ties (unlike RANK())",
      "Use DISTINCT in the CTE to avoid duplicate salaries",
      "Filter the outer query with WHERE rnk = 2 to get the 2nd highest",
    ],
    testSetupSql: `
      CREATE TABLE employees (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        department TEXT NOT NULL,
        salary REAL NOT NULL
      );
      INSERT INTO employees VALUES
        (1, 'Alice Chen', 'Engineering', 125000),
        (2, 'Bob Martinez', 'Marketing', 85000),
        (3, 'Carol White', 'Engineering', 140000),
        (4, 'David Kim', 'HR', 75000),
        (5, 'Emma Davis', 'Engineering', 115000),
        (6, 'Frank Wilson', 'Marketing', 140000),
        (7, 'Grace Lee', 'Engineering', 160000),
        (8, 'Henry Brown', 'Finance', 110000);
    `,
    tags: ["CTE", "WITH", "DENSE_RANK()", "DISTINCT"],
    timeEstimate: "15 min",
  },

  // ===== JAVA STREAMS =====
  {
    id: "streams-001",
    title: "Filter and Transform a List",
    category: "Java Streams",
    difficulty: "Easy",
    description: `## Filter and Transform a List

**Task:** Given a list of integers, use Java Streams to:
1. Filter out all **odd** numbers
2. **Square** each remaining (even) number
3. Collect and print the results

**Input:** \`[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\`

**Expected Output:**
\`\`\`
[4, 16, 36, 64, 100]
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        
        List<Integer> result = numbers.stream()
            .filter(n -> n % 2 == 0)
            .map(n -> n * n)
            .collect(Collectors.toList());
        
        System.out.println(result);
    }
}`,
    hints: [
      "Use .filter(predicate) to keep only elements where the predicate returns true",
      "Use n % 2 == 0 to check if a number is even",
      ".map(function) transforms each element — use n -> n * n to square",
      ".collect(Collectors.toList()) gathers the stream back into a List",
    ],
    tags: ["filter", "map", "collect", "lambda"],
    timeEstimate: "8 min",
  },
  {
    id: "streams-002",
    title: "Group Words by First Letter",
    category: "Java Streams",
    difficulty: "Medium",
    description: `## Group Words by First Letter

**Task:** Given a list of words, use \`Collectors.groupingBy()\` to group them by their **first character** (lowercased). Print the resulting map sorted by key.

**Input:** \`["apple", "avocado", "banana", "blueberry", "cherry", "cranberry", "apricot"]\`

**Expected Output:**
\`\`\`
{a=[apple, avocado, apricot], b=[banana, blueberry], c=[cherry, cranberry]}
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> words = Arrays.asList(
            "apple", "avocado", "banana", "blueberry", 
            "cherry", "cranberry", "apricot"
        );
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> words = Arrays.asList(
            "apple", "avocado", "banana", "blueberry", 
            "cherry", "cranberry", "apricot"
        );
        
        Map<Character, List<String>> grouped = words.stream()
            .collect(Collectors.groupingBy(w -> w.charAt(0)));
        
        new TreeMap<>(grouped).forEach((k, v) -> 
            System.out.println(k + "=" + v));
    }
}`,
    hints: [
      "Collectors.groupingBy() takes a classifier function that determines the group key",
      "w.charAt(0) gets the first character of a String",
      "The result is a Map<K, List<V>> where K is the key type",
      "Wrap in TreeMap to get sorted order when printing",
    ],
    tags: ["groupingBy", "collect", "Map", "Collectors"],
    timeEstimate: "10 min",
  },
  {
    id: "streams-003",
    title: "FlatMap — Flatten Nested Lists",
    category: "Java Streams",
    difficulty: "Medium",
    description: `## FlatMap — Flatten Nested Lists

**Task:** You have a list of sentences. Use \`flatMap()\` to split each sentence into words, then collect a **sorted, deduplicated** list of all unique words (lowercase).

**Input:** \`["Hello World", "Java Streams are great", "Hello Java"]\`

**Expected Output:**
\`\`\`
[are, great, hello, java, streams, world]
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> sentences = Arrays.asList(
            "Hello World",
            "Java Streams are great",
            "Hello Java"
        );
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> sentences = Arrays.asList(
            "Hello World",
            "Java Streams are great",
            "Hello Java"
        );
        
        List<String> words = sentences.stream()
            .flatMap(s -> Arrays.stream(s.split(" ")))
            .map(String::toLowerCase)
            .distinct()
            .sorted()
            .collect(Collectors.toList());
        
        System.out.println(words);
    }
}`,
    hints: [
      "flatMap transforms each element into a stream, then flattens all streams into one",
      "s.split(\" \") splits by space — wrap with Arrays.stream() to make it a Stream",
      ".map(String::toLowerCase) converts each word to lowercase — method reference syntax",
      ".distinct() removes duplicates, .sorted() sorts alphabetically",
    ],
    tags: ["flatMap", "distinct", "sorted", "method reference"],
    timeEstimate: "12 min",
  },
  {
    id: "streams-004",
    title: "Reduce to Find Maximum Product Pair",
    category: "Java Streams",
    difficulty: "Hard",
    description: `## Reduce to Find Maximum Product Pair

**Task:** Given a list of integers, use streams to find the **two largest numbers** and print their **product**.

Use a stream pipeline — do NOT sort the entire list.

**Input:** \`[3, 10, 2, 8, 1, 15, 6, 4]\`

**Expected Output:**
\`\`\`
Max product of two largest: 150
\`\`\`
(15 × 10 = 150)`,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(3, 10, 2, 8, 1, 15, 6, 4);
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(3, 10, 2, 8, 1, 15, 6, 4);
        
        List<Integer> top2 = numbers.stream()
            .sorted(Comparator.reverseOrder())
            .limit(2)
            .collect(Collectors.toList());
        
        long product = (long) top2.get(0) * top2.get(1);
        System.out.println("Max product of two largest: " + product);
    }
}`,
    hints: [
      "Comparator.reverseOrder() sorts in descending order",
      ".limit(n) takes only the first n elements of the stream",
      "Cast to long before multiplying to avoid integer overflow",
      "Alternatively, use IntStream and reduce()",
    ],
    tags: ["sorted", "limit", "Comparator", "reduce"],
    timeEstimate: "12 min",
  },
  {
    id: "streams-005",
    title: "Statistics — Average of Top Students",
    category: "Java Streams",
    difficulty: "Medium",
    description: `## Statistics — Average of Top Students

**Task:** Given a list of student records with name and score, use streams to:
1. Filter students who scored **above 70**
2. Find the **average score** of passing students
3. Print the average formatted to **2 decimal places**

**Input scores:** \`[45, 82, 91, 67, 73, 88, 55, 95, 78, 61]\`

**Expected Output:**
\`\`\`
Average passing score: 81.17
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> scores = Arrays.asList(45, 82, 91, 67, 73, 88, 55, 95, 78, 61);
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> scores = Arrays.asList(45, 82, 91, 67, 73, 88, 55, 95, 78, 61);
        
        OptionalDouble avg = scores.stream()
            .filter(s -> s > 70)
            .mapToInt(Integer::intValue)
            .average();
        
        avg.ifPresent(a -> System.out.printf("Average passing score: %.2f%n", a));
    }
}`,
    hints: [
      "Filter with s -> s > 70",
      "mapToInt() converts Stream<Integer> to IntStream, which has .average()",
      ".average() returns OptionalDouble (since list could be empty)",
      "Use System.out.printf with %.2f for 2 decimal places",
    ],
    tags: ["filter", "mapToInt", "average", "OptionalDouble"],
    timeEstimate: "10 min",
  },

  // ===== COMPLETABLE FUTURE =====
  {
    id: "cf-001",
    title: "Basic Async Computation",
    category: "CompletableFuture",
    difficulty: "Easy",
    description: `## Basic Async Computation

**Task:** Use \`CompletableFuture.supplyAsync()\` to asynchronously compute the **factorial of 10**, then use \`thenApply()\` to format the result as a string, and print it.

**Expected Output:**
\`\`\`
Factorial of 10 = 3628800
\`\`\``,
    starterCode: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Your code here
    }
    
    static long factorial(int n) {
        long result = 1;
        for (int i = 2; i <= n; i++) result *= i;
        return result;
    }
}`,
    solutionCode: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CompletableFuture<String> future = CompletableFuture
            .supplyAsync(() -> factorial(10))
            .thenApply(result -> "Factorial of 10 = " + result);
        
        System.out.println(future.get());
    }
    
    static long factorial(int n) {
        long result = 1;
        for (int i = 2; i <= n; i++) result *= i;
        return result;
    }
}`,
    hints: [
      "supplyAsync(() -> value) starts an async computation that returns a value",
      "thenApply(fn) transforms the result when it's available — like Stream.map()",
      ".get() blocks until the future completes and returns the result",
      "supplyAsync runs on the ForkJoinPool by default",
    ],
    tags: ["supplyAsync", "thenApply", "get"],
    timeEstimate: "8 min",
  },
  {
    id: "cf-002",
    title: "Compose Two Async Calls",
    category: "CompletableFuture",
    difficulty: "Medium",
    description: `## Compose Two Async Calls

**Task:** Simulate two async service calls:
1. \`fetchUserId(username)\` → returns a user ID asynchronously
2. \`fetchUserProfile(userId)\` → returns a profile string asynchronously

Use \`thenCompose()\` to chain them (the second call depends on the result of the first), then print the final profile.

**Expected Output:**
\`\`\`
Profile: User[id=42, name=alice, role=ENGINEER]
\`\`\``,
    starterCode: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Your code here
    }
    
    static CompletableFuture<Integer> fetchUserId(String username) {
        return CompletableFuture.supplyAsync(() -> username.equals("alice") ? 42 : 0);
    }
    
    static CompletableFuture<String> fetchUserProfile(int userId) {
        return CompletableFuture.supplyAsync(() -> 
            "User[id=" + userId + ", name=alice, role=ENGINEER]"
        );
    }
}`,
    solutionCode: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CompletableFuture<String> profile = fetchUserId("alice")
            .thenCompose(id -> fetchUserProfile(id))
            .thenApply(p -> "Profile: " + p);
        
        System.out.println(profile.get());
    }
    
    static CompletableFuture<Integer> fetchUserId(String username) {
        return CompletableFuture.supplyAsync(() -> {
            return username.equals("alice") ? 42 : 0;
        });
    }
    
    static CompletableFuture<String> fetchUserProfile(int userId) {
        return CompletableFuture.supplyAsync(() -> 
            "User[id=" + userId + ", name=alice, role=ENGINEER]"
        );
    }
}`,
    hints: [
      "thenCompose() is like flatMap for streams — use it when your transformation returns a CompletableFuture",
      "thenApply() is for synchronous transformations (returns a plain value)",
      "Never use thenApply when the function returns a CompletableFuture — that creates CompletableFuture<CompletableFuture<T>>",
    ],
    tags: ["thenCompose", "thenApply", "chaining"],
    timeEstimate: "12 min",
  },
  {
    id: "cf-003",
    title: "allOf — Parallel Async Calls",
    category: "CompletableFuture",
    difficulty: "Medium",
    description: `## allOf — Parallel Async Calls

**Task:** Make **3 independent async calls** in parallel (fetching prices for 3 products), wait for all to complete using \`CompletableFuture.allOf()\`, then print the total combined price.

**Expected Output:**
\`\`\`
Prices: [29.99, 49.99, 14.99]
Total: 94.97
\`\`\``,
    starterCode: `import java.util.concurrent.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Your code here
    }
    
    static CompletableFuture<Double> fetchPrice(String product) {
        return CompletableFuture.supplyAsync(() -> switch (product) {
            case "laptop-stand" -> 29.99;
            case "keyboard" -> 49.99;
            case "mouse-pad" -> 14.99;
            default -> 0.0;
        });
    }
}`,
    solutionCode: `import java.util.concurrent.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CompletableFuture<Double> price1 = fetchPrice("laptop-stand");
        CompletableFuture<Double> price2 = fetchPrice("keyboard");
        CompletableFuture<Double> price3 = fetchPrice("mouse-pad");
        
        CompletableFuture<Void> all = CompletableFuture.allOf(price1, price2, price3);
        all.get(); // wait for all
        
        List<Double> prices = Arrays.asList(
            price1.get(), price2.get(), price3.get()
        );
        
        double total = prices.stream().mapToDouble(Double::doubleValue).sum();
        System.out.printf("Prices: %s%n", prices);
        System.out.printf("Total: %.2f%n", total);
    }
    
    static CompletableFuture<Double> fetchPrice(String product) {
        return CompletableFuture.supplyAsync(() -> switch (product) {
            case "laptop-stand" -> 29.99;
            case "keyboard" -> 49.99;
            case "mouse-pad" -> 14.99;
            default -> 0.0;
        });
    }
}`,
    hints: [
      "CompletableFuture.allOf() takes varargs of futures and returns a CompletableFuture<Void>",
      "Call .get() on the allOf future to block until ALL are complete",
      "After allOf completes, each individual future's .get() returns instantly (already done)",
      "allOf is useful when tasks are independent and can run in parallel",
    ],
    tags: ["allOf", "parallel", "CompletableFuture"],
    timeEstimate: "12 min",
  },
  {
    id: "cf-004",
    title: "Error Handling with exceptionally()",
    category: "CompletableFuture",
    difficulty: "Hard",
    description: `## Error Handling with exceptionally()

**Task:** Simulate an async call that **may fail**. Use \`exceptionally()\` to handle errors gracefully and return a fallback value.

The \`riskyFetch()\` method throws an exception 50% of the time (but for testing, always throw). Handle the exception and return \`"FALLBACK_DATA"\` instead.

**Expected Output (when exception occurs):**
\`\`\`
Result: FALLBACK_DATA
Error was: Simulated network failure
\`\`\``,
    starterCode: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Your code here
    }
    
    static CompletableFuture<String> riskyFetch() {
        return CompletableFuture.supplyAsync(() -> {
            throw new RuntimeException("Simulated network failure");
        });
    }
}`,
    solutionCode: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CompletableFuture<String> future = riskyFetch()
            .exceptionally(ex -> {
                System.out.println("Error was: " + ex.getCause().getMessage());
                return "FALLBACK_DATA";
            });
        
        System.out.println("Result: " + future.get());
    }
    
    static CompletableFuture<String> riskyFetch() {
        return CompletableFuture.supplyAsync(() -> {
            throw new RuntimeException("Simulated network failure");
        });
    }
}`,
    hints: [
      "exceptionally(fn) is called only when the future completes with an exception",
      "The exception passed to exceptionally() is a CompletionException — use getCause() to get the original",
      "exceptionally() must return a value of the same type as the successful result",
      "For handling both success and failure, consider handle() instead",
    ],
    tags: ["exceptionally", "error handling", "CompletionException"],
    timeEstimate: "10 min",
  },

  // ===== EXECUTOR SERVICE =====
  {
    id: "es-001",
    title: "Fixed Thread Pool with Futures",
    category: "ExecutorService",
    difficulty: "Easy",
    description: `## Fixed Thread Pool with Futures

**Task:** Create a **fixed thread pool** with 3 threads. Submit 5 tasks that each compute the square of a number. Collect all \`Future<Integer>\` results and print them in order.

**Expected Output:**
\`\`\`
Results: [1, 4, 9, 16, 25]
\`\`\``,
    starterCode: `import java.util.*;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(3);
        
        List<Future<Integer>> futures = new ArrayList<>();
        
        for (int i = 1; i <= 5; i++) {
            final int num = i;
            futures.add(executor.submit(() -> num * num));
        }
        
        List<Integer> results = new ArrayList<>();
        for (Future<Integer> f : futures) {
            results.add(f.get());
        }
        
        System.out.println("Results: " + results);
        executor.shutdown();
    }
}`,
    hints: [
      "Executors.newFixedThreadPool(n) creates a pool with n threads",
      "executor.submit(callable) accepts a Callable<T> and returns Future<T>",
      "A lambda () -> expression automatically becomes a Callable if it returns a value",
      "Always call executor.shutdown() to release thread pool resources",
    ],
    tags: ["ExecutorService", "Future", "Callable", "newFixedThreadPool"],
    timeEstimate: "10 min",
  },
  {
    id: "es-002",
    title: "invokeAll — Bulk Task Execution",
    category: "ExecutorService",
    difficulty: "Medium",
    description: `## invokeAll — Bulk Task Execution

**Task:** Use \`invokeAll()\` to execute a list of **Callable** tasks simultaneously. Each task generates a greeting for a different user. Collect and print all results.

**Expected Output:**
\`\`\`
Hello, Alice!
Hello, Bob!
Hello, Charlie!
Hello, Diana!
\`\`\``,
    starterCode: `import java.util.*;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie", "Diana");
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(4);
        
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie", "Diana");
        
        List<Callable<String>> tasks = new ArrayList<>();
        for (String name : names) {
            tasks.add(() -> "Hello, " + name + "!");
        }
        
        List<Future<String>> results = executor.invokeAll(tasks);
        
        for (Future<String> f : results) {
            System.out.println(f.get());
        }
        
        executor.shutdown();
    }
}`,
    hints: [
      "invokeAll() blocks until ALL submitted tasks have completed",
      "It returns a List<Future<T>> in the same order as the submitted callables",
      "Unlike submit(), invokeAll() guarantees all futures are done when it returns",
      "Each task is a lambda that captures the loop variable — use a final local variable",
    ],
    tags: ["invokeAll", "Callable", "bulk execution"],
    timeEstimate: "10 min",
  },
  {
    id: "es-003",
    title: "ScheduledExecutorService",
    category: "ExecutorService",
    difficulty: "Hard",
    description: `## ScheduledExecutorService — Periodic Tasks

**Task:** Use \`ScheduledExecutorService\` to:
1. Schedule an initial task to run after a **1-second delay** printing \`"Initial task executed"\`
2. Schedule a **repeating task** that runs every **500ms** printing \`"Heartbeat: {count}"\` (3 times, then cancel)

**Expected Output (approximately):**
\`\`\`
Heartbeat: 1
Heartbeat: 2
Heartbeat: 3
Initial task executed
\`\`\``,
    starterCode: `import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Your code here
    }
}`,
    solutionCode: `import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);
        AtomicInteger count = new AtomicInteger(0);
        
        scheduler.schedule(
            () -> System.out.println("Initial task executed"),
            1, TimeUnit.SECONDS
        );
        
        ScheduledFuture<?> heartbeat = scheduler.scheduleAtFixedRate(
            () -> {
                int c = count.incrementAndGet();
                System.out.println("Heartbeat: " + c);
                if (c >= 3) {
                    heartbeat.cancel(false);
                }
            },
            0, 500, TimeUnit.MILLISECONDS
        );
        
        Thread.sleep(2000);
        scheduler.shutdown();
    }
}`,
    hints: [
      "scheduler.schedule(task, delay, unit) runs a task once after a delay",
      "scheduler.scheduleAtFixedRate(task, init, period, unit) repeats the task",
      "Call heartbeat.cancel(false) to stop the scheduled task (false = don't interrupt if running)",
      "AtomicInteger is thread-safe for incrementing across threads",
    ],
    tags: ["ScheduledExecutorService", "scheduleAtFixedRate", "AtomicInteger"],
    timeEstimate: "15 min",
  },

  // ===== NOSQL PATTERNS (Java MongoDB Driver) =====
  {
    id: "nosql-001",
    title: "Query Documents with Filters",
    category: "NoSQL",
    difficulty: "Easy",
    description: `## Query Documents with Filters (MongoDB Java Driver)

Using the MongoDB Java Driver, query a \`users\` collection to find all users where \`age > 25\`. Print each matching user's **name** and **age**.

The data is pre-loaded into an in-memory list simulating a MongoDB collection.

**Expected Output:**
\`\`\`
Alice: 30
Charlie: 35
Diana: 28
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> users = List.of(
            Map.of("name", "Alice", "age", 30, "city", "NYC"),
            Map.of("name", "Bob", "age", 22, "city", "LA"),
            Map.of("name", "Charlie", "age", 35, "city", "Chicago"),
            Map.of("name", "Diana", "age", 28, "city", "NYC"),
            Map.of("name", "Eve", "age", 19, "city", "Boston")
        );

        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> users = List.of(
            Map.of("name", "Alice", "age", 30, "city", "NYC"),
            Map.of("name", "Bob", "age", 22, "city", "LA"),
            Map.of("name", "Charlie", "age", 35, "city", "Chicago"),
            Map.of("name", "Diana", "age", 28, "city", "NYC"),
            Map.of("name", "Eve", "age", 19, "city", "Boston")
        );

        users.stream()
            .filter(u -> (int) u.get("age") > 25)
            .forEach(u -> System.out.println(u.get("name") + ": " + u.get("age")));
    }
}`,
    hints: [
      "Use .stream().filter() to simulate a MongoDB find with a filter condition",
      "Cast u.get(\"age\") to int for numeric comparison",
      "Use .forEach() to print each matching document",
    ],
    tags: ["filter", "Map", "stream", "MongoDB query pattern"],
    timeEstimate: "8 min",
  },
  {
    id: "nosql-002",
    title: "Aggregation with groupingBy",
    category: "NoSQL",
    difficulty: "Medium",
    description: `## Aggregation Pipeline in Java

Simulate a MongoDB aggregation pipeline using Java Streams. Given a list of \`orders\`, do the following:
1. **Match** only orders with \`status = "completed"\`
2. **Group** by \`category\`, summing the \`total\` field
3. **Sort** by total revenue descending

Print each category and its revenue.

**Expected Output:**
\`\`\`
electronics: 2400
clothing: 850
books: 120
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> orders = List.of(
            Map.of("category", "electronics", "total", 1200, "status", "completed"),
            Map.of("category", "clothing", "total", 350, "status", "completed"),
            Map.of("category", "electronics", "total", 800, "status", "pending"),
            Map.of("category", "books", "total", 45, "status", "completed"),
            Map.of("category", "clothing", "total", 500, "status", "completed"),
            Map.of("category", "electronics", "total", 1200, "status", "completed"),
            Map.of("category", "books", "total", 75, "status", "completed"),
            Map.of("category", "clothing", "total", 200, "status", "cancelled")
        );

        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> orders = List.of(
            Map.of("category", "electronics", "total", 1200, "status", "completed"),
            Map.of("category", "clothing", "total", 350, "status", "completed"),
            Map.of("category", "electronics", "total", 800, "status", "pending"),
            Map.of("category", "books", "total", 45, "status", "completed"),
            Map.of("category", "clothing", "total", 500, "status", "completed"),
            Map.of("category", "electronics", "total", 1200, "status", "completed"),
            Map.of("category", "books", "total", 75, "status", "completed"),
            Map.of("category", "clothing", "total", 200, "status", "cancelled")
        );

        orders.stream()
            .filter(o -> o.get("status").equals("completed"))
            .collect(Collectors.groupingBy(
                o -> (String) o.get("category"),
                Collectors.summingInt(o -> (int) o.get("total"))
            ))
            .entrySet().stream()
            .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
            .forEach(e -> System.out.println(e.getKey() + ": " + e.getValue()));
    }
}`,
    hints: [
      "Use .filter() to simulate MongoDB $match stage",
      "Collectors.groupingBy() with Collectors.summingInt() simulates $group with $sum",
      "Sort the entrySet stream by value descending to simulate $sort",
      "Map.Entry.comparingByValue().reversed() sorts descending",
    ],
    tags: ["groupingBy", "summingInt", "filter", "aggregation pattern"],
    timeEstimate: "12 min",
  },
  {
    id: "nosql-003",
    title: "Document Update Pattern",
    category: "NoSQL",
    difficulty: "Medium",
    description: `## Document Update Pattern in Java

Simulate MongoDB's \`updateOne\` with \`$set\` and \`$push\` operators in Java.

Given a list of product documents (as HashMaps), find the product named \`"Laptop"\` and:
1. **Set** its \`stock\` to \`50\`
2. **Push** \`"refurbished"\` to its \`tags\` list

Print the updated product.

**Expected Output:**
\`\`\`
{name=Laptop, price=999, stock=50, tags=[electronics, portable, refurbished]}
\`\`\``,
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> products = new ArrayList<>(List.of(
            new HashMap<>(Map.of("name", "Laptop", "price", 999, "stock", 15,
                "tags", new ArrayList<>(List.of("electronics", "portable")))),
            new HashMap<>(Map.of("name", "Phone", "price", 699, "stock", 30,
                "tags", new ArrayList<>(List.of("electronics", "mobile"))))
        ));

        // Your code here
    }
}`,
    solutionCode: `import java.util.*;

@SuppressWarnings("unchecked")
public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> products = new ArrayList<>(List.of(
            new HashMap<>(Map.of("name", "Laptop", "price", 999, "stock", 15,
                "tags", new ArrayList<>(List.of("electronics", "portable")))),
            new HashMap<>(Map.of("name", "Phone", "price", 699, "stock", 30,
                "tags", new ArrayList<>(List.of("electronics", "mobile"))))
        ));

        products.stream()
            .filter(p -> p.get("name").equals("Laptop"))
            .findFirst()
            .ifPresent(laptop -> {
                laptop.put("stock", 50);
                ((List<String>) laptop.get("tags")).add("refurbished");
                System.out.println(laptop);
            });
    }
}`,
    hints: [
      "Use stream().filter().findFirst() to simulate MongoDB's findOne/updateOne filter",
      "Use .put() on the HashMap to simulate MongoDB's $set operator",
      "Cast the tags field to List<String> and use .add() to simulate $push",
      "ifPresent() safely handles the case where no matching document is found",
    ],
    tags: ["HashMap", "findFirst", "put", "$set/$push pattern"],
    timeEstimate: "10 min",
  },
  {
    id: "nosql-004",
    title: "Nested Array Queries",
    category: "NoSQL",
    difficulty: "Hard",
    description: `## Nested Array Queries (elemMatch Pattern)

Simulate MongoDB's \`$elemMatch\` in Java. Given a list of course documents where each course has a \`students\` list of maps, find all courses that have **at least one student** with \`score > 90\` AND \`enrolled = true\`.

Print the course name and level for each match.

**Expected Output:**
\`\`\`
Algorithms (advanced)
Databases (intermediate)
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> courses = List.of(
            Map.of("course", "Algorithms", "level", "advanced", "students", List.of(
                Map.of("name", "Alice", "score", 95, "enrolled", true),
                Map.of("name", "Bob", "score", 72, "enrolled", true)
            )),
            Map.of("course", "Web Dev", "level", "beginner", "students", List.of(
                Map.of("name", "Charlie", "score", 88, "enrolled", true),
                Map.of("name", "Diana", "score", 91, "enrolled", false)
            )),
            Map.of("course", "Databases", "level", "intermediate", "students", List.of(
                Map.of("name", "Eve", "score", 97, "enrolled", true),
                Map.of("name", "Frank", "score", 65, "enrolled", true)
            ))
        );

        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

@SuppressWarnings("unchecked")
public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> courses = List.of(
            Map.of("course", "Algorithms", "level", "advanced", "students", List.of(
                Map.of("name", "Alice", "score", 95, "enrolled", true),
                Map.of("name", "Bob", "score", 72, "enrolled", true)
            )),
            Map.of("course", "Web Dev", "level", "beginner", "students", List.of(
                Map.of("name", "Charlie", "score", 88, "enrolled", true),
                Map.of("name", "Diana", "score", 91, "enrolled", false)
            )),
            Map.of("course", "Databases", "level", "intermediate", "students", List.of(
                Map.of("name", "Eve", "score", 97, "enrolled", true),
                Map.of("name", "Frank", "score", 65, "enrolled", true)
            ))
        );

        courses.stream()
            .filter(c -> ((List<Map<String, Object>>) c.get("students")).stream()
                .anyMatch(s -> (int) s.get("score") > 90 && (boolean) s.get("enrolled")))
            .forEach(c -> System.out.println(c.get("course") + " (" + c.get("level") + ")"));
    }
}`,
    hints: [
      "Use .anyMatch() on the students list to simulate $elemMatch — it checks if ANY element satisfies ALL conditions",
      "Cast c.get(\"students\") to List<Map<String, Object>> to access nested documents",
      "Combine multiple conditions with && inside anyMatch, just like $elemMatch requires all conditions on the same element",
      "Without anyMatch, separate filter conditions could match across different students (same pitfall as not using $elemMatch in MongoDB)",
    ],
    tags: ["anyMatch", "nested documents", "$elemMatch pattern", "List<Map>"],
    timeEstimate: "15 min",
  },
  {
    id: "nosql-005",
    title: "$lookup — Join Pattern",
    category: "NoSQL",
    difficulty: "Hard",
    description: `## $lookup Join Pattern in Java

Simulate MongoDB's \`$lookup\` aggregation stage in Java. Given two collections — \`orders\` and \`customers\` — join them on \`customerId\` to enrich each order with the customer's **name** and **email**.

**Expected Output:**
\`\`\`
ORD-001 | amount=250 | Alice (alice@example.com)
ORD-002 | amount=89 | Bob (bob@example.com)
ORD-003 | amount=420 | Alice (alice@example.com)
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> orders = List.of(
            Map.of("orderId", "ORD-001", "customerId", 1, "amount", 250),
            Map.of("orderId", "ORD-002", "customerId", 2, "amount", 89),
            Map.of("orderId", "ORD-003", "customerId", 1, "amount", 420)
        );

        List<Map<String, Object>> customers = List.of(
            Map.of("_id", 1, "name", "Alice", "email", "alice@example.com"),
            Map.of("_id", 2, "name", "Bob", "email", "bob@example.com"),
            Map.of("_id", 3, "name", "Charlie", "email", "charlie@example.com")
        );

        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Map<String, Object>> orders = List.of(
            Map.of("orderId", "ORD-001", "customerId", 1, "amount", 250),
            Map.of("orderId", "ORD-002", "customerId", 2, "amount", 89),
            Map.of("orderId", "ORD-003", "customerId", 1, "amount", 420)
        );

        List<Map<String, Object>> customers = List.of(
            Map.of("_id", 1, "name", "Alice", "email", "alice@example.com"),
            Map.of("_id", 2, "name", "Bob", "email", "bob@example.com"),
            Map.of("_id", 3, "name", "Charlie", "email", "charlie@example.com")
        );

        Map<Integer, Map<String, Object>> customerMap = customers.stream()
            .collect(Collectors.toMap(c -> (int) c.get("_id"), c -> c));

        orders.forEach(order -> {
            Map<String, Object> customer = customerMap.get(order.get("customerId"));
            System.out.println(order.get("orderId") + " | amount=" + order.get("amount")
                + " | " + customer.get("name") + " (" + customer.get("email") + ")");
        });
    }
}`,
    hints: [
      "Build a lookup Map from the customers collection using Collectors.toMap() — this simulates creating an index for $lookup",
      "Use the customer's _id as the map key and the full document as the value",
      "For each order, look up the customer by customerId from the map",
      "This pattern mirrors MongoDB $lookup: match localField (customerId) to foreignField (_id)",
    ],
    tags: ["$lookup pattern", "Collectors.toMap", "join", "index"],
    timeEstimate: "18 min",
  },
];

export const getChallengeById = (id: string): Challenge | undefined =>
  challenges.find((c) => c.id === id);

export const getChallengesByCategory = (category: string): Challenge[] =>
  challenges.filter((c) => c.category === category);

export const getRandomChallenge = (category?: string, excludeId?: string): Challenge => {
  const pool = category
    ? challenges.filter((c) => c.category === category && c.id !== excludeId)
    : challenges.filter((c) => c.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
};
