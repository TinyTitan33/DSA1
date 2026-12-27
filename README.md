# DSA I widgets

Small interactive pages for the **Data Structures and Algorithms I** course at the University of Eastern Finland (UEF).

### [Open the live site](https://tinytitan33.github.io/DSA1/)

[![The front page of the live site, with a colourful picture for each topic](assets/preview.png)](https://tinytitan33.github.io/DSA1/)

The pages are made for students who are new to the topic. Each widget shows one idea. Students take one step at a time, guess what happens next, and check their answer.

## Topics

| Topic | What is inside |
|---|---|
| [Thinking algorithmically](https://tinytitan33.github.io/DSA1/#thinking) | Exact instructions, abstraction, invariants, and big-O |
| [References and objects in Java](https://tinytitan33.github.io/DSA1/#references) | `==` and `equals`, and objects that are shared |
| [Abstract data types and lists](https://tinytitan33.github.io/DSA1/#lists) | Positions, iterators, `ArrayList`, and `LinkedList` |
| [Stacks, queues, and deques](https://tinytitan33.github.io/DSA1/#stacks) | Stack, queue, deque, and ring buffer |
| [Trees](https://tinytitan33.github.io/DSA1/#trees) | Tree walks, binary search trees, AVL trees, and general trees |
| [Sets, maps, and graphs](https://tinytitan33.github.io/DSA1/#sets) | Sets, bags, maps, multilists, priority queues, and a first look at graphs |
| [Sorting](https://tinytitan33.github.io/DSA1/#sorting) | Simple sorts, quicksort, quickselect, merge sort, bin sort, and radix sort |
| [Generics and interfaces](https://tinytitan33.github.io/DSA1/#generics) | Generic classes, the Java Collections Framework, and encapsulation |
| [Inside lists, stacks, and queues](https://tinytitan33.github.io/DSA1/#inside-lists) | How arrays, linked nodes, and iterators are built |
| [Inside sets and hash tables](https://tinytitan33.github.io/DSA1/#hashing) | Hash functions, chaining, linear probing, and rehashing |
| [Inside trees and heaps](https://tinytitan33.github.io/DSA1/#heaps) | Trees in arrays, heaps, and heapsort |

## Use a widget in Moodle

Every widget has its own address, which is the live site address and the folder name. Put it in an `<iframe>`:

```html
<iframe src="https://tinytitan33.github.io/DSA1/Merge-sort/" width="100%" height="800" title="Merge sort"></iframe>
```

## Run it on your computer

There is nothing to install. Download the repository and open `index.html` in a browser.

```bash
git clone https://github.com/TinyTitan33/DSA1.git
```

Each widget is one HTML file with its own CSS and JavaScript. A few of them load Tailwind CSS or Google Fonts from the internet.

## Add a widget

1. Make a new folder with a short name. Use hyphens and no spaces.
2. Put the whole widget in one `index.html` file in that folder.
3. Save a 640 x 400 picture of it in `assets/shots` as a `.webp` file.
4. Add one line to `assets/widgets.js`. The widget then shows up on the front page.
