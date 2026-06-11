export const QUIZZES = {
    'java-pro': {
        checkpoint1: [
            { id: 1, question: "Which component of the Java Ecosystem is responsible for converting bytecode into machine-specific code?", options: ["JDK", "JRE", "JVM", "JIT Compiler"], correct: 3, topic: "Java Ecosystem (W1)" },
            { id: 2, question: "What happens during Implicit (Widening) type casting in Java?", options: ["Data loss occurs", "Smaller type to larger type conversion", "Larger type to smaller type conversion", "Explicit cast operator is required"], correct: 1, topic: "Data Types & Casting (W2)" },
            { id: 3, question: "Which feature introduced in Java 14+ allows for a more concise 'switch' syntax using arrows?", options: ["Switch Statements", "Switch Expressions", "Default Switch", "Switch Cases"], correct: 1, topic: "Control Flow (W3)" },
            { id: 4, question: "What is the primary difference between Stack and Heap memory?", options: ["Heap is for local variables", "Stack stores actual object instances", "Stack is for execution threads, Heap for objects", "They are the same"], correct: 2, topic: "Memory Management (W2)" },
            { id: 5, question: "Which loop is guaranteed to execute at least once?", options: ["for loop", "while loop", "do-while loop", "enhanced for loop"], correct: 2, topic: "Loops (W3)" }
        ],
        checkpoint2: [
            { id: 1, question: "Why are Strings considered 'immutable' in Java?", options: ["They cannot be null", "Their content cannot be changed once created", "They are stored in the heap only", "They are primitive types"], correct: 1, topic: "Strings (W4)" },
            { id: 2, question: "Which utility class provides methods for sorting and searching arrays?", options: ["java.util.Collections", "java.util.Arrays", "java.lang.String", "java.util.ArrayList"], correct: 1, topic: "Arrays (W4)" },
            { id: 3, question: "Which OOP principle focuses on hiding internal implementation details and exposing only necessary functionality?", options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"], correct: 2, topic: "OOP Concepts (W5)" },
            { id: 4, question: "Which keyword is used in Java to ensure a class cannot be inherited?", options: ["abstract", "static", "final", "private"], correct: 2, topic: "Inheritance (W6)" }
        ]
    },
    'python-bootcamp': {
        checkpoint1: [
            { id: 1, question: "Which Python collection is unordered and does not allow duplicate elements?", options: ["List", "Tuple", "Dictionary", "Set"], correct: 3, topic: "Python Collections (W1)" },
            { id: 2, question: "What is 'Vectorization' in the context of NumPy?", options: ["Converting arrays to lists", "Performing operations on entire arrays without explicit loops", "Creating 3D arrays", "Sorting arrays"], correct: 1, topic: "NumPy Basics (W2)" },
            { id: 3, question: "Which Pandas function is used to handle missing values by filling them with a specific value?", options: ["dropna()", "fillna()", "filter()", "apply()"], correct: 1, topic: "Pandas Data Cleaning (W3)" },
            { id: 4, question: "What is the characteristic of 'Broadcasting' in NumPy?", options: ["Streaming data over a network", "Treating arrays of different shapes during arithmetic operations", "Converting types", "Flattening arrays"], correct: 1, topic: "NumPy Mechanics (W2)" }
        ],
        checkpoint2: [
            { id: 1, question: "Which library is the foundation for the 'Grammar of Graphics' in Python visualization?", options: ["Pandas", "NumPy", "Matplotlib", "Request"], correct: 2, topic: "Visualization (W4)" },
            { id: 2, question: "In Seaborn, which plot type is used to show the relationship between multiple columns in a dataset simultaneously?", options: ["countplot", "violinplot", "pairplot", "heatmap"], correct: 2, topic: "Seaborn (W4)" }
        ]
    },
    'default': {
        checkpoint1: [
            { id: 1, question: "Which library is most commonly used for numerical computations in Python?", options: ["Pandas", "Matplotlib", "NumPy", "Scikit-Learn"], correct: 2, topic: "Python Libraries" },
            { id: 2, question: "What is the result of 2 ** 3 in Python?", options: ["6", "8", "9", "5"], correct: 1, topic: "Operators" },
            { id: 3, question: "Which list method adds an element to the end of the list?", options: ["add()", "insert()", "append()", "extend()"], correct: 2, topic: "Data Structures" }
        ],
        checkpoint2: [
            { id: 1, question: "What is the primary function of Pandas in Data Science?", options: ["Plotting", "Data Manipulation", "Machine Learning", "Cloud Hosting"], correct: 1, topic: "Pandas" },
            { id: 2, question: "Which function is used to create a plot in Matplotlib?", options: ["draw()", "plot()", "show()", "graph()"], correct: 1, topic: "Visualization" }
        ]
    },
    'web-dev-full': {
        checkpoint1: [
            { id: 1, question: "Which CSS layout system is designed for one-dimensional alignment (columns or rows)?", options: ["CSS Grid", "Flexbox", "Floats", "Block"], correct: 1, topic: "CSS Layouts (W1)" },
            { id: 2, question: "What is the purpose of Semantic HTML?", options: ["To make the site look colorful", "To provide meaning and structure for both humans and machines", "To speed up load times", "To replace CSS"], correct: 1, topic: "HTML5 (W1)" },
            { id: 3, question: "Which ES6 feature allow you to extract data from arrays or objects into distinct variables?", options: ["Spread Operator", "Destructuring", "Template Literals", "Arrows"], correct: 1, topic: "Modern JS (W2)" },
            { id: 4, question: "In React, which hook is used to handle side effects like data fetching after a component renders?", options: ["useState", "useContext", "useEffect", "useMemo"], correct: 2, topic: "React Hooks (W3)" },
            { id: 5, question: "What is the 'Virtual DOM' in React?", options: ["A complete copy of the physical DOM", "A lightweight representation of the real DOM used for optimization", "A DOM that only exists on the server", "A browser extension"], correct: 1, topic: "React Basics (W3)" }
        ],
        checkpoint2: [
            { id: 1, question: "Which React Hook would you use to prevent expensive calculations from running on every render?", options: ["useCallback", "useMemo", "useRef", "useReducer"], correct: 1, topic: "Performance (W4)" },
            { id: 2, question: "What is 'Middleware' in the context of Express.js?", options: ["A type of database", "Functions that have access to the request and response objects", "Frontend components", "Network hardware"], correct: 1, topic: "Backend (W5)" }
        ]
    },
    'deep-learning': {
        checkpoint1: [
            { id: 1, question: "Which activation function is widely used in hidden layers because it avoids the vanishing gradient problem for positive values?", options: ["Sigmoid", "Tanh", "ReLU", "Softmax"], correct: 2, topic: "Activations (W1)" },
            { id: 2, question: "What is the primary role of a 'Convolution Layer' in a CNN?", options: ["Reducing the size of data", "Feature detection and extraction", "Classification", "Regularization"], correct: 1, topic: "CNN Mechanics (W2)" },
            { id: 3, question: "Which type of RNN cell was specifically designed to handle long-term dependencies through a gating mechanism?", options: ["Standard RNN", "Perceptron", "LSTM", "Dense layer"], correct: 2, topic: "Sequence Models (W3)" }
        ],
        checkpoint2: [
            { id: 1, question: "What is 'Transfer Learning' in deep learning?", options: ["Training from scratch every time", "Using a pre-trained model as a starting point for a new task", "Transferring data between GPUs", "A type of optimizer"], correct: 1, topic: "Transfer Learning (W4)" },
            { id: 2, question: "Which technique helps prevent overfitting by randomly dropping neurons during training?", options: ["Batch Norm", "Dropout", "Pooling", "Padding"], correct: 1, topic: "Regularization (W5)" },
            { id: 3, question: "What does 'attention' in Transformer models allow the network to do?", options: ["Focus on different parts of the input when producing output", "Increase training speed only", "Reduce model size", "Replace backpropagation"], correct: 0, topic: "Attention (W6)" }
        ]
    },
    'default': {
        checkpoint1: [
            { id: 1, question: "What is the primary goal of this course?", options: ["Learning Syntax", "Building Projects", "Theoretical Knowledge", "All of the above"], correct: 3, topic: "Overview" }
        ],
        checkpoint2: [
            { id: 1, question: "How would you rate your progress so far?", options: ["Excellent", "Good", "Fair", "Need help"], correct: 0, topic: "Self Assessment" }
        ]
    }
};
