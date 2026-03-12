import java.util.*;

/**
 * ═══════════════════════════════════════════════════════════════
 *  FOLIO BOOK DASHBOARD — DSA Java Terminal Application
 *  Demonstrates: Arrays, LinkedList, Stack, Queue, HashMap,
 *                HashSet, PriorityQueue, BST, Merge Sort,
 *                Quick Sort, Binary Search, BFS, DFS, Trie
 * ═══════════════════════════════════════════════════════════════
 */
public class FolioDSA {

    // ─────────────────────────────────────────
    //  BOOK MODEL
    // ─────────────────────────────────────────
    static class Book {
        int id;
        String title, author, genre, badge;
        double rating;
        int year;
        double price;

        Book(int id, String title, String author, String genre, double rating, int year, String badge) {
            this.id = id;
            this.title = title;
            this.author = author;
            this.genre = genre;
            this.rating = rating;
            this.year = year;
            this.badge = badge;
            this.price = 9.99 + (rating - 4.0) * 5; // dynamic price like dashboard
        }

        @Override
        public String toString() {
            return String.format("[#%03d] %-45s | %-28s | %-12s | ★ %.1f | %d | $%.2f | %s",
                    id, truncate(title, 44), truncate(author, 27), genre, rating, year, price, badge.toUpperCase());
        }

        private String truncate(String s, int max) {
            return s.length() > max ? s.substring(0, max - 1) + "…" : s;
        }
    }

    // ─────────────────────────────────────────
    //  CART ITEM (LinkedList node)
    // ─────────────────────────────────────────
    static class CartNode {
        Book book;
        int qty;
        CartNode next;

        CartNode(Book book) {
            this.book = book;
            this.qty = 1;
        }
    }

    // ─────────────────────────────────────────
    //  CART — Singly Linked List
    // ─────────────────────────────────────────
    static class Cart {
        CartNode head;
        int size;

        void addBook(Book b) {
            CartNode cur = head;
            while (cur != null) {
                if (cur.book.id == b.id) { cur.qty++; size++; return; }
                cur = cur.next;
            }
            CartNode node = new CartNode(b);
            node.next = head;
            head = node;
            size++;
        }

        boolean removeBook(int id) {
            if (head == null) return false;
            if (head.book.id == id) {
                if (head.qty > 1) { head.qty--; size--; return true; }
                head = head.next; size--; return true;
            }
            CartNode prev = head, cur = head.next;
            while (cur != null) {
                if (cur.book.id == id) {
                    if (cur.qty > 1) { cur.qty--; size--; return true; }
                    prev.next = cur.next; size--; return true;
                }
                prev = cur; cur = cur.next;
            }
            return false;
        }

        double total() {
            double t = 0;
            CartNode cur = head;
            while (cur != null) { t += cur.book.price * cur.qty; cur = cur.next; }
            return t;
        }

        void display() {
            if (head == null) { System.out.println("  🛒 Cart is EMPTY"); return; }
            CartNode cur = head;
            System.out.println("\n  ┌─────────────────────────────────────────────────────────┐");
            System.out.println("  │                     🛒  YOUR CART                      │");
            System.out.println("  ├─────────────────────────────────────────────────────────┤");
            while (cur != null) {
                System.out.printf("  │  %-36s x%d  $%.2f%n", truncate(cur.book.title, 36), cur.qty, cur.book.price * cur.qty);
                cur = cur.next;
            }
            System.out.println("  ├─────────────────────────────────────────────────────────┤");
            System.out.printf("  │  TOTAL:  $%-47.2f│%n", total());
            System.out.println("  └─────────────────────────────────────────────────────────┘");
        }

        private String truncate(String s, int max) {
            return s.length() > max ? s.substring(0, max - 1) + "…" : s;
        }
    }

    // ─────────────────────────────────────────
    //  RECENTLY VIEWED — Stack (LIFO)
    // ─────────────────────────────────────────
    static class RecentlyViewed {
        Deque<Book> stack = new ArrayDeque<>();
        Set<Integer> seen = new HashSet<>();
        static final int MAX = 5;

        void push(Book b) {
            if (seen.contains(b.id)) {
                stack.removeIf(x -> x.id == b.id);
            } else {
                seen.add(b.id);
            }
            stack.push(b);
            if (stack.size() > MAX) {
                Book removed = ((ArrayDeque<Book>) stack).peekLast();
                ((ArrayDeque<Book>) stack).pollLast();
                seen.remove(removed.id);
            }
        }

        void display() {
            if (stack.isEmpty()) { System.out.println("  No recently viewed books."); return; }
            System.out.println("\n  📖 Recently Viewed (Stack — LIFO):");
            int i = 1;
            for (Book b : stack) {
                System.out.printf("    %d. %s — %s%n", i++, b.title, b.author);
            }
        }
    }

    // ─────────────────────────────────────────
    //  BROWSE QUEUE — Queue (FIFO)
    // ─────────────────────────────────────────
    static class ReadingQueue {
        Queue<Book> queue = new LinkedList<>();

        void enqueue(Book b) { queue.offer(b); }

        Book dequeue() { return queue.poll(); }

        void display() {
            if (queue.isEmpty()) { System.out.println("  Reading queue is empty."); return; }
            System.out.println("\n  📚 Reading Queue (FIFO):");
            int i = 1;
            for (Book b : queue) {
                System.out.printf("    %d. %s — %s%n", i++, b.title, b.author);
            }
        }
    }

