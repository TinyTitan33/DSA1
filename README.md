# DSA 1: Interactive Visual Aids for Data Structures and Algorithms

Interactive, browser-based teaching aids for the **Data Structures and Algorithms I** course at the University of Eastern Finland (UEF). Each folder holds one self-contained page that lets beginner students *see* a concept work: they step through it, predict what happens next, and check their answer.

The pages are written for students who are new to the topic. Each one presents a single clear task at a time, so students can focus on the concept rather than on learning the tool. All pages work on phones, tablets, and desktops, with mouse or touch.

**▶ Live site:** <https://tinytitan33.github.io/DSA1/>. Open any widget by adding its folder name to the URL, e.g. <https://tinytitan33.github.io/DSA1/Bag/>.

---

## 📚 Contents

The widgets are grouped by topic, roughly in the order they come up in the course.

### 1. Thinking algorithmically
| Widget | What it teaches |
|---|---|
| [Peanut Butter Sandwich Maker](sandwich-maker/) | Exact instructions, preconditions, and side effects. Students type plain-English commands and watch a robot follow them literally |
| [Traffic Light](traffic-light/) | Abstraction: a slider strips a real intersection down to a schematic, then a state machine, then a loop |
| [Traffic Light Graph Coloring: presentation](graph-coloring-presentation/) | Modelling conflicts as a graph and coloring it greedily into signal phases |
| [Traffic Light Graph Coloring: puzzle](graph-coloring-puzzle/) | Students assign the phases themselves and check for collisions |
| [The White & Black Marble Jar](marble-game/) | Invariants and termination, shown with the classic two-colour marble puzzle |
| [The Facility Manager's Key Ring](time-complexity/) | Big-O: O(1), O(log n), O(n), O(n²) with a key-ring story and a growth-comparison arena |

### 2. References and objects in Java
| Widget | What it teaches |
|---|---|
| [Moving arrows](moving-arrows/) | `==` vs `equals`, with name tags on the stack and boxes on the heap |
| [Shared object](Two-names-one-list/) | Two lists sharing one object, and what that means when it changes |
| [Predict first](Obj-%26-ref-quiz/) | Quick true/false predictions about `==` and `equals`, then the arrows reveal why |

### 3. Abstract data types and lists
| Widget | What it teaches |
|---|---|
| [What is an ADT? (DSAPotify)](what-is-ADT/) | An ADT as a black box, explained with a music playlist |
| [Linked List Basics: Position-Based Operations](Position-based-list-operations/) | Working with positions in a list |
| [Position: array vs linked list](position-array-vs-linked/) | Why inserting is cheap in one inside and expensive in the other |
| [Race the lists](race-the-lists/) | ArrayList vs LinkedList: which operations are fast or slow |
| [Walking a Node List](walking-a-list/) | Predict where pointer `p` ends up after each step |
| [Iterators and the gap](Iterators-and-gap/) | A ListIterator's cursor sits *between* elements |
| [Build the Loop](Iterator-remove/) | Put an iterator loop in order to remove elements safely |
| [Dynamic Arrays and the Big Picture](Dynamic-arrays-and-the-big-picture/) | How an array grows, and how the list structures compare |

### 4. Stacks, queues, and deques
| Widget | What it teaches |
|---|---|
| [Stack: Last In, First Out](stack-lifo/) | Push, pop, and top with plates, reversing a word, and balanced brackets |
| [Queue & Deque: Only the Ends Are Open](Queue-and-deque/indes.html) | Queues and deques, including a circular array and reversing a stack |
| [Ring Buffer & Ring](Ring-buffer-and-ring/) | Why a queue in an array wraps around, and how it grows |

### 5. Trees
| Widget | What it teaches |
|---|---|
| [Tree vocabulary and binary trees](Tree-vocabulary-and-binary-trees/) | Tree terms, plus why a binary tree with n nodes has n+1 empty children |
| [Walking through a tree](Walking-through-a-tree/) | Pre-, in-, post-, and level-order, plus replacing recursion with a stack or queue |
| [Search and insert](Tree-Search-and-insert/) | Searching and inserting in a binary search tree, and how insert order affects height |
| [Successor and delete](Successor-and-delete/) | Finding the in-order successor and deleting from a BST |
| [Next larger than x](Next-larger-than-x/) | Searching from the root while remembering the last left turn |
| [Balance and AVL](Balance-and-AVL/) | Balance factors and AVL rotations |
| [A general tree is a binary tree in disguise](general-tree-as-binary-tree/) | The oldest-child / next-sibling representation |
| [Breadth-first on a general tree](Breadth-first-on-a-general-tree/) | Level-by-level traversal with a queue |

### 6. Sets, maps, and graphs
| Widget | What it teaches |
|---|---|
| [What is a set?](What-is-a-set/) | No duplicates, and how `equals` decides what counts as the same |
| [Combine two sets](Set-operations-(TraSet)/) | Union, intersection, and difference: a new set vs changing one in place |
| [Walking a set](Walking-a-set/) | Iterating a set: order is not guaranteed, and the set must not change mid-walk |
| [Same elements, three sets](three_sets/) | HashSet vs LinkedHashSet vs TreeSet |
| [Bag](Bag/) | Sets vs bags (multisets), and counting with a map |
| [From a set to a relation to a map](relation-to-map/) | A map is a set of pairs where each key appears once |
| [The Map ADT](The%20Map-ADT/) | `put`, `get`, `keySet`, `entrySet`, `containsKey` vs `containsValue` |
| [One grade, two lists](One-grade-two-lists/) | Multilists: one node on two chains at once |
| [From lists to graphs](From-lists-to-graphs/) | How lists grow into graphs |
| [Priority queue](Priority-queue/) | The most urgent goes first |

### 7. Sorting
| Widget | What it teaches |
|---|---|
| [What does "sorted" mean?](What-does-sorted-mean/) | Sort keys, stability, and sorting by two keys |
| [Three simple sorts](Three-simple-sorts/) | Bubble, insertion, and selection sort, and why n² hurts |
| [Partition: the heart of quicksort](heart-of-quicksort/) | Step-by-step partitioning |
| [Quicksort and the pivot](Quicksort-and-the-pivot/) | How the pivot choice affects quicksort |
| [Quickselect](Quickselect/) | Finding the k-th smallest without sorting everything |
| [Merge sort: split, then zip](Merge-sort/) | Splitting in halves and merging back |
| [Bin Sort: No Comparisons at All](Bin-sort/) | Sorting by dropping items into bins |
| [Radix sort: one digit at a time](Radix-sort/) | Digit-by-digit sorting, and why each pass must be stable |
| [Radix sort in real code](radix-sort-counting/) | Counting instead of bins |

### 8. Implementing ADTs: generics and interfaces
| Widget | What it teaches |
|---|---|
| [Three ways to make a collection generic](generic-collection/) | Textual copies, `Object`, and Java generics |
| [Parameterised types](parameterised-types/) | Type parameters in Java |
| [Writing a generic class](Writing-a-generic-class/) | Writing a class with a type parameter `E` |
| [Java Collections Framework: Who Writes the Code?](Java-Collections-Framework/) | What the library provides and what you write yourself |
| [Interface vs implementation](Interface-vs-implementation/) | One interface, different insides |
| [Encapsulation](Encapsulation/) | Show the interface, hide the rest |

### 9. Implementing lists, stacks, and queues
| Widget | What it teaches |
|---|---|
| [Array list from the inside](Array-list-the-inside/) | How an array list stores and shifts elements |
| [Linking inside an array](Linking-inside-an-array/) | A linked list built inside an array, with a free list |
| [Nodes on the heap: SingleLinkedList](SingleLinkedList/) | A singly linked list, node by node |
| [Doubly linked list with an id-node](Doubly-linked-list/) | A doubly linked list with a sentinel node |
| [Which way should the links point?](Which-way-to-point/) | Choosing link direction for stacks, queues, deques, and rings |
| [Building an iterator](Building-an-iterator/) | Writing an iterator, including `remove` and fail-fast `modCount` |

### 10. Implementing sets and hashing
| Widget | What it teaches |
|---|---|
| [Where do a set's elements go?](sets-elements/) | Choosing the inside of a set and comparing costs |
| [Hash function and collisions](Hash-function-and-collisions/) | How a hash table finds a slot, and what happens when two keys collide |
| [Chaining](Chaining/) | A list in every slot |
| [Linear probing and "removed" markers](Linear-probing/) | Open addressing, and why deletions leave markers |
| [Rehashing and better hashing](better-hashing/) | Growing the table, prime sizes, and double hashing |
| [Iterating a hash table](Iterating-a-hash-table/) | How an iterator walks a hash table |

### 11. Implementing trees and heaps
| Widget | What it teaches |
|---|---|
| [Implementing trees](Implementing-trees/) | Tree nodes, the id-node, and storing a tree in an array |
| [The heap](The-heap/) | A priority queue stored in an array |
| [Heapsort](heapsort/) | Sorting with a heap, step by step |
| [Iterating a tree](Iterating-a-tree/) | An in-order iterator for a binary search tree |

---

## 🛠️ How the pages are built

* **One file per widget:** each folder contains a single `index.html` with its HTML, CSS, and JavaScript together.
* **No build step:** plain HTML, CSS, and JavaScript, with no bundlers or packages to install. A few pages load Tailwind CSS or Google Fonts from a CDN; everything else works offline.
* **Works on any screen:** layouts adapt from small phones (portrait and landscape) through tablets to desktops, and every control works with touch.
* **Made for beginners:** one task at a time, with instructions always in the same place. Many pages ask students to predict before revealing the answer.

## 🚀 Running the widgets

**Online:** use the [live site](https://tinytitan33.github.io/DSA1/) (GitHub Pages).

**Locally:** download or clone the repository and open any `index.html` in a browser:

```bash
git clone https://github.com/TinyTitan33/DSA1.git
open DSA1/time-complexity/index.html   # macOS; on Windows use "start", on Linux "xdg-open"
```

**Embedding in Moodle:** each widget is a single page, so it can be added to a Moodle book or page with an `<iframe>` pointing at its live URL.

## 📁 Adding a new widget

1. Create a new folder with a short, descriptive name (use hyphens, avoid spaces and special characters).
2. Put the whole widget in one `index.html` inside it.
3. Add a row for it to the matching section of this README.
