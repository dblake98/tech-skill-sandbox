import type { Exercise } from "../schema";

export const coreJavaExercises: Exercise[] = [
  {
    id: "core-java.streams.filter-transform",
    title: "Filter and Transform a List",
    area: "Core Java",
    skill: "Streams",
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
    concepts: ["filter", "map", "collect", "Collectors.toList()"],
    timeEstimate: "8 min",
    executionType: "java",
  },
  {
    id: "core-java.streams.group-by-key",
    title: "Group Words by First Letter",
    area: "Core Java",
    skill: "Streams",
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
    concepts: ["groupingBy", "Collectors", "Map", "TreeMap"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "core-java.streams.flatmap-deduplicate",
    title: "FlatMap — Flatten Nested Lists",
    area: "Core Java",
    skill: "Streams",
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
    concepts: ["flatMap", "distinct", "sorted", "method reference"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "core-java.streams.top-n-sorting",
    title: "Reduce to Find Maximum Product Pair",
    area: "Core Java",
    skill: "Streams",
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
    concepts: ["sorted", "limit", "Comparator.reverseOrder()"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "core-java.streams.statistics",
    title: "Statistics — Average of Top Students",
    area: "Core Java",
    skill: "Streams",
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
    concepts: ["filter", "mapToInt", "average", "OptionalDouble"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "core-java.streams.reduce-accumulate",
    title: "Reduce & Accumulate",
    area: "Core Java",
    skill: "Streams",
    difficulty: "Medium",
    description: `## Reduce & Accumulate

**Task:** Given a list of integers, use \`.reduce()\` to compute the **sum** and the **product** of all elements. Print the results.

**Input:** \`[1, 2, 3, 4, 5]\`

**Expected Output:**
\`\`\`
Sum: 15
Product: 120
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);
        
        int sum = numbers.stream().reduce(0, Integer::sum);
        int product = numbers.stream().reduce(1, (a, b) -> a * b);
        
        System.out.println("Sum: " + sum);
        System.out.println("Product: " + product);
    }
}`,
    hints: [
      "reduce(identity, accumulator) takes an initial value and a combining function",
      "For sum, the identity is 0 and you can use Integer::sum as the accumulator",
      "For product, the identity is 1 and the accumulator multiplies: (a, b) -> a * b",
      "reduce() returns the accumulated result directly when an identity is provided",
    ],
    concepts: ["reduce", "BinaryOperator", "identity"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "core-java.streams.partitioning",
    title: "Partitioning",
    area: "Core Java",
    skill: "Streams",
    difficulty: "Easy",
    description: `## Partitioning

**Task:** Given a list of integers, partition them into **even** and **odd** groups using \`Collectors.partitioningBy()\`. Print the two groups.

**Input:** \`[1, 2, 3, 4, 5, 6, 7, 8]\`

**Expected Output:**
\`\`\`
Even: [2, 4, 6, 8]
Odd: [1, 3, 5, 7]
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8);
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8);
        
        Map<Boolean, List<Integer>> partitioned = numbers.stream()
            .collect(Collectors.partitioningBy(n -> n % 2 == 0));
        
        System.out.println("Even: " + partitioned.get(true));
        System.out.println("Odd: " + partitioned.get(false));
    }
}`,
    hints: [
      "Collectors.partitioningBy() takes a Predicate and splits elements into two groups",
      "The result is a Map<Boolean, List<T>> — true key holds matching elements, false holds the rest",
      "n % 2 == 0 is the predicate to check for even numbers",
      "Access groups with .get(true) for even and .get(false) for odd",
    ],
    concepts: ["partitioningBy", "Predicate", "Boolean keys"],
    timeEstimate: "8 min",
    executionType: "java",
  },
  {
    id: "core-java.concurrency.fixed-thread-pool",
    title: "Fixed Thread Pool with Futures",
    area: "Core Java",
    skill: "Concurrency",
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
    concepts: ["ExecutorService", "Future", "Callable", "newFixedThreadPool"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "core-java.concurrency.invoke-all",
    title: "invokeAll — Bulk Task Execution",
    area: "Core Java",
    skill: "Concurrency",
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
    concepts: ["invokeAll", "Callable", "List<Future>"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "core-java.concurrency.scheduled-tasks",
    title: "ScheduledExecutorService",
    area: "Core Java",
    skill: "Concurrency",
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
    concepts: ["ScheduledExecutorService", "scheduleAtFixedRate", "AtomicInteger"],
    timeEstimate: "15 min",
    executionType: "java",
  },
  {
    id: "core-java.concurrency.supply-async",
    title: "Basic Async Computation",
    area: "Core Java",
    skill: "Concurrency",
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
    concepts: ["supplyAsync", "thenApply", "CompletableFuture.get()"],
    timeEstimate: "8 min",
    executionType: "java",
  },
  {
    id: "core-java.concurrency.compose-async",
    title: "Compose Two Async Calls",
    area: "Core Java",
    skill: "Concurrency",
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
    concepts: ["thenCompose", "thenApply", "chaining"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "core-java.concurrency.parallel-futures",
    title: "allOf — Parallel Async Calls",
    area: "Core Java",
    skill: "Concurrency",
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
    concepts: ["allOf", "join", "parallel execution"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "core-java.concurrency.error-handling",
    title: "Error Handling with exceptionally()",
    area: "Core Java",
    skill: "Concurrency",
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
    concepts: ["exceptionally", "CompletionException", "fallback"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "core-java.concurrency.combine-futures",
    title: "Combine Two Futures",
    area: "Core Java",
    skill: "Concurrency",
    difficulty: "Medium",
    description: `## Combine Two Futures

**Task:** Use \`thenCombine()\` to combine results of two **independent** CompletableFutures. One fetches a user's name, the other fetches their score. Combine them into \`"name: score"\` format and print the result.

**Expected Output:**
\`\`\`
Result: Alice: 95
\`\`\``,
    starterCode: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Your code here
    }
    
    static CompletableFuture<String> fetchName() {
        return CompletableFuture.supplyAsync(() -> "Alice");
    }
    
    static CompletableFuture<Integer> fetchScore() {
        return CompletableFuture.supplyAsync(() -> 95);
    }
}`,
    solutionCode: `import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        CompletableFuture<String> result = fetchName()
            .thenCombine(fetchScore(), (name, score) -> name + ": " + score);
        
        System.out.println("Result: " + result.get());
    }
    
    static CompletableFuture<String> fetchName() {
        return CompletableFuture.supplyAsync(() -> "Alice");
    }
    
    static CompletableFuture<Integer> fetchScore() {
        return CompletableFuture.supplyAsync(() -> 95);
    }
}`,
    hints: [
      "thenCombine() takes another CompletableFuture and a BiFunction to merge both results",
      "Both futures run independently in parallel — neither waits for the other to start",
      "The BiFunction receives both results: (name, score) -> combined",
      "Use .get() on the final combined future to retrieve the result",
    ],
    concepts: ["thenCombine", "BiFunction", "independent futures"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "core-java.collections.hashmap-ops",
    title: "HashMap Operations",
    area: "Core Java",
    skill: "Collections",
    difficulty: "Easy",
    description: `## HashMap Operations

**Task:** Create a \`HashMap\` mapping country names to their capitals. Add 5 entries, check if a key exists, then iterate and print all entries **sorted by key**.

**Expected Output:**
\`\`\`
Contains 'France': true
Brazil -> Brasilia
France -> Paris
Germany -> Berlin
India -> New Delhi
Japan -> Tokyo
\`\`\``,
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, String> capitals = new HashMap<>();
        capitals.put("France", "Paris");
        capitals.put("Japan", "Tokyo");
        capitals.put("Brazil", "Brasilia");
        capitals.put("Germany", "Berlin");
        capitals.put("India", "New Delhi");
        
        System.out.println("Contains 'France': " + capitals.containsKey("France"));
        
        new TreeMap<>(capitals).forEach((country, capital) ->
            System.out.println(country + " -> " + capital));
    }
}`,
    hints: [
      "Use HashMap's put(key, value) to add entries",
      "containsKey(key) returns true if the map contains the specified key",
      "HashMap does not maintain order — wrap in TreeMap for sorted iteration",
      "forEach((k, v) -> ...) iterates over all entries in the map",
    ],
    concepts: ["HashMap", "put", "get", "containsKey", "entrySet"],
    timeEstimate: "8 min",
    executionType: "java",
  },
  {
    id: "core-java.collections.frequency-counter",
    title: "Frequency Counter",
    area: "Core Java",
    skill: "Collections",
    difficulty: "Medium",
    description: `## Frequency Counter

**Task:** Given an array of strings, count the frequency of each word and print the results sorted by frequency **descending**. If two words have the same frequency, sort them alphabetically.

**Input:** \`["apple", "banana", "apple", "cherry", "banana", "apple"]\`

**Expected Output:**
\`\`\`
apple: 3
banana: 2
cherry: 1
\`\`\``,
    starterCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        String[] words = {"apple", "banana", "apple", "cherry", "banana", "apple"};
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        String[] words = {"apple", "banana", "apple", "cherry", "banana", "apple"};
        
        Map<String, Long> freq = Arrays.stream(words)
            .collect(Collectors.groupingBy(w -> w, Collectors.counting()));
        
        freq.entrySet().stream()
            .sorted(Map.Entry.<String, Long>comparingByValue().reversed()
                .thenComparing(Map.Entry.comparingByKey()))
            .forEach(e -> System.out.println(e.getKey() + ": " + e.getValue()));
    }
}`,
    hints: [
      "Use Collectors.groupingBy() with Collectors.counting() to count occurrences",
      "Sort the entry set by value descending using comparingByValue().reversed()",
      "Use thenComparing(comparingByKey()) for alphabetical tiebreaking",
      "Alternatively, use Map.merge(word, 1, Integer::sum) in a loop",
    ],
    concepts: ["Map.merge", "getOrDefault", "frequency counting"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "core-java.collections.stack-queue",
    title: "Stack & Queue Patterns",
    area: "Core Java",
    skill: "Collections",
    difficulty: "Medium",
    description: `## Stack & Queue Patterns

**Task:** Use \`ArrayDeque\` as both a **stack** (LIFO) and a **queue** (FIFO).

1. **Stack:** Push 1, 2, 3 onto the stack and pop them all (should print in reverse order)
2. **Queue:** Add 1, 2, 3 to the queue and poll them all (should print in original order)

**Expected Output:**
\`\`\`
Stack: [3, 2, 1]
Queue: [1, 2, 3]
\`\`\``,
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1);
        stack.push(2);
        stack.push(3);
        
        List<Integer> stackResult = new ArrayList<>();
        while (!stack.isEmpty()) {
            stackResult.add(stack.pop());
        }
        System.out.println("Stack: " + stackResult);
        
        Deque<Integer> queue = new ArrayDeque<>();
        queue.add(1);
        queue.add(2);
        queue.add(3);
        
        List<Integer> queueResult = new ArrayList<>();
        while (!queue.isEmpty()) {
            queueResult.add(queue.poll());
        }
        System.out.println("Queue: " + queueResult);
    }
}`,
    hints: [
      "ArrayDeque can act as both a stack and a queue — it implements the Deque interface",
      "For stack behavior: use push() to add and pop() to remove (LIFO)",
      "For queue behavior: use add() to enqueue and poll() to dequeue (FIFO)",
      "Prefer ArrayDeque over Stack class — Stack is legacy and synchronized",
    ],
    concepts: ["Deque", "ArrayDeque", "push", "poll", "LIFO/FIFO"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "core-java.collections.treemap-navigable",
    title: "TreeMap & NavigableMap",
    area: "Core Java",
    skill: "Collections",
    difficulty: "Hard",
    description: `## TreeMap & NavigableMap

**Task:** Create a \`TreeMap\` mapping student scores (Integer) to names (String). Then use NavigableMap methods to:
1. Find the **floor entry** for score 75 (greatest key <= 75)
2. Find the **ceiling entry** for score 80 (smallest key >= 80)
3. Get a **subMap** of scores in range [60, 90)

**Scores:** \`{55: "Alice", 65: "Bob", 75: "Carol", 85: "David", 95: "Eve"}\`

**Expected Output:**
\`\`\`
Floor(75): 75=Carol
Ceiling(80): 85=David
Range[60,90): {65=Bob, 75=Carol, 85=David}
\`\`\``,
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        TreeMap<Integer, String> scores = new TreeMap<>();
        scores.put(55, "Alice");
        scores.put(65, "Bob");
        scores.put(75, "Carol");
        scores.put(85, "David");
        scores.put(95, "Eve");
        
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        TreeMap<Integer, String> scores = new TreeMap<>();
        scores.put(55, "Alice");
        scores.put(65, "Bob");
        scores.put(75, "Carol");
        scores.put(85, "David");
        scores.put(95, "Eve");
        
        System.out.println("Floor(75): " + scores.floorEntry(75));
        System.out.println("Ceiling(80): " + scores.ceilingEntry(80));
        System.out.println("Range[60,90): " + scores.subMap(60, true, 90, false));
    }
}`,
    hints: [
      "floorEntry(key) returns the entry with the greatest key less than or equal to the given key",
      "ceilingEntry(key) returns the entry with the smallest key greater than or equal to the given key",
      "subMap(fromKey, fromInclusive, toKey, toInclusive) returns a view of the map in range",
      "TreeMap maintains keys in natural sorted order (ascending for integers)",
    ],
    concepts: ["TreeMap", "floorKey", "ceilingKey", "subMap"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "core-java.collections.priority-queue",
    title: "PriorityQueue",
    area: "Core Java",
    skill: "Collections",
    difficulty: "Medium",
    description: `## PriorityQueue

