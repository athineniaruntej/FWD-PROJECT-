/* ═══════════════════════════════════════════════════
   FOLIO BOOK DASHBOARD — Application Logic
   150+ Real Popular Books with Open Library Covers
   ═══════════════════════════════════════════════════ */

// ── BOOK DATA: 155 Real Popular Books ──
// Cover images from Open Library: covers.openlibrary.org/b/isbn/{ISBN}-M.jpg
const BOOKS = [
    // ── FICTION ──
    { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "9780061120084", rating: 4.8, genre: "Fiction", year: 1960, badge: "classic", desc: "A gripping portrayal of racial injustice in the Deep South, seen through the eyes of young Scout Finch." },
    { id: 2, title: "1984", author: "George Orwell", isbn: "9780451524935", rating: 4.7, genre: "Fiction", year: 1949, badge: "classic", desc: "A dystopian masterpiece about totalitarianism, surveillance, and the power of language." },
    { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "9780743273565", rating: 4.5, genre: "Fiction", year: 1925, badge: "classic", desc: "A tale of wealth, love, and the American Dream set in the Jazz Age." },
    { id: 4, title: "Pride and Prejudice", author: "Jane Austen", isbn: "9780141439518", rating: 4.7, genre: "Fiction", year: 1813, badge: "classic", desc: "A witty and romantic novel about love, class, and misunderstanding in Regency England." },
    { id: 5, title: "The Catcher in the Rye", author: "J.D. Salinger", isbn: "9780316769488", rating: 4.3, genre: "Fiction", year: 1951, badge: "classic", desc: "The iconic coming-of-age story of Holden Caulfield's disillusionment with adult society." },
    { id: 6, title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", isbn: "9780060883287", rating: 4.6, genre: "Fiction", year: 1967, badge: "classic", desc: "A multigenerational saga of the Buendía family in the mythical town of Macondo." },
    { id: 7, title: "Brave New World", author: "Aldous Huxley", isbn: "9780060850524", rating: 4.4, genre: "Fiction", year: 1932, badge: "classic", desc: "A chilling vision of a future society engineered for stability at the cost of freedom." },
    { id: 8, title: "The Lord of the Rings", author: "J.R.R. Tolkien", isbn: "9780618640157", rating: 4.9, genre: "Fiction", year: 1954, badge: "classic", desc: "An epic high-fantasy quest to destroy the One Ring and save Middle-earth." },
    { id: 9, title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", isbn: "9780590353427", rating: 4.8, genre: "Fiction", year: 1997, badge: "trending", desc: "A young orphan discovers he is a wizard and begins his journey at Hogwarts." },
    { id: 10, title: "The Hobbit", author: "J.R.R. Tolkien", isbn: "9780547928227", rating: 4.7, genre: "Fiction", year: 1937, badge: "classic", desc: "Bilbo Baggins embarks on an unexpected adventure with a company of dwarves." },
    { id: 11, title: "Fahrenheit 451", author: "Ray Bradbury", isbn: "9781451673319", rating: 4.4, genre: "Fiction", year: 1953, badge: "classic", desc: "In a future America, firemen burn books. One fireman begins to question everything." },
    { id: 12, title: "Jane Eyre", author: "Charlotte Brontë", isbn: "9780141441146", rating: 4.6, genre: "Fiction", year: 1847, badge: "classic", desc: "An orphaned governess navigates love, morality, and independence in Victorian England." },
    { id: 13, title: "Animal Farm", author: "George Orwell", isbn: "9780451526342", rating: 4.5, genre: "Fiction", year: 1945, badge: "classic", desc: "A satirical allegory about power and corruption on a farm run by animals." },
    { id: 14, title: "The Alchemist", author: "Paulo Coelho", isbn: "9780062315007", rating: 4.3, genre: "Fiction", year: 1988, badge: "trending", desc: "A shepherd boy's journey to find treasure leads to profound self-discovery." },
    { id: 15, title: "Dune", author: "Frank Herbert", isbn: "9780441172719", rating: 4.6, genre: "Fiction", year: 1965, badge: "classic", desc: "An epic tale of politics, religion, and ecology on the desert planet Arrakis." },
    { id: 16, title: "The Kite Runner", author: "Khaled Hosseini", isbn: "9781594631931", rating: 4.6, genre: "Fiction", year: 2003, badge: "trending", desc: "A haunting story of friendship, betrayal, and redemption set in Afghanistan." },
    { id: 17, title: "Gone Girl", author: "Gillian Flynn", isbn: "9780307588371", rating: 4.2, genre: "Fiction", year: 2012, badge: "trending", desc: "A twisted psychological thriller about a marriage gone terribly wrong." },
    { id: 18, title: "The Book Thief", author: "Markus Zusak", isbn: "9780375842207", rating: 4.7, genre: "Fiction", year: 2005, badge: "trending", desc: "Death narrates the story of a young girl in Nazi Germany who steals books." },
    { id: 19, title: "Little Women", author: "Louisa May Alcott", isbn: "9780147514011", rating: 4.5, genre: "Fiction", year: 1868, badge: "classic", desc: "The beloved story of the four March sisters growing up during the Civil War." },
    { id: 20, title: "The Handmaid's Tale", author: "Margaret Atwood", isbn: "9780385490818", rating: 4.4, genre: "Fiction", year: 1985, badge: "classic", desc: "A dystopian novel about a totalitarian society where women are subjugated." },
    { id: 21, title: "Beloved", author: "Toni Morrison", isbn: "9781400033416", rating: 4.3, genre: "Fiction", year: 1987, badge: "classic", desc: "A former enslaved woman is haunted by the ghost of her dead daughter." },
    { id: 22, title: "The Road", author: "Cormac McCarthy", isbn: "9780307387899", rating: 4.3, genre: "Fiction", year: 2006, badge: "trending", desc: "A father and son journey through a post-apocalyptic landscape." },
    { id: 23, title: "Life of Pi", author: "Yann Martel", isbn: "9780156027328", rating: 4.3, genre: "Fiction", year: 2001, badge: "trending", desc: "A young man survives 227 days on a lifeboat with a Bengal tiger." },
    { id: 24, title: "The Fault in Our Stars", author: "John Green", isbn: "9780142424179", rating: 4.4, genre: "Fiction", year: 2012, badge: "trending", desc: "Two teenagers with cancer fall in love and explore what it means to live." },
    { id: 25, title: "The Hunger Games", author: "Suzanne Collins", isbn: "9780439023481", rating: 4.5, genre: "Fiction", year: 2008, badge: "trending", desc: "In a dystopian future, teens fight to the death in a televised spectacle." },
    { id: 26, title: "Catch-22", author: "Joseph Heller", isbn: "9781451626650", rating: 4.2, genre: "Fiction", year: 1961, badge: "classic", desc: "A satirical masterpiece about the absurdity of war and bureaucracy." },
    { id: 27, title: "Slaughterhouse-Five", author: "Kurt Vonnegut", isbn: "9780385333481", rating: 4.4, genre: "Fiction", year: 1969, badge: "classic", desc: "Billy Pilgrim becomes unstuck in time, reliving moments from WWII to an alien zoo." },
    { id: 28, title: "Wuthering Heights", author: "Emily Brontë", isbn: "9780141439556", rating: 4.3, genre: "Fiction", year: 1847, badge: "classic", desc: "A passionate and destructive love story set on the Yorkshire moors." },
    { id: 29, title: "The Picture of Dorian Gray", author: "Oscar Wilde", isbn: "9780141439570", rating: 4.5, genre: "Fiction", year: 1890, badge: "classic", desc: "A young man's portrait ages while he remains forever youthful and beautiful." },
    { id: 30, title: "Crime and Punishment", author: "Fyodor Dostoevsky", isbn: "9780486415871", rating: 4.4, genre: "Fiction", year: 1866, badge: "classic", desc: "A tormented student commits murder and battles his conscience in St. Petersburg." },

    // ── MYSTERY & THRILLER ──
    { id: 31, title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", isbn: "9780307454546", rating: 4.3, genre: "Mystery", year: 2005, badge: "trending", desc: "A journalist and a brilliant hacker investigate a decades-old disappearance." },
    { id: 32, title: "The Da Vinci Code", author: "Dan Brown", isbn: "9780307474278", rating: 4.1, genre: "Mystery", year: 2003, badge: "trending", desc: "A symbologist uncovers a religious conspiracy through hidden codes in famous artworks." },
    { id: 33, title: "And Then There Were None", author: "Agatha Christie", isbn: "9780062073488", rating: 4.7, genre: "Mystery", year: 1939, badge: "classic", desc: "Ten strangers are lured to an island, where they begin to die one by one." },
    { id: 34, title: "The Silent Patient", author: "Alex Michaelides", isbn: "9781250301697", rating: 4.2, genre: "Mystery", year: 2019, badge: "trending", desc: "A woman shoots her husband and never speaks again. A therapist is determined to uncover why." },
    { id: 35, title: "In the Woods", author: "Tana French", isbn: "9780143113492", rating: 4.1, genre: "Mystery", year: 2007, badge: "trending", desc: "A detective investigates a murder that echoes a traumatic event from his childhood." },
    { id: 36, title: "The Hound of the Baskervilles", author: "Arthur Conan Doyle", isbn: "9780141329390", rating: 4.5, genre: "Mystery", year: 1902, badge: "classic", desc: "Sherlock Holmes investigates a supernatural curse on the Baskerville family." },
    { id: 37, title: "Murder on the Orient Express", author: "Agatha Christie", isbn: "9780062693662", rating: 4.5, genre: "Mystery", year: 1934, badge: "classic", desc: "Hercule Poirot solves a murder aboard a snowbound luxury train." },
    { id: 38, title: "The Woman in the Window", author: "A.J. Finn", isbn: "9780062678416", rating: 4.0, genre: "Mystery", year: 2018, badge: "trending", desc: "An agoraphobic woman witnesses something she shouldn't in a neighbor's home." },
    { id: 39, title: "Big Little Lies", author: "Liane Moriarty", isbn: "9780399587191", rating: 4.3, genre: "Mystery", year: 2014, badge: "trending", desc: "Three women's perfect lives unravel around a shocking school trivia night incident." },
    { id: 40, title: "Sharp Objects", author: "Gillian Flynn", isbn: "9780307341556", rating: 4.0, genre: "Mystery", year: 2006, badge: "trending", desc: "A journalist returns to her hometown to cover murders, confronting her dark past." },

    // ── SCIENCE FICTION ──
    { id: 41, title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", isbn: "9780345391803", rating: 4.6, genre: "Sci-Fi", year: 1979, badge: "classic", desc: "Arthur Dent's hilarious misadventures after Earth is demolished for a space highway." },
    { id: 42, title: "Ender's Game", author: "Orson Scott Card", isbn: "9780812550702", rating: 4.5, genre: "Sci-Fi", year: 1985, badge: "classic", desc: "A gifted child is trained in a space battle school to fight an alien threat." },
    { id: 43, title: "Neuromancer", author: "William Gibson", isbn: "9780441569595", rating: 4.2, genre: "Sci-Fi", year: 1984, badge: "classic", desc: "A washed-up hacker is hired for the ultimate hack in a cyberpunk future." },
    { id: 44, title: "The Martian", author: "Andy Weir", isbn: "9780553418026", rating: 4.7, genre: "Sci-Fi", year: 2011, badge: "trending", desc: "An astronaut stranded on Mars must use his ingenuity to survive." },
    { id: 45, title: "Foundation", author: "Isaac Asimov", isbn: "9780553293357", rating: 4.5, genre: "Sci-Fi", year: 1951, badge: "classic", desc: "A mathematician predicts the fall of the Galactic Empire and creates a plan to save civilization." },
    { id: 46, title: "2001: A Space Odyssey", author: "Arthur C. Clarke", isbn: "9780451457998", rating: 4.3, genre: "Sci-Fi", year: 1968, badge: "classic", desc: "Humanity encounters a mysterious alien monolith that catalyzes evolution." },
    { id: 47, title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", isbn: "9780441478125", rating: 4.3, genre: "Sci-Fi", year: 1969, badge: "classic", desc: "An envoy navigates politics on a planet where people have no fixed gender." },
    { id: 48, title: "Do Androids Dream of Electric Sheep?", author: "Philip K. Dick", isbn: "9780345404473", rating: 4.2, genre: "Sci-Fi", year: 1968, badge: "classic", desc: "A bounty hunter tracks down rogue androids in a post-apocalyptic San Francisco." },
    { id: 49, title: "Project Hail Mary", author: "Andy Weir", isbn: "9780593135204", rating: 4.8, genre: "Sci-Fi", year: 2021, badge: "trending", desc: "An astronaut wakes up alone on a spacecraft with no memory, tasked with saving Earth." },
    { id: 50, title: "Ready Player One", author: "Ernest Cline", isbn: "9780307887443", rating: 4.3, genre: "Sci-Fi", year: 2011, badge: "trending", desc: "In a virtual reality world, a teen hunts for an Easter egg worth a fortune." },

    // ── NON-FICTION ──
    { id: 51, title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", isbn: "9780062316097", rating: 4.6, genre: "Non-Fiction", year: 2011, badge: "trending", desc: "A sweeping history of the human species from the Stone Age to the Silicon Age." },
    { id: 52, title: "Educated", author: "Tara Westover", isbn: "9780399590504", rating: 4.7, genre: "Non-Fiction", year: 2018, badge: "trending", desc: "A memoir of a survivalist family and the author's quest for knowledge." },
    { id: 53, title: "Becoming", author: "Michelle Obama", isbn: "9781524763138", rating: 4.7, genre: "Non-Fiction", year: 2018, badge: "trending", desc: "The former First Lady's intimate and inspiring memoir about her journey." },
    { id: 54, title: "A Brief History of Time", author: "Stephen Hawking", isbn: "9780553380163", rating: 4.5, genre: "Non-Fiction", year: 1988, badge: "classic", desc: "Hawking makes the complexities of cosmology accessible to everyone." },
    { id: 55, title: "The Diary of a Young Girl", author: "Anne Frank", isbn: "9780553296983", rating: 4.7, genre: "Non-Fiction", year: 1947, badge: "classic", desc: "The moving diary of a Jewish girl hiding from the Nazis in Amsterdam." },
    { id: 56, title: "Thinking, Fast and Slow", author: "Daniel Kahneman", isbn: "9780374533557", rating: 4.4, genre: "Non-Fiction", year: 2011, badge: "trending", desc: "Nobel laureate reveals the two systems that drive the way we think." },
    { id: 57, title: "Guns, Germs, and Steel", author: "Jared Diamond", isbn: "9780393317558", rating: 4.3, genre: "Non-Fiction", year: 1997, badge: "classic", desc: "Why some civilizations flourished while others didn't — a Pulitzer winner." },
    { id: 58, title: "The Immortal Life of Henrietta Lacks", author: "Rebecca Skloot", isbn: "9781400052189", rating: 4.5, genre: "Non-Fiction", year: 2010, badge: "trending", desc: "The story of the woman whose cells revolutionized medicine without her knowledge." },
    { id: 59, title: "Quiet: The Power of Introverts", author: "Susan Cain", isbn: "9780307352156", rating: 4.3, genre: "Non-Fiction", year: 2012, badge: "trending", desc: "A celebration of introversion and the hidden strengths of the quiet mind." },
    { id: 60, title: "Bad Blood", author: "John Carreyrou", isbn: "9781524731656", rating: 4.6, genre: "Non-Fiction", year: 2018, badge: "trending", desc: "The shocking investigation into Theranos and Silicon Valley's biggest fraud." },

    // ── SELF-HELP & PSYCHOLOGY ──
    { id: 61, title: "Atomic Habits", author: "James Clear", isbn: "9780735211292", rating: 4.8, genre: "Self-Help", year: 2018, badge: "trending", desc: "Tiny changes, remarkable results — the ultimate guide to building good habits." },
    { id: 62, title: "How to Win Friends and Influence People", author: "Dale Carnegie", isbn: "9780671027032", rating: 4.5, genre: "Self-Help", year: 1936, badge: "classic", desc: "The timeless guide to communication and interpersonal skills." },
    { id: 63, title: "The Power of Now", author: "Eckhart Tolle", isbn: "9781577314806", rating: 4.4, genre: "Self-Help", year: 1997, badge: "trending", desc: "A spiritual guide to living fully in the present moment." },
    { id: 64, title: "Man's Search for Meaning", author: "Viktor E. Frankl", isbn: "9780807014295", rating: 4.7, genre: "Psychology", year: 1946, badge: "classic", desc: "A psychiatrist's memoir of surviving the Holocaust and finding purpose." },
    { id: 65, title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey", isbn: "9781982137274", rating: 4.4, genre: "Self-Help", year: 1989, badge: "classic", desc: "Principles for personal and professional effectiveness." },
    { id: 66, title: "Mindset: The New Psychology of Success", author: "Carol S. Dweck", isbn: "9780345472328", rating: 4.4, genre: "Psychology", year: 2006, badge: "trending", desc: "How a growth mindset can transform learning, relationships, and success." },
    { id: 67, title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", isbn: "9780062457714", rating: 4.2, genre: "Self-Help", year: 2016, badge: "trending", desc: "A counterintuitive approach to living a good life by choosing what matters." },
    { id: 68, title: "Influence: The Psychology of Persuasion", author: "Robert B. Cialdini", isbn: "9780062937650", rating: 4.5, genre: "Psychology", year: 1984, badge: "classic", desc: "The six universal principles of influence and how they shape our decisions." },
    { id: 69, title: "Emotional Intelligence", author: "Daniel Goleman", isbn: "9780553383713", rating: 4.3, genre: "Psychology", year: 1995, badge: "classic", desc: "Why EQ matters more than IQ for success and fulfillment in life." },
    { id: 70, title: "The Power of Habit", author: "Charles Duhigg", isbn: "9780812981605", rating: 4.4, genre: "Self-Help", year: 2012, badge: "trending", desc: "Understanding the science of habit and how to transform them." },

    // ── BUSINESS & FINANCE ──
    { id: 71, title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", isbn: "9781612680194", rating: 4.3, genre: "Business", year: 1997, badge: "trending", desc: "What the rich teach their kids about money that the poor don't." },
    { id: 72, title: "Think and Grow Rich", author: "Napoleon Hill", isbn: "9781585424337", rating: 4.4, genre: "Business", year: 1937, badge: "classic", desc: "The legendary guide to success through personal belief and planning." },
    { id: 73, title: "Zero to One", author: "Peter Thiel", isbn: "9780804139298", rating: 4.3, genre: "Business", year: 2014, badge: "trending", desc: "Notes on startups, or how to build the future." },
    { id: 74, title: "The Lean Startup", author: "Eric Ries", isbn: "9780307887894", rating: 4.2, genre: "Business", year: 2011, badge: "trending", desc: "How today's entrepreneurs use innovation to create successful businesses." },
    { id: 75, title: "Good to Great", author: "Jim Collins", isbn: "9780066620992", rating: 4.3, genre: "Business", year: 2001, badge: "classic", desc: "Why some companies make the leap to greatness and others don't." },
    { id: 76, title: "Start with Why", author: "Simon Sinek", isbn: "9781591846444", rating: 4.3, genre: "Business", year: 2009, badge: "trending", desc: "How great leaders inspire everyone to take action." },
    { id: 77, title: "The Intelligent Investor", author: "Benjamin Graham", isbn: "9780060555665", rating: 4.5, genre: "Business", year: 1949, badge: "classic", desc: "The definitive book on value investing — Warren Buffett's favorite." },
    { id: 78, title: "Shoe Dog", author: "Phil Knight", isbn: "9781501135910", rating: 4.7, genre: "Business", year: 2016, badge: "trending", desc: "The memoir of Nike's founder — from selling shoes to building an empire." },
    { id: 79, title: "The 4-Hour Workweek", author: "Timothy Ferriss", isbn: "9780307465351", rating: 4.1, genre: "Business", year: 2007, badge: "trending", desc: "Escape the 9-5, live anywhere, and join the new rich." },
    { id: 80, title: "Principles", author: "Ray Dalio", isbn: "9781501124020", rating: 4.3, genre: "Business", year: 2017, badge: "trending", desc: "Life and work principles from the founder of the world's largest hedge fund." },

    // ── SCIENCE ──
    { id: 81, title: "Cosmos", author: "Carl Sagan", isbn: "9780345539434", rating: 4.7, genre: "Science", year: 1980, badge: "classic", desc: "A journey through the universe with one of science's greatest communicators." },
    { id: 82, title: "The Selfish Gene", author: "Richard Dawkins", isbn: "9780198788607", rating: 4.4, genre: "Science", year: 1976, badge: "classic", desc: "A revolutionary look at evolution from the gene's point of view." },
    { id: 83, title: "A Short History of Nearly Everything", author: "Bill Bryson", isbn: "9780767908184", rating: 4.6, genre: "Science", year: 2003, badge: "trending", desc: "A witty and fascinating journey through the history of science." },
    { id: 84, title: "The Origin of Species", author: "Charles Darwin", isbn: "9780451529060", rating: 4.3, genre: "Science", year: 1859, badge: "classic", desc: "The foundational text of evolutionary biology that changed our understanding of life." },
    { id: 85, title: "Astrophysics for People in a Hurry", author: "Neil deGrasse Tyson", isbn: "9780393609394", rating: 4.2, genre: "Science", year: 2017, badge: "trending", desc: "A concise tour of the cosmos for busy people." },
    { id: 86, title: "Silent Spring", author: "Rachel Carson", isbn: "9780618249060", rating: 4.3, genre: "Science", year: 1962, badge: "classic", desc: "The book that launched the modern environmental movement." },
    { id: 87, title: "The Gene: An Intimate History", author: "Siddhartha Mukherjee", isbn: "9781476733524", rating: 4.5, genre: "Science", year: 2016, badge: "trending", desc: "A sweeping history of the gene and the science of heredity." },
    { id: 88, title: "Surely You're Joking, Mr. Feynman!", author: "Richard P. Feynman", isbn: "9780393316049", rating: 4.6, genre: "Science", year: 1985, badge: "classic", desc: "The hilarious adventures of the Nobel Prize-winning physicist." },
    { id: 89, title: "The Emperor of All Maladies", author: "Siddhartha Mukherjee", isbn: "9781439170915", rating: 4.7, genre: "Science", year: 2010, badge: "trending", desc: "A biography of cancer — 4,000 years of fighting humanity's greatest nemesis." },
    { id: 90, title: "Pale Blue Dot", author: "Carl Sagan", isbn: "9780345376596", rating: 4.6, genre: "Science", year: 1994, badge: "classic", desc: "A vision of the human future in space, inspired by the famous Voyager photograph." },

    // ── PHILOSOPHY ──
    { id: 91, title: "Meditations", author: "Marcus Aurelius", isbn: "9780140449334", rating: 4.6, genre: "Philosophy", year: 180, badge: "classic", desc: "The private thoughts of the Roman Emperor — a timeless guide to Stoic philosophy." },
    { id: 92, title: "The Republic", author: "Plato", isbn: "9780140455113", rating: 4.3, genre: "Philosophy", year: -380, badge: "classic", desc: "Plato's exploration of justice, the ideal state, and the nature of reality." },
    { id: 93, title: "Thus Spoke Zarathustra", author: "Friedrich Nietzsche", isbn: "9780140441185", rating: 4.2, genre: "Philosophy", year: 1883, badge: "classic", desc: "Nietzsche's philosophical novel about the Übermensch and the death of God." },
    { id: 94, title: "The Art of War", author: "Sun Tzu", isbn: "9781590302255", rating: 4.3, genre: "Philosophy", year: -500, badge: "classic", desc: "Ancient Chinese military strategy that remains relevant in business and life." },
    { id: 95, title: "Sophie's World", author: "Jostein Gaarder", isbn: "9780374530716", rating: 4.2, genre: "Philosophy", year: 1991, badge: "trending", desc: "A young girl receives mysterious philosophy lessons from an unknown mentor." },

    // ── BIOGRAPHY & MEMOIR ──
    { id: 96, title: "Steve Jobs", author: "Walter Isaacson", isbn: "9781451648539", rating: 4.5, genre: "Biography", year: 2011, badge: "trending", desc: "The authorized biography of Apple's visionary co-founder." },
    { id: 97, title: "The Autobiography of Malcolm X", author: "Malcolm X & Alex Haley", isbn: "9780345350688", rating: 4.6, genre: "Biography", year: 1965, badge: "classic", desc: "The powerful autobiography of the influential civil rights leader." },
    { id: 98, title: "Long Walk to Freedom", author: "Nelson Mandela", isbn: "9780316548182", rating: 4.7, genre: "Biography", year: 1994, badge: "classic", desc: "Mandela's autobiography — from prisoner to president of South Africa." },
    { id: 99, title: "Einstein: His Life and Universe", author: "Walter Isaacson", isbn: "9780743264747", rating: 4.4, genre: "Biography", year: 2007, badge: "trending", desc: "The definitive biography of the most famous scientist of the 20th century." },
    { id: 100, title: "Born a Crime", author: "Trevor Noah", isbn: "9780399588181", rating: 4.8, genre: "Biography", year: 2016, badge: "trending", desc: "Trevor Noah's hilarious and moving memoir of growing up in South Africa." },

    // ── HORROR & GOTHIC ──
    { id: 101, title: "Dracula", author: "Bram Stoker", isbn: "9780141439846", rating: 4.3, genre: "Horror", year: 1897, badge: "classic", desc: "The original vampire novel — Count Dracula's reign of terror in Victorian England." },
    { id: 102, title: "Frankenstein", author: "Mary Shelley", isbn: "9780141439471", rating: 4.3, genre: "Horror", year: 1818, badge: "classic", desc: "A scientist creates life from death, unleashing a creature that seeks revenge." },
    { id: 103, title: "The Shining", author: "Stephen King", isbn: "9780307743657", rating: 4.5, genre: "Horror", year: 1977, badge: "classic", desc: "A family becomes isolated in a haunted hotel during winter." },
    { id: 104, title: "It", author: "Stephen King", isbn: "9781501142970", rating: 4.4, genre: "Horror", year: 1986, badge: "classic", desc: "Seven friends face an ancient evil that takes the form of a clown." },
    { id: 105, title: "Mexican Gothic", author: "Silvia Moreno-Garcia", isbn: "9780525620785", rating: 4.1, genre: "Horror", year: 2020, badge: "trending", desc: "A glamorous socialite investigates her cousin's mysterious illness in 1950s Mexico." },

    // ── ROMANCE ──
    { id: 106, title: "The Notebook", author: "Nicholas Sparks", isbn: "9781455582877", rating: 4.4, genre: "Romance", year: 1996, badge: "trending", desc: "A timeless love story about a couple separated by circumstance and reunited by fate." },
    { id: 107, title: "Outlander", author: "Diana Gabaldon", isbn: "9780440212560", rating: 4.5, genre: "Romance", year: 1991, badge: "trending", desc: "A WWII nurse is transported back to 18th-century Scotland, where she meets a warrior." },
    { id: 108, title: "Me Before You", author: "Jojo Moyes", isbn: "9780143124542", rating: 4.4, genre: "Romance", year: 2012, badge: "trending", desc: "A young woman's life changes when she becomes a caretaker for a paralyzed man." },
    { id: 109, title: "Normal People", author: "Sally Rooney", isbn: "9781984822178", rating: 4.2, genre: "Romance", year: 2018, badge: "trending", desc: "Two Irish teenagers navigate love, intimacy, and adulthood together." },
    { id: 110, title: "The Time Traveler's Wife", author: "Audrey Niffenegger", isbn: "9781476764832", rating: 4.3, genre: "Romance", year: 2003, badge: "trending", desc: "A love story complicated by involuntary time travel." },

    // ── FANTASY ──
    { id: 111, title: "A Game of Thrones", author: "George R.R. Martin", isbn: "9780553593716", rating: 4.6, genre: "Fantasy", year: 1996, badge: "trending", desc: "Noble families wage war for control of the Iron Throne in a medieval fantasy world." },
    { id: 112, title: "The Name of the Wind", author: "Patrick Rothfuss", isbn: "9780756404741", rating: 4.7, genre: "Fantasy", year: 2007, badge: "trending", desc: "A legendary hero tells his own story — from orphan to the most notorious wizard." },
    { id: 113, title: "The Chronicles of Narnia", author: "C.S. Lewis", isbn: "9780066238500", rating: 4.6, genre: "Fantasy", year: 1950, badge: "classic", desc: "Four siblings discover a magical land through a wardrobe." },
    { id: 114, title: "Mistborn: The Final Empire", author: "Brandon Sanderson", isbn: "9780765350381", rating: 4.7, genre: "Fantasy", year: 2006, badge: "trending", desc: "A thief leads a rebellion in a world where ash falls from the sky." },
    { id: 115, title: "The Way of Kings", author: "Brandon Sanderson", isbn: "9780765365279", rating: 4.8, genre: "Fantasy", year: 2010, badge: "trending", desc: "An epic fantasy beginning with war, magic, and the return of ancient powers." },
    { id: 116, title: "American Gods", author: "Neil Gaiman", isbn: "9780063081918", rating: 4.3, genre: "Fantasy", year: 2001, badge: "trending", desc: "Old gods of mythology clash with new gods of technology in modern America." },
    { id: 117, title: "Good Omens", author: "Terry Pratchett & Neil Gaiman", isbn: "9780060853983", rating: 4.5, genre: "Fantasy", year: 1990, badge: "classic", desc: "An angel and a demon team up to prevent the apocalypse." },
    { id: 118, title: "Circe", author: "Madeline Miller", isbn: "9780316556347", rating: 4.5, genre: "Fantasy", year: 2018, badge: "trending", desc: "The witch Circe tells her own story — from outcast goddess to powerful sorceress." },
    { id: 119, title: "The Priory of the Orange Tree", author: "Samantha Shannon", isbn: "9781635570298", rating: 4.3, genre: "Fantasy", year: 2019, badge: "trending", desc: "Queens, dragonriders, and mages unite against an ancient evil rising in the East." },
    { id: 120, title: "Piranesi", author: "Susanna Clarke", isbn: "9781635575996", rating: 4.2, genre: "Fantasy", year: 2020, badge: "trending", desc: "A man lives in a mysterious house of infinite halls filled with statues and tides." },

    // ── HISTORY ──
    { id: 121, title: "Sapiens (Illustrated)", author: "Yuval Noah Harari", isbn: "9780063051331", rating: 4.5, genre: "History", year: 2020, badge: "trending", desc: "The illustrated edition of the bestselling history of human civilization." },
    { id: 122, title: "The Silk Roads", author: "Peter Frankopan", isbn: "9781101912379", rating: 4.4, genre: "History", year: 2015, badge: "trending", desc: "A groundbreaking new history of the world through the lens of trade routes." },
    { id: 123, title: "Team of Rivals", author: "Doris Kearns Goodwin", isbn: "9780743270755", rating: 4.6, genre: "History", year: 2005, badge: "classic", desc: "How Lincoln's political genius shaped America during its darkest hour." },
    { id: 124, title: "Homo Deus", author: "Yuval Noah Harari", isbn: "9780062464347", rating: 4.3, genre: "History", year: 2017, badge: "trending", desc: "A look at the future of humanity — where are we headed next?" },
    { id: 125, title: "The Wright Brothers", author: "David McCullough", isbn: "9781476728759", rating: 4.5, genre: "History", year: 2015, badge: "trending", desc: "The inspiring story of the two brothers who taught the world to fly." },

    // ── ART & CREATIVITY ──
    { id: 126, title: "Steal Like an Artist", author: "Austin Kleon", isbn: "9780761169253", rating: 4.2, genre: "Art", year: 2012, badge: "trending", desc: "10 things nobody told you about being creative." },
    { id: 127, title: "The War of Art", author: "Steven Pressfield", isbn: "9781936891023", rating: 4.4, genre: "Art", year: 2002, badge: "trending", desc: "Break through the blocks and win your inner creative battles." },
    { id: 128, title: "Big Magic", author: "Elizabeth Gilbert", isbn: "9781594634727", rating: 4.2, genre: "Art", year: 2015, badge: "trending", desc: "Creative living beyond fear — from the author of Eat, Pray, Love." },
    { id: 129, title: "Show Your Work!", author: "Austin Kleon", isbn: "9780761178972", rating: 4.2, genre: "Art", year: 2014, badge: "trending", desc: "10 ways to share your creativity and get discovered." },
    { id: 130, title: "The Artist's Way", author: "Julia Cameron", isbn: "9781585421466", rating: 4.4, genre: "Art", year: 1992, badge: "classic", desc: "A spiritual path to higher creativity for artists of all kinds." },

    // ── MORE TRENDING FICTION ──
    { id: 131, title: "Where the Crawdads Sing", author: "Delia Owens", isbn: "9780735219106", rating: 4.5, genre: "Fiction", year: 2018, badge: "trending", desc: "A mystery set in the marshlands of North Carolina about an outcast girl." },
    { id: 132, title: "The Midnight Library", author: "Matt Haig", isbn: "9780525559474", rating: 4.3, genre: "Fiction", year: 2020, badge: "trending", desc: "A library between life and death lets you live all the lives you could have had." },
    { id: 133, title: "Klara and the Sun", author: "Kazuo Ishiguro", isbn: "9780593318171", rating: 4.1, genre: "Fiction", year: 2021, badge: "trending", desc: "An AI companion observes the human world with wonder and devotion." },
    { id: 134, title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", isbn: "9781501161933", rating: 4.6, genre: "Fiction", year: 2017, badge: "trending", desc: "A Hollywood icon reveals the truth about her glamorous and scandalous life." },
    { id: 135, title: "Lessons in Chemistry", author: "Bonnie Garmus", isbn: "9780385547345", rating: 4.4, genre: "Fiction", year: 2022, badge: "trending", desc: "A 1960s chemist turned TV cooking show host challenges a sexist society." },
    { id: 136, title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", isbn: "9780593321201", rating: 4.4, genre: "Fiction", year: 2022, badge: "trending", desc: "Two friends create iconic video games across three decades of a changing culture." },
    { id: 137, title: "The House in the Cerulean Sea", author: "TJ Klune", isbn: "9781250217318", rating: 4.6, genre: "Fiction", year: 2020, badge: "trending", desc: "A caseworker visits an orphanage for magical children and finds a home." },
    { id: 138, title: "Anxious People", author: "Fredrik Backman", isbn: "9781501160844", rating: 4.4, genre: "Fiction", year: 2020, badge: "trending", desc: "A bank robber takes hostages at an apartment showing — and changes everyone's life." },
    { id: 139, title: "Beautiful World, Where Are You", author: "Sally Rooney", isbn: "9780374602604", rating: 4.0, genre: "Fiction", year: 2021, badge: "trending", desc: "Four young people navigate love, friendship, and the state of the world." },
    { id: 140, title: "The Invisible Life of Addie LaRue", author: "V.E. Schwab", isbn: "9780765387561", rating: 4.4, genre: "Fiction", year: 2020, badge: "trending", desc: "A woman makes a deal to live forever — but is forgotten by everyone she meets." },

    // ── MORE NON-FICTION ──
    { id: 141, title: "Outliers", author: "Malcolm Gladwell", isbn: "9780316017930", rating: 4.3, genre: "Non-Fiction", year: 2008, badge: "trending", desc: "The story of success — what makes high achievers different." },
    { id: 142, title: "Freakonomics", author: "Steven D. Levitt & Stephen J. Dubner", isbn: "9780060731335", rating: 4.2, genre: "Non-Fiction", year: 2005, badge: "trending", desc: "A rogue economist explores the hidden side of everything." },
    { id: 143, title: "The Tipping Point", author: "Malcolm Gladwell", isbn: "9780316346627", rating: 4.2, genre: "Non-Fiction", year: 2000, badge: "trending", desc: "How little things can make a big difference in social epidemics." },
    { id: 144, title: "Blink", author: "Malcolm Gladwell", isbn: "9780316010665", rating: 4.1, genre: "Non-Fiction", year: 2005, badge: "trending", desc: "The power of thinking without thinking — snap judgments and gut feelings." },
    { id: 145, title: "The Body", author: "Bill Bryson", isbn: "9780385539302", rating: 4.5, genre: "Non-Fiction", year: 2019, badge: "trending", desc: "A guide for occupants — a witty tour of the human body." },

    // ── MORE SELF-HELP ──
    { id: 146, title: "Can't Hurt Me", author: "David Goggins", isbn: "9781544512280", rating: 4.7, genre: "Self-Help", year: 2018, badge: "trending", desc: "Master your mind and defy the odds — one of the toughest men alive." },
    { id: 147, title: "12 Rules for Life", author: "Jordan B. Peterson", isbn: "9780345816023", rating: 4.3, genre: "Self-Help", year: 2018, badge: "trending", desc: "An antidote to chaos — practical life advice rooted in psychology." },
    { id: 148, title: "Deep Work", author: "Cal Newport", isbn: "9781455586691", rating: 4.5, genre: "Self-Help", year: 2016, badge: "trending", desc: "Rules for focused success in a distracted world." },
    { id: 149, title: "The 48 Laws of Power", author: "Robert Greene", isbn: "9780140280197", rating: 4.4, genre: "Self-Help", year: 1998, badge: "classic", desc: "Distilled wisdom on power and strategy from 3,000 years of history." },
    { id: 150, title: "Ikigai", author: "Héctor García & Francesc Miralles", isbn: "9780143130727", rating: 4.2, genre: "Self-Help", year: 2017, badge: "trending", desc: "The Japanese secret to a long and happy life." },

    // ── EXTRA TO REACH 155+ ──
    { id: 151, title: "The Alchemist (Illustrated)", author: "Paulo Coelho", isbn: "9780062390622", rating: 4.4, genre: "Fiction", year: 2015, badge: "trending", desc: "The beautifully illustrated edition of the beloved fable about following your dreams." },
    { id: 152, title: "21 Lessons for the 21st Century", author: "Yuval Noah Harari", isbn: "9780525512172", rating: 4.3, genre: "Non-Fiction", year: 2018, badge: "trending", desc: "Urgent meditations on the biggest questions facing humanity today." },
    { id: 153, title: "Range", author: "David Epstein", isbn: "9780735214484", rating: 4.3, genre: "Non-Fiction", year: 2019, badge: "trending", desc: "Why generalists triumph in a specialized world." },
    { id: 154, title: "Talking to Strangers", author: "Malcolm Gladwell", isbn: "9780316478526", rating: 4.1, genre: "Non-Fiction", year: 2019, badge: "trending", desc: "What we should know about the people we don't know." },
    { id: 155, title: "The Midnight Library (Illustrated)", author: "Matt Haig", isbn: "9780525559498", rating: 4.4, genre: "Fiction", year: 2022, badge: "new", desc: "A stunning illustrated edition of the bestselling novel about second chances." },
];

// ── GENRE DATA ──
const CATEGORIES = [
    { name: 'All', emoji: '📚' },
    { name: 'Fiction', emoji: '📖' },
    { name: 'Mystery', emoji: '🔍' },
    { name: 'Sci-Fi', emoji: '🚀' },
    { name: 'Fantasy', emoji: '🐉' },
    { name: 'Non-Fiction', emoji: '📰' },
    { name: 'Self-Help', emoji: '🧠' },
    { name: 'Psychology', emoji: '🎭' },
    { name: 'Business', emoji: '💼' },
    { name: 'Science', emoji: '🔬' },
    { name: 'Biography', emoji: '👤' },
    { name: 'Philosophy', emoji: '💭' },
    { name: 'History', emoji: '🏛️' },
    { name: 'Horror', emoji: '👻' },
    { name: 'Romance', emoji: '💕' },
    { name: 'Art', emoji: '🎨' },
];

// ── STATE ──
let currentCategory = 'All';
let searchQuery = '';
let visibleCount = 24; // Show 24 books initially, load more on demand
const BOOKS_PER_LOAD = 24;

// ── CART STATE ──
let cart = JSON.parse(localStorage.getItem('folio-cart')) || [];
let cartOpen = false;

// Generate a consistent price for each book based on its id
function getBookPrice(book) {
    // Prices range from $8.99 to $29.99 based on rating and year
    const base = 8.99;
    const ratingBonus = (book.rating - 4.0) * 10;
    const seed = (book.id * 7 + 3) % 20;
    return Math.round((base + ratingBonus + seed) * 100) / 100;
}


/* ═══════════════════════════════════════
   COVER IMAGE HELPER
   ═══════════════════════════════════════ */
function getCoverURL(isbn, size = 'M') {
    return `https://covers.openlibrary.org/b/isbn/${isbn}-${size}.jpg`;
}


/* ═══════════════════════════════════════
   INITIALIZATION
   ═══════════════════════════════════════ */
function init() {
    loadTheme();
    renderFeatured();
    renderTopList();
    renderCategories();
    renderBooks();
    setupScrollEffects();
    setupIntersectionObserver();
    setupKeyboardNav();
    updateCartBadge();
    renderCartItems();
}


/* ═══════════════════════════════════════
   THEME TOGGLE
   ═══════════════════════════════════════ */
function loadTheme() {
    const saved = localStorage.getItem('folio-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('folio-theme', next);
    showToast(`Switched to ${next} mode`);
}


/* ═══════════════════════════════════════
   FEATURED SECTION
   ═══════════════════════════════════════ */
function renderFeatured() {
    const featured = BOOKS.find(b => b.id === 49); // Project Hail Mary
    const el = document.getElementById('featuredMain');
    el.innerHTML = `
        <div class="featured-cover">
            <img src="${getCoverURL(featured.isbn, 'L')}" alt="${featured.title}" loading="lazy"
                 onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22240%22><rect fill=%22%23C8A96A%22 width=%22160%22 height=%22240%22/><text x=%2280%22 y=%22120%22 fill=%22%231A1209%22 text-anchor=%22middle%22 font-size=%2248%22>📚</text></svg>'" />
        </div>
        <div class="featured-info">
            <div class="featured-tag">🔥 Trending Now</div>
            <h2>${featured.title}</h2>
            <div class="author">by ${featured.author}</div>
            <p class="desc">${featured.desc}</p>
            <div class="featured-meta">
                <div class="featured-rating">★ ${featured.rating}</div>
                <span class="featured-genre-tag">${featured.genre}</span>
                <span class="featured-genre-tag">${featured.year}</span>
            </div>
        </div>
    `;
    el.onclick = () => openModal(featured.id);
    el.style.cursor = 'pointer';
}


/* ═══════════════════════════════════════
   TOP 10 LIST
   ═══════════════════════════════════════ */
function renderTopList() {
    const top10 = [...BOOKS].sort((a, b) => b.rating - a.rating).slice(0, 10);
    const container = document.getElementById('topListItems');
    container.innerHTML = top10.map((b, i) => `
        <div class="top-item" onclick="openModal(${b.id})">
            <div class="top-rank">${i + 1}</div>
            <img class="top-cover" src="${getCoverURL(b.isbn)}" alt="${b.title}" loading="lazy"
                 onerror="this.style.background='var(--accent-gold)';this.style.display='flex'" />
            <div class="top-info">
                <div class="top-title">${b.title}</div>
                <div class="top-author">${b.author}</div>
            </div>
            <div class="top-item-rating">★ ${b.rating}</div>
        </div>
    `).join('');
}


/* ═══════════════════════════════════════
   CATEGORY CHIPS
   ═══════════════════════════════════════ */
function renderCategories() {
    const container = document.getElementById('categoryChips');
    container.innerHTML = CATEGORIES.map(c => {
        const count = c.name === 'All' ? BOOKS.length : BOOKS.filter(b => b.genre === c.name).length;
        return `
            <button class="category-chip ${c.name === currentCategory ? 'active' : ''}" onclick="filterCategory('${c.name}')">
                ${c.emoji} ${c.name} <span class="chip-count">${count}</span>
            </button>`;
    }).join('');
}

function filterCategory(cat) {
    currentCategory = cat;
    visibleCount = BOOKS_PER_LOAD;
    renderCategories();
    renderBooks();
    updateBookCount();
}


/* ═══════════════════════════════════════
   SEARCH
   ═══════════════════════════════════════ */
function handleSearch() {
    searchQuery = document.getElementById('searchInput').value.toLowerCase();
    visibleCount = BOOKS_PER_LOAD;
    renderBooks();
    updateBookCount();
}


/* ═══════════════════════════════════════
   BOOK RENDERING
   ═══════════════════════════════════════ */
function getFilteredBooks() {
    let books = BOOKS;
    if (currentCategory !== 'All') {
        books = books.filter(b => b.genre === currentCategory);
    }
    if (searchQuery) {
        books = books.filter(b =>
            b.title.toLowerCase().includes(searchQuery) ||
            b.author.toLowerCase().includes(searchQuery) ||
            b.genre.toLowerCase().includes(searchQuery)
        );
    }
    return books;
}

function updateBookCount() {
    const filtered = getFilteredBooks();
    document.getElementById('bookCountBadge').textContent = `${filtered.length} books`;
}

function badgeHTML(badge) {
    if (!badge) return '';
    const labels = { trending: '🔥 Trending', classic: '⭐ Classic', new: '✨ New' };
    const cls = { trending: 'badge-trending', classic: 'badge-classic', new: 'badge-new' };
    return `<span class="badge ${cls[badge]}">${labels[badge]}</span>`;
}

function renderBooks() {
    const grid = document.getElementById('booksGrid');
    const allFiltered = getFilteredBooks();
    const books = allFiltered.slice(0, visibleCount);

    if (!books.length) {
        grid.innerHTML = `<div class="no-results"><span class="icon">📭</span>No books found. Try a different search or category.</div>`;
        document.getElementById('loadMoreContainer').style.display = 'none';
        return;
    }

    grid.innerHTML = books.map((b, i) => {
        const inCart = cart.some(c => c.id === b.id);
        const price = getBookPrice(b);
        return `
        <div class="book-card reveal" style="transition-delay:${(i % 12) * 0.04}s" onclick="openModal(${b.id})">
            ${badgeHTML(b.badge)}
            <div class="cover-wrapper">
                <img src="${getCoverURL(b.isbn, 'M')}" alt="${b.title}" loading="lazy"
                     onerror="this.parentElement.style.background='var(--accent-gold)';this.style.display='none'" />
                <div class="cover-overlay">
                    <button class="view-btn" onclick="event.stopPropagation();openModal(${b.id})">View Details</button>
                </div>
            </div>
            <div class="card-info">
                <h3>${b.title}</h3>
                <div class="card-author">${b.author}</div>
                <div class="card-price">$${price.toFixed(2)}</div>
                <div class="card-footer">
                    <div class="card-rating">★ ${b.rating}</div>
                    <button class="card-cart-btn ${inCart ? 'in-cart' : ''}" onclick="event.stopPropagation();addToCart(${b.id})" title="${inCart ? 'In Cart' : 'Add to Cart'}">
                        ${inCart ? '✓' : '+'}
                    </button>
                </div>
            </div>
        </div>`;
    }).join('');

    // Show/hide load more button
    const loadMore = document.getElementById('loadMoreContainer');
    loadMore.style.display = visibleCount < allFiltered.length ? 'block' : 'none';
    document.getElementById('loadMoreCount').textContent =
        `Showing ${books.length} of ${allFiltered.length}`;

    // Trigger reveal for newly added cards
    requestAnimationFrame(() => {
        document.querySelectorAll('.book-card.reveal:not(.visible)').forEach(card => {
            observerInstance.observe(card);
        });
    });
}

function loadMore() {
    visibleCount += BOOKS_PER_LOAD;
    renderBooks();
}


/* ═══════════════════════════════════════
   BOOK DETAIL MODAL
   ═══════════════════════════════════════ */
function openModal(id) {
    const book = BOOKS.find(b => b.id === id);
    if (!book) return;

    document.getElementById('modalCover').innerHTML =
        `<img src="${getCoverURL(book.isbn, 'L')}" alt="${book.title}"
              onerror="this.parentElement.style.background='var(--accent-gold)';this.style.display='none'" />`;

    const price = getBookPrice(book);
    const inCart = cart.some(c => c.id === book.id);
    document.getElementById('modalBody').innerHTML = `
        <h3>${book.title}</h3>
        <div class="modal-author">by ${book.author}</div>
        <div class="modal-genres">
            <span class="modal-genre-tag">${book.genre}</span>
            ${book.badge ? `<span class="modal-genre-tag">${book.badge}</span>` : ''}
        </div>
        <p class="modal-desc">${book.desc}</p>
        <div class="modal-rating-row">
            <div class="modal-stars">★ ${book.rating} / 5.0</div>
            <span class="modal-year">📅 ${book.year > 0 ? book.year : Math.abs(book.year) + ' BC'}</span>
        </div>
        <div class="modal-price">$${price.toFixed(2)}</div>
        <button class="modal-cart-btn ${inCart ? 'in-cart' : ''}" onclick="addToCart(${book.id})">
            ${inCart ? '✓ In Cart' : '🛒 Add to Cart'}
        </button>
    `;

    document.getElementById('modalOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal(e) {
    if (e && e.target !== document.getElementById('modalOverlay') && !e.target.classList.contains('btn-modal-close')) return;
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
}


/* ═══════════════════════════════════════
   TOAST
   ═══════════════════════════════════════ */
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2500);
}


/* ═══════════════════════════════════════
   SCROLL EFFECTS
   ═══════════════════════════════════════ */
function setupScrollEffects() {
    const nav = document.querySelector('nav');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 20);
        scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


/* ═══════════════════════════════════════
   INTERSECTION OBSERVER
   ═══════════════════════════════════════ */
let observerInstance;

function setupIntersectionObserver() {
    observerInstance = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observerInstance.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observerInstance.observe(el));
}


/* ═══════════════════════════════════════
   KEYBOARD NAVIGATION
   ═══════════════════════════════════════ */
function setupKeyboardNav() {
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if (document.getElementById('modalOverlay').classList.contains('open')) {
                closeModal();
            }
        }
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('searchInput').focus();
        }
    });
}


/* ═══════════════════════════════════════
   CART SYSTEM
   ═══════════════════════════════════════ */
function saveCart() {
    localStorage.setItem('folio-cart', JSON.stringify(cart));
    updateCartBadge();
    renderCartItems();
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
}

function addToCart(id) {
    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.qty += 1;
        showToast(`Added another copy! (${existing.qty} total)`);
    } else {
        const book = BOOKS.find(b => b.id === id);
        if (!book) return;
        cart.push({ id: book.id, qty: 1 });
        showToast(`"${book.title}" added to cart`);
    }
    saveCart();
    renderBooks(); // re-render to update button states
    // Re-render modal if open
    if (document.getElementById('modalOverlay').classList.contains('open')) {
        openModal(id);
    }
}

function removeFromCart(id) {
    const book = BOOKS.find(b => b.id === id);
    cart = cart.filter(c => c.id !== id);
    saveCart();
    renderBooks();
    if (book) showToast(`"${book.title}" removed from cart`);
    // Re-render modal if open
    if (document.getElementById('modalOverlay').classList.contains('open')) {
        openModal(id);
    }
}

function updateCartQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(id);
        return;
    }
    saveCart();
}

function getCartTotal() {
    return cart.reduce((sum, item) => {
        const book = BOOKS.find(b => b.id === item.id);
        return sum + (book ? getBookPrice(book) * item.qty : 0);
    }, 0);
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    const empty = document.getElementById('cartEmpty');

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty" id="cartEmpty">
                <span class="cart-empty-icon">📚</span>
                <p>Your cart is empty</p>
                <span class="cart-empty-sub">Browse books and add them to your cart!</span>
            </div>`;
        footer.style.display = 'none';
        return;
    }

    footer.style.display = 'block';
    container.innerHTML = cart.map(item => {
        const book = BOOKS.find(b => b.id === item.id);
        if (!book) return '';
        const price = getBookPrice(book);
        return `
            <div class="cart-item">
                <img class="cart-item-cover" src="${getCoverURL(book.isbn)}" alt="${book.title}"
                     onerror="this.style.background='var(--accent-gold)';this.style.display='block'" />
                <div class="cart-item-info">
                    <div class="cart-item-title">${book.title}</div>
                    <div class="cart-item-author">${book.author}</div>
                    <div class="cart-item-price">$${price.toFixed(2)}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-qty-controls">
                        <button class="cart-qty-btn" onclick="updateCartQty(${book.id}, -1)">−</button>
                        <span class="cart-qty-num">${item.qty}</span>
                        <button class="cart-qty-btn" onclick="updateCartQty(${book.id}, 1)">+</button>
                    </div>
                    <button class="cart-remove-btn" onclick="removeFromCart(${book.id})" title="Remove">🗑️</button>
                </div>
            </div>`;
    }).join('');

    const total = getCartTotal();
    document.getElementById('cartSubtotal').textContent = `$${total.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function toggleCart() {
    cartOpen = !cartOpen;
    document.getElementById('cartSidebar').classList.toggle('open', cartOpen);
    document.getElementById('cartOverlay').classList.toggle('open', cartOpen);
    document.body.style.overflow = cartOpen ? 'hidden' : '';
}

function clearCart() {
    cart = [];
    saveCart();
    renderBooks();
    showToast('Cart cleared');
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    const total = getCartTotal();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    showToast(`🎉 Order placed! ${count} book${count > 1 ? 's' : ''} — $${total.toFixed(2)}`);
    cart = [];
    saveCart();
    renderBooks();
    toggleCart();
}


/* ═══════════════════════════════════════
   START
   ═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', init);
