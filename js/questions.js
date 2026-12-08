// TechAssess question bank. Correct answers are used by the local prototype for scoring.
window.QUESTION_BANK = [
  {id:1,subject:"Python",q:"Which keyword is used to define a function in Python?",options:["func","function","def","define"],answer:2,explanation:"Python uses the def keyword to declare a function."},
  {id:2,subject:"Python",q:"What is the output of len([10, 20, 30])?",options:["2","3","4","30"],answer:1,explanation:"The list contains three elements, so len() returns 3."},
  {id:3,subject:"Python",q:"Which data type is immutable?",options:["List","Dictionary","Set","Tuple"],answer:3,explanation:"A tuple cannot be changed after it has been created."},
  {id:4,subject:"Python",q:"What does the // operator perform in Python?",options:["True division","Floor division","Exponentiation","Modulo"],answer:1,explanation:"The // operator performs floor division and rounds the result down."},
  {id:5,subject:"Python",q:"Which block is used to handle exceptions?",options:["try-except","if-else","for-while","def-return"],answer:0,explanation:"Python handles exceptions using try and except blocks."},
  {id:6,subject:"SQL",q:"Which SQL command retrieves data from a table?",options:["GET","OPEN","SELECT","FETCH ALL"],answer:2,explanation:"SELECT is used to retrieve rows and columns from database tables."},
  {id:7,subject:"SQL",q:"Which clause filters rows before grouping?",options:["HAVING","WHERE","ORDER BY","GROUP BY"],answer:1,explanation:"WHERE filters individual rows before GROUP BY is applied."},
  {id:8,subject:"SQL",q:"Which JOIN returns only matching rows from both tables?",options:["LEFT JOIN","RIGHT JOIN","FULL JOIN","INNER JOIN"],answer:3,explanation:"INNER JOIN returns rows where the join condition matches in both tables."},
  {id:9,subject:"SQL",q:"Which key uniquely identifies each row in a table?",options:["Foreign key","Primary key","Candidate column","Duplicate key"],answer:1,explanation:"A primary key uniquely identifies each record and cannot contain NULL values."},
  {id:10,subject:"SQL",q:"Which function counts the number of rows?",options:["SUM()","TOTAL()","COUNT()","NUMBER()"],answer:2,explanation:"COUNT() returns the number of rows or non-NULL values, depending on its argument."},
  {id:11,subject:"DSA",q:"Which data structure follows LIFO order?",options:["Queue","Stack","Tree","Graph"],answer:1,explanation:"A stack follows Last In, First Out. The last item pushed is the first one popped."},
  {id:12,subject:"DSA",q:"What is the time complexity of binary search on a sorted array?",options:["O(n)","O(n²)","O(log n)","O(1)"],answer:2,explanation:"Binary search halves the remaining search range at each step, giving O(log n) time."},
  {id:13,subject:"DSA",q:"Which data structure follows FIFO order?",options:["Stack","Queue","Heap","Hash table"],answer:1,explanation:"A queue follows First In, First Out. The earliest inserted item is removed first."},
  {id:14,subject:"DSA",q:"Which sorting algorithm repeatedly selects the smallest remaining element?",options:["Merge sort","Quick sort","Selection sort","Insertion sort"],answer:2,explanation:"Selection sort repeatedly finds the minimum element in the unsorted portion and places it next."},
  {id:15,subject:"DSA",q:"What is the worst-case time complexity of linear search?",options:["O(1)","O(log n)","O(n)","O(n log n)"],answer:2,explanation:"In the worst case, linear search checks every element, so it takes O(n) time."},
  {id:16,subject:"Aptitude",q:"A product costs ₹800 and is sold at a 10% discount. What is its selling price?",options:["₹700","₹720","₹740","₹780"],answer:1,explanation:"10% of ₹800 is ₹80. Selling price = ₹800 − ₹80 = ₹720."},
  {id:17,subject:"Aptitude",q:"Find the next number: 3, 6, 12, 24, __",options:["30","36","42","48"],answer:3,explanation:"Each term is multiplied by 2. Therefore, 24 × 2 = 48."},
  {id:18,subject:"Aptitude",q:"A car travels 150 km in 3 hours. What is its average speed?",options:["30 km/h","45 km/h","50 km/h","60 km/h"],answer:2,explanation:"Average speed = distance ÷ time = 150 ÷ 3 = 50 km/h."},
  {id:19,subject:"Aptitude",q:"If 5 workers complete a task in 12 days, how many worker-days are required?",options:["17","50","60","72"],answer:2,explanation:"Total work = workers × days = 5 × 12 = 60 worker-days."},
  {id:20,subject:"Aptitude",q:"A number is increased from 80 to 100. What is the percentage increase?",options:["20%","25%","30%","35%"],answer:1,explanation:"Increase = 20. Percentage increase = (20 ÷ 80) × 100 = 25%."}
];
