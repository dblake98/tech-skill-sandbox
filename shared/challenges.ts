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
SELECT 
FROM employees
WHERE 
ORDER BY ;`,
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
    starterCode: `-- Use an INNER JOIN to combine the tables
SELECT 
FROM employees e
JOIN departments d ON 
;`,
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
    starterCode: `-- Aggregate salary data by department
SELECT 
  department,
  COUNT(*) AS employee_count,
  
FROM employees
GROUP BY 
HAVING 
ORDER BY ;`,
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
    starterCode: `-- Window functions use OVER() to define the partition
SELECT 
  name,
  department,
  salary,
  RANK() OVER (
    
  ) AS dept_rank
FROM employees
ORDER BY department, dept_rank;`,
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
    starterCode: `-- Use WITH to define a CTE, then query from it
WITH ranked AS (
  SELECT 
    salary,
    DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT 
FROM ranked
WHERE ;`,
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
        
        List<Integer> result = numbers.stream()
            // filter even numbers
            // square each number
            // collect to list
            ;
        
        System.out.println(result);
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
        
        // Group by first letter using groupingBy
        Map<Character, List<String>> grouped = words.stream()
            // use groupingBy here
            ;
        
        // Print sorted by key
        new TreeMap<>(grouped).forEach((k, v) -> 
            System.out.println(k + "=" + v));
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
        
        List<String> words = sentences.stream()
            // flatMap to split sentences into words
            // convert to lowercase
            // deduplicate
            // sort
            // collect
            ;
        
        System.out.println(words);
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
        
        // Find top 2 largest numbers using streams
        List<Integer> top2 = numbers.stream()
            // sort descending
            // take first 2
            // collect
            ;
        
        long product = (long) top2.get(0) * top2.get(1);
        System.out.println("Max product of two largest: " + product);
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
        
        // Filter passing scores and calculate average
        OptionalDouble avg = scores.stream()
            // filter scores above 70
            // convert to IntStream for stats
            // get average
            ;
        
        avg.ifPresent(a -> System.out.printf("Average passing score: %.2f%n", a));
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
        CompletableFuture<String> future = CompletableFuture
            // supply async computation of factorial(10)
            // then transform the result to a formatted string
            ;
        
        System.out.println(future.get());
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
        CompletableFuture<String> profile = fetchUserId("alice")
            // compose with fetchUserProfile
            // prefix result with "Profile: "
            ;
        
        System.out.println(profile.get());
    }
    
    static CompletableFuture<Integer> fetchUserId(String username) {
        return CompletableFuture.supplyAsync(() -> {
            // simulate network delay
            return username.equals("alice") ? 42 : 0;
        });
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
        CompletableFuture<Double> price1 = fetchPrice("laptop-stand");
        CompletableFuture<Double> price2 = fetchPrice("keyboard");
        CompletableFuture<Double> price3 = fetchPrice("mouse-pad");
        
        // Wait for all to complete
        // Then compute total
        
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
        CompletableFuture<String> future = riskyFetch()
            // handle exception, return "FALLBACK_DATA"
            ;
        
        System.out.println("Result: " + future.get());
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
        ExecutorService executor = // create fixed thread pool with 3 threads
        
        List<Future<Integer>> futures = new ArrayList<>();
        
        for (int i = 1; i <= 5; i++) {
            final int num = i;
            // submit a Callable that returns num * num
        }
        
        List<Integer> results = new ArrayList<>();
        for (Future<Integer> f : futures) {
            results.add(f.get());
        }
        
        System.out.println("Results: " + results);
        executor.shutdown();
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
        ExecutorService executor = Executors.newFixedThreadPool(4);
        
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie", "Diana");
        
        List<Callable<String>> tasks = new ArrayList<>();
        for (String name : names) {
            // create a Callable that returns "Hello, {name}!"
        }
        
        // invoke all tasks at once
        List<Future<String>> results = // executor.invokeAll(tasks)
        
        for (Future<String> f : results) {
            System.out.println(f.get());
        }
        
        executor.shutdown();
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
        ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);
        AtomicInteger count = new AtomicInteger(0);
        
        // Schedule one-time task with 1 second delay
        
        // Schedule repeating task every 500ms — cancel after 3 executions
        ScheduledFuture<?> heartbeat = scheduler.scheduleAtFixedRate(
            () -> {
                int c = count.incrementAndGet();
                System.out.println("Heartbeat: " + c);
                if (c >= 3) {
                    // cancel this task
                }
            },
            0, 500, TimeUnit.MILLISECONDS
        );
        
        Thread.sleep(2000);
        scheduler.shutdown();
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

  // ===== NOSQL PATTERNS =====
  {
    id: "nosql-001",
    title: "Insert and Query Documents",
    category: "NoSQL",
    difficulty: "Easy",
    description: `## Insert and Query Documents

You have a MongoDB-like \`users\` collection. Use the simulated API to:
1. Find all users where \`age > 25\`
2. Return only \`name\` and \`age\` fields

**Available collection:** \`db.users\`

**Expected Output:**
\`\`\`json
[
  { "name": "Alice", "age": 30 },
  { "name": "Charlie", "age": 35 },
  { "name": "Diana", "age": 28 }
]
\`\`\``,
    starterCode: `// Query users with age > 25, return only name and age
const result = db.users.find(
  // filter condition
  // projection (which fields to include)
);

return result;`,
    solutionCode: `const result = db.users.find(
  { age: { $gt: 25 } },
  { name: 1, age: 1, _id: 0 }
);

return result;`,
    hints: [
      "Use { field: { $gt: value } } for greater-than comparisons",
      "The second argument to find() is a projection — 1 to include, 0 to exclude",
      "Set _id: 0 to exclude the auto-generated _id from results",
      "MongoDB operators always start with $: $gt, $lt, $eq, $in, $gte, etc.",
    ],
    noSqlSetup: JSON.stringify({
      users: [
        { _id: 1, name: "Alice", age: 30, city: "NYC", role: "engineer" },
        { _id: 2, name: "Bob", age: 22, city: "LA", role: "designer" },
        { _id: 3, name: "Charlie", age: 35, city: "Chicago", role: "manager" },
        { _id: 4, name: "Diana", age: 28, city: "NYC", role: "engineer" },
        { _id: 5, name: "Eve", age: 19, city: "Boston", role: "intern" },
      ],
    }),
    tags: ["find", "query operators", "$gt", "projection"],
    timeEstimate: "8 min",
  },
  {
    id: "nosql-002",
    title: "Aggregation Pipeline",
    category: "NoSQL",
    difficulty: "Medium",
    description: `## Aggregation Pipeline

Using the \`orders\` collection, write an aggregation pipeline to:
1. **Match** orders with \`status = "completed"\`
2. **Group** by \`category\`, summing the \`total\` field
3. **Sort** by total revenue descending

**Expected Output:**
\`\`\`json
[
  { "_id": "electronics", "revenue": 2400 },
  { "_id": "clothing", "revenue": 850 },
  { "_id": "books", "revenue": 120 }
]
\`\`\``,
    starterCode: `// Write the aggregation pipeline
const result = db.orders.aggregate([
  // Stage 1: $match completed orders
  
  // Stage 2: $group by category, sum totals
  
  // Stage 3: $sort by revenue desc
  
]);

return result;`,
    solutionCode: `const result = db.orders.aggregate([
  { $match: { status: "completed" } },
  {
    $group: {
      _id: "$category",
      revenue: { $sum: "$total" }
    }
  },
  { $sort: { revenue: -1 } }
]);

return result;`,
    hints: [
      "Aggregation pipeline is an array of stages — each stage transforms the documents",
      "$match filters documents (like find's first argument)",
      "$group requires _id to define the grouping key — use \"$fieldName\" to reference fields",
      "$sum: \"$fieldName\" sums the numeric values of that field across all docs in the group",
      "$sort: { field: -1 } sorts descending, { field: 1 } ascending",
    ],
    noSqlSetup: JSON.stringify({
      orders: [
        { _id: 1, category: "electronics", total: 1200, status: "completed" },
        { _id: 2, category: "clothing", total: 350, status: "completed" },
        { _id: 3, category: "electronics", total: 800, status: "pending" },
        { _id: 4, category: "books", total: 45, status: "completed" },
        { _id: 5, category: "clothing", total: 500, status: "completed" },
        { _id: 6, category: "electronics", total: 1200, status: "completed" },
        { _id: 7, category: "books", total: 75, status: "completed" },
        { _id: 8, category: "clothing", total: 200, status: "cancelled" },
      ],
    }),
    tags: ["aggregate", "$match", "$group", "$sort", "$sum"],
    timeEstimate: "12 min",
  },
  {
    id: "nosql-003",
    title: "Update Documents with Operators",
    category: "NoSQL",
    difficulty: "Medium",
    description: `## Update Documents with $set and $push

Using the \`products\` collection:
1. **Update** the product named \`"Laptop"\` — set its \`stock\` to \`50\` and add \`"refurbished"\` to its \`tags\` array
2. Return the updated document

**Expected Output:**
\`\`\`json
{
  "name": "Laptop",
  "price": 999,
  "stock": 50,
  "tags": ["electronics", "portable", "refurbished"]
}
\`\`\``,
    starterCode: `// Update Laptop: set stock=50, push "refurbished" to tags
db.products.updateOne(
  // filter: find product named "Laptop"
  // update: use $set for stock, $push for tags
);

// Return the updated product (excluding _id)
const updated = db.products.findOne(
  { name: "Laptop" },
  { _id: 0 }
);

return updated;`,
    solutionCode: `db.products.updateOne(
  { name: "Laptop" },
  {
    $set: { stock: 50 },
    $push: { tags: "refurbished" }
  }
);

const updated = db.products.findOne(
  { name: "Laptop" },
  { _id: 0 }
);

return updated;`,
    hints: [
      "$set updates specific fields without replacing the entire document",
      "$push appends a value to an existing array field",
      "You can combine multiple update operators in a single updateOne() call",
      "updateOne() finds the first matching document and updates it",
    ],
    noSqlSetup: JSON.stringify({
      products: [
        { _id: 1, name: "Laptop", price: 999, stock: 15, tags: ["electronics", "portable"] },
        { _id: 2, name: "Phone", price: 699, stock: 30, tags: ["electronics", "mobile"] },
        { _id: 3, name: "Headphones", price: 149, stock: 50, tags: ["electronics", "audio"] },
      ],
    }),
    tags: ["updateOne", "$set", "$push", "update operators"],
    timeEstimate: "10 min",
  },
  {
    id: "nosql-004",
    title: "Array Queries with $elemMatch",
    category: "NoSQL",
    difficulty: "Hard",
    description: `## Array Queries with $elemMatch

The \`courses\` collection has documents with a \`students\` array containing embedded objects. Find all courses that have **at least one student** who scored **above 90 AND is enrolled** (not dropped).

**Expected Output:**
\`\`\`json
[
  { "course": "Algorithms", "level": "advanced" },
  { "course": "Databases", "level": "intermediate" }
]
\`\`\``,
    starterCode: `// Use $elemMatch to query inside array of embedded docs
const result = db.courses.find(
  {
    students: {
      $elemMatch: {
        // score > 90 AND enrolled = true
      }
    }
  },
  { course: 1, level: 1, _id: 0 }
);

return result;`,
    solutionCode: `const result = db.courses.find(
  {
    students: {
      $elemMatch: {
        score: { $gt: 90 },
        enrolled: true
      }
    }
  },
  { course: 1, level: 1, _id: 0 }
);

return result;`,
    hints: [
      "$elemMatch matches documents where at least one array element satisfies ALL conditions",
      "Without $elemMatch, multiple conditions could match across different array elements (not what you want)",
      "Use $gt: 90 for score greater than 90",
      "Boolean fields can be matched directly: { enrolled: true }",
    ],
    noSqlSetup: JSON.stringify({
      courses: [
        {
          _id: 1,
          course: "Algorithms",
          level: "advanced",
          students: [
            { name: "Alice", score: 95, enrolled: true },
            { name: "Bob", score: 72, enrolled: true },
          ],
        },
        {
          _id: 2,
          course: "Web Dev",
          level: "beginner",
          students: [
            { name: "Charlie", score: 88, enrolled: true },
            { name: "Diana", score: 91, enrolled: false },
          ],
        },
        {
          _id: 3,
          course: "Databases",
          level: "intermediate",
          students: [
            { name: "Eve", score: 97, enrolled: true },
            { name: "Frank", score: 65, enrolled: true },
          ],
        },
      ],
    }),
    tags: ["$elemMatch", "array query", "embedded documents"],
    timeEstimate: "15 min",
  },
  {
    id: "nosql-005",
    title: "$lookup — Join Collections",
    category: "NoSQL",
    difficulty: "Hard",
    description: `## $lookup — Join Two Collections

Use the aggregation pipeline's \`$lookup\` stage to join \`orders\` with \`customers\` (by \`customerId\`). Return each order with the customer's **name** and **email**.

**Expected Output:**
\`\`\`json
[
  { "orderId": "ORD-001", "amount": 250, "customerName": "Alice", "email": "alice@example.com" },
  { "orderId": "ORD-002", "amount": 89, "customerName": "Bob", "email": "bob@example.com" },
  { "orderId": "ORD-003", "amount": 420, "customerName": "Alice", "email": "alice@example.com" }
]
\`\`\``,
    starterCode: `const result = db.orders.aggregate([
  {
    $lookup: {
      from: // collection to join
      localField: // field in orders
      foreignField: // field in customers
      as: // output array name
    }
  },
  {
    $project: {
      _id: 0,
      orderId: 1,
      amount: 1,
      customerName: // from the joined data
      email: // from the joined data
    }
  }
]);

return result;`,
    solutionCode: `const result = db.orders.aggregate([
  {
    $lookup: {
      from: "customers",
      localField: "customerId",
      foreignField: "_id",
      as: "customerInfo"
    }
  },
  {
    $project: {
      _id: 0,
      orderId: 1,
      amount: 1,
      customerName: { $arrayElemAt: ["$customerInfo.name", 0] },
      email: { $arrayElemAt: ["$customerInfo.email", 0] }
    }
  }
]);

return result;`,
    hints: [
      "$lookup joins documents from another collection into an array field",
      "localField matches orders.customerId; foreignField matches customers._id",
      "The as field stores the joined documents as an array in each document",
      "$arrayElemAt: [\"$array\", 0] gets the first element from the joined array",
    ],
    noSqlSetup: JSON.stringify({
      orders: [
        { _id: 1, orderId: "ORD-001", customerId: 1, amount: 250 },
        { _id: 2, orderId: "ORD-002", customerId: 2, amount: 89 },
        { _id: 3, orderId: "ORD-003", customerId: 1, amount: 420 },
      ],
      customers: [
        { _id: 1, name: "Alice", email: "alice@example.com" },
        { _id: 2, name: "Bob", email: "bob@example.com" },
        { _id: 3, name: "Charlie", email: "charlie@example.com" },
      ],
    }),
    tags: ["$lookup", "join", "$project", "$arrayElemAt"],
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
