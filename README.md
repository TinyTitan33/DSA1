# DSA I widgets

Small interactive pages for Data Structures and Algorithms 1.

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

## How the widgets work

- **One task at a time.** Every widget gives the student one clear thing to do, and the instructions stay in the same place.
- **Guess first.** Many widgets ask students to predict what happens before they see the answer.
- **Made for beginners.** The words are simple, so students can focus on the idea and not on the tool.
- **Works on any screen.** The widgets fit phones, tablets, and computers, and they work with a mouse or by touch.

## Open the widgets

The easiest way is the [live site](https://tinytitan33.github.io/DSA1/). You can pick a topic there or search all the widgets.

You can also open one widget directly. Add its folder name to the address, for example <https://tinytitan33.github.io/DSA1/Bag/>.

## Use a widget in Moodle

Every widget has its own address, which is the live site address and the folder name. Put it in an `<iframe>`:

```html
<iframe src="https://tinytitan33.github.io/DSA1/Merge-sort/" width="100%" height="800" title="Merge sort"></iframe>
```

## Run them on your computer

There is nothing to install. Download the repository and open `index.html` in a browser.

```bash
git clone https://github.com/TinyTitan33/DSA1.git
```

Most widgets also work without the internet. A few of them load Tailwind CSS or Google Fonts, so they look best online.
