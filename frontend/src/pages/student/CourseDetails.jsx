import { useState, useCallback, useMemo, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { QUIZZES } from '../../data/quizData'
import { getCourses } from '../../services/api'
import './StudentModern.css'
import './CourseDetails.css'

const COURSE_DETAILS = {
    'java-pro': {
        title: 'Java Programming Masterclass',
        subject: 'CSE',
        level: 'Professional',
        rating: 4.8,
        students: 12500,
        duration: '40h',
        lastUpdated: 'January 2026',
        intro: 'Master Java from scratch to advanced. This comprehensive course covers everything from core Java concepts to advanced topics like multithreading, streams, and modern Java features.',
        whatYouLearn: [
            'Object-Oriented Programming principles and design patterns',
            'Java Collections Framework and data structures',
            'Multithreading and concurrent programming',
            'Java Streams API and functional programming',
            'Exception handling and best practices',
            'File I/O and serialization',
            'JDBC and database connectivity',
            'Building real-world applications'
        ],
        videoLectures: [
            { title: 'Java Basics - Variables & Data Types', duration: '15:20', videoUrl: 'https://www.youtube.com/embed/eIrMbAQSU34' },
            { title: 'Control Flow Statements', duration: '22:15', videoUrl: 'https://www.youtube.com/embed/ldYLYRNaucM' },
            { title: 'OOPs In-Depth', duration: '45:00', videoUrl: 'https://www.youtube.com/embed/6T_HgnjoYwM' },
            { title: 'Collections Framework', duration: '38:30', videoUrl: 'https://www.youtube.com/embed/rzA7UJ-hQn4' },
            { title: 'Multithreading Mastery', duration: '52:10', videoUrl: 'https://www.youtube.com/embed/r_MbozD32eo' },
            { title: 'Streams & Lambda Expressions', duration: '41:25', videoUrl: 'https://www.youtube.com/embed/t1-YZ6bF-g0' }
        ],
        referralLinks: [
            { title: 'Official Java Documentation', url: 'https://docs.oracle.com/en/java/' },
            { title: 'GeeksforGeeks Java', url: 'https://www.geeksforgeeks.org/java/' },
            { title: 'Java Code Examples', url: 'https://www.programiz.com/java-programming' }
        ],
        syllabus: [
            {
                title: 'Week 1: Java Ecosystem & Environment Setup',
                content: 'Java is a high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible. This week, we explore the core ecosystem: JVM (Java Virtual Machine), JRE (Java Runtime Environment), and JDK (Java Development Kit). We dive into the compilation process - how .java files become .class bytecode. You will learn about the history of Java, its design goals (simple, object-oriented, robust, secure, architecture-neutral, portable, interpreted, high performance, multithreaded, and dynamic), and why it remains the backbone of enterprise software. We will also cover the setting up of integrated development environments (IDEs) like IntelliJ IDEA and VS Code, and how to manage multiple Java versions on a single machine.',
                examples: [
                    {
                        title: 'HelloWorld.java',
                        code: 'public class HelloWorld {\n    public static void main(String[] args) {\n        // The entry point of a Java application\n        System.out.println("Hello, EduMorph AI!");\n    }\n}'
                    },
                    {
                        title: 'SystemInfo.java',
                        code: 'public class SystemInfo {\n    public static void main(String[] args) {\n        System.out.println("Java Version: " + System.getProperty("java.version"));\n        System.out.println("User Dir: " + System.getProperty("user.dir"));\n    }\n}'
                    },
                    {
                        title: 'EnvTest.java',
                        code: 'public class EnvTest {\n    public static void main(String[] args) {\n        String javaHome = System.getenv("JAVA_HOME");\n        System.out.println("JDK Path: " + javaHome);\n    }\n}'
                    }
                ],
                points: [
                    'Understanding the "Write Once, Run Anywhere" (WORA) philosophy',
                    'Differentiating between JDK, JRE, and JVM at a technical level',
                    'Setting up Environment Variables (JAVA_HOME and PATH) on different OS',
                    'The Java Compilation vs Interpretation cycle',
                    'Introduction to the JIT (Just-In-Time) Compiler',
                    'Bytecode verification and security manager basics',
                    'Oracle JDK vs OpenJDK: Understanding the landscape'
                ]
            },
            {
                title: 'Week 2: Memory Management & Primitive Types',
                content: 'Java handles memory automatically through Garbage Collection, but understanding how data is stored in the Stack and Heap is crucial for high-performance applications. We cover the 8 primitive types: byte, short, int, long, float, double, char, and boolean. We explore their memory footprints, minimum and maximum values (overflow/underflow), and why Java is not 100% object-oriented due to these primitives. You will also learn about the Wrapper classes - how Java bridges the gap between primitives and full-blown objects using Autoboxing and Unboxing. We also touch upon the Constant Pool and how literals differ from object instances.',
                examples: [
                    {
                        title: 'DataTypes.java',
                        code: 'int myInt = 100; // 4 bytes\nlong myLong = 10000000000L; // 8 bytes\nfloat myFloat = 5.99f; // 4 bytes\nchar myLetter = \'D\'; // 2 bytes (Unicode)'
                    },
                    {
                        title: 'TypeCasting.java',
                        code: 'double myDouble = 9.78d;\nint myInt = (int) myDouble; // Manual casting: double to int\nbyte b = (byte) 130; // Overflow example'
                    },
                    {
                        title: 'WrapperClasses.java',
                        code: 'Integer obj = 10; // Autoboxing\nint i = obj; // Unboxing\nSystem.out.println(Integer.MAX_VALUE);'
                    }
                ],
                points: [
                    'Primitive vs Reference (Object) data types in-depth',
                    'Stack vs Heap memory: Life cycles and visibility',
                    'Implicit (Widening) and Explicit (Narrowing) type casting',
                    'Arithmetic, Relational, and Logical operators and precedence',
                    'Bitwise operators (FOR ADVANCED USERS): &, |, ^, ~, <<, >>',
                    'Scope of variables: Local, Instance, and Class level',
                    'The "final" keyword for constants'
                ]
            },
            {
                title: 'Week 3: Advanced Control Flow & Logic',
                content: 'Master the logic that drives decision-making in complex systems. We dive deep into branching logic, from simple if-else to complex nested conditions and the switch statement. You will learn about modern Java features like the enhanced Switch expressions and arrow syntax introduced in recent versions. We also explore the full power of loops (for, while, do-while), including performance considerations for large data sets. We discuss how "Short-Circuiting" works in logical evaluations and why it is a critical skill for avoiding NullPointerExceptions and improving performance.',
                examples: [
                    {
                        title: 'GradeCalculator.java',
                        code: 'int score = 85;\nString grade = (score >= 90) ? "A" : (score >= 80) ? "B" : "C"; // Ternary operator'
                    },
                    {
                        title: 'NestedLoops.java',
                        code: 'for (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print("* ");\n    }\n    System.out.println();\n}'
                    },
                    {
                        title: 'ModernSwitch.java',
                        code: 'String result = switch(day) {\n    case "Mon", "Tue" -> "Early week";\n    case "Sat", "Sun" -> "Weekend!";\n    default -> "Midweek";\n};'
                    }
                ],
                points: [
                    'Logical short-circuiting (& vs &&, | vs ||)',
                    'Enhanced for-each loop for collections and arrays',
                    'Labeled break and continue statements for complex nested loops',
                    'The Switch expression (Java 14+ feature and onwards)',
                    'Conditional rendering of logic for performance optimization',
                    'Common pitfalls in loops: Infinite loops and off-by-one errors',
                    'Using boolean flags for cleaner loop control'
                ]
            },
            {
                title: 'Week 4: Mastering Strings & Arrays',
                content: 'Strings in Java are immutable objects, a design choice that has profound implications for security, caching, and multithreading. We explore the String Constant Pool (SCP) in-depth and why creating strings with "new" differs from literal assignment. You will learn about the performance overhead of string concatenation in loops and how StringBuilder and StringBuffer provide mutable alternatives. We also cover Arrays, the fundamental way to store multiple values of the same type. We discuss multi-dimensional arrays, their memory structure (arrays of arrays), and how to perform common operations like sorting, searching, and copying using the java.util.Arrays utility class.',
                examples: [
                    {
                        title: 'StringPool.java',
                        code: 'String s1 = "Hello";\nString s2 = "Hello";\nSystem.out.println(s1 == s2); // true (String Pool)'
                    },
                    {
                        title: 'StringBuilderTest.java',
                        code: 'StringBuilder sb = new StringBuilder();\nfor(int i=0; i<100; i++) sb.append(i);\nString result = sb.toString();'
                    },
                    {
                        title: 'ArrayManip.java',
                        code: 'int[] arr = {10, 20, 30};\nSystem.out.println(arr.length); // Array size\njava.util.Arrays.sort(arr);\nint index = java.util.Arrays.binarySearch(arr, 20);'
                    }
                ],
                points: [
                    'Understanding the String Constant Pool (SCP) and memory efficiency',
                    'Immutability: Advantages and performance trade-offs',
                    'StringBuilder vs StringBuffer: Synchronization and Thread safety',
                    'Single vs Multi-dimensional arrays memory structure',
                    'Deep copying vs Shallow copying of arrays',
                    'The Arrays utility class for sorting and searching',
                    'Common String methods: split(), join(), replace(), substring()'
                ]
            },
            {
                title: 'Week 5: OOP Part 1 - Encapsulation & Abstraction',
                content: 'Object-Oriented Programming (OOP) is the core paradigm of modern software engineering. This week, we focus on the first two pillars: Encapsulation and Abstraction. We learn how to protect internal data using the "private" modifier and expose it safely through accessors and mutators (getters/setters). We also explore Abstraction - the art of hiding complexity behind simple interfaces. You will understand the "this" keyword, constructor overloading, and the difference between instance and class (static) members. We discuss how these principles lead to modular, maintainable, and loose-coupled architectures.',
                examples: [
                    {
                        title: 'Encapsulation.java',
                        code: 'class Student {\n    private String name;\n    public void setName(String n) { this.name = n; }\n    public String getName() { return this.name; }\n}'
                    },
                    {
                        title: 'ConstructorChaining.java',
                        code: 'class Box {\n    int w, h;\n    Box() { this(10, 10); }\n    Box(int w, int h) { this.w = w; this.h = h; }\n}'
                    },
                    {
                        title: 'StaticMembers.java',
                        code: 'class Counter {\n    static int total = 0; // Shared across all instances\n    Counter() { total++; }\n}'
                    }
                ],
                points: [
                    'Access Modifiers: private, default, protected, and public in detail',
                    'The "this" keyword for current instance reference',
                    'Constructor overloading and chaining techniques',
                    'Static variables, methods, and blocks: When to use them',
                    'Data hiding vs Information hiding',
                    'Understanding the "Is-A" vs "Has-A" relationships (Composition)',
                    'JVM Garbage Collection triggers and finalize()'
                ]
            },
            {
                title: 'Week 6: OOP Part 2 - Inheritance & Polymorphism',
                content: 'Inheritance and Polymorphism enable code reuse and dynamic behavior. We explore how "super" allows us to build upon existing class structures and how polymorphism enables a single action to behave differently depending on the object it is acting upon. We dive into Method Overriding (runtime polymorphism) and Method Overloading (compile-time polymorphism). You will learn about Dynamic Method Dispatch - the mechanism that makes Java so flexible. We also cover Abstract classes and Interfaces, explaining when to use which to define a contract for your objects.',
                examples: [
                    {
                        title: 'Inheritance.java',
                        code: 'class Animal { void eat() { ... } }\nclass Dog extends Animal {\n    void bark() { super.eat(); ... }\n}'
                    },
                    {
                        title: 'Polymorphism.java',
                        code: 'Animal a = new Cat();\na.makeSound(); // Executed at runtime based on Cat instance'
                    },
                    {
                        title: 'Interfaces.java',
                        code: 'interface Flyable { void fly(); }\nclass Plane implements Flyable { public void fly() { ... } }'
                    }
                ],
                points: [
                    'Single, Multi-level, and Hierarchical inheritance patterns',
                    'Method Overriding vs Overloading: Rules and Gotchas',
                    'Dynamic Method Dispatch and the Virtual Method Table',
                    'Abstract Classes vs Interfaces (Java 8/9+ default/private methods)',
                    'Using the "super" keyword for parent constructors and methods',
                    'Preventing inheritance with "final" classes and methods',
                    'Multiple inheritance through interfaces'
                ]
            },
            {
                title: 'Week 7: Collections Framework & Exception Handling',
                content: 'Modern Java development relies heavily on the Collections Framework. We explore the hierarchy of List, Set, and Map, and when to choose specific implementations like ArrayList vs LinkedList or HashMap vs TreeMap based on time complexity. We also cover the robust way of handling runtime errors using Exceptions. You will learn the difference between Checked and Unchecked exceptions, the try-withdraw-resources block for automatic resource management, and how to create custom exceptions that make your code more readable and easier to debug.',
                examples: [
                    {
                        title: 'CollectionMastery.java',
                        code: 'List<String> list = new ArrayList<>();\nSet<Integer> set = new TreeSet<>();\nMap<String, User> map = new ConcurrentHashMap<>();'
                    },
                    {
                        title: 'ExceptionHandling.java',
                        code: 'try (BufferedReader br = new BufferedReader(new FileReader(file))) {\n    return br.readLine();\n} catch (IOException e) {\n    throw new CustomException("Failed to read", e);\n}'
                    },
                    {
                        title: 'StreamBasics.java',
                        code: 'list.stream().filter(s -> s.startsWith("A")).forEach(System.out::println);'
                    }
                ],
                points: [
                    'The Collections hierarchy: List, Set, Queue, and Map interfaces',
                    'ArrayList vs LinkedList performance characteristics',
                    'HashSet vs LinkedHashSet vs TreeSet sorting and indexing',
                    'HashMap vs HashTable vs ConcurrentHashMap thread safety',
                    'Checked vs Unchecked exceptions: Best practices',
                    'Try-With-Resources (Java 7+) for resource management',
                    'Throwing vs catching: Designing robust error handling'
                ]
            },
            {
                title: 'Week 8: Advanced Features & Final Project',
                content: 'In our final week, we bridge the gap between academic Java and industry-standard development. We dive into advanced features like Lambda expressions, the Streams API for functional-style processing, and Multithreading Basics. You will learn the S.O.L.I.D. principles of object-oriented design and how they apply to real-world projects. We conclude by building a full-scale application that uses Maven for build management, logback for logging, and basic unit tests with JUnit. We also provide a career toolkit, including technical interview tips and guidance on building a professional Java portfolio.',
                examples: [
                    {
                        title: 'LambdaStream.java',
                        code: 'List.of(1, 2, 3).stream()\n    .map(n -> n * n)\n    .collect(Collectors.toList());'
                    },
                    {
                        title: 'Logging.java',
                        code: 'private static final Logger logger = LoggerFactory.getLogger(App.class);\nlogger.info("Initializing system...");'
                    },
                    {
                        title: 'ProjectStructure.md',
                        code: '/src/main/java\n/src/main/resources\n/src/test/java\npom.xml'
                    }
                ],
                points: [
                    'Functional programming in Java: Lambdas and Functional Interfaces',
                    'Streams API: intermediate and terminal operations',
                    'The S.O.L.I.D. principles of software architecture',
                    'Build Automation: Introduction to Maven and Gradle',
                    'Unit Testing fundamentals with JUnit 5',
                    'Multithreading basics: Threads vs Runnables',
                    'Industry best practices: Design Patterns (Singleton, Factory, Observer)'
                ]
            }
        ]
    },
    'python-bootcamp': {
        title: 'Python for Data Science',
        subject: 'CSE',
        level: 'Beginner to Pro',
        rating: 4.7,
        students: 15200,
        duration: '35h',
        lastUpdated: 'February 2026',
        intro: 'Unlock the power of Python for big data. This course covers everything from basic syntax to advanced data analysis and visualization using industry-standard libraries.',
        whatYouLearn: [
            'Python syntax and advanced data structures',
            'Data manipulation with Pandas and NumPy',
            'Data visualization with Matplotlib and Seaborn',
            'Statistical analysis and probability',
            'Introduction to Machine Learning'
        ],
        videoLectures: [
            { title: 'Python Foundation for Data Science', duration: '20:15', videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw' },
            { title: 'NumPy Mastery', duration: '30:45', videoUrl: 'https://www.youtube.com/embed/QUT1VHiLmmI' },
            { title: 'Pandas for Data Manipulation', duration: '45:20', videoUrl: 'https://www.youtube.com/embed/vmEHCJofslg' },
            { title: 'Data Visualization Deep Dive', duration: '38:10', videoUrl: 'https://www.youtube.com/embed/GPVsHOlRBBI' },
            { title: 'Machine Learning Introduction', duration: '55:00', videoUrl: 'https://www.youtube.com/embed/GwIo3gDZCVQ' }
        ],
        referralLinks: [
            { title: 'Official Python Docs', url: 'https://docs.python.org/3/' },
            { title: 'Pandas Documentation', url: 'https://pandas.pydata.org/docs/' }
        ],
        syllabus: [
            {
                title: 'Week 1: Python Basics & Development Environment',
                content: 'Python has become the de facto language for Data Science due to its simplicity and powerful scientific stack. This week, we set up your professional environment using Anaconda and Jupyter Notebooks. We cover core Python syntax: variables, dynamic typing, and primitive data types (integers, floats, strings, booleans). You will learn about Python\'s unique memory management and the importance of indentation. We also dive into control structures and the "Pythonic" way of writing code using PEP 8 standards. We explore the powerhouse features of Python collections—Lists, Tuples, Sets, and Dictionaries—and how to use list comprehensions to write concise, readable code that processes data efficiently.',
                examples: [
                    { title: 'DataTypes.py', code: 'name = "EduMorph"\nscore = 98.5\nskills = ["Math", "Coding", "AI"]\nprint(f"{name} has {len(skills)} skills.")' },
                    { title: 'Comprehensions.py', code: 'squares = [x**2 for x in range(10) if x % 2 == 0]\nprint(squares) # [0, 4, 16, 36, 64]' },
                    { title: 'Functions.py', code: 'def analyze_data(data, strategy=None):\n    res = strategy(data) if strategy else sum(data)\n    return res' }
                ],
                points: [
                    'Installing and managing Anaconda environments',
                    'Mastering Jupyter Notebook features and shortcuts',
                    'Python 3.x vs 2.x and the evolution of the language',
                    'Deep dive into List, Dictionary, and Set comprehensions',
                    'Lambda functions and Functional Programming concepts',
                    'Pep 8: The official style guide for Python code',
                    'Virtual Environments: venv vs conda'
                ]
            },
            {
                title: 'Week 2: Numerical Computing with NumPy',
                content: 'NumPy (Numerical Python) is the foundational package for scientific computing in Python. Standard Python lists are slow for large datasets; NumPy arrays provide a massive performance boost by using contiguous memory blocks and vectorization. We explore n-dimensional arrays (ndarrays), the mechanics of array broadcasting, and universal functions (ufuncs). You will learn how to perform element-wise operations without writing loops, and how to use NumPy for linear algebra, Fourier transforms, and random number generation. We discuss the internal storage of NumPy arrays and why they are exponentially faster than native Python structures.',
                examples: [
                    { title: 'Arrays.py', code: 'import numpy as np\na = np.array([[1,2],[3,4]])\nprint(a.shape, a.dtype)' },
                    { title: 'Vectorization.py', code: 'a = np.random.rand(1000000)\nb = np.random.rand(1000000)\nc = a * b # Vectorized multiplication' },
                    { title: 'LinearAlgebra.py', code: 'inv = np.linalg.inv(matrix)\ndet = np.linalg.det(matrix)' }
                ],
                points: [
                    'Array creation and manipulation (reshape, flatten, transpose)',
                    'The mechanics of Array Broadcasting: Rules and performance',
                    'Vectorized operations vs standard Python loops',
                    'Indexing and Slicing (View vs Copy)',
                    'Boolean indexing and masking for data filtering',
                    'Universal Functions (ufuncs) for mathematical operations',
                    'Performance Benchmarking: NumPy vs Native Python'
                ]
            },
            {
                title: 'Week 3: Data Manipulation with Pandas',
                content: 'Pandas is the workhorse of data science, providing high-performance, easy-to-use data structures like Series and DataFrames. This week, we dive into data ingestion from CSV, Excel, SQL, and JSON formats. We master data cleaning techniques: handling missing values (NaN), removing duplicates, and data type conversion. You will learn the power of the GroupBy object for sophisticated data aggregation and transformation. We also cover hierarchical indexing (MultiIndex), merging and joining complex datasets, and the incredibly useful "tidy data" principles. We explore how to handle Time Series data efficiently using Pandas\' built-in date and time features.',
                examples: [
                    { title: 'DataFrameOps.py', code: 'import pandas as pd\ndf = pd.read_csv("data.csv")\ndf.describe()\ndf.info()' },
                    { title: 'DataCleaning.py', code: 'df.dropna(axis=1) # Drop columns with NA\ndf["price"].fillna(value=df["price"].mean())' },
                    { title: 'Aggregation.py', code: 'df.groupby("country").agg({"sales": ["sum", "mean"]})' }
                ],
                points: [
                    'Series vs DataFrames memory structure',
                    'Data Ingestion from multiple sources (I/O)',
                    'Advanced Indexing: loc, iloc, and Boolean Masking',
                    'Handling Missing Data (Imputation vs Deletion)',
                    'Merging, Joining, and Concatenating DataFrames',
                    'Pivot Tables and Melting for restructuring data',
                    'Time Series analysis with DateTime objects'
                ]
            },
            {
                title: 'Week 4: Data Visualization Masterclass',
                content: 'Data Visualization is the primary bridge between data analysis and business action. This week, we master the "Grammar of Graphics" using Matplotlib and Seaborn. We move beyond basic line charts to explore complex statistical visualizations like Violin plots, Joint plots, and Heatmaps. You will learn the psychological principles of color theory and layout to create charts that are not just beautiful, but also functionally effective at communicating insights. We cover how to handle large datasets in plots, how to create interactive dashboards using Plotly, and how to export publication-quality figures in various formats (SVG, PDF, PNG). We also discuss the ethical implications of data visualization and how to avoid misleading chart designs.',
                examples: [
                    { title: 'Subplots.py', code: 'fig, axes = plt.subplots(2, 2)\naxes[0,0].plot(x, y)\nsns.kdeplot(data, ax=axes[0,1])' },
                    { title: 'SeabornComplex.py', code: 'sns.pairplot(df, hue="species", diag_kind="hist")\nplt.show()' },
                    { title: 'Interactive.py', code: 'import plotly.express as px\nfig = px.scatter(df, x="gdp", y="life", size="pop", hover_name="country")' }
                ],
                points: [
                    'Principles of Information Design and Tufte\'s "Data-Ink Ratio"',
                    'Customizing every chart element: Axes, Legends, and Annotations',
                    'Statistical visualization: Distributions, Correlations, and Categorical plots',
                    'Handling High-Dimensional Data with Pair plots and Heatmaps',
                    'Creating interactive web plots with Plotly and Cufflinks',
                    'Designing for accessibility: Color-blind friendly palettes',
                    'Saving and Exporting high-resolution figures'
                ]
            },
            {
                title: 'Week 5: Exploratory Data Analysis (EDA) & Statistics',
                content: 'Exploratory Data Analysis (EDA) is the most critical step in any data science project. This week, we learn a systematic approach to investigating datasets before modeling. We cover descriptive statistics (mean, median, mode, variance, skewness, and kurtosis) and how to identify outliers that could bias your models. You will master Feature Engineering—the art of creating new predictors from raw data using techniques like One-Hot Encoding, Binning, and Polynomial features. We also discuss Hypothesis Testing (p-values, T-tests, ANOVA) to determine if your findings are statistically significant. We learn how to build an automated EDA pipeline that generates comprehensive reports on data health and correlations.',
                examples: [
                    { title: 'StatsInPython.py', code: 'from scipy import stats\nz_scores = stats.zscore(df["sales"])\noutliers = df[abs(z_scores) > 3]' },
                    { title: 'FeatureEngineering.py', code: 'df["is_weekend"] = df["date"].dt.dayofweek >= 5\npd.get_dummies(df, columns=["category"])' },
                    { title: 'Correlation.py', code: 'df.corr(method="spearman")\nsns.jointplot(x="age", y="income", data=df, kind="reg")' }
                ],
                points: [
                    'The systematic EDA workflow: Understanding distribution and variance',
                    'Detecting and handling Outliers: Z-Score vs IQR methods',
                    'Feature Scaling: Standard vs Min-Max Normalization',
                    'Handling skewed data with Log and Box-Cox transformations',
                    'Statistical Significance: p-values, Confidence Intervals, and Power',
                    'Feature Selection: Correlation analysis and Mutual Information',
                    'Automating EDA with tools like Pandas Profiling'
                ]
            },
            {
                title: 'Week 6: Foundations of Machine Learning (Scikit-Learn)',
                content: 'Step into the world of Artificial Intelligence. This week, we learn the core concepts of Supervised and Unsupervised Learning. Using the Scikit-Learn library, we implement the full ML pipeline: from data preprocessing and train-test splitting to model training and evaluation. We master Linear and Logistic Regression, and explore Decision Trees for classification tasks. You will learn about the Bias-Variance Tradeoff and why Overfitting is the enemy of generalization. We cover model evaluation metrics beyond simple accuracy, including Precision-Recall, F1-Score, and the Confusion Matrix. We also introduce the concept of Hyperparameter Tuning using Cross-Validation to ensure your model performs reliably on unseen data.',
                examples: [
                    { title: 'ML_Pipeline.py', code: 'from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)\nmodel.fit(X_train, y_train)' },
                    { title: 'Classification.py', code: 'from sklearn.metrics import classification_report\ny_pred = model.predict(X_test)\nprint(classification_report(y_test, y_pred))' },
                    { title: 'ModelSelection.py', code: 'from sklearn.model_selection import GridSearchCV\ngrid = GridSearchCV(LogisticRegression(), param_grid, cv=5)' }
                ],
                points: [
                    'Supervised vs Unsupervised vs Reinforcement Learning',
                    'The ML Workflow: Feature prep -> Model -> Fit -> Predict -> Eval',
                    'Bias-Variance Tradeoff: Underfitting vs Overfitting',
                    'Linear and Logistic Regression in-depth',
                    'Evaluation Metrics: Precision, Recall, F1, and AUC-ROC',
                    'Cross-Validation (K-Fold) for reliable model assessment',
                    'Introduction to Regularization: Ridge and Lasso'
                ]
            }
        ]
    },
    'web-dev-full': {
        title: 'Full Stack Web Development',
        subject: 'CSE',
        level: 'Intermediate',
        rating: 4.9,
        students: 18300,
        duration: '50h',
        lastUpdated: 'February 2026',
        intro: 'Become a job-ready full stack developer. From frontend design to backend architecture, learn the MERN stack in depth.',
        whatYouLearn: [
            'Modern HTML5, CSS3, and Responsive Design',
            'JavaScript ES6+ and Frontend Frameworks (React)',
            'Backend development with Node.js and Express',
            'Database management with MongoDB and PostgreSQL',
            'Deployment and DevOps basics'
        ],
        videoLectures: [
            { title: 'Modern Frontend Architecture', duration: '25:30', videoUrl: 'https://www.youtube.com/embed/qz0aGYrrlhU' },
            { title: 'JavaScript Mastery', duration: '40:15', videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk' },
            { title: 'React.js In-Depth', duration: '55:45', videoUrl: 'https://www.youtube.com/embed/SqcY0GlETPk' },
            { title: 'Node & Express Backend', duration: '48:20', videoUrl: 'https://www.youtube.com/embed/Oe421EPjeBE' },
            { title: 'MongoDB & Database Design', duration: '35:10', videoUrl: 'https://www.youtube.com/embed/oSIv-E60NiU' }
        ],
        referralLinks: [
            { title: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
            { title: 'React Official Docs', url: 'https://react.dev/' }
        ],
        syllabus: [
            {
                title: 'Week 1: Frontend Fundamentals (HTML5 & CSS3)',
                content: 'The journey to full-stack mastery begins with the building blocks of the web. This week, we master semantic HTML5 to ensure our applications are SEO-friendly and accessible to all users. We dive deep into the CSS Box Model, understanding how margins, borders, and padding interact. You will learn the powerhouse layout systems—Flexbox for one-dimensional layouts and CSS Grid for complex two-dimensional designs. We cover advanced CSS concepts like Variable Custom Properties (CSS variables), calc() function, and responsive design principles using media queries and container queries. By the end of this week, you will be able to translate any high-fidelity design mockup into a pixel-perfect, responsive webpage.',
                examples: [
                    { title: 'SemanticLayout.html', code: '<header>\n  <nav aria-label="Main Navigation">\n    <ul><li>Home</li></ul>\n  </nav>\n</header>\n<main>\n  <article>\n    <h1>Modern Web Design</h1>\n  </article>\n</main>' },
                    { title: 'GridMastery.css', code: '.layout {\n  display: grid;\n  grid-template-areas: "h h" "s m" "f f";\n  gap: 1rem;\n}' },
                    { title: 'Responsive.css', code: '@media (max-width: 768px) {\n  .sidebar { display: none; }\n  .main { grid-column: 1 / -1; }\n}' }
                ],
                points: [
                    'Semantic HTML5 vs legacy <div>-based layouts',
                    'Accessibility (A11y) basics: ARIA roles and contrast',
                    'CSS Flexbox Mastery: Aligning and Distributing items',
                    'CSS Grid: Template areas and fractional (fr) units',
                    'The Box Model: box-sizing, margin-collapsing, and padding',
                    'Responsive Design strategy: Mobile-First vs Desktop-First',
                    'Mastering CSS Specificity and the Cascade'
                ]
            },
            {
                title: 'Week 2: Advanced JavaScript ES6+ & DOM',
                content: 'JavaScript is the engine of the modern web. This week, we move beyond basic syntax to master modern ES6+ features that make JS powerful and productive. We cover Arrow functions, Template literals, Destructuring, and the Spread/Rest operators. You will dive deep into Asynchronous Programming—understanding the Event Loop, Promises, and the elegant Async/Await syntax. We also master DOM Manipulation: effectively selecting, modifying, and creating elements on the fly. You will learn about Event Delegation for high-performance interaction handling and how to manage state locally using the Web Storage API (LocalStorage and SessionStorage). We also touch upon JS modules and how to structure code for large applications.',
                examples: [
                    { title: 'AsyncFetch.js', code: 'const getUsers = async () => {\n  const res = await fetch("https://api.example.com/users");\n  const users = await res.json();\n  return users.filter(u => u.active);\n};' },
                    { title: 'EventDelegation.js', code: 'container.addEventListener("click", e => {\n  if (e.target.matches(".btn-delete")) {\n    handleDelete(e.target.dataset.id);\n  }\n});' },
                    { title: 'Destructuring.js', code: 'const { name, role, ...details } = user;\nconst newScores = [...oldScores, 95];' }
                ],
                points: [
                    'Modern ES6+ Syntax: Var vs Let vs Const and beyond',
                    'Functional programming concepts: Map, Filter, Reduce',
                    'The JavaScript Event Loop and Concurrency model',
                    'Mastering Promises and Async/Await for API calls',
                    'DOM Selection and Manipulation performance best practices',
                    'Event Bubbling, Capturing, and Delegation',
                    'State management with LocalStorage and SessionStorage'
                ]
            },
            {
                title: 'Week 3: React.js Framework Mastery',
                content: 'Understand why React is the world\'s most popular frontend library. We master Component-Based Architecture and the Virtual DOM. You will learn the difference between functional and class components and why the industry has shifted almost entirely to Functional Components with Hooks. We cover JSX (JavaScript XML), Props (properties), and the crucial concept of "Lifting State Up." You will master the useState and useEffect hooks—the two workhorses of any React application. We also explore the importance of the "Key" prop in list rendering and how React optimizes re-renders to maintain high performance in complex UIs.',
                examples: [
                    { title: 'Component.jsx', code: 'const UserCard = ({ user }) => (\n  <div className="card">\n    <h3>{user.name}</h3>\n  </div>\n);' },
                    { title: 'HookExample.jsx', code: 'const [items, setItems] = useState([]);\nuseEffect(() => {\n  loadData().then(setItems);\n}, []);' },
                    { title: 'ListRendering.jsx', code: '<ul>{list.map(item => <li key={item.id}>{item.text}</li>)}</ul>' }
                ],
                points: [
                    'The Virtual DOM and React Reconciliation process',
                    'JSX: Writing declarative UI components',
                    'Props vs State: Data flow in React',
                    'Mastering useState for component-level state',
                    'The useEffect hook: Handling side effects and cleanup',
                    'Conditional rendering and List rendering with Keys',
                    'Handling Forms and Controlled Components'
                ]
            },
            {
                title: 'Week 4: Advanced React & State Management',
                content: 'As React applications grow, managing data flow becomes a significant challenge. This week, we master advanced state management patterns. We explore the Context API for global state without "prop drilling" and dive into complex hooks like useReducer for managing sophisticated state logic. You will learn performance optimization techniques using useMemo and useCallback to prevent unnecessary re-renders. We also cover Client-Side Routing with React Router, allowing us to build multi-page experiences in a single-page application (SPA). We discuss the importance of code-splitting and lazy loading using React.lazy and Suspense to keep our initial bundle size small and our application lightning-fast.',
                examples: [
                    { title: 'GlobalContext.jsx', code: 'const AuthContext = createContext();\nexport const AuthProvider = ({ children }) => {\n  const [user, setUser] = useState(null);\n  return <AuthContext.Provider value={{user, setUser}}>{children}</AuthContext.Provider>;\n};' },
                    { title: 'OptimizedComp.jsx', code: 'const CachedValue = useMemo(() => expensiveCalc(data), [data]);\nconst handler = useCallback(() => { ... }, []);' },
                    { title: 'Routing.jsx', code: '<Routes>\n  <Route path="/" element={<Home />} />\n  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />\n</Routes>' }
                ],
                points: [
                    'Avoiding Prop Drilling with the Context API',
                    'Complex State Logic with useReducer and action patterns',
                    'Performance Tuning: useMemo, useCallback, and React.memo',
                    'Mastering React Router for SPA navigation',
                    'Protected Routes and Navigation Guards',
                    'Code Splitting and Lazy Loading for performance',
                    'Introduction to external state libraries like Redux or Zustand'
                ]
            },
            {
                title: 'Week 5: Backend Mastery with Node.js & Express',
                content: 'Transition to the server-side and become a true full-stack developer. This week, we learn the fundamentals of Node.js and its non-blocking, event-driven architecture. We master Express.js, the industry-standard web framework for Node. You will learn how to build robust RESTful APIs, handle HTTP requests and responses, and implement custom Middleware for tasks like logging, validation, and security. We dive into asynchronous file I/O, environmental variable management with dotenv, and how to structure a professional backend project. By the end of this week, you will be able to build a secure, scalable API that serves data to your React frontend.',
                examples: [
                    { title: 'Server.js', code: 'const express = require("express");\nconst app = express();\napp.use(express.json());\napp.listen(5000, () => console.log("Server running"));' },
                    { title: 'Middleware.js', code: 'const auth = (req, res, next) => {\n  if (!req.headers.token) return res.status(401).send();\n  next();\n};' },
                    { title: 'Router.js', code: 'router.get("/users", async (req, res) => {\n  const users = await User.find();\n  res.json(users);\n});' }
                ],
                points: [
                    'Node.js Event Loop and Non-blocking I/O',
                    'Express.js: Routing, Request, and Response objects',
                    'Writing custom Middleware for global application logic',
                    'RESTful API Design principles and HTTP status codes',
                    'Error handling and centralized error catching in Express',
                    'Environment Variables and Security best practices (Helmet, CORS)',
                    'Using Postman/Insomnia for API testing and documentation'
                ]
            },
            {
                title: 'Week 6: Database Integration (MongoDB & SQL)',
                content: 'The brain of your application. Understand the difference between Relational (SQL) and Non-Relational (NoSQL) databases. We master Mongoose for MongoDB and Sequelize for SQL, focusing on data modeling, relationships, and advanced querying.',
                examples: [
                    { title: 'UserSchema.js', code: 'const User = mongoose.model("User", {\n  name: String,\n  enrolled: Array\n});' },
                    { title: 'Query.sql', code: 'SELECT * FROM courses JOIN subjects ON subjects.id = courses.subject_id;' }
                ],
                points: ['ACID Properties vs CAP Theorem', 'Data Modeling & Normalization', 'Aggregation Framework in MongoDB', 'Transaction management']
            }
        ]
    },
    'deep-learning': {
        title: 'Deep Learning with TensorFlow',
        subject: 'AIML',
        level: 'Advanced',
        rating: 4.9,
        students: 14200,
        duration: '45h',
        lastUpdated: 'February 2026',
        intro: 'Master the architecture of intelligent systems. This course takes you from neural network basics to state-of-the-art Transformers and Generative AI.',
        whatYouLearn: [
            'Foundations of Neural Networks and Backpropagation',
            'Convolutional Neural Networks (CNN) for Computer Vision',
            'Recurrent Neural Networks (RNN) and LSTMs for Sequential Data',
            'Building and training models with TensorFlow 2.x',
            'Transformers, Attention mechanisms, and Large Language Models'
        ],
        videoLectures: [
            { title: 'Neural Networks Architecture', duration: '35:20', videoUrl: 'https://www.youtube.com/embed/aircAruvnKk' },
            { title: 'TensorFlow Framework Mastery', duration: '42:15', videoUrl: 'https://www.youtube.com/embed/tPYj3fFJGjk' },
            { title: 'CNNs for Image Recognition', duration: '50:45', videoUrl: 'https://www.youtube.com/embed/YRhxdVk_sIs' },
            { title: 'Sequence Modeling with RNNs', duration: '38:30', videoUrl: 'https://www.youtube.com/embed/UNmqTiOnzfg' },
            { title: 'Transformers & Modern AI', duration: '55:10', videoUrl: 'https://www.youtube.com/embed/XfpMkf4r2S0' }
        ],
        referralLinks: [
            { title: 'TensorFlow Documentation', url: 'https://www.tensorflow.org/api_docs' },
            { title: 'Keras - Deep Learning for humans', url: 'https://keras.io/' }
        ],
        syllabus: [
            {
                title: 'Week 1: Foundations of Deep Learning',
                content: 'Deep Learning is a subset of Machine Learning inspired by the structure of the human brain. This week, we dive into the fundamental building block: the Perceptron. We explore the architectural shift from traditional ML to Deep Learning and why it thrives on massive datasets. You will learn about Activation Functions (Sigmoid, Tanh, ReLU, Leaky ReLU) and how they introduce non-linearity into our models. We cover the mathematics of Forward Propagation and the core engine of Deep Learning—Backpropagation. We master Gradient Descent and its variants (Stochastic, Mini-batch) and learn how to implement our very first neural network using the high-level Keras/TensorFlow API.',
                examples: [
                    { title: 'ActivationFunctions.py', code: 'def relu(x): return max(0, x)\ndef sigmoid(x): return 1/(1 + np.exp(-x))' },
                    { title: 'FirstNetwork.py', code: 'model = tf.keras.Sequential([\n  tf.keras.layers.Dense(64, activation="relu", input_shape=(784,)),\n  tf.keras.layers.Dense(10, activation="softmax")\n])' },
                    { title: 'LossFunc.py', code: 'model.compile(optimizer="adam", loss="sparse_categorical_crossentropy")' }
                ],
                points: [
                    'The Biological Neuron vs Artificial Perceptron',
                    'Multi-Layer Perceptron (MLP) architecture and hidden layers',
                    'The role of Bias and Weights in neural learning',
                    'Mastering Activation Functions: When to use ReLU vs Softmax',
                    'Understanding Loss Functions (MSE, Cross-Entropy) and Cost',
                    'Backpropagation: The Chain Rule and Gradient calculation',
                    'Optimization Algorithms: Adam, RMSprop, and SGD'
                ]
            },
            {
                title: 'Week 2: Convolutional Neural Networks (CNNs)',
                content: 'Learn how computers "see" through feature extraction. We master the mechanics of Convolution layers, Pooling (Max vs Average), and why CNNs are translation invariant. You will build a model to recognize handwritten digits (MNIST) and understand feature maps. We dive into the architecture of famous CNNs like LeNet-5 and AlexNet. You will learn about Stride and Padding, and how they affect the output dimensions of your layers. We also explore Data Augmentation—the art of artificially increasing your dataset size by flipping, rotating, and scaling images to make your models more robust to real-world variations.',
                examples: [
                    { title: 'CNN.py', code: 'layers.Conv2D(32, (3, 3), activation="relu")\nlayers.MaxPooling2D((2, 2))' },
                    { title: 'FeatureMaps.py', code: 'output = model.predict(image)\nplt.imshow(output[0, :, :, filter_idx])' },
                    { title: 'DataAug.py', code: 'tf.keras.layers.RandomFlip("horizontal")\ntf.keras.layers.RandomRotation(0.1)' }
                ],
                points: [
                    'The Convolution operation: Filters and Feature detection',
                    'Max Pooling vs Average Pooling: Information compression',
                    'Stride and Padding: Controlling output spatial dimensions',
                    'Translation Invariance and Local Receptivity',
                    'Building the MNIST handwritten digit classifier',
                    'Data Augmentation strategies for small datasets',
                    'Dropout and weight decay for CNN regularization'
                ]
            },
            {
                title: 'Week 3: Sequential Modeling (RNNs & LSTMs)',
                content: 'Process data that has a temporal dimension, such as text, speech, or stock prices. We explore the architectural flaws of traditional neural networks in handling sequences and how Recurrent Neural Networks (RNNs) solve this with hidden states. You will dive into the "Vanishing Gradient" problem and how Long Short-Term Memory (LSTM) cells and Gated Recurrent Units (GRUs) use gates to selectively remember and forget information. We build a text generation model and a sentiment analysis pipeline. You will learn about Bidirectional RNNs and why looking at both the past and future context is critical for understanding natural language.',
                examples: [
                    { title: 'LSTM.py', code: 'layers.LSTM(64, return_sequences=True, input_shape=(None, vocab_size))' },
                    { title: 'Bidirectional.py', code: 'layers.Bidirectional(layers.LSTM(32))' },
                    { title: 'TextGen.py', code: 'predicted_id = tf.random.categorical(predictions, num_samples=1)' }
                ],
                points: [
                    'The Recurrent loop: Hidden states and memory',
                    'The Vanishing vs Exploding Gradient problem',
                    'LSTM Architecture: Forget, Input, and Output gates',
                    'GRU vs LSTM: Complexity vs Performance trade-offs',
                    'Handling Variable-Length Sequences with Padding and Masking',
                    'Word Embeddings: Bringing meaning to tokens',
                    'Many-to-Many vs Many-to-One architectures for NLP'
                ]
            },
            {
                title: 'Week 4: Advanced Optimization & Regularization',
                content: 'Scaling deep learning models requires sophisticated optimization techniques to ensure fast convergence and numerical stability. This week, we master the modern optimizer landscape, comparing Adam, RMSprop, and AdaGrad. You will learn about Learning Rate Schedulers (Cosine Decay, Step Decay) and why finding the "Sweet Spot" for the learning rate is the most important hyperparameter tuning task. We dive into Regularization techniques—L1/L2 weight decay, Dropout, and Batch Normalization—to combat overfitting. You will also learn about weight initialization strategies (Xavier/Glorot, He initialization) and how they prevent the exploding/vanishing gradient problems at the start of training.',
                examples: [
                    { title: 'Optimizers.py', code: 'opt = tf.keras.optimizers.Adam(learning_rate=1e-4)\nmodel.compile(optimizer=opt, loss="mse")' },
                    { title: 'LRScheduler.py', code: 'lr_schedule = tf.keras.optimizers.schedules.ExponentialDecay(\n    initial_learning_rate=0.1, decay_steps=10000, decay_rate=0.96)' },
                    { title: 'BatchNorm.py', code: 'layers.Dense(64)\nlayers.BatchNormalization()\nlayers.Activation("relu")' }
                ],
                points: [
                    'The math behind Adam: Momentum and Adaptive Learning Rates',
                    'Combating Overfitting: Dropout vs Weight Regularization (L1/L2)',
                    'Batch Normalization vs Layer Normalization mechanics',
                    'Hyperparameter Tuning: Grid Search vs Random Search vs Bayesian Opt',
                    'Weight Initialization: Choosing between He and Glorot',
                    'Understanding and visualizing Internal Covariate Shift',
                    'Using Callbacks for dynamic learning rate adjustment'
                ]
            },
            {
                title: 'Week 5: Computer Vision Masterclass & Transfer Learning',
                content: 'Don\'t reinvent the wheel. This week, we master Transfer Learning—the technique of using pre-trained models (trained on millions of images) for your specific classification tasks. We explore state-of-the-art architectures like ResNet (Residual Networks), VGG16, and Inception. You will learn how to perform "Fine-Tuning" by freezing early layers and training only the top classification head. We move beyond simple classification to Object Detection (YOLO, SSD) and Semantic Segmentation architectures like U-Net. You will build a real-world system to detect and classify multiple objects in a single image frame using the power of pre-trained feature extractors.',
                examples: [
                    { title: 'TransferLearning.py', code: 'base = tf.keras.applications.ResNet50(weights="imagenet", include_top=False)\nbase.trainable = False\nx = layers.GlobalAveragePooling2D()(base.output)' },
                    { title: 'FineTuning.py', code: 'for layer in base.layers[-20:]: layer.trainable = True\nmodel.compile(optimizer=Adam(1e-5), ...)' },
                    { title: 'Segmentation.py', code: 'def unet_block(x, filters): ... # Encoder-Decoder structure' }
                ],
                points: [
                    'The philosophy of Transfer Learning: Inductive Transfer',
                    'Deep Dive into Residual Blocks (Skip connections) and ResNet',
                    'Classification vs Detection vs Segmentation: Use cases',
                    'Anchor Boxes and IoU (Intersection over Union) in Object Detection',
                    'MobileNet: Optimizing deep models for mobile and edge devices',
                    'Understanding the Universal Feature Extractor concept',
                    'Best practices for fine-tuning on highly specific domain data'
                ]
            },
            {
                title: 'Week 6: Transformers & The Generative AI Revolution',
                content: 'Welcome to the cutting edge of AI. This week, we deconstruct the Transformer architecture that powers LLMs like GPT and BERT. We master the Attention mechanism—specifically Scaled Dot-Product Attention—and why "Attention is All You Need". You will learn about Multi-Head Attention, Positional Encodings, and the Encoder-Decoder framework. We explore Vision Transformers (ViT) and how the same principles are now dominating computer vision. We discuss the transition from training models to "Prompt Engineering" and fine-tuning Large Language Models. In the final project, you will build a transformer-based language translator or a text summarizer.',
                examples: [
                    { title: 'MultiHeadAttention.py', code: 'attention = layers.MultiHeadAttention(num_heads=12, key_dim=64)\noutput = attention(query, value, key)' },
                    { title: 'PositionalEncoding.py', code: 'def positional_encoding(length, depth):\n  pos = np.arange(length)[:, np.newaxis]\n  return tf.cast(pos / 10000**(2 * i / depth), tf.float32)' },
                    { title: 'GPT_Foundations.md', code: 'Decoder-only architecture\nCausal masking for text generation' }
                ],
                points: [
                    'The Attention Mechanism: Queries, Keys, and Values',
                    'Self-Attention vs Cross-Attention: Flow of information',
                    'The Transformer Block: Feedforward, LayerNorm, and Residuals',
                    'Positional Encodings: Giving the model a sense of order',
                    'BERT (Encoder) vs GPT (Decoder) architectural differences',
                    'Tokenization strategies: WordPiece vs BPE (Byte Pair Encoding)',
                    'Generative AI: Sampling strategies (Top-K, Nucleus sampling)'
                ]
            }
        ]
    },
    'digital-marketing': {
        title: 'Digital Marketing Strategy via AI',
        subject: 'Management',
        level: 'Professional',
        rating: 4.7,
        students: 13400,
        duration: '20h',
        lastUpdated: 'February 2026',
        intro: 'Revolutionize your marketing with AI. Learn how to automate content creation, optimize ad spend, and predict consumer behavior using data analytics.',
        whatYouLearn: [
            'AI-driven SEO and Content Optimization',
            'Programmatic Advertising and Real-time Bidding',
            'Social Media Automation and Sentiment Analysis',
            'Personalized Customer Journeys via AI',
            'Predictive Analytics for ROI Forecasting'
        ],
        videoLectures: [
            { title: 'AI in Modern Marketing', duration: '18:45', videoUrl: 'https://www.youtube.com/embed/5m3v9U_v77c' },
            { title: 'Next-Gen SEO Strategies', duration: '30:20', videoUrl: 'https://www.youtube.com/embed/_m4Gvu90Y6U' },
            { title: 'Social Media & Brand Growth', duration: '22:15', videoUrl: 'https://www.youtube.com/embed/fVfC6291Ckc' },
            { title: 'Strategic Content Planning', duration: '25:40', videoUrl: 'https://www.youtube.com/embed/xO9aZpYpX28' },
            { title: 'Marketing Analytics & ROI', duration: '35:00', videoUrl: 'https://www.youtube.com/embed/7XpLCOfA0vI' }
        ],
        referralLinks: [
            { title: 'HubSpot Marketing Blog', url: 'https://blog.hubspot.com/marketing' },
            { title: 'Think with Google', url: 'https://www.thinkwithgoogle.com/' }
        ],
        syllabus: [
            {
                title: 'Week 1: The AI Marketing Landscape & Strategy',
                content: 'Overview of how Artificial Intelligence is fundamentally restructuring the traditional marketing funnel. This week, we explore the transition from static, rule-based marketing to dynamic, intent-based AI systems. You will learn about the "Customer Intelligence" layer and how to identify high-impact AI opportunities in your current marketing strategy. We cover the different types of AI—from descriptive analytics to predictive and prescriptive models—and how they apply to the awareness, consideration, and conversion phases. You will learn how to build an "AI Marketing Maturity Matrix" for any organization and how to choose the right tools (MarTech stack) to achieve specific business outcomes.',
                examples: [
                    { title: 'AI_Matrix.md', code: 'Level 1: Basic Automation\nLevel 2: Predictive Insights\nLevel 3: Hyper-Personalization\nLevel 4: Autonomous Marketing' },
                    { title: 'Funnels.png', code: 'Traditional -> Awareness/Interest/Action\nAI -> Discovery/Prediction/Engagement' },
                    { title: 'StrategyMap.json', code: '{\n  "objective": "increase_retention",\n  "ai_tool": "churn_prediction_model",\n  "action": "automated_loyalty_offer"\n}' }
                ],
                points: [
                    'Transitioning from traditional to AI-native marketing',
                    'Identifying AI opportunities in the customer journey',
                    'The 5p\'s of AI Marketing: Planning, Production, Personalization, Promotion, Performance',
                    'Building a future-proof MarTech stack',
                    'Ethical AI: Data Privacy and Transparency in Marketing',
                    'Intent-based marketing vs Demographic targeting',
                    'Measuring the incremental value of AI initiatives'
                ]
            },
            {
                title: 'Week 2: AI-Driven SEO & Content Optimization',
                content: 'Master the next generation of search engine optimization where AI is the primary searcher. This week, we explore how Large Language Models (LLMs) and Google\'s Search Generative Experience (SGE) are replacing traditional keyword-based search. You will learn to use AI for Topic Clustering, Semantic SEO, and generating high-authority content that ranks in the AI era. We dive into automated content audits, using AI to identify content gaps, and optimizing for Voice Search and Visual Search. You will master tools that predict the "Search Intent" behind queries and how to use generative AI to produce 10x better localized and personalized content at scale.',
                examples: [
                    { title: 'SemanticClusters.csv', code: 'Primary: AI Learning\nSecondary: Machine Learning Course, NLP Tutorial, Deep Learning Path' },
                    { title: 'SGE_Optimization.md', code: '- Use structured data (Schema.org)\n- Focus on expert-led long-form content\n- Optimize for conversational queries' },
                    { title: 'VoiceSearch.md', code: 'Query: "What is the best AI course near me?"\nOptimization: Conversational, FAQ-based structure' }
                ],
                points: [
                    'The impact of SGE and LLMs on Organic Search traffic',
                    'Topic Clustering vs Keyword Research: A strategic shift',
                    'Semantic SEO: Entities, Relationships, and Knowledge Graphs',
                    'Using Generative AI for content production without losing "E-E-A-T"',
                    'Automated technical SEO audits with AI crawling tools',
                    'Optimizing for Visual and Voice discovery',
                    'AI-powered Internal Linking and Content Hierarchies'
                ]
            },
            {
                title: 'Week 3: Social Media Automation & Sentiment Analysis',
                content: 'Turn social media into a real-time listening and engagement machine. This week, we explore how to use Natural Language Processing (NLP) to monitor brand sentiment across millions of social signals. You will learn how to automate community management using AI-driven chatbots and response systems. We cover automated trend prediction—identifying viral topics before they peak. You will master the art of "AI Influencer Marketing," choosing the right partners based on audience affinity data rather than just follower counts. We also explore the world of synthetic media: how to use AI to generate videos and images that resonate with specific micro-audiences.',
                examples: [
                    { title: 'Sentiment.py', code: 'from textblob import TextBlob\nscore = TextBlob("I love this product!").sentiment.polarity' },
                    { title: 'Automation.js', code: 'if (mention.sentiment < 0) { alertCustomerSuccess(mention); }' },
                    { title: 'TrendTracker.json', code: '{\n  "keyword": "generative_art",\n  "growth_rate": "400%",\n  "predicted_peak": "next_friday"\n}' }
                ],
                points: [
                    'NLP for real-time Brand Monitoring and Sentiment scores',
                    'Automated Community Management: Scaling human connection',
                    'AI Influencer Marketing: Data-driven partner selection',
                    'Trend Prediction algorithms: Catching the wave',
                    'Synthetic Media: generative video and image tools for ads',
                    'Algorithmic Feed Optimization: How to "hack" the timeline',
                    'Predictive crisis management: Spotting negative patterns early'
                ]
            },
            {
                title: 'Week 4: Programmatic Advertising & Real-Time Bidding',
                content: 'Scale your ad spend with precision that was previously impossible. This week, we understand the mechanics of Demand Side Platforms (DSP) and how AI optimizes thousands of bids in milliseconds. We cover audience modeling, lookalike expansion, and how to use AI to minimize "ad waste" while maximizing conversion rates. You will learn about Dynamic Creative Optimization (DCO)—where AI changes the image and copy of an ad in real-time based on who is looking at it. We also address the technical side of privacy: surviving the "cookie-less world" using first-party data and AI-driven modeling.',
                examples: [
                    { title: 'Bidding.md', code: 'Target CPA: $15\nAI predicted conversion rate: 2.5%\nMax Bid: $0.37' },
                    { title: 'Lookalike.json', code: '{\n  "seed_audience": "past_purchasers",\n  "expansion": "1%",\n  "top_traits": ["tech_enthusiast", "early_adopter"]\n}' },
                    { title: 'DCO_Plan.md', code: 'Segment A -> Blue Theme + "Efficiency"\nSegment B -> Green Theme + "Eco-Friendly"' }
                ],
                points: [
                    'Real-Time Bidding (RTB) mechanics: The programmatic ecosystem',
                    'Predictive LTV (Lifetime Value) modeling for ad bidding',
                    'Dynamic Creative Optimization (DCO): Personalization at scale',
                    'Fraud Detection in Ads: Catching bot traffic with AI',
                    'Audience Modeling: Building 360-degree customer profiles',
                    'Contextual Targeting in a cookie-less world',
                    'Automated Budget Pacing and reallocation systems'
                ]
            },
            {
                title: 'Week 5: Personalized Customer Journeys via AI',
                content: 'Replace generic email blasts with hyper-personalized "Journeys of One". This week, we explore recommendation engines for e-commerce and how to use behavioral triggers to predict the "Next Best Action" for every individual customer in real-time. You will learn about Collaborative Filtering and Content-Based Filtering models. We explore the implementation of predictive churn models—identifying customers likely to leave before they do—and automating the win-back process. You will master the integration of AI within CRM systems to provide sales teams with "Propensity to Buy" scores for every lead.',
                examples: [
                    { title: 'Journey.json', code: '{\n  "trigger": "abandoned_cart",\n  "ai_action": "send_personalized_discount_code"\n}' },
                    { title: 'Recommender.py', code: 'def recommend(user_id): return products.sort_by_similarity(user_history)' },
                    { title: 'ChurnRisk.csv', code: 'User_ID, Score, Strategy\n101, 0.85, HighTouch_Call\n102, 0.45, Discount_Email' }
                ],
                points: [
                    'Recommendation Engines: Collaborative vs Content-Based Filtering',
                    'Behavioral Trigger Mapping: The "Next Best Action" framework',
                    'AI Email Personalization: Beyond {first_name}',
                    'Churn Prediction models: Saving revenue with data',
                    'Lead Scoring: Predictive "Propensity to Buy" metrics',
                    'Automated Customer Life-cycle management',
                    'Hyper-personalization at every touchpoint: SMS, Web, and App'
                ]
            },
            {
                title: 'Week 6: Marketing Analytics & ROI Forecasting',
                content: 'Connect marketing activities to the bottom line using advanced data science. This week, we cover Multi-Touch Attribution (MTA) and Marketing Mix Modeling (MMM)—understanding which parts of your budget are actually driving revenue. You will learn to use AI to predict future revenue based on current marketing spend and seasonality. We master the creation of "Conversational Dashboards" where stakeholders can ask questions in plain English and receive instant data visualizations. You will also learn about A/B Testing at the scale of 1000s of variants using Multi-Armed Bandit algorithms to maximize experimentation speed and ROI.',
                examples: [
                    { title: 'Attribution.md', code: 'Channel Weighting:\nSocial: 30%\nSearch: 50%\nDirect: 20%' },
                    { title: 'Forecast.py', code: 'future_sales = model.predict(marketing_spend_next_q)' },
                    { title: 'MultiArmedBandit.js', code: 'function selectVariant() { return epsilon_greedy(variants); }' }
                ],
                points: [
                    'Multi-Touch Attribution (MTA) models vs Last-Click',
                    'Marketing Mix Modeling (MMM): High-level budget optimization',
                    'ROI Predictive Analytics: Planning for the future',
                    'Data Visualization for CMOs: Storytelling with data',
                    'Advanced Experiments: Multi-Armed Bandits vs A/B Testing',
                    'Customer Life-time Value (CLV) prediction',
                    'Building a real-time Marketing Command Center'
                ]
            }
        ]
    },
    'default': {
        title: 'Course Details',
        subject: 'General',
        level: 'All Levels',
        rating: 4.5,
        students: 5000,
        duration: '30h',
        lastUpdated: 'Recently',
        intro: 'This is a comprehensive course designed to take you from beginner to professional level. You will learn implementation details, best practices, and real-world applications.',
        whatYouLearn: [
            'Fundamental concepts and principles',
            'Advanced techniques and methodologies',
            'Real-world project experience',
            'Industry best practices'
        ],
        videoLectures: [
            { title: 'Introduction & Overview', duration: '10:00', videoUrl: 'https://www.youtube.com/embed/eIrMbAQSU34' },
            { title: 'Deep Dive into Module 1', duration: '35:00', videoUrl: 'https://www.youtube.com/embed/ldYLYRNaucM' },
            { title: 'Practical Examples', duration: '20:45', videoUrl: 'https://www.youtube.com/embed/6T_HgnjoYwM' }
        ],
        referralLinks: [
            { title: 'Course Resources', url: '#' },
            { title: 'Community Forum', url: '#' }
        ],
        syllabus: [
            {
                title: 'Topic 1: Fundamentals',
                content: 'Basic building blocks and core concepts.',
                examples: [],
                points: ['Concept A', 'Concept B']
            },
            {
                title: 'Topic 2: Intermediate Concepts',
                content: 'Building upon fundamentals with more complex structures.',
                examples: [],
                points: ['Concept C', 'Concept D']
            }
        ]
    }
};

// Function to generate course content dynamically based on course data
function generateCourseContent(courseData) {
    if (!courseData) {
        return COURSE_DETAILS['default']
    }

    const title = courseData.courseTitle || courseData.title || courseData.courseId?.replace(/-/g, ' ') || 'Course'
    const subject = courseData.subject || 'General'
    const level = courseData.level || 'All Levels'
    const duration = courseData.contentDuration || courseData.duration || '30h'
    const rating = courseData.numReviews ? (4.5 + (courseData.numReviews % 10) / 20).toFixed(1) : 4.5
    const students = courseData.numSubscribers || 5000

    // Generate content based on subject and title
    const generateIntro = () => {
        const lowerTitle = title.toLowerCase()
        if (lowerTitle.includes('java')) {
            return 'Master Java from scratch to advanced. This comprehensive course covers everything from core Java concepts to advanced topics like multithreading, streams, and modern Java features.'
        } else if (lowerTitle.includes('python')) {
            return 'Learn Python for data science and machine learning. Master data manipulation, analysis, visualization, and machine learning algorithms using Python libraries.'
        } else if (lowerTitle.includes('web') || lowerTitle.includes('full stack')) {
            return 'Build modern web applications from frontend to backend. Master HTML, CSS, JavaScript, React, Node.js, and database integration to become a full-stack developer.'
        } else if (lowerTitle.includes('data struct') || lowerTitle.includes('algorithm')) {
            return 'Master fundamental data structures and algorithms. Learn to solve complex problems efficiently and prepare for technical interviews.'
        } else if (lowerTitle.includes('database') || lowerTitle.includes('sql') || lowerTitle.includes('dbms')) {
            return 'Learn database design, SQL queries, and database management systems. Master relational databases, normalization, and database administration.'
        } else if (lowerTitle.includes('operating system') || lowerTitle.includes('os')) {
            return 'Understand operating system internals, process management, memory management, file systems, and system programming concepts.'
        } else if (lowerTitle.includes('network') || lowerTitle.includes('security')) {
            return 'Master computer networks, protocols, network security, and cybersecurity fundamentals. Learn to secure networks and systems.'
        } else if (lowerTitle.includes('vlsi') || lowerTitle.includes('circuit')) {
            return 'Learn VLSI design principles, circuit simulation, and chip design. Master digital and analog circuit design techniques.'
        } else if (lowerTitle.includes('embedded')) {
            return 'Master embedded systems programming with ARM Cortex processors. Learn real-time systems, microcontrollers, and IoT development.'
        } else if (lowerTitle.includes('analog') || lowerTitle.includes('electronics')) {
            return 'Understand analog electronics fundamentals, circuit analysis, and electronic component behavior. Master amplifier and filter design.'
        } else if (lowerTitle.includes('signal') || lowerTitle.includes('dsp')) {
            return 'Learn digital signal processing techniques, filtering, transforms, and signal analysis. Master DSP algorithms and implementations.'
        } else if (lowerTitle.includes('wireless') || lowerTitle.includes('5g') || lowerTitle.includes('communication')) {
            return 'Master wireless communication systems, 5G technology, modulation techniques, and communication protocols.'
        } else if (lowerTitle.includes('microcontroller')) {
            return 'Learn microcontroller programming, interfacing, and embedded applications. Master real-time control systems.'
        } else if (lowerTitle.includes('antenna')) {
            return 'Understand antenna theory, wave propagation, and RF design. Master antenna design and optimization techniques.'
        } else if (lowerTitle.includes('power') || lowerTitle.includes('electrical')) {
            return 'Learn power systems, electrical engineering fundamentals, and energy management. Master electrical circuit analysis.'
        } else if (lowerTitle.includes('control')) {
            return 'Master control systems theory, feedback control, and automation. Learn PID controllers and system stability.'
        } else if (lowerTitle.includes('renewable') || lowerTitle.includes('energy')) {
            return 'Understand renewable energy systems, solar and wind power, and sustainable energy solutions.'
        } else if (lowerTitle.includes('structural') || lowerTitle.includes('civil')) {
            return 'Learn structural engineering principles, building design, and construction management. Master structural analysis and design.'
        } else if (lowerTitle.includes('autocad') || lowerTitle.includes('cad')) {
            return 'Master AutoCAD for civil engineering. Learn drafting, 2D/3D modeling, and technical drawing techniques.'
        } else if (lowerTitle.includes('fluid') || lowerTitle.includes('hydraulic')) {
            return 'Understand fluid mechanics, hydraulics, and fluid dynamics. Master fluid flow analysis and applications.'
        } else if (lowerTitle.includes('construction') || lowerTitle.includes('project')) {
            return 'Learn construction project management, scheduling, cost control, and construction methods.'
        } else if (lowerTitle.includes('geotechnical') || lowerTitle.includes('soil')) {
            return 'Master geotechnical engineering, soil mechanics, foundation design, and earth structures.'
        } else if (lowerTitle.includes('transportation')) {
            return 'Learn transportation engineering, traffic analysis, highway design, and transportation planning.'
        } else if (lowerTitle.includes('environmental')) {
            return 'Understand environmental engineering, water treatment, waste management, and environmental protection.'
        } else if (lowerTitle.includes('thermodynamics')) {
            return 'Master engineering thermodynamics, heat transfer, energy conversion, and thermal systems.'
        } else if (lowerTitle.includes('robotics') || lowerTitle.includes('automation')) {
            return 'Learn robotics and automation systems. Master robot kinematics, control systems, and automation technologies.'
        } else if (lowerTitle.includes('catia') || lowerTitle.includes('design')) {
            return 'Master CATIA V5 for mechanical design. Learn 3D modeling, assembly design, and engineering drawings.'
        } else if (lowerTitle.includes('finite element') || lowerTitle.includes('fea') || lowerTitle.includes('ansys')) {
            return 'Learn finite element analysis and simulation. Master structural analysis using ANSYS and FEA software.'
        } else if (lowerTitle.includes('fluid dynamics') || lowerTitle.includes('cfd')) {
            return 'Master computational fluid dynamics, flow simulation, and fluid analysis techniques.'
        } else if (lowerTitle.includes('automobile') || lowerTitle.includes('auto')) {
            return 'Learn automobile engineering fundamentals, vehicle dynamics, and automotive systems.'
        } else if (lowerTitle.includes('material') || lowerTitle.includes('metallurgy')) {
            return 'Understand material science, metallurgy, material properties, and material selection for engineering applications.'
        } else if (lowerTitle.includes('deep learning') || lowerTitle.includes('neural')) {
            return 'Master deep learning with TensorFlow and PyTorch. Learn neural networks, CNNs, RNNs, and advanced AI techniques.'
        } else if (lowerTitle.includes('nlp') || lowerTitle.includes('language')) {
            return 'Learn natural language processing, text analysis, language models, and NLP applications.'
        } else if (lowerTitle.includes('vision') || lowerTitle.includes('computer vision')) {
            return 'Master computer vision fundamentals, image processing, object detection, and visual recognition systems.'
        } else if (lowerTitle.includes('generative') || lowerTitle.includes('llm') || lowerTitle.includes('gen ai')) {
            return 'Learn generative AI and large language models. Master GPT, transformers, and AI content generation.'
        } else if (lowerTitle.includes('reinforcement') || lowerTitle.includes('rl')) {
            return 'Master reinforcement learning, agents, Q-learning, and RL algorithms for AI systems.'
        } else if (lowerTitle.includes('data mining') || lowerTitle.includes('warehouse')) {
            return 'Learn data mining techniques, data warehousing, and big data analytics.'
        } else if (lowerTitle.includes('ethics') || lowerTitle.includes('ai ethics')) {
            return 'Understand AI ethics, data privacy, bias in AI, and responsible AI development.'
        } else if (lowerTitle.includes('marketing') || lowerTitle.includes('digital')) {
            return 'Master digital marketing strategies, SEO, social media marketing, and online advertising techniques.'
        } else if (lowerTitle.includes('business') || lowerTitle.includes('sales')) {
            return 'Learn business development, sales strategies, customer relationship management, and business growth techniques.'
        } else if (lowerTitle.includes('seo') || lowerTitle.includes('content')) {
            return 'Master SEO techniques, content marketing, keyword optimization, and search engine optimization strategies.'
        } else if (lowerTitle.includes('brand') || lowerTitle.includes('management')) {
            return 'Learn brand management, brand strategy, brand communication, and brand positioning.'
        } else if (lowerTitle.includes('consumer') || lowerTitle.includes('behavior')) {
            return 'Understand consumer behavior, market research, and consumer psychology for business applications.'
        } else if (lowerTitle.includes('entrepreneurship')) {
            return 'Learn entrepreneurship fundamentals, startup creation, business planning, and venture development.'
        } else if (lowerTitle.includes('strategic') || lowerTitle.includes('leadership')) {
            return 'Master strategic management, leadership skills, organizational strategy, and business leadership.'
        }
        
        // Default based on subject
        if (subject === 'CSE') {
            return `Master ${title} concepts and applications. This comprehensive course covers fundamental principles, advanced techniques, and real-world implementations in computer science and engineering.`
        } else if (subject === 'ECE') {
            return `Learn ${title} principles and applications. This course covers electronic circuits, communication systems, and embedded technologies.`
        } else if (subject === 'EEE') {
            return `Master ${title} fundamentals. Learn electrical engineering principles, power systems, and electrical applications.`
        } else if (subject === 'Civil') {
            return `Learn ${title} principles and practices. Master civil engineering concepts, construction methods, and infrastructure design.`
        } else if (subject === 'Mechanical') {
            return `Master ${title} engineering concepts. Learn mechanical systems, design principles, and manufacturing processes.`
        } else if (subject === 'AIML') {
            return `Learn ${title} and artificial intelligence. Master machine learning algorithms, AI techniques, and intelligent systems.`
        } else if (subject === 'Management') {
            return `Master ${title} and business management. Learn strategic planning, organizational management, and business leadership.`
        }
        
        return `This comprehensive course on ${title} is designed to take you from ${level.toLowerCase()} to professional level. You will learn implementation details, best practices, and real-world applications.`
    }

    const generateWhatYouLearn = () => {
        const lowerTitle = title.toLowerCase()
        if (lowerTitle.includes('java')) {
            return [
                'Object-Oriented Programming principles and design patterns',
                'Java Collections Framework and data structures',
                'Multithreading and concurrent programming',
                'Java Streams API and functional programming',
                'Exception handling and best practices',
                'File I/O and serialization',
                'JDBC and database connectivity',
                'Building real-world applications'
            ]
        } else if (lowerTitle.includes('python')) {
            return [
                'Python programming fundamentals',
                'Data manipulation with Pandas and NumPy',
                'Data visualization with Matplotlib and Seaborn',
                'Machine learning with Scikit-learn',
                'Statistical analysis and hypothesis testing',
                'Data cleaning and preprocessing',
                'Working with real-world datasets',
                'Building data science projects'
            ]
        } else if (lowerTitle.includes('web') || lowerTitle.includes('full stack')) {
            return [
                'HTML5, CSS3, and JavaScript fundamentals',
                'React.js for frontend development',
                'Node.js and Express for backend',
                'RESTful API design and development',
                'Database integration (MongoDB/PostgreSQL)',
                'Authentication and authorization',
                'Deployment and DevOps practices',
                'Building full-stack applications'
            ]
        } else if (subject === 'CSE') {
            return [
                'Core concepts and fundamental principles',
                'Advanced techniques and methodologies',
                'Practical implementation and coding',
                'Problem-solving strategies',
                'Industry best practices',
                'Real-world project experience',
                'System design and architecture',
                'Performance optimization'
            ]
        } else if (subject === 'ECE') {
            return [
                'Electronic circuit design and analysis',
                'Signal processing techniques',
                'Communication systems fundamentals',
                'Embedded systems programming',
                'Hardware-software integration',
                'System design and implementation',
                'Testing and debugging techniques',
                'Industry-standard tools and practices'
            ]
        } else if (subject === 'Mechanical') {
            return [
                'Engineering design principles',
                'Material science and selection',
                'Thermodynamics and heat transfer',
                'Mechanical system analysis',
                'CAD/CAM tools and techniques',
                'Manufacturing processes',
                'Quality control and testing',
                'Project management'
            ]
        } else if (subject === 'Civil') {
            return [
                'Structural analysis and design',
                'Construction materials and methods',
                'Project planning and management',
                'CAD drafting and modeling',
                'Geotechnical engineering principles',
                'Environmental considerations',
                'Building codes and regulations',
                'Infrastructure design'
            ]
        } else if (subject === 'AIML') {
            return [
                'Machine learning algorithms',
                'Neural networks and deep learning',
                'Data preprocessing and feature engineering',
                'Model training and evaluation',
                'AI applications and use cases',
                'Natural language processing',
                'Computer vision techniques',
                'Ethical AI practices'
            ]
        } else if (subject === 'Management') {
            return [
                'Strategic planning and decision-making',
                'Leadership and team management',
                'Marketing and brand management',
                'Financial analysis and budgeting',
                'Operations management',
                'Business development strategies',
                'Customer relationship management',
                'Entrepreneurship fundamentals'
            ]
        }
        
        return [
            'Fundamental concepts and principles',
            'Advanced techniques and methodologies',
            'Real-world project experience',
            'Industry best practices',
            'Practical implementation',
            'Problem-solving strategies',
            'Tools and technologies',
            'Career-ready skills'
        ]
    }

    const generateVideoLectures = () => {
        return [
            { title: `Introduction to ${title}`, duration: '15:20', videoUrl: 'https://www.youtube.com/embed/eIrMbAQSU34' },
            { title: `Fundamentals and Core Concepts`, duration: '25:30', videoUrl: 'https://www.youtube.com/embed/ldYLYRNaucM' },
            { title: `Advanced Topics and Techniques`, duration: '35:45', videoUrl: 'https://www.youtube.com/embed/6T_HgnjoYwM' },
            { title: `Practical Examples and Applications`, duration: '28:15', videoUrl: 'https://www.youtube.com/embed/rzA7UJ-hQn4' },
            { title: `Real-World Projects`, duration: '42:00', videoUrl: 'https://www.youtube.com/embed/r_MbozD32eo' },
            { title: `Best Practices and Tips`, duration: '20:30', videoUrl: 'https://www.youtube.com/embed/t1-YZ6bF-g0' }
        ]
    }

    const generateReferralLinks = () => {
        if (subject === 'CSE') {
            return [
                { title: 'Official Documentation', url: 'https://www.example.com/docs' },
                { title: 'GeeksforGeeks Resources', url: 'https://www.geeksforgeeks.org/' },
                { title: 'Code Examples Repository', url: 'https://www.github.com' }
            ]
        } else if (subject === 'ECE') {
            return [
                { title: 'Electronics Resources', url: 'https://www.example.com/electronics' },
                { title: 'Circuit Design Tools', url: 'https://www.example.com/tools' },
                { title: 'Technical Documentation', url: 'https://www.example.com/docs' }
            ]
        }
        return [
            { title: 'Course Resources', url: '#' },
            { title: 'Community Forum', url: '#' },
            { title: 'Additional Materials', url: '#' }
        ]
    }

    const generateSyllabus = () => {
        const weeks = []
        const lowerTitle = title.toLowerCase()
        
        // Mechanical Engineering specific syllabus
        if (subject === 'Mechanical') {
            let mechanicalTopics = []
            let mechanicalContent = []
            let mechanicalExamples = []
            let mechanicalPoints = []
            
            if (lowerTitle.includes('thermodynamics')) {
                mechanicalTopics = [
                    'Introduction to Thermodynamics & Energy Systems',
                    'First Law of Thermodynamics & Energy Balance',
                    'Second Law & Entropy Analysis',
                    'Power Cycles & Heat Engines',
                    'Refrigeration & Heat Pump Cycles',
                    'Thermodynamic Properties & State Relations'
                ]
                mechanicalContent = [
                    'Thermodynamics is the science of energy conversion and energy interactions. This week introduces fundamental concepts including systems, control volumes, properties (pressure, temperature, specific volume), and the concept of energy. You will learn about different types of systems (closed, open, isolated), thermodynamic equilibrium, and the zeroth law of thermodynamics. We explore temperature scales, pressure measurement techniques, and the ideal gas law. Understanding these fundamentals is crucial for analyzing thermal systems and energy conversion processes.',
                    'The First Law of Thermodynamics states that energy cannot be created or destroyed, only converted from one form to another. This week focuses on energy balance equations for closed and open systems. You will learn about internal energy, enthalpy, work, and heat transfer. We cover the sign conventions for work and heat, and how to apply the first law to various processes including constant volume, constant pressure, and adiabatic processes. Practical applications include analyzing piston-cylinder devices, turbines, compressors, and heat exchangers.',
                    'The Second Law of Thermodynamics introduces the concept of entropy and explains why certain processes are impossible. This week covers reversible and irreversible processes, Carnot cycle efficiency, and entropy generation. You will learn about the Kelvin-Planck and Clausius statements of the second law. We explore entropy balance equations and how to calculate entropy changes for ideal gases, incompressible substances, and phase-change processes. Understanding entropy is essential for optimizing thermal systems.',
                    'Power cycles convert heat into useful work. This week covers the Rankine cycle (steam power plants), Brayton cycle (gas turbines), and Otto/Diesel cycles (internal combustion engines). You will learn how to analyze cycle efficiency, work output, and heat input. We explore methods to improve cycle performance including regeneration, reheat, and intercooling. Practical applications include power plant design and automotive engine analysis.',
                    'Refrigeration and heat pump cycles transfer heat from low-temperature to high-temperature reservoirs. This week covers vapor-compression refrigeration cycles, absorption refrigeration, and heat pump systems. You will learn about coefficient of performance (COP), refrigeration capacity, and how to analyze refrigeration cycles. We explore different refrigerants and their environmental impact. Applications include air conditioning systems, food preservation, and heat pump heating systems.',
                    'Understanding thermodynamic properties is essential for system analysis. This week covers property tables, equations of state, and property relations. You will learn how to use steam tables, ideal gas tables, and how to interpolate property values. We explore the T-s (temperature-entropy) and P-v (pressure-volume) diagrams and their applications. Understanding property relations helps in analyzing complex thermodynamic processes.'
                ]
                mechanicalExamples = [
                    {
                        title: 'Energy Balance for Closed System',
                        code: 'Q - W = ΔU\nWhere:\nQ = Heat transfer\nW = Work done\nΔU = Change in internal energy'
                    },
                    {
                        title: 'First Law for Steady-Flow System',
                        code: 'Q - W = m(h₂ - h₁) + (V₂² - V₁²)/2 + g(z₂ - z₁)\nWhere:\nh = Enthalpy\nV = Velocity\nz = Elevation'
                    },
                    {
                        title: 'Entropy Change Calculation',
                        code: 'ΔS = ∫(dQ/T)rev\nFor ideal gas:\nΔS = Cp·ln(T₂/T₁) - R·ln(P₂/P₁)'
                    }
                ]
                mechanicalPoints = [
                    'System boundaries and control volumes',
                    'Property definitions and measurement',
                    'Energy balance equations',
                    'Process analysis techniques',
                    'Cycle efficiency calculations',
                    'Real-world applications',
                    'System optimization methods'
                ]
            } else if (lowerTitle.includes('robotics') || lowerTitle.includes('automation')) {
                mechanicalTopics = [
                    'Introduction to Robotics & Automation',
                    'Robot Kinematics & Coordinate Systems',
                    'Robot Dynamics & Control Systems',
                    'Sensors & Actuators in Robotics',
                    'Robot Programming & Path Planning',
                    'Industrial Automation & Applications'
                ]
                mechanicalContent = [
                    'Robotics combines mechanical engineering, electronics, and computer science to create autonomous systems. This week introduces robot types (articulated, SCARA, Cartesian, parallel), robot components (manipulator, end-effector, controller), and coordinate systems. You will learn about degrees of freedom, workspace analysis, and robot specifications. We explore applications in manufacturing, healthcare, and service industries. Understanding robot fundamentals is essential for designing and operating robotic systems.',
                    'Robot kinematics describes motion without considering forces. This week covers forward kinematics (calculating end-effector position from joint angles) and inverse kinematics (calculating joint angles from desired position). You will learn about Denavit-Hartenberg (DH) parameters, transformation matrices, and homogeneous coordinates. We cover workspace analysis and singularity conditions. Practical applications include robot path planning and trajectory generation.',
                    'Robot dynamics considers forces and torques required for motion. This week covers Newton-Euler equations, Lagrangian dynamics, and dynamic modeling. You will learn about joint torques, inertia matrices, and dynamic equations of motion. We explore control strategies including PID control, computed torque control, and adaptive control. Understanding dynamics is crucial for designing controllers that ensure stable and accurate robot motion.',
                    'Sensors provide feedback about robot state and environment. This week covers position sensors (encoders, resolvers), force/torque sensors, vision systems, and proximity sensors. Actuators convert control signals into motion. We explore electric motors (DC, stepper, servo), hydraulic actuators, and pneumatic actuators. You will learn about sensor integration, signal processing, and actuator selection. Applications include precision assembly and force-controlled operations.',
                    'Robot programming involves creating instructions for robot tasks. This week covers programming languages (teach pendant, offline programming), path planning algorithms, and trajectory generation. You will learn about waypoint programming, continuous path control, and collision avoidance. We explore simulation tools and offline programming techniques. Practical applications include welding, painting, and assembly operations.',
                    'Industrial automation integrates robots into manufacturing systems. This week covers robot workcells, safety systems, and integration with other automation equipment. You will learn about production line design, cycle time analysis, and quality control integration. We explore flexible manufacturing systems and Industry 4.0 concepts. Applications include automotive assembly, electronics manufacturing, and logistics automation.'
                ]
                mechanicalExamples = [
                    {
                        title: 'Forward Kinematics Example',
                        code: 'For 2-link planar robot:\nx = L₁cos(θ₁) + L₂cos(θ₁ + θ₂)\ny = L₁sin(θ₁) + L₂sin(θ₁ + θ₂)\nWhere L₁, L₂ are link lengths\nθ₁, θ₂ are joint angles'
                    },
                    {
                        title: 'PID Control Law',
                        code: 'τ = Kp·e + Ki·∫e·dt + Kd·de/dt\nWhere:\nτ = Control torque\ne = Position error\nKp, Ki, Kd = PID gains'
                    }
                ]
                mechanicalPoints = [
                    'Robot types and configurations',
                    'Kinematic analysis methods',
                    'Dynamic modeling techniques',
                    'Sensor and actuator selection',
                    'Programming and path planning',
                    'Industrial applications',
                    'Safety and integration'
                ]
            } else if (lowerTitle.includes('catia') || lowerTitle.includes('design')) {
                mechanicalTopics = [
                    'CATIA V5 Interface & Basic Tools',
                    'Sketching & 2D Design',
                    'Part Design & 3D Modeling',
                    'Assembly Design & Constraints',
                    'Drafting & Engineering Drawings',
                    'Advanced Modeling & Surface Design'
                ]
                mechanicalContent = [
                    'CATIA V5 is a powerful CAD software for mechanical design. This week introduces the CATIA interface, workbenches, and navigation tools. You will learn about the feature tree, specification tree, and how to customize the interface. We cover file management, units, and templates. Understanding the CATIA environment is essential for efficient design work. You will practice basic operations including view manipulation, object selection, and tool access.',
                    'Sketching is the foundation of 3D modeling. This week covers sketch creation, geometric constraints (horizontal, vertical, parallel, perpendicular), and dimensional constraints. You will learn about sketch tools including lines, circles, arcs, splines, and construction geometry. We explore sketch analysis, solving under-constrained sketches, and best practices for robust sketches. Practical exercises include creating 2D profiles for mechanical parts.',
                    'Part Design creates 3D solid models from sketches. This week covers pad (extrusion), pocket (cut), shaft (revolve), groove, and hole features. You will learn about feature parameters, direction control, and boolean operations. We explore advanced features including fillets, chamfers, patterns (rectangular, circular), and shell operations. Understanding part design enables creation of complex mechanical components.',
                    'Assembly Design combines multiple parts into products. This week covers inserting components, applying constraints (coincidence, contact, offset, angle), and managing assembly structure. You will learn about degrees of freedom, constraint analysis, and assembly visualization. We explore exploded views, clash detection, and assembly analysis. Practical applications include creating multi-component mechanical assemblies.',
                    'Drafting creates engineering drawings from 3D models. This week covers creating views (front, top, side, isometric), dimensioning, tolerancing, and annotations. You will learn about drawing standards (ISO, ANSI), section views, detail views, and auxiliary views. We explore title blocks, bill of materials (BOM), and drawing templates. Creating accurate drawings is essential for manufacturing communication.',
                    'Advanced modeling covers complex geometry creation. This week covers surface design tools, hybrid modeling (combining solids and surfaces), and advanced features. You will learn about loft, sweep, blend operations, and surface analysis tools. We explore parametric modeling, design tables, and knowledge-based engineering. Advanced techniques enable creation of complex aesthetic and functional designs.'
                ]
                mechanicalExamples = [
                    {
                        title: 'Sketch Constraints',
                        code: 'Geometric Constraints:\n- Horizontal/Vertical\n- Parallel/Perpendicular\n- Tangent\n- Coincident\n\nDimensional Constraints:\n- Length, Radius\n- Angle, Distance'
                    },
                    {
                        title: 'Part Design Features',
                        code: 'Pad: Extrude sketch\nPocket: Cut from part\nShaft: Revolve sketch\nHole: Create hole feature\nFillet: Round edges'
                    }
                ]
                mechanicalPoints = [
                    'CATIA interface and navigation',
                    'Sketch creation and constraints',
                    '3D part modeling techniques',
                    'Assembly design methods',
                    'Engineering drawing creation',
                    'Advanced modeling tools',
                    'Best practices and standards'
                ]
            } else if (lowerTitle.includes('finite element') || lowerTitle.includes('fea') || lowerTitle.includes('ansys')) {
                mechanicalTopics = [
                    'Introduction to FEA & ANSYS',
                    'Preprocessing & Meshing',
                    'Material Properties & Boundary Conditions',
                    'Solving & Post-Processing',
                    'Structural Analysis Applications',
                    'Advanced Analysis Types'
                ]
                mechanicalContent = [
                    'Finite Element Analysis (FEA) is a numerical method for solving engineering problems. This week introduces FEA fundamentals, discretization concepts, and ANSYS Workbench interface. You will learn about element types (beam, shell, solid), degrees of freedom, and the finite element method workflow. We explore when to use FEA, its advantages and limitations. Understanding FEA basics is essential for structural analysis and design validation.',
                    'Preprocessing involves creating the analysis model. This week covers geometry import, geometry cleanup, and meshing strategies. You will learn about mesh quality metrics (aspect ratio, skewness, orthogonal quality), mesh refinement, and convergence studies. We explore different meshing methods (automatic, manual, sweep, multizone) and when to use each. Creating quality meshes is crucial for accurate results.',
                    'Material properties and boundary conditions define the analysis. This week covers defining material properties (Young\'s modulus, Poisson\'s ratio, density, yield strength), applying loads (force, pressure, moment), and constraints (fixed, pinned, frictionless support). You will learn about load combinations, load steps, and time-dependent loading. Properly defining materials and boundary conditions ensures realistic analysis results.',
                    'Solving executes the FEA analysis. This week covers solver settings, convergence criteria, and solution monitoring. Post-processing involves interpreting results. You will learn about stress analysis (von Mises, principal stresses), displacement analysis, and factor of safety calculations. We explore result visualization, contour plots, and result validation. Understanding results is essential for design decisions.',
                    'Structural analysis applications include static, modal, and buckling analysis. This week covers static structural analysis for stress and deflection, modal analysis for natural frequencies and mode shapes, and linear buckling analysis. You will learn about stress concentration factors, fatigue analysis basics, and design optimization. Practical applications include machine component design and structural validation.',
                    'Advanced analysis types extend FEA capabilities. This week covers nonlinear analysis (material nonlinearity, geometric nonlinearity, contact), thermal analysis, and coupled field analysis. You will learn about contact analysis, large deflection analysis, and thermal-structural coupling. We explore dynamic analysis including harmonic response and transient analysis. Advanced techniques enable analysis of complex real-world problems.'
                ]
                mechanicalExamples = [
                    {
                        title: 'Stress Analysis',
                        code: 'Von Mises Stress:\nσ_vm = √[(σ₁-σ₂)² + (σ₂-σ₃)² + (σ₃-σ₁)²]/2\n\nFactor of Safety:\nFOS = Yield Strength / Maximum Stress'
                    },
                    {
                        title: 'Material Properties',
                        code: 'Steel Properties:\nE = 200 GPa (Young\'s Modulus)\nν = 0.3 (Poisson\'s Ratio)\nρ = 7850 kg/m³ (Density)\nσ_y = 250 MPa (Yield Strength)'
                    }
                ]
                mechanicalPoints = [
                    'FEA fundamentals and theory',
                    'Meshing strategies',
                    'Material and boundary condition definition',
                    'Solution and post-processing',
                    'Structural analysis applications',
                    'Advanced analysis techniques',
                    'Result interpretation and validation'
                ]
            } else if (lowerTitle.includes('fluid dynamics') || lowerTitle.includes('cfd')) {
                mechanicalTopics = [
                    'Introduction to CFD & Fluid Dynamics',
                    'Governing Equations & Turbulence Modeling',
                    'Preprocessing & Mesh Generation',
                    'Solver Setup & Boundary Conditions',
                    'Post-Processing & Result Analysis',
                    'CFD Applications & Validation'
                ]
                mechanicalContent = [
                    'Computational Fluid Dynamics (CFD) simulates fluid flow using numerical methods. This week introduces fluid mechanics fundamentals, conservation laws (mass, momentum, energy), and CFD workflow. You will learn about flow regimes (laminar, turbulent), Reynolds number, and when to use CFD. We explore CFD software interfaces and the general analysis process. Understanding CFD basics enables flow analysis and optimization.',
                    'Governing equations describe fluid behavior. This week covers continuity equation, Navier-Stokes equations, and energy equation. You will learn about turbulence modeling approaches (RANS, LES, DNS), turbulence models (k-ε, k-ω), and model selection criteria. We explore boundary layer theory and wall functions. Understanding governing equations is essential for accurate flow simulation.',
                    'Preprocessing creates the CFD model. This week covers geometry creation, mesh generation for fluid domains, and mesh quality assessment. You will learn about structured vs unstructured meshes, boundary layer meshing, and mesh refinement strategies. We explore different mesh types (hexahedral, tetrahedral, polyhedral) and when to use each. Quality meshing is crucial for accurate CFD results.',
                    'Solver setup configures the analysis. This week covers selecting solver type (pressure-based, density-based), choosing turbulence model, defining boundary conditions (inlet, outlet, wall, symmetry), and setting solution parameters. You will learn about convergence criteria, under-relaxation factors, and initialization strategies. Proper solver setup ensures convergence and accuracy.',
                    'Post-processing analyzes CFD results. This week covers visualizing flow fields (velocity vectors, streamlines, pathlines), pressure distributions, and temperature fields. You will learn about creating plots (pressure vs position, velocity profiles), calculating forces and moments, and analyzing flow patterns. We explore result validation and comparison with experimental data. Understanding results enables design optimization.',
                    'CFD applications include aerodynamics, heat transfer, and multiphase flow. This week covers external flow analysis (airfoils, vehicles), internal flow analysis (pipes, ducts), heat transfer analysis (convection, radiation), and multiphase flow. You will learn about design optimization using CFD, parametric studies, and result interpretation. Practical applications include HVAC design, automotive aerodynamics, and process equipment design.'
                ]
                mechanicalExamples = [
                    {
                        title: 'Reynolds Number',
                        code: 'Re = ρVD/μ = VD/ν\nWhere:\nρ = Density\nV = Velocity\nD = Characteristic length\nμ = Dynamic viscosity\nν = Kinematic viscosity'
                    },
                    {
                        title: 'Continuity Equation',
                        code: '∂ρ/∂t + ∇·(ρV) = 0\nFor incompressible flow:\n∇·V = 0\n(divergence of velocity = 0)'
                    }
                ]
                mechanicalPoints = [
                    'Fluid mechanics fundamentals',
                    'Governing equations and turbulence',
                    'Mesh generation techniques',
                    'Solver setup and boundary conditions',
                    'Post-processing and visualization',
                    'CFD applications',
                    'Result validation and optimization'
                ]
            } else if (lowerTitle.includes('automobile') || lowerTitle.includes('auto')) {
                mechanicalTopics = [
                    'Introduction to Automobile Engineering',
                    'Vehicle Dynamics & Suspension Systems',
                    'Engine Systems & Powertrain',
                    'Transmission & Drivetrain',
                    'Braking Systems & Safety',
                    'Vehicle Design & Performance'
                ]
                mechanicalContent = [
                    'Automobile engineering involves design, development, and manufacturing of vehicles. This week introduces vehicle architecture, major subsystems (engine, transmission, suspension, steering, braking), and vehicle classification. You will learn about vehicle layout (front-engine, rear-wheel drive; front-engine, front-wheel drive), vehicle dynamics basics, and performance parameters. Understanding vehicle fundamentals is essential for automotive design and analysis.',
                    'Vehicle dynamics studies vehicle motion and response. This week covers suspension systems (independent, dependent), spring-damper systems, and ride comfort. You will learn about handling characteristics, understeer/oversteer, and stability control. We explore tire mechanics, traction, and road holding. Understanding vehicle dynamics enables optimization of ride and handling.',
                    'Engine systems convert fuel energy into mechanical power. This week covers internal combustion engines (spark ignition, compression ignition), engine cycles (Otto, Diesel), and engine components (pistons, cylinders, valves, camshafts). You will learn about engine performance parameters (power, torque, efficiency), fuel systems, and emission control. Understanding engines is crucial for powertrain design.',
                    'Transmission transfers engine power to wheels. This week covers manual transmission, automatic transmission, CVT (continuously variable transmission), and dual-clutch transmission. You will learn about gear ratios, torque multiplication, and transmission efficiency. We explore drivetrain layouts (FWD, RWD, AWD) and differential systems. Understanding transmission enables powertrain optimization.',
                    'Braking systems provide vehicle deceleration and safety. This week covers brake types (disc, drum), brake actuation (hydraulic, pneumatic), and ABS (anti-lock braking system). You will learn about brake force distribution, stopping distance, and brake fade. We explore safety systems including airbags, seatbelts, and crashworthiness. Understanding braking systems ensures vehicle safety.',
                    'Vehicle design integrates all subsystems. This week covers vehicle packaging, weight distribution, aerodynamics, and fuel economy. You will learn about design trade-offs, performance optimization, and regulatory compliance. We explore electric and hybrid vehicles, and future automotive technologies. Understanding vehicle design enables creation of efficient and safe vehicles.'
                ]
                mechanicalExamples = [
                    {
                        title: 'Engine Power Calculation',
                        code: 'Power = (2πNT)/60\nWhere:\nN = Engine speed (RPM)\nT = Torque (Nm)\n\nBrake Power = Indicated Power - Friction Power'
                    },
                    {
                        title: 'Vehicle Dynamics',
                        code: 'Lateral Force:\nF = mv²/R\nWhere:\nm = Mass\nv = Velocity\nR = Turning radius'
                    }
                ]
                mechanicalPoints = [
                    'Vehicle architecture and subsystems',
                    'Suspension and dynamics',
                    'Engine and powertrain systems',
                    'Transmission and drivetrain',
                    'Braking and safety systems',
                    'Vehicle design and integration',
                    'Performance and optimization'
                ]
            } else if (lowerTitle.includes('material') || lowerTitle.includes('metallurgy')) {
                mechanicalTopics = [
                    'Introduction to Materials Science',
                    'Crystal Structure & Defects',
                    'Mechanical Properties & Testing',
                    'Phase Diagrams & Heat Treatment',
                    'Ferrous & Non-Ferrous Alloys',
                    'Material Selection & Applications'
                ]
                mechanicalContent = [
                    'Materials science studies structure-property relationships. This week introduces material classification (metals, ceramics, polymers, composites), atomic structure, and bonding (metallic, ionic, covalent). You will learn about material properties (mechanical, thermal, electrical, magnetic) and how structure affects properties. Understanding materials fundamentals enables proper material selection for engineering applications.',
                    'Crystal structure determines material properties. This week covers crystal systems (BCC, FCC, HCP), crystal defects (point defects, dislocations, grain boundaries), and their effects on properties. You will learn about X-ray diffraction for structure analysis, slip systems, and plastic deformation mechanisms. Understanding crystal structure explains material behavior.',
                    'Mechanical properties describe material response to loads. This week covers stress-strain relationships, elastic modulus, yield strength, ultimate strength, and ductility. You will learn about hardness testing, impact testing, fatigue, and creep. We explore tensile testing, compression testing, and material testing standards. Understanding mechanical properties enables design calculations.',
                    'Phase diagrams show equilibrium phases. This week covers binary phase diagrams, phase transformations, and heat treatment processes (annealing, quenching, tempering). You will learn about TTT (time-temperature-transformation) diagrams, CCT (continuous cooling transformation) diagrams, and how heat treatment affects microstructure and properties. Understanding phase diagrams enables material processing optimization.',
                    'Ferrous alloys (steels, cast irons) and non-ferrous alloys (aluminum, copper, titanium) have different properties. This week covers steel classification (carbon steel, alloy steel, stainless steel), aluminum alloys, and their applications. You will learn about alloying effects, strengthening mechanisms, and material specifications. Understanding alloys enables selection for specific applications.',
                    'Material selection considers multiple factors. This week covers material selection methodology, Ashby charts, cost considerations, and environmental factors. You will learn about material indices, design constraints, and trade-offs. We explore applications in automotive, aerospace, and manufacturing. Understanding material selection ensures optimal design.'
                ]
                mechanicalExamples = [
                    {
                        title: 'Stress-Strain Relationship',
                        code: 'σ = E·ε (Elastic region)\nWhere:\nσ = Stress\nE = Young\'s Modulus\nε = Strain\n\nYield Strength: σ_y\nUltimate Strength: σ_u'
                    },
                    {
                        title: 'Hardness Conversion',
                        code: 'Brinell Hardness (HB)\nRockwell Hardness (HRC)\nVickers Hardness (HV)\n\nApproximate: HRC ≈ HB/10'
                    }
                ]
                mechanicalPoints = [
                    'Material classification and structure',
                    'Crystal structure and defects',
                    'Mechanical property testing',
                    'Phase diagrams and heat treatment',
                    'Ferrous and non-ferrous alloys',
                    'Material selection methodology',
                    'Applications and case studies'
                ]
            } else {
                // Generic Mechanical Engineering syllabus
                mechanicalTopics = [
                    'Introduction to Mechanical Engineering',
                    'Engineering Mechanics & Statics',
                    'Dynamics & Kinematics',
                    'Strength of Materials',
                    'Design Principles & Manufacturing',
                    'Engineering Applications'
                ]
                mechanicalContent = [
                    `This week introduces fundamental concepts in ${title}. You will learn about mechanical engineering principles, system analysis, and design methodology. We cover engineering units, dimensional analysis, and problem-solving approaches. Understanding fundamentals provides the foundation for advanced topics.`,
                    'Engineering mechanics analyzes forces and moments. This week covers free-body diagrams, equilibrium conditions, force resolution, and moment calculations. You will learn about truss analysis, frames, and machines. Understanding statics enables structural analysis and design.',
                    'Dynamics studies motion and forces. This week covers kinematics (position, velocity, acceleration), kinetics (force and motion relationships), and energy methods. You will learn about particle dynamics, rigid body dynamics, and vibration basics. Understanding dynamics enables motion analysis.',
                    'Strength of materials analyzes stress and deformation. This week covers axial loading, torsion, bending, and combined loading. You will learn about stress-strain relationships, deflection analysis, and failure theories. Understanding strength of materials enables component design.',
                    'Design principles guide engineering solutions. This week covers design process, material selection, manufacturing processes, and quality control. You will learn about design for manufacturability, tolerancing, and design optimization. Understanding design principles enables creation of practical solutions.',
                    'Engineering applications integrate concepts. This week covers real-world applications, case studies, and design projects. You will learn about system integration, performance analysis, and optimization techniques. Understanding applications prepares you for engineering practice.'
                ]
                mechanicalExamples = [
                    {
                        title: 'Force Equilibrium',
                        code: 'ΣFx = 0\nΣFy = 0\nΣMz = 0\n\nFor 2D static equilibrium'
                    },
                    {
                        title: 'Stress Calculation',
                        code: 'σ = P/A\nWhere:\nσ = Stress\nP = Applied force\nA = Cross-sectional area'
                    }
                ]
                mechanicalPoints = [
                    'Fundamental engineering concepts',
                    'Mechanics and statics',
                    'Dynamics and kinematics',
                    'Strength of materials',
                    'Design and manufacturing',
                    'Real-world applications',
                    'Problem-solving techniques'
                ]
            }
            
            // Generate weeks for Mechanical courses
            for (let i = 0; i < 6; i++) {
                weeks.push({
                    title: `Week ${i + 1}: ${mechanicalTopics[i] || 'Advanced Topics'}`,
                    content: mechanicalContent[i] || `This week focuses on advanced concepts in ${title}.`,
                    examples: i < mechanicalExamples.length ? [mechanicalExamples[i]] : [],
                    points: mechanicalPoints
                })
            }
        } else {
            // For non-Mechanical courses, use generic topics
            const topics = [
                'Fundamentals and Introduction',
                'Core Concepts and Principles',
                'Advanced Techniques',
                'Practical Applications',
                'Real-World Projects',
                'Best Practices and Optimization'
            ]

            for (let i = 0; i < 6; i++) {
                const isCoding = subject === 'CSE' || lowerTitle.includes('programming') || lowerTitle.includes('coding')
                weeks.push({
                    title: `Week ${i + 1}: ${topics[i] || 'Advanced Topics'}`,
                    content: `This week focuses on ${topics[i]?.toLowerCase() || 'advanced concepts'} in ${title}. You will learn the fundamental principles, practical implementation techniques, and real-world applications. This comprehensive module covers theoretical foundations, hands-on exercises, and industry best practices to ensure you gain both conceptual understanding and practical skills.`,
                    examples: isCoding ? [
                        {
                            title: `Example ${i + 1}: Basic Implementation`,
                            code: `// ${title} Example\nfunction example() {\n    // Implementation code\n    console.log("Hello from ${title}");\n}`
                        }
                    ] : [],
                    points: [
                        'Understanding core concepts',
                        'Practical implementation',
                        'Best practices',
                        'Common pitfalls to avoid',
                        'Real-world applications',
                        'Performance considerations',
                        'Next steps and advanced topics'
                    ]
                })
            }
        }

        return weeks
    }

    return {
        title,
        subject,
        level,
        rating: parseFloat(rating),
        students,
        duration,
        lastUpdated: 'January 2026',
        intro: generateIntro(),
        whatYouLearn: generateWhatYouLearn(),
        videoLectures: generateVideoLectures(),
        referralLinks: generateReferralLinks(),
        syllabus: generateSyllabus()
    }
}

export default function StudentCourseDetails() {
    const { courseId } = useParams()
    const navigate = useNavigate()
    const { user, logout, enrollInCourse, courseProgress, completeWeek, saveAssessmentResult } = useAuth()
    const [selectedVideo, setSelectedVideo] = useState(null)
    const [selectedTopic, setSelectedTopic] = useState(null)
    const [selectedTopicIdx, setSelectedTopicIdx] = useState(null)
    const [modalPage, setModalPage] = useState(1)
    const [showAssessment, setShowAssessment] = useState(false)
    const [pendingAssessmentWeekIdx, setPendingAssessmentWeekIdx] = useState(null)
    const [isEnrolling, setIsEnrolling] = useState(false)
    const [notification, setNotification] = useState(null)
    const [courseData, setCourseData] = useState(null)
    const [loadingCourse, setLoadingCourse] = useState(true)

    // Quiz State
    const [quizStarted, setQuizStarted] = useState(false)
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0)
    const [answers, setAnswers] = useState({})
    const [quizResult, setQuizResult] = useState(null)

    const isEnrolled = !!(user?.enrolledCourses?.includes(courseId))
    const currentProgress = useMemo(() => courseProgress[courseId] || { completedWeeks: [], assessments: [] }, [courseProgress, courseId])

    // Fetch course data from API
    useEffect(() => {
        let cancelled = false
        setLoadingCourse(true)
        getCourses(0, 500)
            .then((response) => {
                if (cancelled) return
                const courses = Array.isArray(response) ? response : (response?.content || [])
                const foundCourse = courses.find(c => (c.courseId || c.id) === courseId)
                if (foundCourse) {
                    setCourseData(foundCourse)
                }
            })
            .catch((error) => {
                if (!cancelled) {
                    console.error('Failed to load course data:', error)
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoadingCourse(false)
                }
            })
        return () => { cancelled = true }
    }, [courseId])

    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => setNotification(null), 5000)
            return () => clearTimeout(timer)
        }
    }, [notification])

    // Function to generate course-specific quiz questions
    const generateCourseQuizQuestions = (checkpointNum) => {
        if (!courseData) return QUIZZES['default'][`checkpoint${checkpointNum}`] || QUIZZES['default']['checkpoint1']
        
        const title = (courseData.courseTitle || courseData.title || courseId).toLowerCase()
        const subject = courseData.subject || 'General'
        
        // Check if predefined quiz exists
        if (QUIZZES[courseId]) {
            const courseQuizzes = QUIZZES[courseId]
            return courseQuizzes[`checkpoint${checkpointNum}`] || courseQuizzes['checkpoint1']
        }
        
        // Generate questions based on subject and course title
        if (subject === 'Mechanical') {
            if (title.includes('thermodynamics')) {
                return checkpointNum === 1 ? [
                    { id: 1, question: "What does the First Law of Thermodynamics state?", options: ["Energy cannot be created or destroyed", "Entropy always increases", "Heat flows from hot to cold", "Pressure times volume is constant"], correct: 0, topic: "Thermodynamics Fundamentals" },
                    { id: 2, question: "What is the unit of entropy?", options: ["Joule", "Joule/Kelvin", "Watt", "Pascal"], correct: 1, topic: "Second Law" },
                    { id: 3, question: "Which cycle is used in steam power plants?", options: ["Otto cycle", "Rankine cycle", "Diesel cycle", "Brayton cycle"], correct: 1, topic: "Power Cycles" },
                    { id: 4, question: "What does COP stand for in refrigeration?", options: ["Coefficient of Performance", "Cycle of Power", "Constant Operating Pressure", "Critical Operating Point"], correct: 0, topic: "Refrigeration" },
                    { id: 5, question: "What is the efficiency of a Carnot engine?", options: ["1 - T_cold/T_hot", "T_hot/T_cold", "T_cold - T_hot", "T_hot + T_cold"], correct: 0, topic: "Heat Engines" }
                ] : [
                    { id: 1, question: "What is the difference between heat and work?", options: ["Heat is energy transfer due to temperature difference, work is energy transfer due to force", "They are the same", "Work is always greater than heat", "Heat can be converted to work but not vice versa"], correct: 0, topic: "Energy Transfer" },
                    { id: 2, question: "What happens to entropy in an irreversible process?", options: ["Decreases", "Remains constant", "Increases", "Becomes zero"], correct: 2, topic: "Entropy" },
                    { id: 3, question: "Which process has constant entropy?", options: ["Isothermal", "Isobaric", "Isentropic", "Isochoric"], correct: 2, topic: "Thermodynamic Processes" }
                ]
            } else if (title.includes('robotics') || title.includes('automation')) {
                return checkpointNum === 1 ? [
                    { id: 1, question: "What is forward kinematics?", options: ["Calculating joint angles from end-effector position", "Calculating end-effector position from joint angles", "Calculating forces required", "Calculating velocity"], correct: 1, topic: "Robot Kinematics" },
                    { id: 2, question: "What does DOF stand for in robotics?", options: ["Degree of Freedom", "Direction of Force", "Design of Function", "Data Output Format"], correct: 0, topic: "Robot Fundamentals" },
                    { id: 3, question: "Which sensor is commonly used for position feedback in robots?", options: ["Thermocouple", "Encoder", "Pressure sensor", "Accelerometer"], correct: 1, topic: "Sensors" },
                    { id: 4, question: "What is the purpose of PID control?", options: ["Power distribution", "Precise position and velocity control", "Data processing", "Image recognition"], correct: 1, topic: "Control Systems" },
                    { id: 5, question: "What type of actuator is commonly used in industrial robots?", options: ["Hydraulic only", "Pneumatic only", "Electric servo motors", "Manual"], correct: 2, topic: "Actuators" }
                ] : [
                    { id: 1, question: "What is inverse kinematics?", options: ["Calculating end-effector position from joint angles", "Calculating joint angles from desired end-effector position", "Calculating forces", "Calculating acceleration"], correct: 1, topic: "Inverse Kinematics" },
                    { id: 2, question: "What does singularity mean in robotics?", options: ["Robot is broken", "Robot loses a degree of freedom", "Robot moves too fast", "Robot stops"], correct: 1, topic: "Robot Workspace" },
                    { id: 3, question: "Which programming method uses waypoints?", options: ["Teach pendant programming", "Offline programming", "Manual programming", "Voice programming"], correct: 0, topic: "Robot Programming" }
                ]
            } else if (title.includes('catia') || title.includes('design')) {
                return checkpointNum === 1 ? [
                    { id: 1, question: "What is a sketch in CATIA?", options: ["3D model", "2D profile used to create 3D features", "Assembly", "Drawing"], correct: 1, topic: "Sketching" },
                    { id: 2, question: "What does 'Pad' feature do in CATIA?", options: ["Cuts material", "Extrudes a sketch", "Creates a hole", "Adds fillet"], correct: 1, topic: "Part Design" },
                    { id: 3, question: "What is the purpose of constraints in sketching?", options: ["To make sketches colorful", "To define geometric relationships and dimensions", "To delete sketches", "To hide sketches"], correct: 1, topic: "Constraints" },
                    { id: 4, question: "What does 'Pocket' feature do?", options: ["Extrudes material", "Cuts material from a part", "Creates assembly", "Adds material"], correct: 1, topic: "Part Design" },
                    { id: 5, question: "What is an assembly constraint?", options: ["A sketch constraint", "A relationship between parts in assembly", "A drawing constraint", "A color constraint"], correct: 1, topic: "Assembly Design" }
                ] : [
                    { id: 1, question: "What is the purpose of engineering drawings?", options: ["To make parts look nice", "To communicate design intent for manufacturing", "To hide information", "To reduce file size"], correct: 1, topic: "Drafting" },
                    { id: 2, question: "What does BOM stand for?", options: ["Bill of Materials", "Book of Models", "Base of Manufacturing", "Basic Operation Manual"], correct: 0, topic: "Drawings" },
                    { id: 3, question: "What is a section view?", options: ["Top view", "Cut-away view showing interior", "Isometric view", "Front view"], correct: 1, topic: "Drawing Views" }
                ]
            } else if (title.includes('finite element') || title.includes('fea') || title.includes('ansys')) {
                return checkpointNum === 1 ? [
                    { id: 1, question: "What does FEA stand for?", options: ["Finite Element Analysis", "Final Engineering Assessment", "Force Energy Analysis", "Fundamental Engineering Approach"], correct: 0, topic: "FEA Fundamentals" },
                    { id: 2, question: "What is meshing in FEA?", options: ["Creating geometry", "Dividing geometry into small elements", "Solving equations", "Viewing results"], correct: 1, topic: "Meshing" },
                    { id: 3, question: "What is von Mises stress?", options: ["A type of material", "An equivalent stress used for failure prediction", "A boundary condition", "A unit"], correct: 1, topic: "Stress Analysis" },
                    { id: 4, question: "What does Young's Modulus represent?", options: ["Material density", "Stiffness of a material", "Material color", "Material cost"], correct: 1, topic: "Material Properties" },
                    { id: 5, question: "What is a boundary condition?", options: ["Material property", "Constraints and loads applied to model", "Mesh type", "Result type"], correct: 1, topic: "Analysis Setup" }
                ] : [
                    { id: 1, question: "What is factor of safety?", options: ["Yield strength divided by maximum stress", "Maximum stress divided by yield strength", "Stress times strain", "Force divided by area"], correct: 0, topic: "Design Analysis" },
                    { id: 2, question: "What does modal analysis determine?", options: ["Stress distribution", "Natural frequencies and mode shapes", "Temperature distribution", "Fluid flow"], correct: 1, topic: "Dynamic Analysis" },
                    { id: 3, question: "What is convergence in FEA?", options: ["When mesh is fine enough", "When results don't change significantly with mesh refinement", "When analysis starts", "When analysis stops"], correct: 1, topic: "Solution" }
                ]
            } else if (title.includes('fluid dynamics') || title.includes('cfd')) {
                return checkpointNum === 1 ? [
                    { id: 1, question: "What does CFD stand for?", options: ["Computational Fluid Dynamics", "Computer Fluid Design", "Continuous Flow Design", "Critical Flow Dynamics"], correct: 0, topic: "CFD Fundamentals" },
                    { id: 2, question: "What is Reynolds number used for?", options: ["To calculate pressure", "To determine flow regime (laminar/turbulent)", "To measure temperature", "To calculate velocity"], correct: 1, topic: "Flow Regimes" },
                    { id: 3, question: "What does the continuity equation represent?", options: ["Energy conservation", "Mass conservation", "Momentum conservation", "Temperature conservation"], correct: 1, topic: "Governing Equations" },
                    { id: 4, question: "What is turbulence modeling?", options: ["Creating turbulence", "Approximating turbulent flow behavior", "Eliminating turbulence", "Measuring turbulence"], correct: 1, topic: "Turbulence" },
                    { id: 5, question: "What is boundary layer?", options: ["Outer flow region", "Region near wall where velocity changes", "Center of flow", "Inlet region"], correct: 1, topic: "Boundary Layers" }
                ] : [
                    { id: 1, question: "What is the Navier-Stokes equation?", options: ["Mass conservation equation", "Momentum conservation equation for fluid flow", "Energy equation", "Temperature equation"], correct: 1, topic: "Governing Equations" },
                    { id: 2, question: "What does k-ε model represent?", options: ["Kinetic energy and dissipation rate", "Pressure and velocity", "Temperature and density", "Force and moment"], correct: 0, topic: "Turbulence Models" },
                    { id: 3, question: "What is the purpose of post-processing in CFD?", options: ["To create geometry", "To analyze and visualize flow results", "To set boundary conditions", "To generate mesh"], correct: 1, topic: "Post-Processing" }
                ]
            } else if (title.includes('automobile') || title.includes('auto')) {
                return checkpointNum === 1 ? [
                    { id: 1, question: "What is the function of a transmission?", options: ["To start the engine", "To transfer engine power to wheels", "To brake the vehicle", "To steer the vehicle"], correct: 1, topic: "Powertrain" },
                    { id: 2, question: "What does ABS stand for?", options: ["Automatic Brake System", "Anti-lock Braking System", "Advanced Brake System", "Automatic Brake Sensor"], correct: 1, topic: "Braking Systems" },
                    { id: 3, question: "What is understeer?", options: ["Vehicle turns more than intended", "Vehicle turns less than intended", "Vehicle doesn't turn", "Vehicle turns perfectly"], correct: 1, topic: "Vehicle Dynamics" },
                    { id: 4, question: "What is the purpose of suspension system?", options: ["To increase speed", "To provide ride comfort and handling", "To reduce fuel consumption", "To increase power"], correct: 1, topic: "Suspension" },
                    { id: 5, question: "What does FWD stand for?", options: ["Four Wheel Drive", "Front Wheel Drive", "Forward Wheel Drive", "Fast Wheel Drive"], correct: 1, topic: "Drivetrain" }
                ] : [
                    { id: 1, question: "What is engine torque?", options: ["Rotational force produced by engine", "Engine speed", "Engine power", "Engine temperature"], correct: 0, topic: "Engine Systems" },
                    { id: 2, question: "What is the compression ratio?", options: ["Volume ratio before and after compression", "Pressure ratio", "Temperature ratio", "Speed ratio"], correct: 0, topic: "Engine Cycles" },
                    { id: 3, question: "What does CVT stand for?", options: ["Constant Velocity Transmission", "Continuously Variable Transmission", "Computer Variable Transmission", "Control Velocity Transmission"], correct: 1, topic: "Transmission" }
                ]
            } else if (title.includes('material') || title.includes('metallurgy')) {
                return checkpointNum === 1 ? [
                    { id: 1, question: "What is Young's Modulus?", options: ["Measure of material stiffness", "Measure of material density", "Measure of material color", "Measure of material cost"], correct: 0, topic: "Mechanical Properties" },
                    { id: 2, question: "What is yield strength?", options: ["Maximum stress", "Stress at which permanent deformation begins", "Stress at failure", "Initial stress"], correct: 1, topic: "Material Properties" },
                    { id: 3, question: "What does BCC stand for?", options: ["Body Centered Cubic", "Base Centered Cubic", "Basic Crystal Cubic", "Binary Crystal Compound"], correct: 0, topic: "Crystal Structure" },
                    { id: 4, question: "What is heat treatment?", options: ["Cooling process", "Process of heating and cooling to alter properties", "Melting process", "Cutting process"], correct: 1, topic: "Heat Treatment" },
                    { id: 5, question: "What is ductility?", options: ["Ability to resist deformation", "Ability to deform plastically before fracture", "Ability to conduct heat", "Ability to resist corrosion"], correct: 1, topic: "Material Properties" }
                ] : [
                    { id: 1, question: "What is a phase diagram?", options: ["Shows equilibrium phases at different conditions", "Shows material cost", "Shows material color", "Shows material size"], correct: 0, topic: "Phase Diagrams" },
                    { id: 2, question: "What is annealing?", options: ["Heating and slow cooling to soften material", "Rapid cooling", "Melting", "Cutting"], correct: 0, topic: "Heat Treatment" },
                    { id: 3, question: "What is hardness?", options: ["Resistance to deformation", "Material density", "Material color", "Material strength"], correct: 0, topic: "Material Testing" }
                ]
            } else {
                // Generic Mechanical Engineering questions
                return checkpointNum === 1 ? [
                    { id: 1, question: "What is stress?", options: ["Force per unit area", "Force times area", "Force divided by volume", "Force times distance"], correct: 0, topic: "Strength of Materials" },
                    { id: 2, question: "What is strain?", options: ["Change in length per original length", "Change in force", "Change in area", "Change in volume"], correct: 0, topic: "Deformation" },
                    { id: 3, question: "What is the purpose of a free-body diagram?", options: ["To show forces acting on a body", "To show material properties", "To show dimensions", "To show colors"], correct: 0, topic: "Statics" },
                    { id: 4, question: "What is moment?", options: ["Force times distance", "Force divided by area", "Force times area", "Force divided by distance"], correct: 0, topic: "Mechanics" },
                    { id: 5, question: "What does CAD stand for?", options: ["Computer Aided Design", "Computer Automated Design", "Computer Analysis Design", "Computer Assisted Drawing"], correct: 0, topic: "Design Tools" }
                ] : [
                    { id: 1, question: "What is factor of safety?", options: ["Allowable stress divided by working stress", "Working stress divided by allowable stress", "Stress times strain", "Force divided by area"], correct: 0, topic: "Design" },
                    { id: 2, question: "What is fatigue?", options: ["Failure under repeated loading", "Failure under single load", "Material property", "Design method"], correct: 0, topic: "Failure Analysis" },
                    { id: 3, question: "What is manufacturing process?", options: ["Method to create products", "Design method", "Analysis method", "Testing method"], correct: 0, topic: "Manufacturing" }
                ]
            }
        } else if (subject === 'Civil') {
            return checkpointNum === 1 ? [
                { id: 1, question: "What is structural analysis?", options: ["Analysis of forces and stresses in structures", "Analysis of materials", "Analysis of costs", "Analysis of colors"], correct: 0, topic: "Structural Engineering" },
                { id: 2, question: "What is concrete?", options: ["Mixture of cement, water, and aggregates", "Type of steel", "Type of wood", "Type of plastic"], correct: 0, topic: "Construction Materials" },
                { id: 3, question: "What is a beam?", options: ["Horizontal structural member", "Vertical member", "Diagonal member", "Foundation"], correct: 0, topic: "Structural Elements" },
                { id: 4, question: "What is geotechnical engineering?", options: ["Study of soil and rock mechanics", "Study of water", "Study of air", "Study of materials"], correct: 0, topic: "Geotechnical" },
                { id: 5, question: "What is the purpose of foundation?", options: ["To transfer loads to ground", "To support roof", "To support walls", "To provide decoration"], correct: 0, topic: "Foundations" }
            ] : [
                { id: 1, question: "What is reinforcement in concrete?", options: ["Steel bars to resist tension", "Water", "Cement", "Aggregates"], correct: 0, topic: "Reinforced Concrete" },
                { id: 2, question: "What is surveying?", options: ["Measurement of land", "Design of structures", "Construction process", "Material testing"], correct: 0, topic: "Surveying" },
                { id: 3, question: "What is a truss?", options: ["Framework of triangles", "Solid beam", "Column", "Foundation"], correct: 0, topic: "Structural Systems" }
            ]
        } else if (subject === 'ECE') {
            return checkpointNum === 1 ? [
                { id: 1, question: "What is a semiconductor?", options: ["Material with conductivity between conductor and insulator", "Perfect conductor", "Perfect insulator", "Magnetic material"], correct: 0, topic: "Electronics" },
                { id: 2, question: "What does VLSI stand for?", options: ["Very Large Scale Integration", "Very Long Scale Integration", "Variable Large Scale Integration", "Voltage Large Scale Integration"], correct: 0, topic: "VLSI" },
                { id: 3, question: "What is a transistor?", options: ["Semiconductor device for amplification/switching", "Resistor", "Capacitor", "Inductor"], correct: 0, topic: "Electronic Devices" },
                { id: 4, question: "What is signal processing?", options: ["Analysis and manipulation of signals", "Signal generation", "Signal transmission", "Signal storage"], correct: 0, topic: "Signal Processing" },
                { id: 5, question: "What is modulation?", options: ["Process of varying carrier signal", "Amplification", "Filtering", "Sampling"], correct: 0, topic: "Communications" }
            ] : [
                { id: 1, question: "What is an embedded system?", options: ["Computer system within larger system", "Standalone computer", "Network system", "Cloud system"], correct: 0, topic: "Embedded Systems" },
                { id: 2, question: "What is DSP?", options: ["Digital Signal Processing", "Data Signal Processing", "Direct Signal Processing", "Dynamic Signal Processing"], correct: 0, topic: "Signal Processing" },
                { id: 3, question: "What is a microcontroller?", options: ["Small computer on single chip", "Large computer", "Network device", "Display device"], correct: 0, topic: "Microcontrollers" }
            ]
        } else if (subject === 'EEE') {
            return checkpointNum === 1 ? [
                { id: 1, question: "What is electric power?", options: ["Voltage times current", "Voltage divided by current", "Current divided by voltage", "Resistance times current"], correct: 0, topic: "Power Systems" },
                { id: 2, question: "What is AC?", options: ["Alternating Current", "Actual Current", "Applied Current", "Amplified Current"], correct: 0, topic: "Electrical Fundamentals" },
                { id: 3, question: "What is a transformer?", options: ["Device to change voltage levels", "Power source", "Load", "Switch"], correct: 0, topic: "Electrical Machines" },
                { id: 4, question: "What is three-phase power?", options: ["Three AC voltages 120° apart", "Three DC voltages", "Single phase power", "No phase difference"], correct: 0, topic: "Power Systems" },
                { id: 5, question: "What is power factor?", options: ["Ratio of real power to apparent power", "Voltage factor", "Current factor", "Resistance factor"], correct: 0, topic: "Power Quality" }
            ] : [
                { id: 1, question: "What is a generator?", options: ["Converts mechanical to electrical energy", "Converts electrical to mechanical", "Stores energy", "Amplifies signal"], correct: 0, topic: "Electrical Machines" },
                { id: 2, question: "What is renewable energy?", options: ["Energy from natural sources", "Energy from fossil fuels", "Nuclear energy", "Thermal energy"], correct: 0, topic: "Energy Systems" },
                { id: 3, question: "What is a circuit breaker?", options: ["Protective device", "Power source", "Load", "Switch"], correct: 0, topic: "Protection" }
            ]
        } else if (subject === 'AIML') {
            return checkpointNum === 1 ? [
                { id: 1, question: "What is machine learning?", options: ["AI that learns from data", "Traditional programming", "Data storage", "Data visualization"], correct: 0, topic: "ML Fundamentals" },
                { id: 2, question: "What is a neural network?", options: ["Computing system inspired by brain", "Database", "Algorithm", "Programming language"], correct: 0, topic: "Neural Networks" },
                { id: 3, question: "What is supervised learning?", options: ["Learning from labeled data", "Learning without labels", "Learning from rewards", "Learning from environment"], correct: 0, topic: "Learning Types" },
                { id: 4, question: "What is overfitting?", options: ["Model performs well on training but poorly on test data", "Model performs poorly", "Model is too simple", "Model is too fast"], correct: 0, topic: "Model Evaluation" },
                { id: 5, question: "What is deep learning?", options: ["Neural networks with multiple layers", "Shallow networks", "Traditional ML", "Statistics"], correct: 0, topic: "Deep Learning" }
            ] : [
                { id: 1, question: "What is CNN?", options: ["Convolutional Neural Network", "Complex Neural Network", "Continuous Neural Network", "Categorical Neural Network"], correct: 0, topic: "Deep Learning" },
                { id: 2, question: "What is NLP?", options: ["Natural Language Processing", "Neural Language Processing", "Natural Learning Process", "Neural Learning Process"], correct: 0, topic: "NLP" },
                { id: 3, question: "What is reinforcement learning?", options: ["Learning from rewards", "Learning from labels", "Learning from data", "Learning from examples"], correct: 0, topic: "RL" }
            ]
        } else if (subject === 'Management') {
            return checkpointNum === 1 ? [
                { id: 1, question: "What is strategic management?", options: ["Long-term planning and decision making", "Daily operations", "Employee management", "Customer service"], correct: 0, topic: "Strategic Management" },
                { id: 2, question: "What is SWOT analysis?", options: ["Strengths, Weaknesses, Opportunities, Threats", "Sales, Work, Operations, Technology", "Strategy, Work, Organization, Team", "System, Workflow, Operations, Tasks"], correct: 0, topic: "Business Analysis" },
                { id: 3, question: "What is marketing?", options: ["Process of promoting products/services", "Manufacturing process", "Accounting process", "HR process"], correct: 0, topic: "Marketing" },
                { id: 4, question: "What is leadership?", options: ["Ability to guide and influence others", "Management skill", "Technical skill", "Communication skill"], correct: 0, topic: "Leadership" },
                { id: 5, question: "What is entrepreneurship?", options: ["Creating and managing business", "Working for company", "Investing money", "Managing employees"], correct: 0, topic: "Entrepreneurship" }
            ] : [
                { id: 1, question: "What is brand management?", options: ["Managing brand identity and perception", "Product manufacturing", "Sales process", "Customer service"], correct: 0, topic: "Brand Management" },
                { id: 2, question: "What is consumer behavior?", options: ["Study of how consumers make decisions", "Study of products", "Study of markets", "Study of prices"], correct: 0, topic: "Consumer Behavior" },
                { id: 3, question: "What is digital marketing?", options: ["Marketing using digital channels", "Traditional marketing", "Sales process", "Customer service"], correct: 0, topic: "Digital Marketing" }
            ]
        } else if (subject === 'CSE') {
            // For CSE courses without predefined quizzes, use default
            return QUIZZES['default'][`checkpoint${checkpointNum}`] || QUIZZES['default']['checkpoint1']
        }
        
        // Final fallback
        return QUIZZES['default'][`checkpoint${checkpointNum}`] || QUIZZES['default']['checkpoint1']
    }

    const assessmentWeekIdx = pendingAssessmentWeekIdx ?? selectedTopicIdx ?? 0
    const quizQuestions = useMemo(() => {
        const checkpointNum = Math.floor(assessmentWeekIdx / 3) + 1
        return generateCourseQuizQuestions(checkpointNum)
    }, [courseId, assessmentWeekIdx, courseData])

    const handleEnroll = async () => {
        if (!user) {
            navigate('/login')
            return
        }
        if (!isEnrolled) {
            setIsEnrolling(true)
            const result = await enrollInCourse(courseId)
            setIsEnrolling(false)
            if (result?.success) {
                setNotification({ type: 'success', message: 'Enrolled Successfully! 🚀 Enjoy your learning journey.' })
            } else {
                setNotification({ type: 'error', message: result?.error || 'Enrollment failed. Please try again.' })
            }
        }
    }

    // Use predefined content if available, otherwise generate dynamically
    const course = useMemo(() => {
        if (COURSE_DETAILS[courseId]) {
            return COURSE_DETAILS[courseId]
        }
        if (courseData) {
            return generateCourseContent(courseData)
        }
        // Fallback to default while loading
        return COURSE_DETAILS['default']
    }, [courseId, courseData])

    // Quiz Functions
    const startQuiz = () => {
        setQuizStarted(true)
        setCurrentQuestionIdx(0)
        setAnswers({})
        setQuizResult(null)
    }

    const handleSelectAnswer = (optionIdx) => {
        setAnswers(prev => ({ ...prev, [currentQuestionIdx]: optionIdx }))
    }

    const handleNextQuestion = () => {
        if (currentQuestionIdx < quizQuestions.length - 1) {
            setCurrentQuestionIdx(prev => prev + 1)
        } else {
            finishQuiz()
        }
    }

    const finishQuiz = () => {
        let correctCount = 0
        const topicsPerformance = {}

        quizQuestions.forEach((q, idx) => {
            const isCorrect = answers[idx] === q.correct
            if (isCorrect) correctCount++

            if (!topicsPerformance[q.topic]) {
                topicsPerformance[q.topic] = { total: 0, correct: 0 }
            }
            topicsPerformance[q.topic].total++
            if (isCorrect) topicsPerformance[q.topic].correct++
        })

        const score = (correctCount / quizQuestions.length) * 100
        const checkpointNum = Math.floor(assessmentWeekIdx / 3) + 1
        const result = {
            checkpoint: checkpointNum,
            score,
            totalQuestions: quizQuestions.length,
            correctCount,
            topicsPerformance,
            passed: score >= 60
        }

        setQuizResult(result)
        saveAssessmentResult(courseId, result)
    }

    const openVideo = (video) => {
        setSelectedVideo(video)
    }

    const closeVideo = () => {
        setSelectedVideo(null)
    }

    const openTopic = (topic, idx) => {
        // Week is unlocked if it's the first week (idx 0) or if the previous week is completed
        const isUnlocked = idx === 0 || currentProgress.completedWeeks.includes(idx - 1);

        // Mid-course assessment check: if idx > 2 (Week 4+), check if assessment is completed
        // For simplicity, we'll assume assessment is "completed" if Week 3 (idx 2) is completed and assessment modal was closed.
        const needsAssessment = idx > 2 && !currentProgress.assessmentCompleted;

        if (isUnlocked) {
            if (idx === 3 && !currentProgress.completedWeeks.includes(2)) {
                // Should be covered by isUnlocked but being explicit
            }
            setSelectedTopic(topic)
            setSelectedTopicIdx(idx)
            setModalPage(1)
        }
    }

    const handleCompleteWeek = () => {
        completeWeek(courseId, selectedTopicIdx, course.syllabus.length)
        if ((selectedTopicIdx + 1) % 3 === 0) {
            setPendingAssessmentWeekIdx(selectedTopicIdx)
            setShowAssessment(true)
        }
        setSelectedTopic(null)
    }

    const openCheckpointTest = (weekIdx) => {
        setPendingAssessmentWeekIdx(weekIdx)
        setShowAssessment(true)
        setQuizStarted(false)
        setQuizResult(null)
    }

    const closeAssessment = () => {
        setShowAssessment(false)
        setPendingAssessmentWeekIdx(null)
        setQuizStarted(false)
        setQuizResult(null)
        setAnswers({})
        setCurrentQuestionIdx(0)
    }

    const handleNextPage = () => {
        if (modalPage < 3) setModalPage(modalPage + 1)
    }

    const handlePrevPage = () => {
        if (modalPage > 1) setModalPage(modalPage - 1)
    }

    return (
        <div className="student-modern-layout">
            {/* Top Navigation */}
            <header className="student-modern-header">
                <div className="header-left">
                    <div className="logo">
                        <span className="logo-icon">📚</span>
                        <span className="logo-text">EduMorph AI</span>
                    </div>
                </div>

                <div className="header-center">
                    <div className="search-bar">
                        <span className="search-icon">🔍</span>
                        <input type="text" placeholder="Search for courses..." />
                    </div>
                </div>

                <div className="header-right">
                    <div className="user-menu">
                        <div className="user-avatar">{user?.fullName?.charAt(0) || 'U'}</div>
                        <div className="user-info">
                            <div className="user-name">{user?.fullName || user?.email}</div>
                            <div className="user-role">Student</div>
                        </div>
                        <button onClick={() => { logout(); navigate('/login') }} className="logout-btn">
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Sidebar Navigation */}
            <aside className="student-modern-sidebar">
                <nav className="sidebar-nav">
                    <Link to="/student" className="nav-item">
                        <span className="nav-icon">🏠</span>
                        <span className="nav-label">Dashboard</span>
                    </Link>
                    <Link to="/student/courses" className="nav-item active">
                        <span className="nav-icon">📖</span>
                        <span className="nav-label">Courses</span>
                    </Link>
                    <Link to="/student/recommendations" className="nav-item">
                        <span className="nav-icon">✨</span>
                        <span className="nav-label">Recommendations</span>
                    </Link>
                    <Link to="/student/chatbot" className="nav-item">
                        <span className="nav-icon">🤖</span>
                        <span className="nav-label">AI Tutor</span>
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="student-modern-main course-details-page">
                {/* Hero Section */}
                <section className="course-details-hero">
                    <div className="course-details-hero-content">
                        <div className="breadcrumb">
                            <Link to="/student/courses">Courses</Link>
                            <span>/</span>
                            <span>{course.subject}</span>
                            <span>/</span>
                            <span>{course.title}</span>
                        </div>

                        <h1>{course.title}</h1>
                        <p>{course.intro}</p>

                        <div className="course-stats">
                            <div className="stat-badge">⭐ {course.rating} Rating</div>
                            <div className="stat-badge">👤 {(course.students / 1000).toFixed(1)}k Students</div>
                            <div className="stat-badge">⏱️ {course.duration} Total</div>
                            <div className="stat-badge">🏷️ {course.level}</div>
                            <div className="stat-badge">📅 Updated {course.lastUpdated}</div>
                        </div>
                    </div>
                </section>

                {/* Content Grid */}
                <div className="details-content">
                    {/* Main Content */}
                    <div className="details-main">
                        {/* What You'll Learn */}
                        <section className="detail-section">
                            <h2>What You'll Learn</h2>
                            <ul className="learning-list">
                                {course.whatYouLearn.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </section>

                        {/* Video Lectures */}
                        <section className="detail-section">
                            <h2>Video Lectures</h2>
                            <div className="video-grid">
                                {course.videoLectures.map((vid, idx) => (
                                    <div key={idx} className="video-card" onClick={() => openVideo(vid)}>
                                        <div className="video-thumbnail">
                                            <div className="play-icon">▶</div>
                                        </div>
                                        <div className="video-info">
                                            <h4>{vid.title}</h4>
                                            <div className="video-duration">⏱️ {vid.duration}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Syllabus */}
                        <section className="detail-section">
                            <h2>Course Syllabus</h2>
                            <p className="section-subtitle">Click on any topic to see detailed content and examples</p>
                            <ul className="syllabus-list">
                                {course.syllabus.map((topic, idx) => {
                                    const checkpointRequired = Math.floor(idx / 3)
                                    const isLastWeekOfBlock = (idx + 1) % 3 === 0
                                    const nextBlockCheckpointNum = isLastWeekOfBlock ? (idx + 1) / 3 : 0
                                    const hasPassedNextCheckpoint = nextBlockCheckpointNum === 0 || currentProgress.assessments?.some(a =>
                                        (a.checkpoint === nextBlockCheckpointNum || (!a.checkpoint && nextBlockCheckpointNum === 1)) && a.passed
                                    )
                                    // Robust check for legacy data: if checkpoint ID is missing but they passed an assessment, assume it was Checkpoint 1
                                    const hasPassedCheckpoint = checkpointRequired === 0 ||
                                        currentProgress.assessments?.some(a =>
                                            (a.checkpoint === checkpointRequired || (!a.checkpoint && checkpointRequired === 1)) && a.passed
                                        )

                                    const isLocked = !isEnrolled || (idx > 0 && !currentProgress.completedWeeks.includes(idx - 1)) || !hasPassedCheckpoint
                                    const isCompleted = currentProgress.completedWeeks.includes(idx)
                                    const showTakeCheckpointTest = isLastWeekOfBlock && isCompleted && !isLocked && !hasPassedNextCheckpoint

                                    return (
                                        <li
                                            key={idx}
                                            className={`syllabus-item ${isLocked ? 'locked' : 'clickable'} ${isCompleted ? 'completed' : ''}`}
                                            onClick={() => !isLocked && typeof topic === 'object' && openTopic(topic, idx)}
                                        >
                                            {isLocked && (
                                                <div className="lock-overlay">
                                                    🔒 Locked {
                                                        !isEnrolled ? '(Enroll Required)' :
                                                            !hasPassedCheckpoint ? `(Checkpoint ${checkpointRequired} Required)` :
                                                                (idx > 0 && !currentProgress.completedWeeks.includes(idx - 1)) ? '(Previous Module Required)' : ''
                                                    }
                                                </div>
                                            )}
                                            {isCompleted && !isLocked && <div className="complete-check">✅ Completed</div>}
                                            {showTakeCheckpointTest && (
                                                <button
                                                    type="button"
                                                    className="take-checkpoint-btn"
                                                    onClick={(e) => { e.stopPropagation(); openCheckpointTest(idx); }}
                                                >
                                                    📝 Take Checkpoint {nextBlockCheckpointNum} Test (unlock Week {((idx + 1) / 3) * 3 + 1}+)
                                                </button>
                                            )}
                                            <div className="syllabus-item-header">
                                                <span className="topic-title">{typeof topic === 'object' ? topic.title : topic}</span>
                                                {typeof topic === 'object' && <span className="view-details">View Details →</span>}
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>

                        {/* Resources */}
                        <section className="detail-section">
                            <h2>Additional Resources</h2>
                            <ul className="resources-list">
                                {course.referralLinks.map((link, idx) => (
                                    <li key={idx}>
                                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                                            🔗 {link.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="details-sidebar">
                        <div className="sidebar-card">
                            <div className="course-thumbnail" style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                height: '200px',
                                borderRadius: 'var(--radius-md)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: 'var(--space-4)',
                                position: 'relative'
                            }}>
                                <div style={{ fontSize: '5rem' }}>{course.thumbnail}</div>
                                {notification && (
                                    <div className={`notification-toast ${notification.type}`} style={{
                                        position: 'absolute',
                                        top: '-60px',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        background: notification.type === 'success' ? '#52c41a' : '#ff4d4f',
                                        color: 'white',
                                        padding: '10px 20px',
                                        borderRadius: '8px',
                                        whiteSpace: 'nowrap',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                        zIndex: 1000,
                                        animation: 'slideDown 0.3s ease'
                                    }}>
                                        {notification.message}
                                    </div>
                                )}
                            </div>

                            <h3>This course includes:</h3>
                            <ul className="includes-list">
                                <li>{course.duration} on-demand video</li>
                                <li>Downloadable resources</li>
                                <li>Full lifetime access</li>
                                <li>Access on mobile and desktop</li>
                                <li>Certificate of completion</li>
                            </ul>

                            <button
                                className={`enroll-btn ${isEnrolled ? 'enrolled' : ''} ${isEnrolling ? 'loading' : ''}`}
                                onClick={handleEnroll}
                                disabled={isEnrolled || isEnrolling}
                            >
                                {isEnrolling ? 'Enrolling...' : (isEnrolled ? '✓ Enrolled' : 'Enroll Now - Free')}
                            </button>

                            <div style={{ marginTop: 'var(--space-4)', textAlign: 'center' }}>
                                <Link to="/student/courses" className="back-btn" style={{ display: 'inline-flex' }}>
                                    ← Back to Courses
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Video Player Modal */}
            {selectedVideo && (
                <div className="video-modal" onClick={closeVideo}>
                    <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal" onClick={closeVideo}>✕</button>
                        <h3>{selectedVideo.title}</h3>
                        <div className="video-player-wrapper">
                            <iframe
                                width="100%"
                                height="100%"
                                src={selectedVideo.videoUrl || 'https://www.youtube.com/embed/eIrMbAQSU34'}
                                title={selectedVideo.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}

            {/* Topic Details Paginated Modal */}
            {selectedTopic && (
                <div className="video-modal topic-modal" onClick={() => setSelectedTopic(null)}>
                    <div className="video-modal-content topic-modal-content paginated-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal" onClick={() => setSelectedTopic(null)}>✕</button>

                        <div className="modal-progress-bar">
                            <div className={`progress-step ${modalPage >= 1 ? 'active' : ''}`}>1. Theory</div>
                            <div className={`progress-step ${modalPage >= 2 ? 'active' : ''}`}>2. Practice</div>
                            <div className={`progress-step ${modalPage >= 3 ? 'active' : ''}`}>3. Outcomes</div>
                        </div>

                        <div className="topic-header">
                            <span className="topic-category">Week {selectedTopicIdx + 1} • Page {modalPage} of 3</span>
                            <h2>{selectedTopic.title}</h2>
                        </div>

                        <div className="topic-body">
                            {modalPage === 1 && (
                                <div className="topic-page fade-in">
                                    <h3>Technical Theory & Overview</h3>
                                    <p className="theory-text">{selectedTopic.content}</p>
                                    <div className="theory-highlight">
                                        <p>💡 Tip: Focus on the architectural implications discussed for long-term depth.</p>
                                    </div>
                                </div>
                            )}

                            {modalPage === 2 && (
                                <div className="topic-page fade-in">
                                    <h3>Practical Implementation</h3>
                                    <div className="topic-examples">
                                        {selectedTopic.examples.map((ex, i) => (
                                            <div key={i} className="code-example">
                                                <h4>{ex.title}</h4>
                                                <pre className="code-block">
                                                    <code>{ex.code}</code>
                                                </pre>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {modalPage === 3 && (
                                <div className="topic-page fade-in">
                                    <h3>Key Takeaways</h3>
                                    <div className="key-points">
                                        <ul>
                                            {selectedTopic.points.map((p, i) => <li key={i}>✅ {p}</li>)}
                                        </ul>
                                    </div>
                                    <div className="completion-action">
                                        <button className="complete-btn" onClick={handleCompleteWeek}>
                                            Mark Week as Completed
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="modal-footer">
                            <button
                                className="modal-nav-btn prev"
                                onClick={handlePrevPage}
                                disabled={modalPage === 1}
                            >
                                ← Back
                            </button>
                            {modalPage < 3 ? (
                                <button className="modal-nav-btn next" onClick={handleNextPage}>
                                    Next Stage →
                                </button>
                            ) : (
                                <div className="footer-spacer"></div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Mid-Course Assessment */}
            {showAssessment && (
                <div className="video-modal assessment-modal" onClick={() => !quizStarted && !quizResult && closeAssessment()}>
                    <div className="video-modal-content assessment-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal" onClick={closeAssessment}>✕</button>

                        {!quizStarted && !quizResult ? (
                            <>
                                <div className="assessment-header">
                                    <div className="assessment-icon">🏆</div>
                                    <h2>Assessment: Weeks {((Math.floor(assessmentWeekIdx / 3)) * 3) + 1} - {((Math.floor(assessmentWeekIdx / 3)) * 3) + 3}</h2>
                                    <p>Milestone reached! Let's verify your knowledge to unlock the next set of modules.</p>
                                </div>
                                <div className="assessment-body">
                                    <p>To proceed to the next set of modules, complete this knowledge check.</p>
                                    <div className="assessment-info">
                                        <span>📝 {quizQuestions.length} Questions</span>
                                        <span>🎯 Passing Score: 60%</span>
                                    </div>
                                    <button className="start-test-btn" onClick={startQuiz}>
                                        Start Assessment
                                    </button>
                                </div>
                            </>
                        ) : quizStarted && !quizResult ? (
                            <div className="quiz-container">
                                <div className="quiz-header">
                                    <div className="quiz-progress">
                                        Weeks {((Math.floor(assessmentWeekIdx / 3)) * 3) + 1}-{((Math.floor(assessmentWeekIdx / 3)) * 3) + 3} Review | Question {currentQuestionIdx + 1} of {quizQuestions.length}
                                        <div className="quiz-progress-bar">
                                            <div
                                                className="quiz-progress-fill"
                                                style={{ width: `${((currentQuestionIdx + 1) / quizQuestions.length) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                    <h3>{quizQuestions[currentQuestionIdx].question}</h3>
                                </div>
                                <div className="quiz-options">
                                    {quizQuestions[currentQuestionIdx].options.map((option, idx) => (
                                        <button
                                            key={idx}
                                            className={`quiz-option ${answers[currentQuestionIdx] === idx ? 'selected' : ''}`}
                                            onClick={() => handleSelectAnswer(idx)}
                                        >
                                            <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                                            {option}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    className="quiz-next-btn"
                                    onClick={handleNextQuestion}
                                    disabled={answers[currentQuestionIdx] === undefined}
                                >
                                    {currentQuestionIdx === quizQuestions.length - 1 ? 'Finish' : 'Next Question'}
                                </button>
                            </div>
                        ) : (
                            <div className="quiz-result">
                                <div className={`result-badge ${quizResult.passed ? 'passed' : 'failed'}`}>
                                    {quizResult.passed ? '🎉 Passed' : 'Retry Needed'}
                                </div>
                                <h2>Result: {quizResult.score.toFixed(0)}%</h2>
                                <p>{quizResult.correctCount} out of {quizResult.totalQuestions} correct</p>

                                <div className="topics-review">
                                    <h3>Topic Breakdown</h3>
                                    {Object.entries(quizResult.topicsPerformance).map(([topic, stat]) => (
                                        <div key={topic} className="topic-stat">
                                            <span className="topic-name">{topic}</span>
                                            <div className="topic-bar">
                                                <div
                                                    className="topic-fill"
                                                    style={{ width: `${(stat.correct / stat.total) * 100}%`, background: (stat.correct / stat.total) < 0.6 ? '#ff4d4f' : '#52c41a' }}
                                                ></div>
                                            </div>
                                            <span className="topic-perc">{((stat.correct / stat.total) * 100).toFixed(0)}%</span>
                                        </div>
                                    ))}
                                </div>

                                {quizResult.passed ? (
                                    <div className="passed-message">
                                        <h3>Checkpoint Passed! 🎉</h3>
                                        <p>Congratulations! You've successfully completed the review for Weeks {((Math.floor(assessmentWeekIdx / 3)) * 3) + 1}-{((Math.floor(assessmentWeekIdx / 3)) * 3) + 3}.</p>
                                        <p className="unlock-alert">🔓 <strong>Week {((Math.floor(assessmentWeekIdx / 3)) * 3) + 4} and beyond are now unlocked!</strong></p>
                                        <button className="primary-btn" onClick={() => {
                                            closeAssessment();
                                            setTimeout(() => {
                                                const nextWeekEl = document.querySelector(`.syllabus-item:nth-child(${((Math.floor(assessmentWeekIdx / 3)) * 3) + 4})`);
                                                if (nextWeekEl) nextWeekEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                            }, 300);
                                        }}>
                                            Continue to Week {((Math.floor(assessmentWeekIdx / 3)) * 3) + 4}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="failed-message">
                                        <p>We recommend reviewing the topics above before retrying.</p>
                                        <button className="secondary-btn" onClick={startQuiz}>Try Again</button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
