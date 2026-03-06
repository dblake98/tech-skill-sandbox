import type { Exercise } from "../schema";

export const springExercises: Exercise[] = [
  {
    id: "spring.controllers.rest-get",
    title: "REST GET Endpoint",
    area: "Spring & Spring Boot",
    skill: "Controllers",
    difficulty: "Easy",
    description:
      "Complete a UserController class with @RestController and @GetMapping annotations. The class should have a getUser method that takes an id parameter annotated with @PathVariable and returns a ResponseEntity-style response with user data. The Main class uses reflection to verify that all annotations are correctly applied.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface RestController {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface GetMapping { String value() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface PathVariable {}

class ResponseEntity<T> {
    private T body;
    private int status;
    ResponseEntity(T body, int status) { this.body = body; this.status = status; }
    public T getBody() { return body; }
    public int getStatus() { return status; }
    public static <T> ResponseEntity<T> ok(T body) { return new ResponseEntity<>(body, 200); }
}

// TODO: Add @RestController annotation to this class
class UserController {
    // TODO: Add @GetMapping("/users/{id}") annotation
    // TODO: Add @PathVariable annotation to the id parameter
    // TODO: Implement getUser method that returns ResponseEntity.ok("User " + id)
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = UserController.class;

        if (!clazz.isAnnotationPresent(RestController.class))
            failures.add("FAIL: UserController missing @RestController");

        Method[] methods = clazz.getDeclaredMethods();
        Method getUser = null;
        for (Method m : methods) {
            if (m.getName().equals("getUser")) { getUser = m; break; }
        }

        if (getUser == null) {
            failures.add("FAIL: method getUser not found");
        } else {
            if (!getUser.isAnnotationPresent(GetMapping.class))
                failures.add("FAIL: getUser missing @GetMapping");
            Annotation[][] paramAnnotations = getUser.getParameterAnnotations();
            if (paramAnnotations.length == 0) {
                failures.add("FAIL: getUser has no parameters");
            } else {
                boolean hasPathVariable = false;
                for (Annotation a : paramAnnotations[0]) {
                    if (a.annotationType() == PathVariable.class) hasPathVariable = true;
                }
                if (!hasPathVariable) failures.add("FAIL: id parameter missing @PathVariable");
            }

            if (getUser.getReturnType() != ResponseEntity.class)
                failures.add("FAIL: getUser should return ResponseEntity");
        }

        if (failures.isEmpty()) {
            UserController ctrl = new UserController();
            ResponseEntity<?> resp = ctrl.getUser(42);
            System.out.println("Response: " + resp.getBody() + " (status " + resp.getStatus() + ")");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface RestController {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface GetMapping { String value() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface PathVariable {}

class ResponseEntity<T> {
    private T body;
    private int status;
    ResponseEntity(T body, int status) { this.body = body; this.status = status; }
    public T getBody() { return body; }
    public int getStatus() { return status; }
    public static <T> ResponseEntity<T> ok(T body) { return new ResponseEntity<>(body, 200); }
}

@RestController
class UserController {
    @GetMapping("/users/{id}")
    public ResponseEntity<String> getUser(@PathVariable int id) {
        return ResponseEntity.ok("User " + id);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = UserController.class;

        if (!clazz.isAnnotationPresent(RestController.class))
            failures.add("FAIL: UserController missing @RestController");

        Method[] methods = clazz.getDeclaredMethods();
        Method getUser = null;
        for (Method m : methods) {
            if (m.getName().equals("getUser")) { getUser = m; break; }
        }

        if (getUser == null) {
            failures.add("FAIL: method getUser not found");
        } else {
            if (!getUser.isAnnotationPresent(GetMapping.class))
                failures.add("FAIL: getUser missing @GetMapping");
            Annotation[][] paramAnnotations = getUser.getParameterAnnotations();
            if (paramAnnotations.length == 0) {
                failures.add("FAIL: getUser has no parameters");
            } else {
                boolean hasPathVariable = false;
                for (Annotation a : paramAnnotations[0]) {
                    if (a.annotationType() == PathVariable.class) hasPathVariable = true;
                }
                if (!hasPathVariable) failures.add("FAIL: id parameter missing @PathVariable");
            }

            if (getUser.getReturnType() != ResponseEntity.class)
                failures.add("FAIL: getUser should return ResponseEntity");
        }

        if (failures.isEmpty()) {
            UserController ctrl = new UserController();
            ResponseEntity<?> resp = ctrl.getUser(42);
            System.out.println("Response: " + resp.getBody() + " (status " + resp.getStatus() + ")");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @RestController annotation above the class declaration",
      "Add @GetMapping(\"/users/{id}\") above the getUser method",
      "The method signature should be: public ResponseEntity<String> getUser(@PathVariable int id)",
      "Return ResponseEntity.ok(\"User \" + id) from the method",
    ],
    concepts: ["@RestController", "@GetMapping", "@PathVariable", "ResponseEntity"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "spring.controllers.post-request-body",
    title: "POST with RequestBody",
    area: "Spring & Spring Boot",
    skill: "Controllers",
    difficulty: "Medium",
    description:
      "Complete a ProductController with a createProduct method using @PostMapping and @RequestBody annotations. The method should accept a Product object and return a 201 Created response. The Main class uses reflection to verify all annotations are correctly applied.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface RestController {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface PostMapping { String value() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface RequestBody {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface Valid {}

class ResponseEntity<T> {
    private T body;
    private int status;
    ResponseEntity(T body, int status) { this.body = body; this.status = status; }
    public T getBody() { return body; }
    public int getStatus() { return status; }
    public static <T> ResponseEntity<T> ok(T body) { return new ResponseEntity<>(body, 200); }
    public static <T> ResponseEntity<T> created(T body) { return new ResponseEntity<>(body, 201); }
}

class Product {
    private String name;
    private double price;
    public Product(String name, double price) { this.name = name; this.price = price; }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public String toString() { return "Product{name='" + name + "', price=" + price + "}"; }
}

// TODO: Add @RestController annotation
class ProductController {
    // TODO: Add @PostMapping("/products") annotation
    // TODO: Method should accept a @Valid @RequestBody Product parameter
    // TODO: Return ResponseEntity.created(product)
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = ProductController.class;

        if (!clazz.isAnnotationPresent(RestController.class))
            failures.add("FAIL: ProductController missing @RestController");

        Method createProduct = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("createProduct")) { createProduct = m; break; }
        }

        if (createProduct == null) {
            failures.add("FAIL: method createProduct not found");
        } else {
            if (!createProduct.isAnnotationPresent(PostMapping.class))
                failures.add("FAIL: createProduct missing @PostMapping");

            Annotation[][] paramAnns = createProduct.getParameterAnnotations();
            if (paramAnns.length == 0) {
                failures.add("FAIL: createProduct has no parameters");
            } else {
                boolean hasRequestBody = false;
                boolean hasValid = false;
                for (Annotation a : paramAnns[0]) {
                    if (a.annotationType() == RequestBody.class) hasRequestBody = true;
                    if (a.annotationType() == Valid.class) hasValid = true;
                }
                if (!hasRequestBody) failures.add("FAIL: parameter missing @RequestBody");
                if (!hasValid) failures.add("FAIL: parameter missing @Valid");
            }

            if (createProduct.getReturnType() != ResponseEntity.class)
                failures.add("FAIL: createProduct should return ResponseEntity");
        }

        if (failures.isEmpty()) {
            ProductController ctrl = new ProductController();
            Product p = new Product("Widget", 29.99);
            ResponseEntity<?> resp = ctrl.createProduct(p);
            System.out.println("Created: " + resp.getBody() + " (status " + resp.getStatus() + ")");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface RestController {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface PostMapping { String value() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface RequestBody {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface Valid {}

class ResponseEntity<T> {
    private T body;
    private int status;
    ResponseEntity(T body, int status) { this.body = body; this.status = status; }
    public T getBody() { return body; }
    public int getStatus() { return status; }
    public static <T> ResponseEntity<T> ok(T body) { return new ResponseEntity<>(body, 200); }
    public static <T> ResponseEntity<T> created(T body) { return new ResponseEntity<>(body, 201); }
}

class Product {
    private String name;
    private double price;
    public Product(String name, double price) { this.name = name; this.price = price; }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public String toString() { return "Product{name='" + name + "', price=" + price + "}"; }
}

@RestController
class ProductController {
    @PostMapping("/products")
    public ResponseEntity<Product> createProduct(@Valid @RequestBody Product product) {
        return ResponseEntity.created(product);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = ProductController.class;

        if (!clazz.isAnnotationPresent(RestController.class))
            failures.add("FAIL: ProductController missing @RestController");

        Method createProduct = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("createProduct")) { createProduct = m; break; }
        }

        if (createProduct == null) {
            failures.add("FAIL: method createProduct not found");
        } else {
            if (!createProduct.isAnnotationPresent(PostMapping.class))
                failures.add("FAIL: createProduct missing @PostMapping");

            Annotation[][] paramAnns = createProduct.getParameterAnnotations();
            if (paramAnns.length == 0) {
                failures.add("FAIL: createProduct has no parameters");
            } else {
                boolean hasRequestBody = false;
                boolean hasValid = false;
                for (Annotation a : paramAnns[0]) {
                    if (a.annotationType() == RequestBody.class) hasRequestBody = true;
                    if (a.annotationType() == Valid.class) hasValid = true;
                }
                if (!hasRequestBody) failures.add("FAIL: parameter missing @RequestBody");
                if (!hasValid) failures.add("FAIL: parameter missing @Valid");
            }

            if (createProduct.getReturnType() != ResponseEntity.class)
                failures.add("FAIL: createProduct should return ResponseEntity");
        }

        if (failures.isEmpty()) {
            ProductController ctrl = new ProductController();
            Product p = new Product("Widget", 29.99);
            ResponseEntity<?> resp = ctrl.createProduct(p);
            System.out.println("Created: " + resp.getBody() + " (status " + resp.getStatus() + ")");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @RestController annotation above the ProductController class",
      "Add @PostMapping(\"/products\") above the createProduct method",
      "The parameter should have both @Valid and @RequestBody annotations",
      "Use ResponseEntity.created(product) to return a 201 status",
    ],
    concepts: ["@PostMapping", "@RequestBody", "@Valid", "201 Created"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "spring.controllers.exception-handling",
    title: "Exception Handling",
    area: "Spring & Spring Boot",
    skill: "Controllers",
    difficulty: "Medium",
    description:
      "Create a GlobalExceptionHandler class annotated with @ControllerAdvice that contains @ExceptionHandler methods. One handler should catch ResourceNotFoundException and return a 404 response, another should catch IllegalArgumentException and return a 400 response. The Main class uses reflection to verify the annotations.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface ControllerAdvice {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface ExceptionHandler { Class<? extends Throwable>[] value(); }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface ResponseStatus { int value(); }

class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String msg) { super(msg); }
}

class ErrorResponse {
    private int status;
    private String message;
    public ErrorResponse(int status, String message) { this.status = status; this.message = message; }
    public int getStatus() { return status; }
    public String getMessage() { return message; }
    public String toString() { return "ErrorResponse{status=" + status + ", message='" + message + "'}"; }
}

// TODO: Add @ControllerAdvice annotation
class GlobalExceptionHandler {
    // TODO: Add @ExceptionHandler({ResourceNotFoundException.class})
    // TODO: Add @ResponseStatus(404)
    // TODO: Implement handleNotFound(ResourceNotFoundException ex) returning ErrorResponse
    
    // TODO: Add @ExceptionHandler({IllegalArgumentException.class})
    // TODO: Add @ResponseStatus(400)
    // TODO: Implement handleBadRequest(IllegalArgumentException ex) returning ErrorResponse
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = GlobalExceptionHandler.class;

        if (!clazz.isAnnotationPresent(ControllerAdvice.class))
            failures.add("FAIL: GlobalExceptionHandler missing @ControllerAdvice");

        Method handleNotFound = null;
        Method handleBadRequest = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("handleNotFound")) handleNotFound = m;
            if (m.getName().equals("handleBadRequest")) handleBadRequest = m;
        }

        if (handleNotFound == null) {
            failures.add("FAIL: method handleNotFound not found");
        } else {
            if (!handleNotFound.isAnnotationPresent(ExceptionHandler.class))
                failures.add("FAIL: handleNotFound missing @ExceptionHandler");
            if (!handleNotFound.isAnnotationPresent(ResponseStatus.class))
                failures.add("FAIL: handleNotFound missing @ResponseStatus");
            else if (handleNotFound.getAnnotation(ResponseStatus.class).value() != 404)
                failures.add("FAIL: handleNotFound @ResponseStatus should be 404");
        }

        if (handleBadRequest == null) {
            failures.add("FAIL: method handleBadRequest not found");
        } else {
            if (!handleBadRequest.isAnnotationPresent(ExceptionHandler.class))
                failures.add("FAIL: handleBadRequest missing @ExceptionHandler");
            if (!handleBadRequest.isAnnotationPresent(ResponseStatus.class))
                failures.add("FAIL: handleBadRequest missing @ResponseStatus");
            else if (handleBadRequest.getAnnotation(ResponseStatus.class).value() != 400)
                failures.add("FAIL: handleBadRequest @ResponseStatus should be 400");
        }

        if (failures.isEmpty()) {
            GlobalExceptionHandler handler = new GlobalExceptionHandler();
            ErrorResponse r1 = handler.handleNotFound(new ResourceNotFoundException("User not found"));
            ErrorResponse r2 = handler.handleBadRequest(new IllegalArgumentException("Invalid input"));
            System.out.println("404 handler: " + r1);
            System.out.println("400 handler: " + r2);
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface ControllerAdvice {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface ExceptionHandler { Class<? extends Throwable>[] value(); }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface ResponseStatus { int value(); }

class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String msg) { super(msg); }
}

class ErrorResponse {
    private int status;
    private String message;
    public ErrorResponse(int status, String message) { this.status = status; this.message = message; }
    public int getStatus() { return status; }
    public String getMessage() { return message; }
    public String toString() { return "ErrorResponse{status=" + status + ", message='" + message + "'}"; }
}

@ControllerAdvice
class GlobalExceptionHandler {
    @ExceptionHandler({ResourceNotFoundException.class})
    @ResponseStatus(404)
    public ErrorResponse handleNotFound(ResourceNotFoundException ex) {
        return new ErrorResponse(404, ex.getMessage());
    }

    @ExceptionHandler({IllegalArgumentException.class})
    @ResponseStatus(400)
    public ErrorResponse handleBadRequest(IllegalArgumentException ex) {
        return new ErrorResponse(400, ex.getMessage());
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = GlobalExceptionHandler.class;

        if (!clazz.isAnnotationPresent(ControllerAdvice.class))
            failures.add("FAIL: GlobalExceptionHandler missing @ControllerAdvice");

        Method handleNotFound = null;
        Method handleBadRequest = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("handleNotFound")) handleNotFound = m;
            if (m.getName().equals("handleBadRequest")) handleBadRequest = m;
        }

        if (handleNotFound == null) {
            failures.add("FAIL: method handleNotFound not found");
        } else {
            if (!handleNotFound.isAnnotationPresent(ExceptionHandler.class))
                failures.add("FAIL: handleNotFound missing @ExceptionHandler");
            if (!handleNotFound.isAnnotationPresent(ResponseStatus.class))
                failures.add("FAIL: handleNotFound missing @ResponseStatus");
            else if (handleNotFound.getAnnotation(ResponseStatus.class).value() != 404)
                failures.add("FAIL: handleNotFound @ResponseStatus should be 404");
        }

        if (handleBadRequest == null) {
            failures.add("FAIL: method handleBadRequest not found");
        } else {
            if (!handleBadRequest.isAnnotationPresent(ExceptionHandler.class))
                failures.add("FAIL: handleBadRequest missing @ExceptionHandler");
            if (!handleBadRequest.isAnnotationPresent(ResponseStatus.class))
                failures.add("FAIL: handleBadRequest missing @ResponseStatus");
            else if (handleBadRequest.getAnnotation(ResponseStatus.class).value() != 400)
                failures.add("FAIL: handleBadRequest @ResponseStatus should be 400");
        }

        if (failures.isEmpty()) {
            GlobalExceptionHandler handler = new GlobalExceptionHandler();
            ErrorResponse r1 = handler.handleNotFound(new ResourceNotFoundException("User not found"));
            ErrorResponse r2 = handler.handleBadRequest(new IllegalArgumentException("Invalid input"));
            System.out.println("404 handler: " + r1);
            System.out.println("400 handler: " + r2);
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @ControllerAdvice annotation above the GlobalExceptionHandler class",
      "Use @ExceptionHandler({ResourceNotFoundException.class}) on the handleNotFound method",
      "Add @ResponseStatus(404) for not found and @ResponseStatus(400) for bad request",
      "Each method should return new ErrorResponse(statusCode, ex.getMessage())",
    ],
    concepts: ["@ExceptionHandler", "@ControllerAdvice", "ResponseStatus"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "spring.controllers.query-params",
    title: "Query Params & Pagination",
    area: "Spring & Spring Boot",
    skill: "Controllers",
    difficulty: "Hard",
    description:
      "Complete a SearchController with a search method that accepts @RequestParam annotations for query, page, and size parameters. The method should use @GetMapping and return a paginated response. The Main class uses reflection to verify all three parameters have @RequestParam annotations with correct default values.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface RestController {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface GetMapping { String value() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface RequestParam { String value() default ""; String defaultValue() default ""; }

class PageResponse<T> {
    private List<T> content;
    private int page;
    private int size;
    private int totalElements;
    public PageResponse(List<T> content, int page, int size, int totalElements) {
        this.content = content; this.page = page; this.size = size; this.totalElements = totalElements;
    }
    public String toString() {
        return "Page{content=" + content + ", page=" + page + ", size=" + size + ", total=" + totalElements + "}";
    }
}

// TODO: Add @RestController annotation
class SearchController {
    private List<String> allItems = Arrays.asList(
        "Spring Boot", "Spring MVC", "Spring Data", "Spring Security",
        "Spring Cloud", "Spring Batch", "Spring Integration"
    );

    // TODO: Add @GetMapping("/search") annotation
    // TODO: Implement search method with three @RequestParam parameters:
    //   - @RequestParam("query") String query
    //   - @RequestParam(value = "page", defaultValue = "0") int page
    //   - @RequestParam(value = "size", defaultValue = "10") int size
    // TODO: Filter allItems by query (case-insensitive contains), apply pagination, return PageResponse
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = SearchController.class;

        if (!clazz.isAnnotationPresent(RestController.class))
            failures.add("FAIL: SearchController missing @RestController");

        Method search = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("search")) { search = m; break; }
        }

        if (search == null) {
            failures.add("FAIL: method search not found");
        } else {
            if (!search.isAnnotationPresent(GetMapping.class))
                failures.add("FAIL: search missing @GetMapping");

            Parameter[] params = search.getParameters();
            if (params.length != 3) {
                failures.add("FAIL: search should have 3 parameters, found " + params.length);
            } else {
                for (int i = 0; i < 3; i++) {
                    if (!params[i].isAnnotationPresent(RequestParam.class))
                        failures.add("FAIL: parameter " + i + " missing @RequestParam");
                }
            }

            if (search.getReturnType() != PageResponse.class)
                failures.add("FAIL: search should return PageResponse");
        }

        if (failures.isEmpty()) {
            SearchController ctrl = new SearchController();
            PageResponse<?> resp = ctrl.search("Spring", 0, 3);
            System.out.println("Search result: " + resp);
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;
import java.util.stream.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface RestController {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface GetMapping { String value() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface RequestParam { String value() default ""; String defaultValue() default ""; }

class PageResponse<T> {
    private List<T> content;
    private int page;
    private int size;
    private int totalElements;
    public PageResponse(List<T> content, int page, int size, int totalElements) {
        this.content = content; this.page = page; this.size = size; this.totalElements = totalElements;
    }
    public String toString() {
        return "Page{content=" + content + ", page=" + page + ", size=" + size + ", total=" + totalElements + "}";
    }
}

@RestController
class SearchController {
    private List<String> allItems = Arrays.asList(
        "Spring Boot", "Spring MVC", "Spring Data", "Spring Security",
        "Spring Cloud", "Spring Batch", "Spring Integration"
    );

    @GetMapping("/search")
    public PageResponse<String> search(
            @RequestParam("query") String query,
            @RequestParam(value = "page", defaultValue = "0") int page,
            @RequestParam(value = "size", defaultValue = "10") int size) {
        List<String> filtered = allItems.stream()
            .filter(item -> item.toLowerCase().contains(query.toLowerCase()))
            .collect(Collectors.toList());
        int start = Math.min(page * size, filtered.size());
        int end = Math.min(start + size, filtered.size());
        List<String> pageContent = filtered.subList(start, end);
        return new PageResponse<>(pageContent, page, size, filtered.size());
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = SearchController.class;

        if (!clazz.isAnnotationPresent(RestController.class))
            failures.add("FAIL: SearchController missing @RestController");

        Method search = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("search")) { search = m; break; }
        }

        if (search == null) {
            failures.add("FAIL: method search not found");
        } else {
            if (!search.isAnnotationPresent(GetMapping.class))
                failures.add("FAIL: search missing @GetMapping");

            Parameter[] params = search.getParameters();
            if (params.length != 3) {
                failures.add("FAIL: search should have 3 parameters, found " + params.length);
            } else {
                for (int i = 0; i < 3; i++) {
                    if (!params[i].isAnnotationPresent(RequestParam.class))
                        failures.add("FAIL: parameter " + i + " missing @RequestParam");
                }
            }

            if (search.getReturnType() != PageResponse.class)
                failures.add("FAIL: search should return PageResponse");
        }

        if (failures.isEmpty()) {
            SearchController ctrl = new SearchController();
            PageResponse<?> resp = ctrl.search("Spring", 0, 3);
            System.out.println("Search result: " + resp);
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @RestController to the SearchController class",
      "Add @GetMapping(\"/search\") to the search method",
      "Each parameter needs @RequestParam with appropriate value and defaultValue",
      "Use streams to filter items, then calculate subList for pagination",
    ],
    concepts: ["@RequestParam", "Pageable", "Page<T>"],
    timeEstimate: "15 min",
    executionType: "java",
  },
  {
    id: "spring.services.service-layer",
    title: "Service Layer Pattern",
    area: "Spring & Spring Boot",
    skill: "Services",
    difficulty: "Easy",
    description:
      "Create an OrderService class annotated with @Service that uses constructor injection to receive an OrderRepository dependency. Implement a placeOrder method that validates the order and delegates to the repository. The Main class verifies the @Service annotation, constructor injection pattern, and method behavior.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Service {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.CONSTRUCTOR) @interface Autowired {}

class Order {
    private String item;
    private int quantity;
    public Order(String item, int quantity) { this.item = item; this.quantity = quantity; }
    public String getItem() { return item; }
    public int getQuantity() { return quantity; }
    public String toString() { return "Order{item='" + item + "', qty=" + quantity + "}"; }
}

class OrderRepository {
    private List<Order> orders = new ArrayList<>();
    public Order save(Order order) { orders.add(order); return order; }
    public List<Order> findAll() { return orders; }
}

// TODO: Add @Service annotation
class OrderService {
    // TODO: Declare a private final OrderRepository field
    // TODO: Create a constructor with @Autowired that accepts OrderRepository
    // TODO: Implement placeOrder(Order order) that validates quantity > 0
    //       then calls repository.save(order) and returns the saved order
    //       Throw IllegalArgumentException if quantity <= 0
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = OrderService.class;

        if (!clazz.isAnnotationPresent(Service.class))
            failures.add("FAIL: OrderService missing @Service");

        Constructor<?>[] ctors = clazz.getDeclaredConstructors();
        boolean hasInjectionCtor = false;
        for (Constructor<?> c : ctors) {
            if (c.getParameterCount() == 1 && c.getParameterTypes()[0] == OrderRepository.class) {
                hasInjectionCtor = true;
                if (!c.isAnnotationPresent(Autowired.class))
                    failures.add("FAIL: constructor missing @Autowired");
            }
        }
        if (!hasInjectionCtor)
            failures.add("FAIL: no constructor accepting OrderRepository found");

        Method placeOrder = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("placeOrder")) { placeOrder = m; break; }
        }
        if (placeOrder == null) failures.add("FAIL: method placeOrder not found");

        if (failures.isEmpty()) {
            OrderRepository repo = new OrderRepository();
            OrderService service = new OrderService(repo);
            Order result = service.placeOrder(new Order("Laptop", 2));
            System.out.println("Placed: " + result);
            try {
                service.placeOrder(new Order("Phone", 0));
                failures.add("FAIL: should throw for quantity 0");
            } catch (IllegalArgumentException e) {
                System.out.println("Validation works: " + e.getMessage());
            }
        }

        if (failures.isEmpty()) {
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Service {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.CONSTRUCTOR) @interface Autowired {}

class Order {
    private String item;
    private int quantity;
    public Order(String item, int quantity) { this.item = item; this.quantity = quantity; }
    public String getItem() { return item; }
    public int getQuantity() { return quantity; }
    public String toString() { return "Order{item='" + item + "', qty=" + quantity + "}"; }
}

class OrderRepository {
    private List<Order> orders = new ArrayList<>();
    public Order save(Order order) { orders.add(order); return order; }
    public List<Order> findAll() { return orders; }
}

@Service
class OrderService {
    private final OrderRepository repository;

    @Autowired
    public OrderService(OrderRepository repository) {
        this.repository = repository;
    }

    public Order placeOrder(Order order) {
        if (order.getQuantity() <= 0) {
            throw new IllegalArgumentException("Quantity must be greater than 0");
        }
        return repository.save(order);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = OrderService.class;

        if (!clazz.isAnnotationPresent(Service.class))
            failures.add("FAIL: OrderService missing @Service");

        Constructor<?>[] ctors = clazz.getDeclaredConstructors();
        boolean hasInjectionCtor = false;
        for (Constructor<?> c : ctors) {
            if (c.getParameterCount() == 1 && c.getParameterTypes()[0] == OrderRepository.class) {
                hasInjectionCtor = true;
                if (!c.isAnnotationPresent(Autowired.class))
                    failures.add("FAIL: constructor missing @Autowired");
            }
        }
        if (!hasInjectionCtor)
            failures.add("FAIL: no constructor accepting OrderRepository found");

        Method placeOrder = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("placeOrder")) { placeOrder = m; break; }
        }
        if (placeOrder == null) failures.add("FAIL: method placeOrder not found");

        if (failures.isEmpty()) {
            OrderRepository repo = new OrderRepository();
            OrderService service = new OrderService(repo);
            Order result = service.placeOrder(new Order("Laptop", 2));
            System.out.println("Placed: " + result);
            try {
                service.placeOrder(new Order("Phone", 0));
                failures.add("FAIL: should throw for quantity 0");
            } catch (IllegalArgumentException e) {
                System.out.println("Validation works: " + e.getMessage());
            }
        }

        if (failures.isEmpty()) {
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @Service annotation above the OrderService class",
      "Declare a private final OrderRepository field",
      "Create a constructor annotated with @Autowired that accepts OrderRepository",
      "In placeOrder, check order.getQuantity() <= 0 and throw IllegalArgumentException",
    ],
    concepts: ["@Service", "dependency injection", "constructor injection"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "spring.services.transactions",
    title: "Transaction Management",
    area: "Spring & Spring Boot",
    skill: "Services",
    difficulty: "Medium",
    description:
      "Create a TransferService with a @Transactional method that transfers money between accounts. The transfer method should validate sufficient balance and throw an exception to trigger rollback if the balance is insufficient. The Main class verifies the @Transactional annotation and tests the transfer logic.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Service {}
@Retention(RetentionPolicy.RUNTIME) @Target({ElementType.METHOD, ElementType.TYPE}) @interface Transactional { String rollbackFor() default ""; }

class Account {
    private String id;
    private double balance;
    public Account(String id, double balance) { this.id = id; this.balance = balance; }
    public String getId() { return id; }
    public double getBalance() { return balance; }
    public void setBalance(double balance) { this.balance = balance; }
    public String toString() { return "Account{id='" + id + "', balance=" + balance + "}"; }
}

class AccountRepository {
    private Map<String, Account> accounts = new HashMap<>();
    public void save(Account account) { accounts.put(account.getId(), account); }
    public Account findById(String id) { return accounts.get(id); }
}

class InsufficientFundsException extends RuntimeException {
    public InsufficientFundsException(String msg) { super(msg); }
}

// TODO: Add @Service annotation
class TransferService {
    // TODO: Declare private final AccountRepository field
    // TODO: Constructor injection

    // TODO: Add @Transactional annotation
    // TODO: Implement transfer(String fromId, String toId, double amount)
    //       - Find both accounts from repository
    //       - If from account balance < amount, throw InsufficientFundsException
    //       - Subtract from source, add to destination
    //       - Save both accounts
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = TransferService.class;

        if (!clazz.isAnnotationPresent(Service.class))
            failures.add("FAIL: TransferService missing @Service");

        Method transfer = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("transfer")) { transfer = m; break; }
        }

        if (transfer == null) {
            failures.add("FAIL: method transfer not found");
        } else {
            if (!transfer.isAnnotationPresent(Transactional.class))
                failures.add("FAIL: transfer missing @Transactional");
        }

        if (failures.isEmpty()) {
            AccountRepository repo = new AccountRepository();
            repo.save(new Account("A1", 1000));
            repo.save(new Account("A2", 500));
            TransferService service = new TransferService(repo);

            service.transfer("A1", "A2", 300);
            System.out.println("After transfer: " + repo.findById("A1") + ", " + repo.findById("A2"));

            try {
                service.transfer("A2", "A1", 5000);
                failures.add("FAIL: should throw InsufficientFundsException");
            } catch (InsufficientFundsException e) {
                System.out.println("Rollback triggered: " + e.getMessage());
            }
        }

        if (failures.isEmpty()) {
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Service {}
@Retention(RetentionPolicy.RUNTIME) @Target({ElementType.METHOD, ElementType.TYPE}) @interface Transactional { String rollbackFor() default ""; }

class Account {
    private String id;
    private double balance;
    public Account(String id, double balance) { this.id = id; this.balance = balance; }
    public String getId() { return id; }
    public double getBalance() { return balance; }
    public void setBalance(double balance) { this.balance = balance; }
    public String toString() { return "Account{id='" + id + "', balance=" + balance + "}"; }
}

class AccountRepository {
    private Map<String, Account> accounts = new HashMap<>();
    public void save(Account account) { accounts.put(account.getId(), account); }
    public Account findById(String id) { return accounts.get(id); }
}

class InsufficientFundsException extends RuntimeException {
    public InsufficientFundsException(String msg) { super(msg); }
}

@Service
class TransferService {
    private final AccountRepository repository;

    public TransferService(AccountRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public void transfer(String fromId, String toId, double amount) {
        Account from = repository.findById(fromId);
        Account to = repository.findById(toId);
        if (from.getBalance() < amount) {
            throw new InsufficientFundsException("Insufficient funds in account " + fromId);
        }
        from.setBalance(from.getBalance() - amount);
        to.setBalance(to.getBalance() + amount);
        repository.save(from);
        repository.save(to);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = TransferService.class;

        if (!clazz.isAnnotationPresent(Service.class))
            failures.add("FAIL: TransferService missing @Service");

        Method transfer = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("transfer")) { transfer = m; break; }
        }

        if (transfer == null) {
            failures.add("FAIL: method transfer not found");
        } else {
            if (!transfer.isAnnotationPresent(Transactional.class))
                failures.add("FAIL: transfer missing @Transactional");
        }

        if (failures.isEmpty()) {
            AccountRepository repo = new AccountRepository();
            repo.save(new Account("A1", 1000));
            repo.save(new Account("A2", 500));
            TransferService service = new TransferService(repo);

            service.transfer("A1", "A2", 300);
            System.out.println("After transfer: " + repo.findById("A1") + ", " + repo.findById("A2"));

            try {
                service.transfer("A2", "A1", 5000);
                failures.add("FAIL: should throw InsufficientFundsException");
            } catch (InsufficientFundsException e) {
                System.out.println("Rollback triggered: " + e.getMessage());
            }
        }

        if (failures.isEmpty()) {
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @Service to the TransferService class",
      "Use constructor injection for AccountRepository",
      "Add @Transactional to the transfer method",
      "Check from.getBalance() < amount and throw InsufficientFundsException if true",
    ],
    concepts: ["@Transactional", "rollback", "propagation"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "spring.services.dto-mapping",
    title: "DTO Mapping",
    area: "Spring & Spring Boot",
    skill: "Services",
    difficulty: "Medium",
    description:
      "Create a UserDTO record and a UserMapper class that converts a User entity to a UserDTO. The UserDTO should only expose safe fields (id, username, email) while the User entity has additional fields (password, createdAt). The Main class verifies the record structure and mapper behavior.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

class User {
    private int id;
    private String username;
    private String email;
    private String password;
    private String createdAt;
    public User(int id, String username, String email, String password, String createdAt) {
        this.id = id; this.username = username; this.email = email;
        this.password = password; this.createdAt = createdAt;
    }
    public int getId() { return id; }
    public String getUsername() { return username; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public String getCreatedAt() { return createdAt; }
}

// TODO: Create a UserDTO record with fields: int id, String username, String email
// Hint: Use Java record syntax: record UserDTO(int id, String username, String email) {}

// TODO: Create a UserMapper class with:
//   - A static method toDTO(User user) that converts User to UserDTO
//   - A static method toDTOList(List<User> users) that converts a list of Users to UserDTOs

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        try {
            Class<?> dtoClass = Class.forName("UserDTO");
            if (!dtoClass.isRecord()) failures.add("FAIL: UserDTO should be a record");

            RecordComponent[] components = dtoClass.getRecordComponents();
            if (components.length != 3) {
                failures.add("FAIL: UserDTO should have 3 components, found " + components.length);
            } else {
                if (!components[0].getName().equals("id")) failures.add("FAIL: first component should be 'id'");
                if (!components[1].getName().equals("username")) failures.add("FAIL: second component should be 'username'");
                if (!components[2].getName().equals("email")) failures.add("FAIL: third component should be 'email'");
            }

            Field[] fields = dtoClass.getDeclaredFields();
            boolean hasPassword = false;
            for (Field f : fields) {
                if (f.getName().equals("password")) hasPassword = true;
            }
            if (hasPassword) failures.add("FAIL: UserDTO should NOT contain password field");
        } catch (ClassNotFoundException e) {
            failures.add("FAIL: UserDTO class not found");
        }

        try {
            Class<?> mapperClass = UserMapper.class;
            Method toDTO = mapperClass.getMethod("toDTO", User.class);
            Method toDTOList = mapperClass.getMethod("toDTOList", List.class);

            User user = new User(1, "john", "john@example.com", "secret123", "2024-01-01");
            Object dto = toDTO.invoke(null, user);
            System.out.println("Mapped DTO: " + dto);

            List<User> users = Arrays.asList(user, new User(2, "jane", "jane@example.com", "pwd456", "2024-02-01"));
            Object dtoList = toDTOList.invoke(null, users);
            System.out.println("Mapped list: " + dtoList);
        } catch (NoSuchMethodException e) {
            failures.add("FAIL: UserMapper methods not found: " + e.getMessage());
        }

        if (failures.isEmpty()) {
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;
import java.util.stream.*;

class User {
    private int id;
    private String username;
    private String email;
    private String password;
    private String createdAt;
    public User(int id, String username, String email, String password, String createdAt) {
        this.id = id; this.username = username; this.email = email;
        this.password = password; this.createdAt = createdAt;
    }
    public int getId() { return id; }
    public String getUsername() { return username; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public String getCreatedAt() { return createdAt; }
}

record UserDTO(int id, String username, String email) {}

class UserMapper {
    public static UserDTO toDTO(User user) {
        return new UserDTO(user.getId(), user.getUsername(), user.getEmail());
    }

    public static List<UserDTO> toDTOList(List<User> users) {
        return users.stream().map(UserMapper::toDTO).collect(Collectors.toList());
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        try {
            Class<?> dtoClass = Class.forName("UserDTO");
            if (!dtoClass.isRecord()) failures.add("FAIL: UserDTO should be a record");

            RecordComponent[] components = dtoClass.getRecordComponents();
            if (components.length != 3) {
                failures.add("FAIL: UserDTO should have 3 components, found " + components.length);
            } else {
                if (!components[0].getName().equals("id")) failures.add("FAIL: first component should be 'id'");
                if (!components[1].getName().equals("username")) failures.add("FAIL: second component should be 'username'");
                if (!components[2].getName().equals("email")) failures.add("FAIL: third component should be 'email'");
            }

            Field[] fields = dtoClass.getDeclaredFields();
            boolean hasPassword = false;
            for (Field f : fields) {
                if (f.getName().equals("password")) hasPassword = true;
            }
            if (hasPassword) failures.add("FAIL: UserDTO should NOT contain password field");
        } catch (ClassNotFoundException e) {
            failures.add("FAIL: UserDTO class not found");
        }

        try {
            Class<?> mapperClass = UserMapper.class;
            Method toDTO = mapperClass.getMethod("toDTO", User.class);
            Method toDTOList = mapperClass.getMethod("toDTOList", List.class);

            User user = new User(1, "john", "john@example.com", "secret123", "2024-01-01");
            Object dto = toDTO.invoke(null, user);
            System.out.println("Mapped DTO: " + dto);

            List<User> users = Arrays.asList(user, new User(2, "jane", "jane@example.com", "pwd456", "2024-02-01"));
            Object dtoList = toDTOList.invoke(null, users);
            System.out.println("Mapped list: " + dtoList);
        } catch (NoSuchMethodException e) {
            failures.add("FAIL: UserMapper methods not found: " + e.getMessage());
        }

        if (failures.isEmpty()) {
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Use Java record syntax: record UserDTO(int id, String username, String email) {}",
      "The UserMapper.toDTO method should create a new UserDTO from User getters",
      "Use streams with .map(UserMapper::toDTO) for the list conversion",
      "Records automatically generate toString, equals, hashCode, and accessor methods",
    ],
    concepts: ["record", "DTO", "mapper method", "separation of concerns"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "spring.repository.jpa-queries",
    title: "Spring Data JPA Queries",
    area: "Spring & Spring Boot",
    skill: "Repository",
    difficulty: "Easy",
    description:
      "Define a ProductRepository interface extending a simulated JpaRepository with derived query methods. Implement methods like findByName, findByPriceGreaterThan, and findByCategory. The Main class verifies the interface structure and method signatures using reflection.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

class Product {
    private Long id;
    private String name;
    private double price;
    private String category;
    public Product(Long id, String name, double price, String category) {
        this.id = id; this.name = name; this.price = price; this.category = category;
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public String getCategory() { return category; }
    public String toString() { return "Product{id=" + id + ", name='" + name + "', price=" + price + ", category='" + category + "'}"; }
}

interface JpaRepository<T, ID> {
    Optional<T> findById(ID id);
    List<T> findAll();
    T save(T entity);
    void deleteById(ID id);
}

// TODO: Define ProductRepository interface extending JpaRepository<Product, Long>
// TODO: Add these derived query methods:
//   - Optional<Product> findByName(String name)
//   - List<Product> findByPriceGreaterThan(double price)
//   - List<Product> findByCategory(String category)
//   - List<Product> findByCategoryAndPriceLessThan(String category, double price)

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        try {
            Class<?> repoClass = Class.forName("ProductRepository");

            if (!repoClass.isInterface())
                failures.add("FAIL: ProductRepository should be an interface");

            boolean extendsJpa = false;
            for (Class<?> iface : repoClass.getInterfaces()) {
                if (iface == JpaRepository.class) extendsJpa = true;
            }
            if (!extendsJpa) failures.add("FAIL: ProductRepository should extend JpaRepository");

            String[] expectedMethods = {"findByName", "findByPriceGreaterThan", "findByCategory", "findByCategoryAndPriceLessThan"};
            for (String methodName : expectedMethods) {
                boolean found = false;
                for (Method m : repoClass.getDeclaredMethods()) {
                    if (m.getName().equals(methodName)) { found = true; break; }
                }
                if (!found) failures.add("FAIL: method " + methodName + " not found");
            }

            Method findByName = repoClass.getDeclaredMethod("findByName", String.class);
            if (!findByName.getReturnType().equals(Optional.class))
                failures.add("FAIL: findByName should return Optional");

            Method findByPrice = repoClass.getDeclaredMethod("findByPriceGreaterThan", double.class);
            if (!findByPrice.getReturnType().equals(List.class))
                failures.add("FAIL: findByPriceGreaterThan should return List");

        } catch (ClassNotFoundException e) {
            failures.add("FAIL: ProductRepository interface not found");
        }

        if (failures.isEmpty()) {
            System.out.println("Interface structure validated successfully");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

class Product {
    private Long id;
    private String name;
    private double price;
    private String category;
    public Product(Long id, String name, double price, String category) {
        this.id = id; this.name = name; this.price = price; this.category = category;
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public String getCategory() { return category; }
    public String toString() { return "Product{id=" + id + ", name='" + name + "', price=" + price + ", category='" + category + "'}"; }
}

interface JpaRepository<T, ID> {
    Optional<T> findById(ID id);
    List<T> findAll();
    T save(T entity);
    void deleteById(ID id);
}

interface ProductRepository extends JpaRepository<Product, Long> {
    Optional<Product> findByName(String name);
    List<Product> findByPriceGreaterThan(double price);
    List<Product> findByCategory(String category);
    List<Product> findByCategoryAndPriceLessThan(String category, double price);
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        try {
            Class<?> repoClass = Class.forName("ProductRepository");

            if (!repoClass.isInterface())
                failures.add("FAIL: ProductRepository should be an interface");

            boolean extendsJpa = false;
            for (Class<?> iface : repoClass.getInterfaces()) {
                if (iface == JpaRepository.class) extendsJpa = true;
            }
            if (!extendsJpa) failures.add("FAIL: ProductRepository should extend JpaRepository");

            String[] expectedMethods = {"findByName", "findByPriceGreaterThan", "findByCategory", "findByCategoryAndPriceLessThan"};
            for (String methodName : expectedMethods) {
                boolean found = false;
                for (Method m : repoClass.getDeclaredMethods()) {
                    if (m.getName().equals(methodName)) { found = true; break; }
                }
                if (!found) failures.add("FAIL: method " + methodName + " not found");
            }

            Method findByName = repoClass.getDeclaredMethod("findByName", String.class);
            if (!findByName.getReturnType().equals(Optional.class))
                failures.add("FAIL: findByName should return Optional");

            Method findByPrice = repoClass.getDeclaredMethod("findByPriceGreaterThan", double.class);
            if (!findByPrice.getReturnType().equals(List.class))
                failures.add("FAIL: findByPriceGreaterThan should return List");

        } catch (ClassNotFoundException e) {
            failures.add("FAIL: ProductRepository interface not found");
        }

        if (failures.isEmpty()) {
            System.out.println("Interface structure validated successfully");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Declare ProductRepository as an interface, not a class",
      "Use 'extends JpaRepository<Product, Long>' after the interface name",
      "Spring Data derives queries from method names: findByName searches by the name field",
      "findByCategoryAndPriceLessThan takes two parameters: String category, double price",
    ],
    concepts: ["JpaRepository", "findBy", "derived queries", "Optional<T>"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "spring.repository.custom-jpql",
    title: "Custom JPQL Queries",
    area: "Spring & Spring Boot",
    skill: "Repository",
    difficulty: "Medium",
    description:
      "Add @Query annotated methods to a repository interface with JPQL queries using named parameters. Implement custom finder methods that go beyond what derived queries can express. The Main class verifies the @Query annotations contain valid JPQL-like strings and @Param annotations on parameters.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring/JPA annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface Query { String value(); }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface Param { String value(); }

class Product {
    private Long id;
    private String name;
    private double price;
    private String category;
    public Product(Long id, String name, double price, String category) {
        this.id = id; this.name = name; this.price = price; this.category = category;
    }
}

interface JpaRepository<T, ID> {
    Optional<T> findById(ID id);
    List<T> findAll();
}

// TODO: Define ProductRepository interface extending JpaRepository<Product, Long>
// TODO: Add these @Query methods:
//
//   @Query("SELECT p FROM Product p WHERE p.price BETWEEN :minPrice AND :maxPrice")
//   List<Product> findByPriceRange(@Param("minPrice") double minPrice, @Param("maxPrice") double maxPrice);
//
//   @Query("SELECT p FROM Product p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%'))")
//   List<Product> searchByKeyword(@Param("keyword") String keyword);
//
//   @Query("SELECT p.category, COUNT(p) FROM Product p GROUP BY p.category")
//   List<Object[]> countByCategory();

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        try {
            Class<?> repoClass = Class.forName("ProductRepository");

            if (!repoClass.isInterface())
                failures.add("FAIL: ProductRepository should be an interface");

            Method findByPriceRange = null;
            Method searchByKeyword = null;
            Method countByCategory = null;
            for (Method m : repoClass.getDeclaredMethods()) {
                if (m.getName().equals("findByPriceRange")) findByPriceRange = m;
                if (m.getName().equals("searchByKeyword")) searchByKeyword = m;
                if (m.getName().equals("countByCategory")) countByCategory = m;
            }

            if (findByPriceRange == null) {
                failures.add("FAIL: findByPriceRange not found");
            } else {
                Query q = findByPriceRange.getAnnotation(Query.class);
                if (q == null) failures.add("FAIL: findByPriceRange missing @Query");
                else if (!q.value().contains("BETWEEN")) failures.add("FAIL: findByPriceRange query should use BETWEEN");

                Annotation[][] paramAnns = findByPriceRange.getParameterAnnotations();
                if (paramAnns.length != 2) {
                    failures.add("FAIL: findByPriceRange should have 2 parameters");
                } else {
                    for (int i = 0; i < 2; i++) {
                        boolean hasParam = false;
                        for (Annotation a : paramAnns[i]) {
                            if (a.annotationType() == Param.class) hasParam = true;
                        }
                        if (!hasParam) failures.add("FAIL: parameter " + i + " missing @Param");
                    }
                }
            }

            if (searchByKeyword == null) {
                failures.add("FAIL: searchByKeyword not found");
            } else {
                Query q = searchByKeyword.getAnnotation(Query.class);
                if (q == null) failures.add("FAIL: searchByKeyword missing @Query");
                else if (!q.value().contains("LIKE")) failures.add("FAIL: searchByKeyword query should use LIKE");
            }

            if (countByCategory == null) {
                failures.add("FAIL: countByCategory not found");
            } else {
                Query q = countByCategory.getAnnotation(Query.class);
                if (q == null) failures.add("FAIL: countByCategory missing @Query");
                else if (!q.value().contains("GROUP BY")) failures.add("FAIL: countByCategory query should use GROUP BY");
            }

        } catch (ClassNotFoundException e) {
            failures.add("FAIL: ProductRepository interface not found");
        }

        if (failures.isEmpty()) {
            System.out.println("All JPQL query annotations validated");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring/JPA annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface Query { String value(); }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.PARAMETER) @interface Param { String value(); }

class Product {
    private Long id;
    private String name;
    private double price;
    private String category;
    public Product(Long id, String name, double price, String category) {
        this.id = id; this.name = name; this.price = price; this.category = category;
    }
}

interface JpaRepository<T, ID> {
    Optional<T> findById(ID id);
    List<T> findAll();
}

interface ProductRepository extends JpaRepository<Product, Long> {
    @Query("SELECT p FROM Product p WHERE p.price BETWEEN :minPrice AND :maxPrice")
    List<Product> findByPriceRange(@Param("minPrice") double minPrice, @Param("maxPrice") double maxPrice);

    @Query("SELECT p FROM Product p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Product> searchByKeyword(@Param("keyword") String keyword);

    @Query("SELECT p.category, COUNT(p) FROM Product p GROUP BY p.category")
    List<Object[]> countByCategory();
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        try {
            Class<?> repoClass = Class.forName("ProductRepository");

            if (!repoClass.isInterface())
                failures.add("FAIL: ProductRepository should be an interface");

            Method findByPriceRange = null;
            Method searchByKeyword = null;
            Method countByCategory = null;
            for (Method m : repoClass.getDeclaredMethods()) {
                if (m.getName().equals("findByPriceRange")) findByPriceRange = m;
                if (m.getName().equals("searchByKeyword")) searchByKeyword = m;
                if (m.getName().equals("countByCategory")) countByCategory = m;
            }

            if (findByPriceRange == null) {
                failures.add("FAIL: findByPriceRange not found");
            } else {
                Query q = findByPriceRange.getAnnotation(Query.class);
                if (q == null) failures.add("FAIL: findByPriceRange missing @Query");
                else if (!q.value().contains("BETWEEN")) failures.add("FAIL: findByPriceRange query should use BETWEEN");

                Annotation[][] paramAnns = findByPriceRange.getParameterAnnotations();
                if (paramAnns.length != 2) {
                    failures.add("FAIL: findByPriceRange should have 2 parameters");
                } else {
                    for (int i = 0; i < 2; i++) {
                        boolean hasParam = false;
                        for (Annotation a : paramAnns[i]) {
                            if (a.annotationType() == Param.class) hasParam = true;
                        }
                        if (!hasParam) failures.add("FAIL: parameter " + i + " missing @Param");
                    }
                }
            }

            if (searchByKeyword == null) {
                failures.add("FAIL: searchByKeyword not found");
            } else {
                Query q = searchByKeyword.getAnnotation(Query.class);
                if (q == null) failures.add("FAIL: searchByKeyword missing @Query");
                else if (!q.value().contains("LIKE")) failures.add("FAIL: searchByKeyword query should use LIKE");
            }

            if (countByCategory == null) {
                failures.add("FAIL: countByCategory not found");
            } else {
                Query q = countByCategory.getAnnotation(Query.class);
                if (q == null) failures.add("FAIL: countByCategory missing @Query");
                else if (!q.value().contains("GROUP BY")) failures.add("FAIL: countByCategory query should use GROUP BY");
            }

        } catch (ClassNotFoundException e) {
            failures.add("FAIL: ProductRepository interface not found");
        }

        if (failures.isEmpty()) {
            System.out.println("All JPQL query annotations validated");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Define ProductRepository as an interface extending JpaRepository<Product, Long>",
      "Use @Query(\"SELECT p FROM Product p WHERE ...\") to define JPQL queries",
      "Use @Param(\"paramName\") on method parameters to bind named parameters",
      "JPQL uses entity class names (Product) not table names, and field names not column names",
    ],
    concepts: ["@Query", "JPQL", "named parameters"],
    timeEstimate: "12 min",
    executionType: "java",
  },
  {
    id: "spring.orm.entity-mapping",
    title: "Entity Mapping",
    area: "Spring & Spring Boot",
    skill: "ORM",
    difficulty: "Easy",
    description:
      "Create a Product entity class with proper JPA annotations: @Entity on the class, @Id and @GeneratedValue on the id field, and @Column annotations on other fields. The Main class uses reflection to verify all annotations are correctly applied.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated JPA annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Entity { String name() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Table { String name() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface Id {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface GeneratedValue { String strategy() default "AUTO"; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface Column { String name() default ""; boolean nullable() default true; int length() default 255; }

// TODO: Add @Entity annotation
// TODO: Add @Table(name = "products") annotation
class Product {
    // TODO: Add @Id and @GeneratedValue(strategy = "IDENTITY") annotations
    private Long id;

    // TODO: Add @Column(name = "product_name", nullable = false, length = 100)
    private String name;

    // TODO: Add @Column(nullable = false)
    private double price;

    // TODO: Add @Column(length = 500)
    private String description;

    public Product() {}
    public Product(String name, double price, String description) {
        this.name = name; this.price = price; this.description = description;
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public String getDescription() { return description; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = Product.class;

        if (!clazz.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Product missing @Entity");
        if (!clazz.isAnnotationPresent(Table.class))
            failures.add("FAIL: Product missing @Table");
        else if (!clazz.getAnnotation(Table.class).name().equals("products"))
            failures.add("FAIL: @Table name should be 'products'");

        Field idField = clazz.getDeclaredField("id");
        if (!idField.isAnnotationPresent(Id.class))
            failures.add("FAIL: id field missing @Id");
        if (!idField.isAnnotationPresent(GeneratedValue.class))
            failures.add("FAIL: id field missing @GeneratedValue");

        Field nameField = clazz.getDeclaredField("name");
        if (!nameField.isAnnotationPresent(Column.class))
            failures.add("FAIL: name field missing @Column");
        else {
            Column col = nameField.getAnnotation(Column.class);
            if (!col.name().equals("product_name")) failures.add("FAIL: name @Column name should be 'product_name'");
            if (col.nullable()) failures.add("FAIL: name @Column nullable should be false");
            if (col.length() != 100) failures.add("FAIL: name @Column length should be 100");
        }

        Field priceField = clazz.getDeclaredField("price");
        if (!priceField.isAnnotationPresent(Column.class))
            failures.add("FAIL: price field missing @Column");
        else if (priceField.getAnnotation(Column.class).nullable())
            failures.add("FAIL: price @Column nullable should be false");

        Field descField = clazz.getDeclaredField("description");
        if (!descField.isAnnotationPresent(Column.class))
            failures.add("FAIL: description field missing @Column");
        else if (descField.getAnnotation(Column.class).length() != 500)
            failures.add("FAIL: description @Column length should be 500");

        if (failures.isEmpty()) {
            Product p = new Product("Laptop", 999.99, "A powerful laptop");
            System.out.println("Entity created: " + p.getName() + " $" + p.getPrice());
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated JPA annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Entity { String name() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Table { String name() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface Id {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface GeneratedValue { String strategy() default "AUTO"; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface Column { String name() default ""; boolean nullable() default true; int length() default 255; }

@Entity
@Table(name = "products")
class Product {
    @Id
    @GeneratedValue(strategy = "IDENTITY")
    private Long id;

    @Column(name = "product_name", nullable = false, length = 100)
    private String name;

    @Column(nullable = false)
    private double price;

    @Column(length = 500)
    private String description;

    public Product() {}
    public Product(String name, double price, String description) {
        this.name = name; this.price = price; this.description = description;
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public String getDescription() { return description; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = Product.class;

        if (!clazz.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Product missing @Entity");
        if (!clazz.isAnnotationPresent(Table.class))
            failures.add("FAIL: Product missing @Table");
        else if (!clazz.getAnnotation(Table.class).name().equals("products"))
            failures.add("FAIL: @Table name should be 'products'");

        Field idField = clazz.getDeclaredField("id");
        if (!idField.isAnnotationPresent(Id.class))
            failures.add("FAIL: id field missing @Id");
        if (!idField.isAnnotationPresent(GeneratedValue.class))
            failures.add("FAIL: id field missing @GeneratedValue");

        Field nameField = clazz.getDeclaredField("name");
        if (!nameField.isAnnotationPresent(Column.class))
            failures.add("FAIL: name field missing @Column");
        else {
            Column col = nameField.getAnnotation(Column.class);
            if (!col.name().equals("product_name")) failures.add("FAIL: name @Column name should be 'product_name'");
            if (col.nullable()) failures.add("FAIL: name @Column nullable should be false");
            if (col.length() != 100) failures.add("FAIL: name @Column length should be 100");
        }

        Field priceField = clazz.getDeclaredField("price");
        if (!priceField.isAnnotationPresent(Column.class))
            failures.add("FAIL: price field missing @Column");
        else if (priceField.getAnnotation(Column.class).nullable())
            failures.add("FAIL: price @Column nullable should be false");

        Field descField = clazz.getDeclaredField("description");
        if (!descField.isAnnotationPresent(Column.class))
            failures.add("FAIL: description field missing @Column");
        else if (descField.getAnnotation(Column.class).length() != 500)
            failures.add("FAIL: description @Column length should be 500");

        if (failures.isEmpty()) {
            Product p = new Product("Laptop", 999.99, "A powerful laptop");
            System.out.println("Entity created: " + p.getName() + " $" + p.getPrice());
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @Entity and @Table(name = \"products\") above the Product class",
      "Add @Id and @GeneratedValue(strategy = \"IDENTITY\") above the id field",
      "Use @Column(name = \"product_name\", nullable = false, length = 100) for the name field",
      "@Column(nullable = false) makes a field required in the database",
    ],
    concepts: ["@Entity", "@Id", "@GeneratedValue", "@Column"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "spring.orm.one-to-many",
    title: "One-to-Many Relationship",
    area: "Spring & Spring Boot",
    skill: "ORM",
    difficulty: "Medium",
    description:
      "Create Department and Employee entities with a bidirectional @OneToMany/@ManyToOne relationship. A Department has many Employees, and each Employee belongs to one Department. Use @JoinColumn to specify the foreign key. The Main class verifies the relationship annotations using reflection.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated JPA annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Entity {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface Id {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface GeneratedValue {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface OneToMany { String mappedBy() default ""; String cascade() default "ALL"; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface ManyToOne {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface JoinColumn { String name() default ""; }

// TODO: Add @Entity annotation
class Department {
    // TODO: Add @Id and @GeneratedValue
    private Long id;
    private String name;

    // TODO: Add @OneToMany(mappedBy = "department", cascade = "ALL")
    private List<Employee> employees = new ArrayList<>();

    public Department() {}
    public Department(String name) { this.name = name; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public List<Employee> getEmployees() { return employees; }
    public void addEmployee(Employee emp) { employees.add(emp); emp.setDepartment(this); }
}

// TODO: Add @Entity annotation
class Employee {
    // TODO: Add @Id and @GeneratedValue
    private Long id;
    private String name;

    // TODO: Add @ManyToOne annotation
    // TODO: Add @JoinColumn(name = "department_id")
    private Department department;

    public Employee() {}
    public Employee(String name) { this.name = name; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public Department getDepartment() { return department; }
    public void setDepartment(Department dept) { this.department = dept; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        Class<?> deptClass = Department.class;
        Class<?> empClass = Employee.class;

        if (!deptClass.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Department missing @Entity");
        if (!empClass.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Employee missing @Entity");

        Field deptId = deptClass.getDeclaredField("id");
        if (!deptId.isAnnotationPresent(Id.class)) failures.add("FAIL: Department.id missing @Id");

        Field empId = empClass.getDeclaredField("id");
        if (!empId.isAnnotationPresent(Id.class)) failures.add("FAIL: Employee.id missing @Id");

        Field employeesField = deptClass.getDeclaredField("employees");
        if (!employeesField.isAnnotationPresent(OneToMany.class))
            failures.add("FAIL: employees field missing @OneToMany");
        else if (!employeesField.getAnnotation(OneToMany.class).mappedBy().equals("department"))
            failures.add("FAIL: @OneToMany mappedBy should be 'department'");

        Field deptField = empClass.getDeclaredField("department");
        if (!deptField.isAnnotationPresent(ManyToOne.class))
            failures.add("FAIL: department field missing @ManyToOne");
        if (!deptField.isAnnotationPresent(JoinColumn.class))
            failures.add("FAIL: department field missing @JoinColumn");
        else if (!deptField.getAnnotation(JoinColumn.class).name().equals("department_id"))
            failures.add("FAIL: @JoinColumn name should be 'department_id'");

        if (failures.isEmpty()) {
            Department dept = new Department("Engineering");
            dept.addEmployee(new Employee("Alice"));
            dept.addEmployee(new Employee("Bob"));
            System.out.println("Department: " + dept.getName() + " has " + dept.getEmployees().size() + " employees");
            System.out.println("Employee dept: " + dept.getEmployees().get(0).getDepartment().getName());
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated JPA annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Entity {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface Id {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface GeneratedValue {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface OneToMany { String mappedBy() default ""; String cascade() default "ALL"; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface ManyToOne {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface JoinColumn { String name() default ""; }

@Entity
class Department {
    @Id
    @GeneratedValue
    private Long id;
    private String name;

    @OneToMany(mappedBy = "department", cascade = "ALL")
    private List<Employee> employees = new ArrayList<>();

    public Department() {}
    public Department(String name) { this.name = name; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public List<Employee> getEmployees() { return employees; }
    public void addEmployee(Employee emp) { employees.add(emp); emp.setDepartment(this); }
}

@Entity
class Employee {
    @Id
    @GeneratedValue
    private Long id;
    private String name;

    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;

    public Employee() {}
    public Employee(String name) { this.name = name; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public Department getDepartment() { return department; }
    public void setDepartment(Department dept) { this.department = dept; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        Class<?> deptClass = Department.class;
        Class<?> empClass = Employee.class;

        if (!deptClass.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Department missing @Entity");
        if (!empClass.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Employee missing @Entity");

        Field deptId = deptClass.getDeclaredField("id");
        if (!deptId.isAnnotationPresent(Id.class)) failures.add("FAIL: Department.id missing @Id");

        Field empId = empClass.getDeclaredField("id");
        if (!empId.isAnnotationPresent(Id.class)) failures.add("FAIL: Employee.id missing @Id");

        Field employeesField = deptClass.getDeclaredField("employees");
        if (!employeesField.isAnnotationPresent(OneToMany.class))
            failures.add("FAIL: employees field missing @OneToMany");
        else if (!employeesField.getAnnotation(OneToMany.class).mappedBy().equals("department"))
            failures.add("FAIL: @OneToMany mappedBy should be 'department'");

        Field deptField = empClass.getDeclaredField("department");
        if (!deptField.isAnnotationPresent(ManyToOne.class))
            failures.add("FAIL: department field missing @ManyToOne");
        if (!deptField.isAnnotationPresent(JoinColumn.class))
            failures.add("FAIL: department field missing @JoinColumn");
        else if (!deptField.getAnnotation(JoinColumn.class).name().equals("department_id"))
            failures.add("FAIL: @JoinColumn name should be 'department_id'");

        if (failures.isEmpty()) {
            Department dept = new Department("Engineering");
            dept.addEmployee(new Employee("Alice"));
            dept.addEmployee(new Employee("Bob"));
            System.out.println("Department: " + dept.getName() + " has " + dept.getEmployees().size() + " employees");
            System.out.println("Employee dept: " + dept.getEmployees().get(0).getDepartment().getName());
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @Entity to both Department and Employee classes",
      "Use @OneToMany(mappedBy = \"department\", cascade = \"ALL\") on the employees list in Department",
      "Use @ManyToOne and @JoinColumn(name = \"department_id\") on the department field in Employee",
      "The mappedBy value must match the field name in the Employee class that references Department",
    ],
    concepts: ["@OneToMany", "@ManyToOne", "@JoinColumn", "cascade"],
    timeEstimate: "15 min",
    executionType: "java",
  },
  {
    id: "spring.orm.many-to-many",
    title: "Many-to-Many Relationship",
    area: "Spring & Spring Boot",
    skill: "ORM",
    difficulty: "Hard",
    description:
      "Create Student and Course entities with a bidirectional @ManyToMany relationship using @JoinTable. A Student can enroll in many Courses, and a Course can have many Students. Use @JoinTable to define the join table with join columns. The Main class verifies the relationship annotations.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated JPA annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Entity {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface Id {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface GeneratedValue {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface ManyToMany { String mappedBy() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface JoinTable { String name() default ""; String joinColumns() default ""; String inverseJoinColumns() default ""; }

// TODO: Add @Entity annotation
class Student {
    // TODO: Add @Id and @GeneratedValue
    private Long id;
    private String name;

    // TODO: Add @ManyToMany
    // TODO: Add @JoinTable(name = "student_course", joinColumns = "student_id", inverseJoinColumns = "course_id")
    private Set<Course> courses = new HashSet<>();

    public Student() {}
    public Student(String name) { this.name = name; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public Set<Course> getCourses() { return courses; }
    public void enrollIn(Course course) { courses.add(course); course.getStudents().add(this); }
}

// TODO: Add @Entity annotation
class Course {
    // TODO: Add @Id and @GeneratedValue
    private Long id;
    private String title;
    private int credits;

    // TODO: Add @ManyToMany(mappedBy = "courses")
    private Set<Student> students = new HashSet<>();

    public Course() {}
    public Course(String title, int credits) { this.title = title; this.credits = credits; }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public int getCredits() { return credits; }
    public Set<Student> getStudents() { return students; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        Class<?> studentClass = Student.class;
        Class<?> courseClass = Course.class;

        if (!studentClass.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Student missing @Entity");
        if (!courseClass.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Course missing @Entity");

        Field studentId = studentClass.getDeclaredField("id");
        if (!studentId.isAnnotationPresent(Id.class)) failures.add("FAIL: Student.id missing @Id");

        Field courseId = courseClass.getDeclaredField("id");
        if (!courseId.isAnnotationPresent(Id.class)) failures.add("FAIL: Course.id missing @Id");

        Field coursesField = studentClass.getDeclaredField("courses");
        if (!coursesField.isAnnotationPresent(ManyToMany.class))
            failures.add("FAIL: courses field missing @ManyToMany");
        if (!coursesField.isAnnotationPresent(JoinTable.class))
            failures.add("FAIL: courses field missing @JoinTable");
        else {
            JoinTable jt = coursesField.getAnnotation(JoinTable.class);
            if (!jt.name().equals("student_course"))
                failures.add("FAIL: @JoinTable name should be 'student_course'");
            if (!jt.joinColumns().equals("student_id"))
                failures.add("FAIL: @JoinTable joinColumns should be 'student_id'");
            if (!jt.inverseJoinColumns().equals("course_id"))
                failures.add("FAIL: @JoinTable inverseJoinColumns should be 'course_id'");
        }

        Field studentsField = courseClass.getDeclaredField("students");
        if (!studentsField.isAnnotationPresent(ManyToMany.class))
            failures.add("FAIL: students field missing @ManyToMany");
        else if (!studentsField.getAnnotation(ManyToMany.class).mappedBy().equals("courses"))
            failures.add("FAIL: @ManyToMany mappedBy should be 'courses'");

        if (failures.isEmpty()) {
            Student s1 = new Student("Alice");
            Student s2 = new Student("Bob");
            Course c1 = new Course("Java 101", 3);
            Course c2 = new Course("Spring Boot", 4);
            s1.enrollIn(c1);
            s1.enrollIn(c2);
            s2.enrollIn(c1);
            System.out.println(s1.getName() + " enrolled in " + s1.getCourses().size() + " courses");
            System.out.println(c1.getTitle() + " has " + c1.getStudents().size() + " students");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated JPA annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Entity {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface Id {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface GeneratedValue {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface ManyToMany { String mappedBy() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD) @interface JoinTable { String name() default ""; String joinColumns() default ""; String inverseJoinColumns() default ""; }

@Entity
class Student {
    @Id
    @GeneratedValue
    private Long id;
    private String name;

    @ManyToMany
    @JoinTable(name = "student_course", joinColumns = "student_id", inverseJoinColumns = "course_id")
    private Set<Course> courses = new HashSet<>();

    public Student() {}
    public Student(String name) { this.name = name; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public Set<Course> getCourses() { return courses; }
    public void enrollIn(Course course) { courses.add(course); course.getStudents().add(this); }
}

@Entity
class Course {
    @Id
    @GeneratedValue
    private Long id;
    private String title;
    private int credits;

    @ManyToMany(mappedBy = "courses")
    private Set<Student> students = new HashSet<>();

    public Course() {}
    public Course(String title, int credits) { this.title = title; this.credits = credits; }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public int getCredits() { return credits; }
    public Set<Student> getStudents() { return students; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();

        Class<?> studentClass = Student.class;
        Class<?> courseClass = Course.class;

        if (!studentClass.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Student missing @Entity");
        if (!courseClass.isAnnotationPresent(Entity.class))
            failures.add("FAIL: Course missing @Entity");

        Field studentId = studentClass.getDeclaredField("id");
        if (!studentId.isAnnotationPresent(Id.class)) failures.add("FAIL: Student.id missing @Id");

        Field courseId = courseClass.getDeclaredField("id");
        if (!courseId.isAnnotationPresent(Id.class)) failures.add("FAIL: Course.id missing @Id");

        Field coursesField = studentClass.getDeclaredField("courses");
        if (!coursesField.isAnnotationPresent(ManyToMany.class))
            failures.add("FAIL: courses field missing @ManyToMany");
        if (!coursesField.isAnnotationPresent(JoinTable.class))
            failures.add("FAIL: courses field missing @JoinTable");
        else {
            JoinTable jt = coursesField.getAnnotation(JoinTable.class);
            if (!jt.name().equals("student_course"))
                failures.add("FAIL: @JoinTable name should be 'student_course'");
            if (!jt.joinColumns().equals("student_id"))
                failures.add("FAIL: @JoinTable joinColumns should be 'student_id'");
            if (!jt.inverseJoinColumns().equals("course_id"))
                failures.add("FAIL: @JoinTable inverseJoinColumns should be 'course_id'");
        }

        Field studentsField = courseClass.getDeclaredField("students");
        if (!studentsField.isAnnotationPresent(ManyToMany.class))
            failures.add("FAIL: students field missing @ManyToMany");
        else if (!studentsField.getAnnotation(ManyToMany.class).mappedBy().equals("courses"))
            failures.add("FAIL: @ManyToMany mappedBy should be 'courses'");

        if (failures.isEmpty()) {
            Student s1 = new Student("Alice");
            Student s2 = new Student("Bob");
            Course c1 = new Course("Java 101", 3);
            Course c2 = new Course("Spring Boot", 4);
            s1.enrollIn(c1);
            s1.enrollIn(c2);
            s2.enrollIn(c1);
            System.out.println(s1.getName() + " enrolled in " + s1.getCourses().size() + " courses");
            System.out.println(c1.getTitle() + " has " + c1.getStudents().size() + " students");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @Entity to both Student and Course classes",
      "The owning side (Student) gets @ManyToMany and @JoinTable",
      "Use @JoinTable(name = \"student_course\", joinColumns = \"student_id\", inverseJoinColumns = \"course_id\")",
      "The inverse side (Course) uses @ManyToMany(mappedBy = \"courses\") referencing the field name in Student",
    ],
    concepts: ["@ManyToMany", "@JoinTable", "bidirectional"],
    timeEstimate: "15 min",
    executionType: "java",
  },
  {
    id: "spring.caching.basic-caching",
    title: "Basic Caching",
    area: "Spring & Spring Boot",
    skill: "Caching",
    difficulty: "Easy",
    description:
      "Annotate a service class with @Cacheable on an expensive lookup method. Create a ProductService with a findById method that simulates an expensive database call. The @Cacheable annotation should specify a cache name. The Main class verifies the annotation and demonstrates that caching would prevent redundant calls.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Service {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface EnableCaching {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface Cacheable { String value() default ""; String key() default ""; }

class Product {
    private Long id;
    private String name;
    private double price;
    public Product(Long id, String name, double price) { this.id = id; this.name = name; this.price = price; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public String toString() { return "Product{id=" + id + ", name='" + name + "', price=" + price + "}"; }
}

// TODO: Add @Service annotation
// TODO: Add @EnableCaching annotation
class ProductService {
    private int callCount = 0;
    private Map<Long, Product> database = new HashMap<>();

    public ProductService() {
        database.put(1L, new Product(1L, "Laptop", 999.99));
        database.put(2L, new Product(2L, "Phone", 699.99));
        database.put(3L, new Product(3L, "Tablet", 499.99));
    }

    // TODO: Add @Cacheable(value = "products", key = "#id")
    // TODO: Implement findById that increments callCount and returns the product from database
    public Product findById(Long id) {
        return null;
    }

    public int getCallCount() { return callCount; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = ProductService.class;

        if (!clazz.isAnnotationPresent(Service.class))
            failures.add("FAIL: ProductService missing @Service");
        if (!clazz.isAnnotationPresent(EnableCaching.class))
            failures.add("FAIL: ProductService missing @EnableCaching");

        Method findById = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("findById")) { findById = m; break; }
        }

        if (findById == null) {
            failures.add("FAIL: method findById not found");
        } else {
            if (!findById.isAnnotationPresent(Cacheable.class))
                failures.add("FAIL: findById missing @Cacheable");
            else {
                Cacheable c = findById.getAnnotation(Cacheable.class);
                if (!c.value().equals("products"))
                    failures.add("FAIL: @Cacheable value should be 'products'");
            }
        }

        if (failures.isEmpty()) {
            ProductService service = new ProductService();
            Product p1 = service.findById(1L);
            Product p2 = service.findById(1L);
            System.out.println("First call: " + p1);
            System.out.println("Second call: " + p2);
            System.out.println("Total DB calls: " + service.getCallCount());
            System.out.println("(With Spring caching, second call would be cached)");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Service {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface EnableCaching {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface Cacheable { String value() default ""; String key() default ""; }

class Product {
    private Long id;
    private String name;
    private double price;
    public Product(Long id, String name, double price) { this.id = id; this.name = name; this.price = price; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public String toString() { return "Product{id=" + id + ", name='" + name + "', price=" + price + "}"; }
}

@Service
@EnableCaching
class ProductService {
    private int callCount = 0;
    private Map<Long, Product> database = new HashMap<>();

    public ProductService() {
        database.put(1L, new Product(1L, "Laptop", 999.99));
        database.put(2L, new Product(2L, "Phone", 699.99));
        database.put(3L, new Product(3L, "Tablet", 499.99));
    }

    @Cacheable(value = "products", key = "#id")
    public Product findById(Long id) {
        callCount++;
        return database.get(id);
    }

    public int getCallCount() { return callCount; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = ProductService.class;

        if (!clazz.isAnnotationPresent(Service.class))
            failures.add("FAIL: ProductService missing @Service");
        if (!clazz.isAnnotationPresent(EnableCaching.class))
            failures.add("FAIL: ProductService missing @EnableCaching");

        Method findById = null;
        for (Method m : clazz.getDeclaredMethods()) {
            if (m.getName().equals("findById")) { findById = m; break; }
        }

        if (findById == null) {
            failures.add("FAIL: method findById not found");
        } else {
            if (!findById.isAnnotationPresent(Cacheable.class))
                failures.add("FAIL: findById missing @Cacheable");
            else {
                Cacheable c = findById.getAnnotation(Cacheable.class);
                if (!c.value().equals("products"))
                    failures.add("FAIL: @Cacheable value should be 'products'");
            }
        }

        if (failures.isEmpty()) {
            ProductService service = new ProductService();
            Product p1 = service.findById(1L);
            Product p2 = service.findById(1L);
            System.out.println("First call: " + p1);
            System.out.println("Second call: " + p2);
            System.out.println("Total DB calls: " + service.getCallCount());
            System.out.println("(With Spring caching, second call would be cached)");
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @Service and @EnableCaching annotations to the ProductService class",
      "Add @Cacheable(value = \"products\", key = \"#id\") above the findById method",
      "In findById, increment callCount and return database.get(id)",
      "In real Spring, @Cacheable would intercept repeated calls and return cached results",
    ],
    concepts: ["@Cacheable", "@EnableCaching", "CacheManager"],
    timeEstimate: "10 min",
    executionType: "java",
  },
  {
    id: "spring.caching.cache-eviction",
    title: "Cache Eviction",
    area: "Spring & Spring Boot",
    skill: "Caching",
    difficulty: "Medium",
    description:
      "Add @CacheEvict and @CachePut annotations to service methods. Create an InventoryService with methods to update items (using @CachePut to refresh cache) and delete items (using @CacheEvict to remove from cache). The Main class verifies all caching annotations are correctly applied.",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Service {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface Cacheable { String value() default ""; String key() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface CachePut { String value() default ""; String key() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface CacheEvict { String value() default ""; String key() default ""; boolean allEntries() default false; }

class InventoryItem {
    private Long id;
    private String name;
    private int quantity;
    public InventoryItem(Long id, String name, int quantity) { this.id = id; this.name = name; this.quantity = quantity; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public String toString() { return "Item{id=" + id + ", name='" + name + "', qty=" + quantity + "}"; }
}

// TODO: Add @Service annotation
class InventoryService {
    private Map<Long, InventoryItem> store = new HashMap<>();

    public InventoryService() {
        store.put(1L, new InventoryItem(1L, "Widget", 100));
        store.put(2L, new InventoryItem(2L, "Gadget", 50));
    }

    // TODO: Add @Cacheable(value = "inventory", key = "#id")
    public InventoryItem findById(Long id) {
        return store.get(id);
    }

    // TODO: Add @CachePut(value = "inventory", key = "#item.id")
    // TODO: Implement updateItem that saves the item to store and returns it
    public InventoryItem updateItem(InventoryItem item) {
        return null;
    }

    // TODO: Add @CacheEvict(value = "inventory", key = "#id")
    // TODO: Implement deleteItem that removes from store
    public void deleteItem(Long id) {
    }

    // TODO: Add @CacheEvict(value = "inventory", allEntries = true)
    // TODO: Implement clearAll that clears the store
    public void clearAll() {
    }

    public int storeSize() { return store.size(); }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = InventoryService.class;

        if (!clazz.isAnnotationPresent(Service.class))
            failures.add("FAIL: InventoryService missing @Service");

        Method findById = null, updateItem = null, deleteItem = null, clearAll = null;
        for (Method m : clazz.getDeclaredMethods()) {
            switch (m.getName()) {
                case "findById": findById = m; break;
                case "updateItem": updateItem = m; break;
                case "deleteItem": deleteItem = m; break;
                case "clearAll": clearAll = m; break;
            }
        }

        if (findById == null || !findById.isAnnotationPresent(Cacheable.class))
            failures.add("FAIL: findById missing or missing @Cacheable");

        if (updateItem == null) {
            failures.add("FAIL: updateItem not found");
        } else if (!updateItem.isAnnotationPresent(CachePut.class)) {
            failures.add("FAIL: updateItem missing @CachePut");
        }

        if (deleteItem == null) {
            failures.add("FAIL: deleteItem not found");
        } else if (!deleteItem.isAnnotationPresent(CacheEvict.class)) {
            failures.add("FAIL: deleteItem missing @CacheEvict");
        }

        if (clearAll == null) {
            failures.add("FAIL: clearAll not found");
        } else if (!clearAll.isAnnotationPresent(CacheEvict.class)) {
            failures.add("FAIL: clearAll missing @CacheEvict");
        } else if (!clearAll.getAnnotation(CacheEvict.class).allEntries()) {
            failures.add("FAIL: clearAll @CacheEvict should have allEntries=true");
        }

        if (failures.isEmpty()) {
            InventoryService service = new InventoryService();
            System.out.println("Find: " + service.findById(1L));
            InventoryItem updated = new InventoryItem(1L, "Widget Pro", 200);
            System.out.println("Update: " + service.updateItem(updated));
            System.out.println("After update: " + service.findById(1L));
            service.deleteItem(2L);
            System.out.println("After delete, store size: " + service.storeSize());
            service.clearAll();
            System.out.println("After clearAll, store size: " + service.storeSize());
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    solutionCode: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// Simulated Spring annotations
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE) @interface Service {}
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface Cacheable { String value() default ""; String key() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface CachePut { String value() default ""; String key() default ""; }
@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD) @interface CacheEvict { String value() default ""; String key() default ""; boolean allEntries() default false; }

class InventoryItem {
    private Long id;
    private String name;
    private int quantity;
    public InventoryItem(Long id, String name, int quantity) { this.id = id; this.name = name; this.quantity = quantity; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public String toString() { return "Item{id=" + id + ", name='" + name + "', qty=" + quantity + "}"; }
}

@Service
class InventoryService {
    private Map<Long, InventoryItem> store = new HashMap<>();

    public InventoryService() {
        store.put(1L, new InventoryItem(1L, "Widget", 100));
        store.put(2L, new InventoryItem(2L, "Gadget", 50));
    }

    @Cacheable(value = "inventory", key = "#id")
    public InventoryItem findById(Long id) {
        return store.get(id);
    }

    @CachePut(value = "inventory", key = "#item.id")
    public InventoryItem updateItem(InventoryItem item) {
        store.put(item.getId(), item);
        return item;
    }

    @CacheEvict(value = "inventory", key = "#id")
    public void deleteItem(Long id) {
        store.remove(id);
    }

    @CacheEvict(value = "inventory", allEntries = true)
    public void clearAll() {
        store.clear();
    }

    public int storeSize() { return store.size(); }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> failures = new ArrayList<>();
        Class<?> clazz = InventoryService.class;

        if (!clazz.isAnnotationPresent(Service.class))
            failures.add("FAIL: InventoryService missing @Service");

        Method findById = null, updateItem = null, deleteItem = null, clearAll = null;
        for (Method m : clazz.getDeclaredMethods()) {
            switch (m.getName()) {
                case "findById": findById = m; break;
                case "updateItem": updateItem = m; break;
                case "deleteItem": deleteItem = m; break;
                case "clearAll": clearAll = m; break;
            }
        }

        if (findById == null || !findById.isAnnotationPresent(Cacheable.class))
            failures.add("FAIL: findById missing or missing @Cacheable");

        if (updateItem == null) {
            failures.add("FAIL: updateItem not found");
        } else if (!updateItem.isAnnotationPresent(CachePut.class)) {
            failures.add("FAIL: updateItem missing @CachePut");
        }

        if (deleteItem == null) {
            failures.add("FAIL: deleteItem not found");
        } else if (!deleteItem.isAnnotationPresent(CacheEvict.class)) {
            failures.add("FAIL: deleteItem missing @CacheEvict");
        }

        if (clearAll == null) {
            failures.add("FAIL: clearAll not found");
        } else if (!clearAll.isAnnotationPresent(CacheEvict.class)) {
            failures.add("FAIL: clearAll missing @CacheEvict");
        } else if (!clearAll.getAnnotation(CacheEvict.class).allEntries()) {
            failures.add("FAIL: clearAll @CacheEvict should have allEntries=true");
        }

        if (failures.isEmpty()) {
            InventoryService service = new InventoryService();
            System.out.println("Find: " + service.findById(1L));
            InventoryItem updated = new InventoryItem(1L, "Widget Pro", 200);
            System.out.println("Update: " + service.updateItem(updated));
            System.out.println("After update: " + service.findById(1L));
            service.deleteItem(2L);
            System.out.println("After delete, store size: " + service.storeSize());
            service.clearAll();
            System.out.println("After clearAll, store size: " + service.storeSize());
            System.out.println("PASS: all checks passed");
        } else {
            for (String f : failures) System.out.println(f);
        }
    }
}`,
    hints: [
      "Add @Service to the InventoryService class",
      "@CachePut updates the cache entry after the method executes - use it on updateItem",
      "@CacheEvict removes entries from cache - use it on deleteItem with a specific key",
      "Use @CacheEvict(value = \"inventory\", allEntries = true) on clearAll to evict all cache entries",
    ],
    concepts: ["@CacheEvict", "@CachePut", "allEntries", "TTL"],
    timeEstimate: "12 min",
    executionType: "java",
  },
];