    // ─────────────────────────────────────────
    //  BST NODE — by Rating
    // ─────────────────────────────────────────
    static class BSTNode {
        Book book;
        BSTNode left, right;

        BSTNode(Book b) { this.book = b; }
    }

    static class BookBST {
        BSTNode root;

        void insert(Book b) { root = insertRec(root, b); }

        BSTNode insertRec(BSTNode node, Book b) {
            if (node == null) return new BSTNode(b);
            if (b.rating < node.book.rating) node.left = insertRec(node.left, b);
            else node.right = insertRec(node.right, b);
            return node;
        }

        // In-order = sorted by rating ascending
        void inOrder(BSTNode node, List<Book> result) {
            if (node == null) return;
            inOrder(node.left, result);
            result.add(node.book);
            inOrder(node.right, result);
        }

        List<Book> getSortedByRating() {
            List<Book> result = new ArrayList<>();
            inOrder(root, result);
            return result;
        }

        // Find books with rating in [lo, hi]
        void rangeSearch(BSTNode node, double lo, double hi, List<Book> result) {
            if (node == null) return;
            if (node.book.rating >= lo) rangeSearch(node.left, lo, hi, result);
            if (node.book.rating >= lo && node.book.rating <= hi) result.add(node.book);
            if (node.book.rating <= hi) rangeSearch(node.right, lo, hi, result);
        }
    }

    // ─────────────────────────────────────────
    //  TRIE — for search autocomplete
    // ─────────────────────────────────────────
    static class TrieNode {
        Map<Character, TrieNode> children = new HashMap<>();
        List<String> titles = new ArrayList<>(); // books with prefix
    }

    static class Trie {
        TrieNode root = new TrieNode();

        void insert(String title) {
            TrieNode cur = root;
            String lower = title.toLowerCase();
            for (char c : lower.toCharArray()) {
                cur.children.putIfAbsent(c, new TrieNode());
                cur = cur.children.get(c);
                if (cur.titles.size() < 5) cur.titles.add(title); // top-5 suggestions
            }
        }

        List<String> suggest(String prefix) {
            TrieNode cur = root;
            for (char c : prefix.toLowerCase().toCharArray()) {
                if (!cur.children.containsKey(c)) return Collections.emptyList();
                cur = cur.children.get(c);
            }
            return cur.titles;
        }
    }

    // ─────────────────────────────────────────
    //  GENRE GRAPH — Adjacency List (BFS/DFS)
    // ─────────────────────────────────────────
    static class GenreGraph {
        Map<String, Set<String>> adj = new HashMap<>();

        void addEdge(String a, String b) {
            adj.computeIfAbsent(a, k -> new HashSet<>()).add(b);
            adj.computeIfAbsent(b, k -> new HashSet<>()).add(a);
        }

        // BFS from a genre — find all connected genres
        List<String> bfs(String start) {
            List<String> visited = new ArrayList<>();
            Queue<String> q = new LinkedList<>();
            Set<String> seen = new HashSet<>();
            q.offer(start); seen.add(start);
            while (!q.isEmpty()) {
                String g = q.poll();
                visited.add(g);
                for (String n : adj.getOrDefault(g, Collections.emptySet())) {
                    if (!seen.contains(n)) { seen.add(n); q.offer(n); }
                }
            }
            return visited;
        }

        // DFS from a genre
        List<String> dfs(String start) {
            List<String> visited = new ArrayList<>();
            dfsHelper(start, new HashSet<>(), visited);
            return visited;
        }

        private void dfsHelper(String node, Set<String> seen, List<String> visited) {
            seen.add(node);
            visited.add(node);
            for (String n : adj.getOrDefault(node, Collections.emptySet())) {
                if (!seen.contains(n)) dfsHelper(n, seen, visited);
            }
        }
    }

    // ─────────────────────────────────────────
    //  SORTING ALGORITHMS
    // ─────────────────────────────────────────

    // Merge Sort — by rating descending
    static List<Book> mergeSort(List<Book> list, Comparator<Book> cmp) {
        if (list.size() <= 1) return list;
        int mid = list.size() / 2;
        List<Book> left = mergeSort(new ArrayList<>(list.subList(0, mid)), cmp);
        List<Book> right = mergeSort(new ArrayList<>(list.subList(mid, list.size())), cmp);
        return merge(left, right, cmp);
    }

    static List<Book> merge(List<Book> l, List<Book> r, Comparator<Book> cmp) {
        List<Book> result = new ArrayList<>();
        int i = 0, j = 0;
        while (i < l.size() && j < r.size()) {
            if (cmp.compare(l.get(i), r.get(j)) <= 0) result.add(l.get(i++));
            else result.add(r.get(j++));
        }
        while (i < l.size()) result.add(l.get(i++));
        while (j < r.size()) result.add(r.get(j++));
        return result;
    }

    // Quick Sort — by title alphabetically
    static void quickSort(List<Book> list, int low, int high, Comparator<Book> cmp) {
        if (low < high) {
            int pi = partition(list, low, high, cmp);
            quickSort(list, low, pi - 1, cmp);
            quickSort(list, pi + 1, high, cmp);
        }
    }