**Task:** Use a \`PriorityQueue\` with a custom \`Comparator\` to process tasks by priority (lowest number = highest priority). Add tasks with their priorities, then poll and print them in priority order.

**Tasks:** ("Email", 3), ("Bug fix", 1), ("Meeting", 2), ("Deploy", 1), ("Review", 4)

**Expected Output:**
\`\`\`
Bug fix (priority: 1)
Deploy (priority: 1)
Meeting (priority: 2)
Email (priority: 3)
Review (priority: 4)
\`\`\``,
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // Your code here
    }
}`,
    solutionCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(
            Comparator.comparingInt((int[] task) -> task[0])
        );
        
        String[] names = {"Email", "Bug fix", "Meeting", "Deploy", "Review"};
        int[] priorities = {3, 1, 2, 1, 4};
        
        for (int i = 0; i < names.length; i++) {
            pq.add(new int[]{priorities[i], i});
        }
        
        while (!pq.isEmpty()) {
            int[] task = pq.poll();
            System.out.println(names[task[1]] + " (priority: " + task[0] + ")");
        }
    }
}`,
    hints: [
      "PriorityQueue orders elements based on natural ordering or a custom Comparator",
      "Comparator.comparingInt() creates a comparator that extracts an int key for comparison",
      "poll() removes and returns the highest-priority element (smallest value)",
      "PriorityQueue does not guarantee iteration order — only poll/peek respect priority",
    ],
    concepts: ["PriorityQueue", "Comparator", "natural ordering"],
    timeEstimate: "10 min",
    executionType: "java",
  },
];
