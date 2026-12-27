// The list of widgets shown on the front page (index.html).
// To add a widget, add one line to the right topic.
//   folder  the folder name, exactly as it is in the repository
//   shot    a 640 x 400 picture in assets/shots, without .webp

const TOPICS = [
  { id: "thinking", name: "Thinking algorithmically", short: "Thinking", color: "#f2b83a", text: "#1b2547", widgets: [
    { folder: "sandwich-maker", shot: "sandwich-maker", name: "Peanut Butter Sandwich Maker", about: "Type instructions in plain English and watch a robot follow them exactly as written." },
    { folder: "traffic-light", shot: "traffic-light", name: "Traffic Light", about: "Move a slider to turn a real street crossing into a simple model." },
    { folder: "graph-coloring-presentation", shot: "graph-coloring-presentation", name: "Traffic Light Graph Coloring, presentation", about: "See how a graph shows which cars can drive at the same time." },
    { folder: "graph-coloring-puzzle", shot: "graph-coloring-puzzle", name: "Traffic Light Graph Coloring, puzzle", about: "Choose the traffic light phases yourself and check for crashes." },
    { folder: "marble-game", shot: "marble-game", name: "The White & Black Marble Jar", about: "Find the one fact that never changes, and use it to predict the last marble." },
    { folder: "time-complexity", shot: "time-complexity", name: "The Facility Manager's Key Ring", about: "Learn big-O by looking for the right key among thousands." },
  ] },
  { id: "references", name: "References and objects in Java", short: "References", color: "#f4bcb4", text: "#1b2547", widgets: [
    { folder: "moving-arrows", shot: "moving-arrows", name: "Moving arrows", about: "See the difference between == and equals with name tags and boxes." },
    { folder: "Two-names-one-list", shot: "two-names-one-list", name: "Shared object", about: "Two lists share one object. See what happens when it changes." },
    { folder: "Obj-&-ref-quiz", shot: "obj-ref-quiz", name: "Predict first", about: "Guess true or false, then let the arrows show you why." },
  ] },
  { id: "lists", name: "Abstract data types and lists", short: "Lists", color: "#2c5aa6", text: "#ffffff", widgets: [
    { folder: "what-is-ADT", shot: "what-is-adt", name: "What is an ADT?", about: "Use a music playlist without knowing how it works inside." },
    { folder: "Position-based-list-operations", shot: "position-based-list-operations", name: "Linked list basics", about: "Insert and remove by working with positions in a list." },
    { folder: "position-array-vs-linked", shot: "position-array-vs-linked", name: "Position in an array and a linked list", about: "See why the same insert is cheap in one list and expensive in the other." },
    { folder: "race-the-lists", shot: "race-the-lists", name: "Race the lists", about: "Give ArrayList and LinkedList the same jobs and guess which one wins." },
    { folder: "walking-a-list", shot: "walking-a-list", name: "Walking a node list", about: "Predict where the pointer p stands after each step." },
    { folder: "Iterators-and-gap", shot: "iterators-and-gap", name: "Iterators and the gap", about: "The cursor of an iterator stands between two elements." },
    { folder: "Iterator-remove", shot: "iterator-remove", name: "Build the loop", about: "Put the lines in order to remove elements safely." },
    { folder: "Dynamic-arrays-and-the-big-picture", shot: "dynamic-arrays-and-the-big-picture", name: "Dynamic arrays and the big picture", about: "Watch an array grow and compare the list structures." },
  ] },
  { id: "stacks", name: "Stacks, queues, and deques", short: "Stacks and queues", color: "#dc5138", text: "#ffffff", widgets: [
    { folder: "stack-lifo", shot: "stack-lifo", name: "Stack", about: "Push and pop plates, reverse a word, and check brackets." },
    { folder: "Queue-and-deque", shot: "queue-and-deque", name: "Queue and deque", about: "Add and remove when only the ends are open." },
    { folder: "Ring-buffer-and-ring", shot: "ring-buffer-and-ring", name: "Ring buffer and ring", about: "See why a queue in an array has to wrap around." },
  ] },
  { id: "trees", name: "Trees", short: "Trees", color: "#1e5a49", text: "#ffffff", widgets: [
    { folder: "Tree-vocabulary-and-binary-trees", shot: "tree-vocabulary-and-binary-trees", name: "Tree vocabulary and binary trees", about: "Learn the words we use for trees and count the empty children." },
    { folder: "Walking-through-a-tree", shot: "walking-through-a-tree", name: "Walking through a tree", about: "Visit the nodes in four different orders, with and without recursion." },
    { folder: "Tree-Search-and-insert", shot: "tree-search-and-insert", name: "Search and insert", about: "Search a binary search tree and see how insert order changes its height." },
    { folder: "Successor-and-delete", shot: "successor-and-delete", name: "Successor and delete", about: "Find the next value in order and delete a node safely." },
    { folder: "Next-larger-than-x", shot: "next-larger-than-x", name: "Next larger than x", about: "Walk down from the root and remember the last left turn." },
    { folder: "Balance-and-AVL", shot: "balance-and-avl", name: "Balance and AVL", about: "Add the same numbers to two trees and see how rotations keep one of them short." },
    { folder: "general-tree-as-binary-tree", shot: "general-tree-as-binary-tree", name: "A general tree is a binary tree in disguise", about: "Store any tree with only two links in each node." },
    { folder: "Breadth-first-on-a-general-tree", shot: "breadth-first-on-a-general-tree", name: "Breadth-first on a general tree", about: "Visit a tree level by level with the help of a queue." },
  ] },
  { id: "sets", name: "Sets, maps, and graphs", short: "Sets and maps", color: "#5b2c55", text: "#ffffff", widgets: [
    { folder: "What-is-a-set", shot: "what-is-a-set", name: "What is a set?", about: "Try to add the same name twice and see what equals decides." },
    { folder: "Set-operations-(TraSet)", shot: "set-operations-traset", name: "Combine two sets", about: "Build the union, intersection, and difference of two sets." },
    { folder: "Walking-a-set", shot: "walking-a-set", name: "Walking a set", about: "Go through a set and learn why you must not change it on the way." },
    { folder: "three_sets", shot: "three-sets", name: "Same elements, three sets", about: "Compare HashSet, LinkedHashSet, and TreeSet." },
    { folder: "Bag", shot: "bag", name: "Bag", about: "A bag keeps duplicates, and often a count is all it needs." },
    { folder: "relation-to-map", shot: "relation-to-map", name: "From a set to a relation to a map", about: "See how a map is a set of pairs where each key appears once." },
    { folder: "The Map-ADT", shot: "the-map-adt", name: "The Map ADT", about: "Predict what put and get return before the code runs." },
    { folder: "One-grade-two-lists", shot: "one-grade-two-lists", name: "One grade, two lists", about: "Each grade belongs to a student list and a course list at the same time." },
    { folder: "From-lists-to-graphs", shot: "from-lists-to-graphs", name: "From lists to graphs", about: "Let nodes have many neighbours and a list becomes a graph." },
    { folder: "Priority-queue", shot: "priority-queue", name: "Priority queue", about: "Run a clinic where the most urgent patient goes first." },
  ] },
  { id: "sorting", name: "Sorting", short: "Sorting", color: "#a9d2e8", text: "#1b2547", widgets: [
    { folder: "What-does-sorted-mean", shot: "what-does-sorted-mean", name: "What does \"sorted\" mean?", about: "Sort contact cards by one key, then by two." },
    { folder: "Three-simple-sorts", shot: "three-simple-sorts", name: "Three simple sorts", about: "Watch bubble, insertion, and selection sort, then race them." },
    { folder: "heart-of-quicksort", shot: "heart-of-quicksort", name: "Partition, the heart of quicksort", about: "Move small values to the left and large values to the right." },
    { folder: "Quicksort-and-the-pivot", shot: "quicksort-and-the-pivot", name: "Quicksort and the pivot", about: "See how a good or bad pivot changes the amount of work." },
    { folder: "Quickselect", shot: "quickselect", name: "Quickselect", about: "Find the k-th smallest value without sorting everything." },
    { folder: "Merge-sort", shot: "merge-sort", name: "Merge sort", about: "Zip two sorted piles into one and follow the running line of code." },
    { folder: "Bin-sort", shot: "bin-sort", name: "Bin sort", about: "Sort letters into boxes without comparing any of them." },
    { folder: "Radix-sort", shot: "radix-sort", name: "Radix sort", about: "Sort long numbers one digit at a time." },
    { folder: "radix-sort-counting", shot: "radix-sort-counting", name: "Radix sort in real code", about: "Replace the bins with counting, as real code does." },
  ] },
  { id: "generics", name: "Generics and interfaces", short: "Generics", color: "#f7dc93", text: "#1b2547", widgets: [
    { folder: "generic-collection", shot: "generic-collection", name: "Three ways to make a collection generic", about: "Compare copied code, Object, and Java generics." },
    { folder: "parameterised-types", shot: "parameterised-types", name: "Parameterised types", about: "Choose a type for E and see which items fit." },
    { folder: "Writing-a-generic-class", shot: "writing-a-generic-class", name: "Writing a generic class", about: "Write a class that works for any element type." },
    { folder: "Java-Collections-Framework", shot: "java-collections-framework", name: "Java Collections Framework", about: "Find out what the library gives you and what you write yourself." },
    { folder: "Interface-vs-implementation", shot: "interface-vs-implementation", name: "Interface and implementation", about: "Change the inside of a stack while the program stays the same." },
    { folder: "Encapsulation", shot: "encapsulation", name: "Encapsulation", about: "Decide what to show to the user and what to hide." },
  ] },
  { id: "inside-lists", name: "Inside lists, stacks, and queues", short: "Inside lists", color: "#1b2547", text: "#ffffff", widgets: [
    { folder: "Array-list-the-inside", shot: "array-list-the-inside", name: "Array list from the inside", about: "See how an array list stores, shifts, and copies its elements." },
    { folder: "Linking-inside-an-array", shot: "linking-inside-an-array", name: "Linking inside an array", about: "Build a linked list inside an array of lockers." },
    { folder: "SingleLinkedList", shot: "singlelinkedlist", name: "Singly linked list", about: "Follow the nodes of a list on the heap." },
    { folder: "Doubly-linked-list", shot: "doubly-linked-list", name: "Doubly linked list with an id-node", about: "See how one extra node removes the special cases." },
    { folder: "Which-way-to-point", shot: "which-way-to-point", name: "Which way should the links point?", about: "Choose the link direction for a stack, a queue, a deque, and a ring." },
    { folder: "Building-an-iterator", shot: "building-an-iterator", name: "Building an iterator", about: "Write an iterator that notices when the list has changed." },
  ] },
  { id: "hashing", name: "Inside sets and hash tables", short: "Hash tables", color: "#237a77", text: "#ffffff", widgets: [
    { folder: "sets-elements", shot: "sets-elements", name: "Where do a set's elements go?", about: "Compare four ways to store a set and what each one costs." },
    { folder: "Hash-function-and-collisions", shot: "hash-function-and-collisions", name: "Hash function and collisions", about: "See how a key finds its slot and what happens when two keys want the same one." },
    { folder: "Chaining", shot: "chaining", name: "Chaining", about: "Keep a small list in every slot of the table." },
    { folder: "Linear-probing", shot: "linear-probing", name: "Linear probing", about: "If the slot is taken, try the next one. See why deleting needs a marker." },
    { folder: "better-hashing", shot: "better-hashing", name: "Rehashing and better hashing", about: "Move to a bigger table and find better ways to spread the keys." },
    { folder: "Iterating-a-hash-table", shot: "iterating-a-hash-table", name: "Iterating a hash table", about: "Follow the iterator through the slots and chains." },
  ] },
  { id: "heaps", name: "Inside trees and heaps", short: "Heaps", color: "#cdbce8", text: "#1b2547", widgets: [
    { folder: "Implementing-trees", shot: "implementing-trees", name: "Implementing trees", about: "Store a tree with linked nodes, then in an array." },
    { folder: "The-heap", shot: "the-heap", name: "The heap", about: "Keep a priority queue in a plain array and watch the tree and the array match." },
    { folder: "heapsort", shot: "heapsort", name: "Heapsort", about: "Sort an array in place with the help of a heap." },
    { folder: "Iterating-a-tree", shot: "iterating-a-tree", name: "Iterating a tree", about: "Visit a search tree from smallest to largest, one step at a time." },
  ] },
];

// Shown at the top of the page. Each one also needs a 1440 x 900 picture named <shot>-large.webp
const FEATURED = [
  "time-complexity",
  "traffic-light",
  "what-is-ADT",
  "stack-lifo",
  "From-lists-to-graphs",
  "Set-operations-(TraSet)",
  "Three-simple-sorts",
  "sandwich-maker",
];