    static int partition(List<Book> list, int low, int high, Comparator<Book> cmp) {
        Book pivot = list.get(high);
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (cmp.compare(list.get(j), pivot) <= 0) {
                i++;
                Book tmp = list.get(i); list.set(i, list.get(j)); list.set(j, tmp);
            }
        }
        Book tmp = list.get(i + 1); list.set(i + 1, list.get(high)); list.set(high, tmp);
        return i + 1;
    }

    // Binary Search — by title (on sorted list)
    static int binarySearch(List<Book> sorted, String title) {
        int lo = 0, hi = sorted.size() - 1;
        title = title.toLowerCase();
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            int cmp = sorted.get(mid).title.toLowerCase().compareTo(title);
            if (cmp == 0) return mid;
            else if (cmp < 0) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }

    // ─────────────────────────────────────────
    //  BOOK DATA (subset of FOLIO's 155 books)
    // ─────────────────────────────────────────
    static List<Book> buildBooks() {
        List<Book> b = new ArrayList<>();

        // Fiction
        b.add(new Book(1,  "To Kill a Mockingbird",                  "Harper Lee",                "Fiction",     4.8, 1960, "classic"));
        b.add(new Book(2,  "1984",                                    "George Orwell",              "Fiction",     4.7, 1949, "classic"));
        b.add(new Book(3,  "The Great Gatsby",                        "F. Scott Fitzgerald",        "Fiction",     4.5, 1925, "classic"));
        b.add(new Book(4,  "Pride and Prejudice",                     "Jane Austen",                "Fiction",     4.7, 1813, "classic"));
        b.add(new Book(5,  "The Catcher in the Rye",                  "J.D. Salinger",              "Fiction",     4.3, 1951, "classic"));
        b.add(new Book(6,  "One Hundred Years of Solitude",           "Gabriel García Márquez",     "Fiction",     4.6, 1967, "classic"));
        b.add(new Book(7,  "Brave New World",                         "Aldous Huxley",              "Fiction",     4.4, 1932, "classic"));
        b.add(new Book(8,  "The Lord of the Rings",                   "J.R.R. Tolkien",             "Fiction",     4.9, 1954, "classic"));
        b.add(new Book(9,  "Harry Potter and the Sorcerer's Stone",   "J.K. Rowling",               "Fiction",     4.8, 1997, "trending"));
        b.add(new Book(10, "The Hobbit",                              "J.R.R. Tolkien",             "Fiction",     4.7, 1937, "classic"));
        b.add(new Book(11, "Fahrenheit 451",                          "Ray Bradbury",               "Fiction",     4.4, 1953, "classic"));
        b.add(new Book(12, "Dune",                                    "Frank Herbert",              "Fiction",     4.6, 1965, "classic"));
        b.add(new Book(13, "The Hunger Games",                        "Suzanne Collins",            "Fiction",     4.5, 2008, "trending"));
        b.add(new Book(14, "The Alchemist",                           "Paulo Coelho",               "Fiction",     4.3, 1988, "trending"));
        b.add(new Book(15, "The Kite Runner",                         "Khaled Hosseini",            "Fiction",     4.6, 2003, "trending"));
        b.add(new Book(16, "Gone Girl",                               "Gillian Flynn",              "Fiction",     4.2, 2012, "trending"));
        b.add(new Book(17, "The Book Thief",                          "Markus Zusak",               "Fiction",     4.7, 2005, "trending"));
        b.add(new Book(18, "Where the Crawdads Sing",                 "Delia Owens",                "Fiction",     4.5, 2018, "trending"));
        b.add(new Book(19, "The Midnight Library",                    "Matt Haig",                  "Fiction",     4.3, 2020, "trending"));
        b.add(new Book(20, "The Seven Husbands of Evelyn Hugo",       "Taylor Jenkins Reid",        "Fiction",     4.6, 2017, "trending"));

        // Mystery & Thriller
        b.add(new Book(21, "The Girl with the Dragon Tattoo",         "Stieg Larsson",              "Mystery",     4.3, 2005, "trending"));
        b.add(new Book(22, "The Da Vinci Code",                       "Dan Brown",                  "Mystery",     4.1, 2003, "trending"));
        b.add(new Book(23, "And Then There Were None",                "Agatha Christie",            "Mystery",     4.7, 1939, "classic"));
        b.add(new Book(24, "The Silent Patient",                      "Alex Michaelides",           "Mystery",     4.2, 2019, "trending"));
        b.add(new Book(25, "Murder on the Orient Express",            "Agatha Christie",            "Mystery",     4.5, 1934, "classic"));
        b.add(new Book(26, "The Hound of the Baskervilles",           "Arthur Conan Doyle",         "Mystery",     4.5, 1902, "classic"));

        // Sci-Fi
        b.add(new Book(27, "The Hitchhiker's Guide to the Galaxy",    "Douglas Adams",              "Sci-Fi",      4.6, 1979, "classic"));
        b.add(new Book(28, "Ender's Game",                            "Orson Scott Card",           "Sci-Fi",      4.5, 1985, "classic"));
        b.add(new Book(29, "The Martian",                             "Andy Weir",                  "Sci-Fi",      4.7, 2011, "trending"));
        b.add(new Book(30, "Foundation",                              "Isaac Asimov",               "Sci-Fi",      4.5, 1951, "classic"));
        b.add(new Book(31, "Project Hail Mary",                       "Andy Weir",                  "Sci-Fi",      4.8, 2021, "trending"));
        b.add(new Book(32, "Ready Player One",                        "Ernest Cline",               "Sci-Fi",      4.3, 2011, "trending"));
        b.add(new Book(33, "Neuromancer",                             "William Gibson",             "Sci-Fi",      4.2, 1984, "classic"));

        // Non-Fiction
        b.add(new Book(34, "Sapiens",                                 "Yuval Noah Harari",          "Non-Fiction", 4.6, 2011, "trending"));
        b.add(new Book(35, "Educated",                                "Tara Westover",              "Non-Fiction", 4.7, 2018, "trending"));
        b.add(new Book(36, "Becoming",                                "Michelle Obama",             "Non-Fiction", 4.7, 2018, "trending"));
        b.add(new Book(37, "A Brief History of Time",                 "Stephen Hawking",            "Non-Fiction", 4.5, 1988, "classic"));
        b.add(new Book(38, "Thinking, Fast and Slow",                 "Daniel Kahneman",            "Non-Fiction", 4.4, 2011, "trending"));
        b.add(new Book(39, "Bad Blood",                               "John Carreyrou",             "Non-Fiction", 4.6, 2018, "trending"));
        b.add(new Book(40, "Outliers",                                "Malcolm Gladwell",           "Non-Fiction", 4.3, 2008, "trending"));

        // Self-Help / Psychology
        b.add(new Book(41, "Atomic Habits",                           "James Clear",                "Self-Help",   4.8, 2018, "trending"));
        b.add(new Book(42, "Man's Search for Meaning",                "Viktor E. Frankl",           "Psychology",  4.7, 1946, "classic"));
        b.add(new Book(43, "How to Win Friends and Influence People", "Dale Carnegie",              "Self-Help",   4.5, 1936, "classic"));
        b.add(new Book(44, "The Power of Now",                        "Eckhart Tolle",              "Self-Help",   4.4, 1997, "trending"));
        b.add(new Book(45, "The 7 Habits of Highly Effective People", "Stephen R. Covey",           "Self-Help",   4.4, 1989, "classic"));
        b.add(new Book(46, "Deep Work",                               "Cal Newport",                "Self-Help",   4.5, 2016, "trending"));
        b.add(new Book(47, "Can't Hurt Me",                           "David Goggins",              "Self-Help",   4.7, 2018, "trending"));

        // Business
        b.add(new Book(48, "Rich Dad Poor Dad",                       "Robert T. Kiyosaki",         "Business",    4.3, 1997, "trending"));
        b.add(new Book(49, "Zero to One",                             "Peter Thiel",                "Business",    4.3, 2014, "trending"));
        b.add(new Book(50, "The Intelligent Investor",                "Benjamin Graham",            "Business",    4.5, 1949, "classic"));
        b.add(new Book(51, "Shoe Dog",                                "Phil Knight",                "Business",    4.7, 2016, "trending"));
        b.add(new Book(52, "Good to Great",                           "Jim Collins",                "Business",    4.3, 2001, "classic"));

        // Science
        b.add(new Book(53, "Cosmos",                                  "Carl Sagan",                 "Science",     4.7, 1980, "classic"));
        b.add(new Book(54, "The Selfish Gene",                        "Richard Dawkins",            "Science",     4.4, 1976, "classic"));
        b.add(new Book(55, "A Short History of Nearly Everything",    "Bill Bryson",                "Science",     4.6, 2003, "trending"));

        // Biography
        b.add(new Book(56, "Steve Jobs",                              "Walter Isaacson",            "Biography",   4.4, 2011, "trending"));
        b.add(new Book(57, "Leonardo da Vinci",                       "Walter Isaacson",            "Biography",   4.5, 2017, "trending"));
        b.add(new Book(58, "Long Walk to Freedom",                    "Nelson Mandela",             "Biography",   4.6, 1994, "classic"));

        // Fantasy
        b.add(new Book(59, "A Game of Thrones",                       "George R.R. Martin",         "Fantasy",     4.7, 1996, "classic"));
        b.add(new Book(60, "The Name of the Wind",                    "Patrick Rothfuss",           "Fantasy",     4.7, 2007, "trending"));
        b.add(new Book(61, "The Way of Kings",                        "Brandon Sanderson",          "Fantasy",     4.7, 2010, "trending"));
        b.add(new Book(62, "American Gods",                           "Neil Gaiman",                "Fantasy",     4.4, 2001, "classic"));

        // Romance
        b.add(new Book(63, "The Notebook",                            "Nicholas Sparks",            "Romance",     4.2, 1996, "trending"));
        b.add(new Book(64, "Outlander",                               "Diana Gabaldon",             "Romance",     4.5, 1991, "trending"));

        // Horror
        b.add(new Book(65, "The Shining",                             "Stephen King",               "Horror",      4.5, 1977, "classic"));
        b.add(new Book(66, "It",                                      "Stephen King",               "Horror",      4.4, 1986, "classic"));
        b.add(new Book(67, "Dracula",                                 "Bram Stoker",                "Horror",      4.3, 1897, "classic"));

        // Philosophy
        b.add(new Book(68, "Meditations",                             "Marcus Aurelius",            "Philosophy",  4.7, 180,  "classic"));
        b.add(new Book(69, "Thus Spoke Zarathustra",                  "Friedrich Nietzsche",        "Philosophy",  4.3, 1883, "classic"));
        b.add(new Book(70, "Sophie's World",                          "Jostein Gaarder",            "Philosophy",  4.3, 1991, "trending"));

        return b;
    }

    // ─────────────────────────────────────────
    //  BUILD GENRE GRAPH
    // ─────────────────────────────────────────
    static GenreGraph buildGenreGraph() {
        GenreGraph g = new GenreGraph();
        // Related genre edges (like "if you like X, try Y")
        g.addEdge("Fiction",     "Mystery");
        g.addEdge("Fiction",     "Fantasy");
        g.addEdge("Fiction",     "Sci-Fi");
        g.addEdge("Fiction",     "Horror");
        g.addEdge("Fiction",     "Romance");
        g.addEdge("Sci-Fi",      "Fantasy");
        g.addEdge("Sci-Fi",      "Mystery");
        g.addEdge("Mystery",     "Horror");
        g.addEdge("Mystery",     "Romance");
        g.addEdge("Self-Help",   "Psychology");
        g.addEdge("Self-Help",   "Business");
        g.addEdge("Self-Help",   "Philosophy");
        g.addEdge("Business",    "Non-Fiction");
        g.addEdge("Non-Fiction", "Science");
        g.addEdge("Non-Fiction", "Biography");
        g.addEdge("Non-Fiction", "History");
        g.addEdge("Science",     "Philosophy");
        g.addEdge("Biography",   "History");
        g.addEdge("Philosophy",  "Psychology");
        return g;
    }

    // ─────────────────────────────────────────
    //  DISPLAY HELPERS
    // ─────────────────────────────────────────
    static void printHeader(String title) {
        System.out.println();
        System.out.println("  ╔══════════════════════════════════════════════════════════════════════╗");
        System.out.printf ("  ║  %-68s  ║%n", title);
        System.out.println("  ╚══════════════════════════════════════════════════════════════════════╝");
    }

    static void printDivider() {
        System.out.println("  ─────────────────────────────────────────────────────────────────────");
    }

    static void printBooks(List<Book> books, int limit) {
        int count = Math.min(limit, books.size());
        for (int i = 0; i < count; i++) {
            System.out.println("  " + books.get(i));
        }
        if (books.size() > limit) {
            System.out.printf("  ... and %d more books.%n", books.size() - limit);
        }
    }

    // ─────────────────────────────────────────
    //  MAIN MENU
    // ─────────────────────────────────────────
    static void printMenu() {
        System.out.println();
        System.out.println("  ╔══════════════════════════════════════════════════════════════╗");
        System.out.println("  ║          📚  FOLIO DSA — MAIN MENU                          ║");
        System.out.println("  ╠══════════════════════════════════════════════════════════════╣");
        System.out.println("  ║  1.  Browse All Books (Array traversal)                     ║");
        System.out.println("  ║  2.  Search by Title (Trie Autocomplete + Binary Search)    ║");
        System.out.println("  ║  3.  Filter by Genre (HashMap)                              ║");
        System.out.println("  ║  4.  Top 10 Rated (Max-Heap / PriorityQueue)                ║");
        System.out.println("  ║  5.  Sort by Rating — Merge Sort                            ║");
        System.out.println("  ║  6.  Sort by Title — Quick Sort                             ║");
        System.out.println("  ║  7.  BST Range Search (Books by rating range)               ║");
        System.out.println("  ║  8.  Genre Recommendations (BFS / DFS on Graph)             ║");
        System.out.println("  ║  9.  Cart Operations (Linked List)                          ║");
        System.out.println("  ║  10. Recently Viewed (Stack)                                ║");
        System.out.println("  ║  11. Reading Queue (Queue / FIFO)                           ║");
        System.out.println("  ║  12. Genre Statistics (HashMap frequency count)             ║");
        System.out.println("  ║  13. Author Index (HashMap<String, List<Book>>)             ║");
        System.out.println("  ║  14. Run All DSA Demos (automated)                          ║");
        System.out.println("  ║  0.  Exit                                                   ║");
        System.out.println("  ╚══════════════════════════════════════════════════════════════╝");
        System.out.print("  Enter choice: ");
    }

    // ─────────────────────────────────────────
    //  MAIN
    // ─────────────────────────────────────────
    public static void main(String[] args) {
        System.out.println();
        System.out.println("  ███████╗ ██████╗ ██╗     ██╗ ██████╗ ");
        System.out.println("  ██╔════╝██╔═══██╗██║     ██║██╔═══██╗");
        System.out.println("  █████╗  ██║   ██║██║     ██║██║   ██║");
        System.out.println("  ██╔══╝  ██║   ██║██║     ██║██║   ██║");
        System.out.println("  ██║     ╚██████╔╝███████╗██║╚██████╔╝");
        System.out.println("  ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝ ");
        System.out.println("         Book Dashboard — DSA Edition");
        System.out.println("  ─────────────────────────────────────");

        List<Book> books = buildBooks();
        GenreGraph genreGraph = buildGenreGraph();

        // Build Trie for autocomplete
        Trie trie = new Trie();
        for (Book bk : books) trie.insert(bk.title);

        // Build BST by rating
        BookBST bst = new BookBST();
        for (Book bk : books) bst.insert(bk);

        // Build Genre HashMap
        Map<String, List<Book>> genreMap = new HashMap<>();
        for (Book bk : books) {
            genreMap.computeIfAbsent(bk.genre, k -> new ArrayList<>()).add(bk);
        }

        // Build Author HashMap
        Map<String, List<Book>> authorMap = new HashMap<>();
        for (Book bk : books) {
            authorMap.computeIfAbsent(bk.author, k -> new ArrayList<>()).add(bk);
        }

        Cart cart = new Cart();
        RecentlyViewed recent = new RecentlyViewed();
        ReadingQueue readingQueue = new ReadingQueue();

        Scanner sc = new Scanner(System.in);
        int choice = -1;

        while (choice != 0) {
            printMenu();
            try { choice = Integer.parseInt(sc.nextLine().trim()); }
            catch (Exception e) { choice = -1; }

            switch (choice) {

                // ── 1. Browse All ──────────────────────────────────────
                case 1: {
                    printHeader("📖 ALL BOOKS  [Array Traversal — O(n)]");
                    System.out.printf("  %-47s  %-28s  %-12s  %s%n",
                            "TITLE", "AUTHOR", "GENRE", "★ RATING  YEAR  PRICE  BADGE");
                    printDivider();
                    printBooks(books, books.size());
                    System.out.println("  Total: " + books.size() + " books.");
                    break;
                }

                // ── 2. Search ──────────────────────────────────────────
                case 2: {
                    printHeader("🔍 SEARCH — Trie Autocomplete + Binary Search");
                    System.out.print("  Enter title (or partial): ");
                    String query = sc.nextLine().trim();

                    System.out.println("\n  📝 Trie Autocomplete suggestions:");
                    List<String> suggestions = trie.suggest(query);
                    if (suggestions.isEmpty()) System.out.println("  No suggestions found.");
                    else suggestions.forEach(s -> System.out.println("    → " + s));

                    // Binary Search (exact)
                    List<Book> sorted = new ArrayList<>(books);
                    quickSort(sorted, 0, sorted.size() - 1, Comparator.comparing(bk -> bk.title.toLowerCase()));
                    int idx = binarySearch(sorted, query);
                    System.out.println("\n  🔎 Binary Search (exact match):");
                    if (idx >= 0) {
                        System.out.println("  FOUND → " + sorted.get(idx));
                        recent.push(sorted.get(idx));
                    } else {
                        System.out.println("  Not found. Showing partial matches:");
                        books.stream()
                             .filter(bk -> bk.title.toLowerCase().contains(query.toLowerCase())
                                        || bk.author.toLowerCase().contains(query.toLowerCase()))
                             .forEach(bk -> { System.out.println("  " + bk); recent.push(bk); });
                    }
                    break;
                }

                // ── 3. Filter by Genre ─────────────────────────────────
                case 3: {
                    printHeader("📂 FILTER BY GENRE  [HashMap — O(1) lookup]");
                    System.out.println("  Available genres:");
                    List<String> genres = new ArrayList<>(genreMap.keySet());
                    Collections.sort(genres);
                    for (int i = 0; i < genres.size(); i++) {
                        System.out.printf("    %-2d. %-15s (%d books)%n",
                                i + 1, genres.get(i), genreMap.get(genres.get(i)).size());
                    }
                    System.out.print("  Enter genre name: ");
                    String g = sc.nextLine().trim();
                    List<Book> filtered = genreMap.getOrDefault(g, Collections.emptyList());
                    if (filtered.isEmpty()) {
                        // case-insensitive fallback
                        for (String key : genreMap.keySet()) {
                            if (key.equalsIgnoreCase(g)) { filtered = genreMap.get(key); break; }
                        }
                    }
                    if (filtered.isEmpty()) System.out.println("  No books found for genre: " + g);
                    else {
                        System.out.println("\n  Books in '" + g + "':");
                        printDivider();
                        printBooks(filtered, filtered.size());
                    }
                    break;
                }

                // ── 4. Top 10 ──────────────────────────────────────────
                case 4: {
                    printHeader("🏆 TOP 10 RATED  [Max-Heap / PriorityQueue — O(n log k)]");
                    PriorityQueue<Book> maxHeap = new PriorityQueue<>(
                            Comparator.comparingDouble((Book bk) -> bk.rating).reversed());
                    maxHeap.addAll(books);
                    System.out.println("  Rank  Book");
                    printDivider();
                    for (int i = 1; i <= 10 && !maxHeap.isEmpty(); i++) {
                        Book bk = maxHeap.poll();
                        System.out.printf("  #%-3d  %s%n", i, bk);
                    }
                    break;
                }

                // ── 5. Merge Sort by Rating ────────────────────────────
                case 5: {
                    printHeader("📊 SORT BY RATING — Merge Sort  O(n log n)");
                    long start = System.nanoTime();
                    List<Book> sorted = mergeSort(new ArrayList<>(books),
                            Comparator.comparingDouble((Book bk) -> -bk.rating));
                    long elapsed = System.nanoTime() - start;
                    System.out.printf("  Sorted %d books in %.3f ms (Merge Sort)%n%n",
                            books.size(), elapsed / 1_000_000.0);
                    printBooks(sorted, 20);
                    break;
                }

                // ── 6. Quick Sort by Title ─────────────────────────────
                case 6: {
                    printHeader("🔤 SORT BY TITLE — Quick Sort  O(n log n) avg");
                    List<Book> sorted = new ArrayList<>(books);
                    long start = System.nanoTime();
                    quickSort(sorted, 0, sorted.size() - 1, Comparator.comparing(bk -> bk.title));
                    long elapsed = System.nanoTime() - start;
                    System.out.printf("  Sorted %d books in %.3f ms (Quick Sort)%n%n",
                            books.size(), elapsed / 1_000_000.0);
                    printBooks(sorted, 20);
                    break;
                }

                // ── 7. BST Range Search ────────────────────────────────
                case 7: {
                    printHeader("🌳 BST RANGE SEARCH  (Books by Rating Range)");
                    System.out.print("  Min rating (e.g. 4.5): ");
                    double lo, hi;
                    try { lo = Double.parseDouble(sc.nextLine().trim()); }
                    catch (Exception e) { lo = 4.5; }
                    System.out.print("  Max rating (e.g. 5.0): ");
                    try { hi = Double.parseDouble(sc.nextLine().trim()); }
                    catch (Exception e) { hi = 5.0; }

                    List<Book> result = new ArrayList<>();
                    bst.rangeSearch(bst.root, lo, hi, result);
                    result.sort(Comparator.comparingDouble((Book bk) -> -bk.rating));
                    System.out.printf("%n  Books with rating between %.1f and %.1f:%n", lo, hi);
                    printDivider();
                    if (result.isEmpty()) System.out.println("  No books found in this range.");
                    else printBooks(result, result.size());

                    System.out.println("\n  In-order BST traversal (all books sorted by rating):");
                    printDivider();
                    List<Book> inorder = bst.getSortedByRating();
                    printBooks(inorder, 10);
                    break;
                }

                // ── 8. Genre Recommendations (BFS/DFS) ────────────────
                case 8: {
                    printHeader("🕸  GENRE GRAPH — BFS & DFS Recommendations");
                    System.out.println("  Genres in graph: " + genreGraph.adj.keySet());
                    System.out.print("  Enter your favourite genre: ");
                    String start = sc.nextLine().trim();

                    List<String> bfsResult = genreGraph.bfs(start);
                    List<String> dfsResult = genreGraph.dfs(start);

                    System.out.println("\n  BFS traversal (breadth-first) from '" + start + "':");
                    System.out.println("  → " + String.join(" → ", bfsResult));

                    System.out.println("\n  DFS traversal (depth-first) from '" + start + "':");
                    System.out.println("  → " + String.join(" → ", dfsResult));

                    System.out.println("\n  Recommended books from related genres:");
                    printDivider();
                    int shown = 0;
                    for (String genre : bfsResult) {
                        if (genre.equals(start)) continue;
                        List<Book> recs = genreMap.getOrDefault(genre, Collections.emptyList());
                        if (!recs.isEmpty()) {
                            System.out.println("  [" + genre + "]");
                            printBooks(recs, 3);
                            shown += Math.min(3, recs.size());
                        }
                        if (shown >= 12) break;
                    }
                    break;
                }

                // ── 9. Cart (Linked List) ──────────────────────────────
                case 9: {
                    printHeader("🛒 CART OPERATIONS  [Singly Linked List]");
                    boolean cartRunning = true;
                    while (cartRunning) {
                        System.out.println("\n  CART MENU: [1] Add book  [2] Remove book  [3] View cart  [4] Checkout  [0] Back");
                        System.out.print("  Choice: ");
                        int cc;
                        try { cc = Integer.parseInt(sc.nextLine().trim()); }
                        catch (Exception e) { cc = -1; }

                        if (cc == 1) {
                            System.out.print("  Enter book ID to add (1-" + books.size() + "): ");
                            try {
                                int id = Integer.parseInt(sc.nextLine().trim());
                                Book found = books.stream().filter(bk -> bk.id == id).findFirst().orElse(null);
                                if (found != null) { cart.addBook(found); recent.push(found); System.out.println("  ✅ Added: " + found.title); }
                                else System.out.println("  Book not found.");
                            } catch (Exception e) { System.out.println("  Invalid ID."); }
                        } else if (cc == 2) {
                            System.out.print("  Enter book ID to remove: ");
                            try {
                                int id = Integer.parseInt(sc.nextLine().trim());
                                boolean removed = cart.removeBook(id);
                                System.out.println(removed ? "  ✅ Removed." : "  Book not in cart.");
                            } catch (Exception e) { System.out.println("  Invalid."); }
                        } else if (cc == 3) {
                            cart.display();
                        } else if (cc == 4) {
                            if (cart.head == null) System.out.println("  Cart is empty!");
                            else {
                                System.out.printf("  🎉 Order placed! Total: $%.2f. Thank you!%n", cart.total());
                                cart.head = null; cart.size = 0;
                            }
                        } else if (cc == 0) { cartRunning = false; }
                    }
                    break;
                }

                // ── 10. Recently Viewed (Stack) ────────────────────────
                case 10: {
                    printHeader("🕐 RECENTLY VIEWED  [Stack — LIFO]");
                    recent.display();
                    System.out.println("\n  (Books are pushed onto the stack when you search or add to cart)");
                    break;
                }

                // ── 11. Reading Queue ──────────────────────────────────
                case 11: {
                    printHeader("📋 READING QUEUE  [Queue — FIFO]");
                    boolean qRunning = true;
                    while (qRunning) {
                        System.out.println("\n  QUEUE MENU: [1] Enqueue book  [2] Dequeue (next to read)  [3] View queue  [0] Back");
                        System.out.print("  Choice: ");
                        int qc;
                        try { qc = Integer.parseInt(sc.nextLine().trim()); }
                        catch (Exception e) { qc = -1; }

                        if (qc == 1) {
                            System.out.print("  Enter book ID (1-" + books.size() + "): ");
                            try {
                                int id = Integer.parseInt(sc.nextLine().trim());
                                Book found = books.stream().filter(bk -> bk.id == id).findFirst().orElse(null);
                                if (found != null) { readingQueue.enqueue(found); System.out.println("  ✅ Enqueued: " + found.title); }
                                else System.out.println("  Book not found.");
                            } catch (Exception e) { System.out.println("  Invalid ID."); }
                        } else if (qc == 2) {
                            Book next = readingQueue.dequeue();
                            if (next != null) System.out.println("  📖 Next to read: " + next.title + " — " + next.author);
                            else System.out.println("  Queue is empty!");
                        } else if (qc == 3) {
                            readingQueue.display();
                        } else if (qc == 0) { qRunning = false; }
                    }
                    break;
                }

                // ── 12. Genre Stats ────────────────────────────────────
                case 12: {
                    printHeader("📊 GENRE STATISTICS  [HashMap Frequency Count — O(n)]");
                    List<Map.Entry<String, List<Book>>> entries = new ArrayList<>(genreMap.entrySet());
                    entries.sort((a, b2) -> b2.getValue().size() - a.getValue().size());
                    System.out.printf("  %-15s  %s%n", "GENRE", "COUNT  BAR");
                    printDivider();
                    for (Map.Entry<String, List<Book>> e : entries) {
                        int cnt = e.getValue().size();
                        String bar = "█".repeat(cnt);
                        System.out.printf("  %-15s  %-4d %s%n", e.getKey(), cnt, bar);
                    }
                    System.out.printf("%n  Total genres: %d | Total books: %d%n",
                            genreMap.size(), books.size());

                    // Average rating per genre
                    System.out.println("\n  Average Rating per Genre:");
                    printDivider();
                    entries.forEach(e -> {
                        double avg = e.getValue().stream().mapToDouble(bk -> bk.rating).average().orElse(0);
                        System.out.printf("  %-15s  ★ %.2f%n", e.getKey(), avg);
                    });
                    break;
                }

                // ── 13. Author Index ───────────────────────────────────
                case 13: {
                    printHeader("✍  AUTHOR INDEX  [HashMap<String, List<Book>> — multi-book authors]");
                    // Only show authors with 2+ books
                    System.out.println("  Authors with multiple books:");
                    printDivider();
                    authorMap.entrySet().stream()
                            .filter(e -> e.getValue().size() >= 2)
                            .sorted((a, b2) -> b2.getValue().size() - a.getValue().size())
                            .forEach(e -> {
                                System.out.printf("  📝 %s (%d books):%n", e.getKey(), e.getValue().size());
                                e.getValue().forEach(bk -> System.out.printf("      → %-40s  ★ %.1f%n", bk.title, bk.rating));
                            });

                    System.out.print("\n  Search by author name: ");
                    String aQuery = sc.nextLine().trim().toLowerCase();
                    System.out.println();
                    authorMap.entrySet().stream()
                            .filter(e -> e.getKey().toLowerCase().contains(aQuery))
                            .forEach(e -> {
                                System.out.printf("  Author: %s%n", e.getKey());
                                e.getValue().forEach(bk -> System.out.println("    " + bk));
                            });
                    break;
                }

                // ── 14. Run All DSA Demos ──────────────────────────────
                case 14: {
                    printHeader("🚀 AUTOMATED DSA DEMO — All Algorithms");

                    System.out.println("\n  [1/7] Array Traversal — scanning " + books.size() + " books...");
                    long t = System.nanoTime();
                    long count = books.stream().filter(bk -> bk.rating >= 4.5).count();
                    System.out.printf("       Books with rating ≥ 4.5: %d  (%.3f ms)%n",
                            count, (System.nanoTime() - t) / 1e6);

                    System.out.println("\n  [2/7] Merge Sort by rating (desc)...");
                    t = System.nanoTime();
                    List<Book> ms = mergeSort(new ArrayList<>(books),
                            Comparator.comparingDouble((Book bk) -> -bk.rating));
                    System.out.printf("       Top book: %s ★%.1f  (%.3f ms)%n",
                            ms.get(0).title, ms.get(0).rating, (System.nanoTime() - t) / 1e6);

                    System.out.println("\n  [3/7] Quick Sort by title (alpha)...");
                    t = System.nanoTime();
                    List<Book> qs = new ArrayList<>(books);
                    quickSort(qs, 0, qs.size() - 1, Comparator.comparing(bk -> bk.title));
                    System.out.printf("       First book: %s  (%.3f ms)%n",
                            qs.get(0).title, (System.nanoTime() - t) / 1e6);

                    System.out.println("\n  [4/7] Binary Search for '1984'...");
                    int bi = binarySearch(qs, "1984");
                    System.out.println(bi >= 0 ? "       FOUND at index " + bi + ": " + qs.get(bi).title : "       NOT FOUND");

                    System.out.println("\n  [5/7] BST range search rating [4.7, 4.9]...");
                    List<Book> bstResult = new ArrayList<>();
                    bst.rangeSearch(bst.root, 4.7, 4.9, bstResult);
                    System.out.println("       Found " + bstResult.size() + " books.");
                    bstResult.stream().limit(5).forEach(bk ->
                            System.out.printf("         → %s ★%.1f%n", bk.title, bk.rating));

                    System.out.println("\n  [6/7] Genre BFS from 'Fiction'...");
                    System.out.println("       " + String.join(" → ", genreGraph.bfs("Fiction")));

                    System.out.println("\n  [7/7] Trie autocomplete for 'The'...");
                    trie.suggest("The").forEach(s -> System.out.println("       → " + s));

                    System.out.println("\n  [8/8] PriorityQueue — Top 5 books by rating:");
                    PriorityQueue<Book> pq = new PriorityQueue<>(
                            Comparator.comparingDouble((Book bk) -> -bk.rating));
                    pq.addAll(books);
                    for (int i = 0; i < 5; i++) {
                        Book bk = pq.poll();
                        System.out.printf("       #%d %-45s ★%.1f%n", i + 1, bk.title, bk.rating);
                    }

                    System.out.println("\n  ✅ All DSA demos completed successfully!");
                    break;
                }

                case 0: {
                    System.out.println("\n  📚 Thanks for using FOLIO DSA. Happy reading!");
                    break;
                }

                default:
                    System.out.println("  ⚠  Invalid choice. Please try again.");
            }
        }
        sc.close();
    }
}
