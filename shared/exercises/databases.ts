import type { Exercise } from "../schema";

export const databaseExercises: Exercise[] = [
  {
    id: "databases.sql-ddl.create-tables",
    title: "Create Tables with Constraints",
    area: "Databases",
    skill: "SQL — DDL",
    difficulty: "Easy",
    description: `## Create Tables with Constraints

**Task:** Write SQL to create an \`employees\` table with the following columns and constraints:
- \`id\` — INTEGER, PRIMARY KEY
- \`email\` — TEXT, NOT NULL, UNIQUE
- \`name\` — TEXT, NOT NULL
- \`department\` — TEXT
- \`salary\` — REAL

Then insert **3 sample rows** into the table. Finally, \`SELECT * FROM employees\` to verify your data.

**Expected:** The query should return 3 rows with columns: \`id\`, \`email\`, \`name\`, \`department\`, \`salary\`.`,
    starterCode: `-- Create the employees table and insert sample data
`,
    solutionCode: `CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  department TEXT,
  salary REAL
);

INSERT INTO employees VALUES (1, 'alice@example.com', 'Alice Chen', 'Engineering', 125000);
INSERT INTO employees VALUES (2, 'bob@example.com', 'Bob Martinez', 'Marketing', 85000);
INSERT INTO employees VALUES (3, 'carol@example.com', 'Carol White', 'Engineering', 140000);

SELECT * FROM employees;`,
    hints: [
      "Use CREATE TABLE table_name (column definitions) to define the schema",
      "PRIMARY KEY uniquely identifies each row — only one per table",
      "NOT NULL prevents inserting rows with missing values for that column",
      "UNIQUE ensures no two rows have the same value in that column",
    ],
    concepts: ["CREATE TABLE", "PRIMARY KEY", "NOT NULL", "UNIQUE"],
    timeEstimate: "8 min",
    testSetupSql: "",
    executionType: "sql",
  },
  {
    id: "databases.sql-ddl.alter-table",
    title: "Alter Table",
    area: "Databases",
    skill: "SQL — DDL",
    difficulty: "Medium",
    description: `## Alter Table — Add and Populate a Column

You have an existing \`products\` table:
\`\`\`sql
products(id INTEGER, name TEXT, price REAL)
\`\`\`

**Task:**
1. Use \`ALTER TABLE\` to add a \`category\` column (TEXT with default value \`'general'\`)
2. \`UPDATE\` the products to set meaningful categories:
   - Laptop → 'electronics'
   - Desk Chair → 'furniture'
   - Notebook → 'stationery'
3. \`SELECT * FROM products\` to verify

**Expected:** 3 rows, each with a non-null \`category\` value.`,
    starterCode: `-- Alter the products table
`,
    solutionCode: `ALTER TABLE products ADD COLUMN category TEXT DEFAULT 'general';

UPDATE products SET category = 'electronics' WHERE name = 'Laptop';
UPDATE products SET category = 'furniture' WHERE name = 'Desk Chair';
UPDATE products SET category = 'stationery' WHERE name = 'Notebook';

SELECT * FROM products;`,
    hints: [
      "ALTER TABLE table_name ADD COLUMN column_name TYPE DEFAULT value;",
      "The DEFAULT clause sets a value for existing rows when the column is added",
      "Use UPDATE with WHERE to set different values for specific rows",
      "SELECT * shows all columns including the newly added one",
    ],
    concepts: ["ALTER TABLE", "ADD COLUMN", "DROP COLUMN"],
    timeEstimate: "10 min",
    testSetupSql: `
      CREATE TABLE products (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        price REAL NOT NULL
      );
      INSERT INTO products VALUES (1, 'Laptop', 999.99);
      INSERT INTO products VALUES (2, 'Desk Chair', 249.99);
      INSERT INTO products VALUES (3, 'Notebook', 4.99);
    `,
    executionType: "sql",
  },
  {
    id: "databases.sql-ddl.foreign-keys",
    title: "Foreign Keys",
    area: "Databases",
    skill: "SQL — DDL",
    difficulty: "Medium",
    description: `## Foreign Keys with ON DELETE CASCADE

**Task:**
1. Create a \`departments\` table with:
   - \`id\` INTEGER PRIMARY KEY
   - \`name\` TEXT NOT NULL

2. Create an \`employees\` table with:
   - \`id\` INTEGER PRIMARY KEY
   - \`name\` TEXT NOT NULL
   - \`dept_id\` INTEGER — a FOREIGN KEY referencing \`departments(id)\` with \`ON DELETE CASCADE\`

3. Insert 2 departments: (1, 'Engineering') and (2, 'Marketing')
4. Insert 3 employees: two in Engineering (dept_id=1), one in Marketing (dept_id=2)
5. DELETE the Engineering department (id=1)
6. SELECT all employees to show the cascade effect

**Expected:** Only the Marketing employee should remain after the cascade delete.`,
    starterCode: `-- Create tables with foreign key relationship
`,
    solutionCode: `CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  dept_id INTEGER,
  FOREIGN KEY (dept_id) REFERENCES departments(id) ON DELETE CASCADE
);

INSERT INTO departments VALUES (1, 'Engineering');
INSERT INTO departments VALUES (2, 'Marketing');

INSERT INTO employees VALUES (1, 'Alice Chen', 1);
INSERT INTO employees VALUES (2, 'Bob Martinez', 1);
INSERT INTO employees VALUES (3, 'Carol White', 2);

DELETE FROM departments WHERE id = 1;

SELECT * FROM employees;`,
    hints: [
      "FOREIGN KEY (column) REFERENCES other_table(column) creates the relationship",
      "ON DELETE CASCADE means deleting a parent row automatically deletes matching child rows",
      "You must create the referenced (parent) table before the referencing (child) table",
      "Insert into the parent table before inserting into the child table",
    ],
    concepts: ["FOREIGN KEY", "REFERENCES", "ON DELETE CASCADE"],
    timeEstimate: "10 min",
    testSetupSql: "",
    executionType: "sql",
  },
  {
    id: "databases.sql-dml.basic-select",
    title: "Basic Select & Filter",
    area: "Databases",
    skill: "SQL — DML",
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
    concepts: ["SELECT", "WHERE", "ORDER BY"],
    timeEstimate: "5 min",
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
    executionType: "sql",
  },
  {
    id: "databases.sql-dml.join-tables",
    title: "JOIN Tables",
    area: "Databases",
    skill: "SQL — DML",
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
    concepts: ["INNER JOIN", "ON", "aliases", "AS"],
    timeEstimate: "8 min",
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
    executionType: "sql",
  },
  {
    id: "databases.sql-dml.aggregation",
    title: "Aggregation & Grouping",
    area: "Databases",
    skill: "SQL — DML",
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
    concepts: ["GROUP BY", "HAVING", "COUNT", "AVG", "MAX"],
    timeEstimate: "10 min",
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
    executionType: "sql",
  },
  {
    id: "databases.sql-dml.window-functions",
    title: "Window Functions",
    area: "Databases",
    skill: "SQL — DML",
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
    concepts: ["RANK()", "OVER", "PARTITION BY"],
    timeEstimate: "15 min",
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
    executionType: "sql",
  },
  {
    id: "databases.sql-dml.cte",
    title: "Common Table Expressions",
    area: "Databases",
    skill: "SQL — DML",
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
    concepts: ["WITH", "CTE", "DENSE_RANK()", "DISTINCT"],
    timeEstimate: "15 min",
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
    executionType: "sql",
  },
  {
    id: "databases.sql-dml.subqueries",
    title: "Subqueries",
    area: "Databases",
    skill: "SQL — DML",
    difficulty: "Medium",
    description: `## Correlated Subqueries

You have two tables:
\`\`\`sql
employees(id, name, department, salary)
departments(id, name, budget)
\`\`\`

**Task:** Find all employees whose salary is **above the average salary** of their department. Use a **correlated subquery**.

Return \`name\`, \`department\`, and \`salary\`, ordered by salary descending.

**Expected Output Columns:** \`name\`, \`department\`, \`salary\``,
    starterCode: `-- Write your SQL query here
`,
    solutionCode: `SELECT name, department, salary
FROM employees e
WHERE salary > (
  SELECT AVG(salary)
  FROM employees e2
  WHERE e2.department = e.department
)
ORDER BY salary DESC;`,
    hints: [
      "A correlated subquery references columns from the outer query — here e.department",
      "The subquery computes AVG(salary) for each employee's own department",
      "Use table aliases (e, e2) to distinguish the outer and inner references",
      "The subquery runs once for each row in the outer query",
    ],
    concepts: ["subquery", "IN", "EXISTS", "correlated"],
    timeEstimate: "12 min",
    testSetupSql: `
      CREATE TABLE departments (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        budget REAL NOT NULL
      );
      CREATE TABLE employees (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        department TEXT NOT NULL,
        salary REAL NOT NULL
      );
      INSERT INTO departments VALUES
        (1, 'Engineering', 500000),
        (2, 'Marketing', 200000),
        (3, 'Finance', 300000);
      INSERT INTO employees VALUES
        (1, 'Alice Chen', 'Engineering', 150000),
        (2, 'Bob Martinez', 'Engineering', 120000),
        (3, 'Carol White', 'Engineering', 90000),
        (4, 'David Kim', 'Marketing', 95000),
        (5, 'Emma Davis', 'Marketing', 70000),
        (6, 'Frank Wilson', 'Finance', 130000),
        (7, 'Grace Lee', 'Finance', 100000),
        (8, 'Henry Brown', 'Finance', 85000);
    `,
    executionType: "sql",
  },
  {
    id: "databases.sql-dml.case-expressions",
    title: "CASE Expressions",
    area: "Databases",
    skill: "SQL — DML",
    difficulty: "Medium",
    description: `## CASE Expressions — Salary Bands

Given the **employees** table:
\`\`\`sql
employees(id, name, salary)
\`\`\`

**Task:** Write a query that categorizes each employee into a \`salary_band\`:
- Salary **< 60000** → \`'Junior'\`
- Salary **60000–100000** → \`'Mid'\`
- Salary **> 100000** → \`'Senior'\`

Return \`name\`, \`salary\`, and \`salary_band\`, sorted by salary descending.

**Expected Output Columns:** \`name\`, \`salary\`, \`salary_band\``,
    starterCode: `-- Write your SQL query here
`,
    solutionCode: `SELECT 
  name,
  salary,
  CASE
    WHEN salary < 60000 THEN 'Junior'
    WHEN salary <= 100000 THEN 'Mid'
    ELSE 'Senior'
  END AS salary_band
FROM employees
ORDER BY salary DESC;`,
    hints: [
      "CASE WHEN condition THEN value ... ELSE default END creates conditional logic",
      "CASE expressions are evaluated top-to-bottom — the first matching WHEN wins",
      "Use AS to alias the CASE expression as salary_band",
      "The ELSE clause handles all remaining cases (salary > 100000)",
    ],
    concepts: ["CASE WHEN", "conditional logic", "computed columns"],
    timeEstimate: "10 min",
    testSetupSql: `
      CREATE TABLE employees (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        salary REAL NOT NULL
      );
      INSERT INTO employees VALUES
        (1, 'Alice Chen', 150000),
        (2, 'Bob Martinez', 85000),
        (3, 'Carol White', 45000),
        (4, 'David Kim', 72000),
        (5, 'Emma Davis', 120000),
        (6, 'Frank Wilson', 55000),
        (7, 'Grace Lee', 98000),
        (8, 'Henry Brown', 60000);
    `,
    executionType: "sql",
  },
  {
    id: "databases.nosql.query-documents",
    title: "Query Documents with Filters",
    area: "Databases",
    skill: "NoSQL Patterns",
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
    concepts: ["filter", "Map", "stream", "MongoDB query pattern"],
    timeEstimate: "8 min",
    executionType: "java",
  },
  {
    id: "databases.nosql.aggregation-pipeline",
    title: "Aggregation with groupingBy",
    area: "Databases",
    skill: "NoSQL Patterns",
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
    concepts: ["groupingBy", "summingInt", "filter", "aggregation pattern"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "databases.nosql.document-updates",
    title: "Document Update Pattern",
    area: "Databases",
    skill: "NoSQL Patterns",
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
    concepts: ["HashMap", "findFirst", "put", "$set/$push pattern"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "databases.nosql.nested-array-queries",
    title: "Nested Array Queries",
    area: "Databases",
    skill: "NoSQL Patterns",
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
    concepts: ["anyMatch", "nested documents", "$elemMatch pattern", "List<Map>"],
    timeEstimate: "15 min",
    executionType: "java",
  },
  {
    id: "databases.nosql.join-pattern",
    title: "$lookup — Join Pattern",
    area: "Databases",
    skill: "NoSQL Patterns",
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
    concepts: ["$lookup pattern", "Collectors.toMap", "join", "index"],
    timeEstimate: "18 min",
    executionType: "java",
  },
];
