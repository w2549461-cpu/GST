/* ==========================================================
   OAU CBT: settings and question bank
   Edit this file only. No need to touch index.html.
   ========================================================== */

window.GST_CONFIG = {
  questionsPerTest: 10,     // question count selected by default
  secondsPerQuestion: 60,   // exam time per question, so 10 questions = 10 minutes
  shuffleQuestions: true,
  shuffleOptions: true,
  passMark: 50,             // percent shown as "Passing" on results
  whatsappUrl: "https://whatsapp.com/channel/0029VbCdz9H6rsQoEQkTTV2J/2246",  // official channel link. Students are invited after finishing a test, and see a Join button on the home screen. Leave empty to turn it off.
  premiumPrice: "₦2,000",   // shown on the Premium card and in the WhatsApp message
  premiumWhatsApp: "2349058237495",       // your WhatsApp number for premium requests: digits only, with country code, e.g. 2348012345678
  freeDailyQuestions: 30,   // free users can practise this many questions a day (10, 20 or 30 at a time). Premium has no limit. Use 0 to remove the limit.
  freeExplanations: false,  // false = detailed explanations are for Premium only. true = free users see them too.
  shareUrl: "",             // your live website link, used in "Share score" messages. Leave empty to use the link the student is on.
  premiumGroupUrl: "",      // paste your premium WhatsApp group invite link here. Students see a Join button after unlocking.
  signupForm: {             // every new sign-in is saved to this Google Form (open the form, then Responses)
    url: "https://docs.google.com/forms/d/e/1FAIpQLScd9SyaZ0-m3hLDU13t0e8jU4AJavuWGxquXB-8K0r4wDaJTg/formResponse",
    fields: {
      name: "entry.1810759058",
      phone: "entry.1906784292",
      faculty: "entry.2035282451",
      department: "entry.818927656"
    }
  }
};

/* ----------------------------------------------------------
   HOW TO ADD QUESTIONS

   Each course has a code, a title and a list of questions.
   Each question has:
     q        the question text
     options  2 to 5 answers, as text
     answer   position of the correct option, starting at 0
              (0 = first option, 1 = second, and so on)
     explain  optional, shown in the review after the test
     topic    optional group name such as "Grammar". When questions have topics,
              a "Practice by topic" section (untimed, instant feedback) appears on its own.

   Example (delete the slashes to use it):

   {
     code: "GST 113",
     title: "Your course title",
     questions: [
       {
         q: "Your question goes here?",
         options: ["First option", "Second option", "Third option", "Fourth option"],
         answer: 2,
         explain: "Why the third option is correct."
       }
     ]
   }
   ---------------------------------------------------------- */

window.GST_COURSES = [
  {
    code: "GST 111",
    title: "Communication in English",
    questions: [
      {
        q: "Which of the following is false about the importance of listening?",
        topic: "Listening Skills",
        options: ["It is for obtaining information", "It is the best method for understanding", "It enhances direction and proper reaction", "It reflects disrespect for the speaker"],
        answer: 3,
        explain: "Listening shows respect for the speaker. It helps us get information, understand and react properly, so saying that it reflects disrespect is the false statement."
      },
      {
        q: "Listening cannot be hindered by the speaker's:",
        topic: "Listening Skills",
        options: ["low voice volume", "complex words and unnecessary details", "excessive digressions", "aptness and precision"],
        answer: 3,
        explain: "Low volume, complex words, unnecessary details and digressions all make listening harder. Aptness and precision make a speaker easy to follow, so they do not hinder listening."
      },
      {
        q: "Low voice volume is one of the factors that aid effective listening.",
        topic: "Listening Skills",
        options: ["True", "False"],
        answer: 1,
        explain: "False. A low voice makes it harder to hear and follow the message, so it is a barrier to effective listening."
      },
      {
        q: "Maintaining eye contact with the speaker is one condition for effective listening.",
        topic: "Listening Skills",
        options: ["True", "False"],
        answer: 0,
        explain: "True. Eye contact shows the speaker you are paying attention and helps you read the message better."
      },
      {
        q: "A process in which one makes a conscious effort to hear not only the words of another person but also the total message being sent is known as:",
        topic: "Listening Skills",
        options: ["Active listening", "Passive listening", "Hearing", "Selective listening"],
        answer: 0,
        explain: "Active listening means making a conscious effort to hear the words and understand the whole message the speaker is sending."
      },
      {
        q: "The ability to hear is natural, while the ability to listen is a ____ that must be developed and practised.",
        topic: "Listening Skills",
        options: ["skill", "gift", "talent", "reflex"],
        answer: 0,
        explain: "Hearing happens naturally, but listening is a skill. It has to be learned and practised."
      },
      {
        q: "Use of English is introduced to tertiary institutions in order to enhance the communicative competence of the students.",
        topic: "Basic Skills of Communication",
        options: ["True", "False"],
        answer: 0,
        explain: "True. The course exists to improve students' ability to communicate well in English."
      },
      {
        q: "A sound is enclosed within two slanting lines to indicate that it is a:",
        topic: "Pronunciation",
        options: ["phoneme", "syllable", "morpheme", "letter"],
        answer: 0,
        explain: "Slanting lines, as in /p/, show that we are writing a phoneme, which is a sound unit of the language and not a letter."
      },
      {
        q: "The symbol for a sound is always the same as the letter for it.",
        topic: "Pronunciation",
        options: ["True", "False"],
        answer: 1,
        explain: "False. English spelling and sounds do not match one to one. For example, the letter c can be /k/ or /s/, and ph spells /f/."
      },
      {
        q: "There are ____ consonants in English.",
        topic: "Pronunciation",
        options: ["20", "22", "24", "26"],
        answer: 2,
        explain: "English has 24 consonant sounds, even though the alphabet has only 21 consonant letters."
      },
      {
        q: "____ is a vowel made up of two elements pronounced one after the other.",
        topic: "Pronunciation",
        options: ["A diphthong", "A monophthong", "A consonant", "A syllable"],
        answer: 0,
        explain: "A diphthong glides from one vowel quality to another within one syllable, as in /aɪ/ in tight."
      },
      {
        q: "One of these is not a sub-categorisation of English consonants:",
        topic: "Pronunciation",
        options: ["fricatives", "approximants", "laterals", "affrication"],
        answer: 3,
        explain: "The consonant groups are plosives, fricatives, affricates, nasals, laterals and approximants. Affrication is not one of the groups."
      },
      {
        q: "There are ____ clear diphthongs in English.",
        topic: "Pronunciation",
        options: ["6", "8", "10", "12"],
        answer: 1,
        explain: "English has eight diphthongs: /eɪ, aɪ, ɔɪ, əʊ, aʊ, ɪə, eə, ʊə/."
      },
      {
        q: "____ is a sound in whose production there is significant obstruction to the air from the lungs.",
        topic: "Pronunciation",
        options: ["diphthong", "consonant", "monophthong", "vowel"],
        answer: 1,
        explain: "Consonants are made with a narrowing or closure that blocks or restricts the airflow. Vowels have no such obstruction."
      },
      {
        q: "One of the following is not a plosive:",
        topic: "Pronunciation",
        options: ["/f/", "/t/", "/k/", "/p/"],
        answer: 0,
        explain: "/p/, /t/ and /k/ are plosives. /f/ is a fricative, made by forcing air through a narrow gap."
      },
      {
        q: "____ refers to the greater force or effort used to pronounce a syllable in a word.",
        topic: "Pronunciation",
        options: ["Stress", "Intonation", "Rhythm", "Tone"],
        answer: 0,
        explain: "Stress is the extra force given to a syllable. In 'beGIN' the second syllable carries the stress."
      },
      {
        q: "The initial consonant sound in the word 'phone' is:",
        topic: "Pronunciation",
        options: ["/p/", "/f/", "/h/", "/v/"],
        answer: 1,
        explain: "The letters ph spell the sound /f/, so phone begins with /f/."
      },
      {
        q: "The initial consonant sound in the word 'thought' is:",
        topic: "Pronunciation",
        options: ["/t/", "/θ/", "/ð/", "/s/"],
        answer: 1,
        explain: "The th in thought is voiceless, so the sound is /θ/."
      },
      {
        q: "The initial consonant sound in the word 'then' is:",
        topic: "Pronunciation",
        options: ["/θ/", "/ð/", "/d/", "/t/"],
        answer: 1,
        explain: "The th in then is voiced, so the sound is /ð/. Compare it with the voiceless /θ/ in thought."
      },
      {
        q: "The initial consonant sound in the word 'join' is:",
        topic: "Pronunciation",
        options: ["/j/", "/g/", "/dʒ/", "/tʃ/"],
        answer: 2,
        explain: "The letter j in join is the affricate /dʒ/, as in judge."
      },
      {
        q: "The vowel sound in the word 'late' is:",
        topic: "Pronunciation",
        options: ["/e/", "/eɪ/", "/æ/", "/aɪ/"],
        answer: 1,
        explain: "Late has the diphthong /eɪ/, written /leɪt/."
      },
      {
        q: "The vowel sound in the word 'boys' is:",
        topic: "Pronunciation",
        options: ["/ɔɪ/", "/aɪ/", "/ɔː/", "/ʊə/"],
        answer: 0,
        explain: "The letters oy spell the diphthong /ɔɪ/, written /bɔɪz/."
      },
      {
        q: "The vowel sound in the word 'tight' is:",
        topic: "Pronunciation",
        options: ["/ɪ/", "/iː/", "/aɪ/", "/eɪ/"],
        answer: 2,
        explain: "The letters igh spell the diphthong /aɪ/, written /taɪt/."
      },
      {
        q: "The vowel sound in the word 'lean' is:",
        topic: "Pronunciation",
        options: ["/ɪ/", "/iː/", "/e/", "/æ/"],
        answer: 1,
        explain: "The letters ea in lean spell the long vowel /iː/, written /liːn/."
      },
      {
        q: "Inflectional morphemes are grammatical in nature.",
        topic: "Morphology",
        options: ["True", "False"],
        answer: 0,
        explain: "True. They mark grammatical information such as plural, tense and comparison, and they do not create new words."
      },
      {
        q: "The two basic types of morphemes are:",
        topic: "Morphology",
        options: ["free and bound", "root and stem", "prefix and suffix", "lexical and syntactic"],
        answer: 0,
        explain: "A free morpheme can stand alone as a word (book). A bound morpheme must attach to another morpheme (-s, un-)."
      },
      {
        q: "Morphemes that do not change the word class of a word from its basic word class are known as ____ morphemes.",
        topic: "Morphology",
        options: ["inflectional", "derivational", "free", "lexical"],
        answer: 0,
        explain: "Inflectional morphemes such as -s and -ed leave the word class unchanged. Derivational ones, like -ness, often change it."
      },
      {
        q: "The word formation process in which one or more syllables are subtracted from a word is known as:",
        topic: "Morphology",
        options: ["clipping", "blending", "compounding", "conversion"],
        answer: 0,
        explain: "Clipping shortens a word. Examination becomes exam and laboratory becomes lab."
      },
      {
        q: "Inflectional morphemes are used to mark all but one of the following:",
        topic: "Morphology",
        options: ["pronunciation", "plurality", "superlativeness", "tenses"],
        answer: 0,
        explain: "Inflection marks plural (-s), superlative (-est) and tense (-ed). It does not mark pronunciation."
      },
      {
        q: "Multi-word units that function as a single verb are referred to as:",
        topic: "Word Classes",
        options: ["count verbs", "count nouns", "phrasal verbs", "multi verbs"],
        answer: 2,
        explain: "A phrasal verb combines a verb with a particle, such as give up or look after, and works as one verb."
      },
      {
        q: "One of the following is not a function word:",
        topic: "Word Classes",
        options: ["determiners", "adverbials", "auxiliary verbs", "pronouns"],
        answer: 1,
        explain: "Determiners, auxiliary verbs and pronouns are function words. Adverbials are a clause element and not a function word class."
      },
      {
        q: "____ are referred to as linking words that connect other structures with noun phrases.",
        topic: "Word Classes",
        options: ["Prepositions", "Conjunctions", "Auxiliaries", "Determiners"],
        answer: 0,
        explain: "Prepositions link a noun phrase to the rest of the sentence, as in 'in the room'."
      },
      {
        q: "Auxiliary verbs are divided into ____ and ____ auxiliaries.",
        topic: "Word Classes",
        options: ["primary and modal", "regular and irregular", "finite and non-finite", "transitive and intransitive"],
        answer: 0,
        explain: "The primary auxiliaries are be, have and do. The modal auxiliaries include can, may, will and should."
      },
      {
        q: "'Everyone', 'someone' and 'anybody' are examples of ____ pronouns.",
        topic: "Word Classes",
        options: ["indefinite", "personal", "demonstrative", "reflexive"],
        answer: 0,
        explain: "Indefinite pronouns refer to people or things without saying exactly who or what."
      },
      {
        q: "The term 'abstract noun' is used to refer to a group of individuals, animals or items.",
        topic: "Word Classes",
        options: ["True", "False"],
        answer: 1,
        explain: "False. A noun for a group is a collective noun, such as team or flock. Abstract nouns name ideas or qualities, such as honesty."
      },
      {
        q: "The head in a nominal group is an:",
        topic: "Phrases and Groups",
        options: ["optional element", "obligatory element", "both optional and obligatory element", "unusual element"],
        answer: 1,
        explain: "Every nominal group must have a head. Modifiers and qualifiers can be left out, but the head cannot."
      },
      {
        q: "The following are examples of lexical words:",
        topic: "Phrases and Groups",
        options: ["adverbs, prepositions and auxiliary verbs", "articles, prepositions and conjunctions", "nouns, verbs and adjectives", "adjectives, prepositions and articles"],
        answer: 2,
        explain: "Lexical words carry meaning of their own, and nouns, verbs and adjectives are the main examples."
      },
      {
        q: "What nominal structure types are found in 'the man in the room' and 'students who are brilliant'?",
        topic: "Phrases and Groups",
        options: ["mh and mhq", "hq and mh", "mhq and h", "mhq and hq"],
        answer: 3,
        explain: "In 'the man in the room', the is the modifier, man the head and 'in the room' the qualifier (mhq). In 'students who are brilliant', students is the head and 'who are brilliant' the qualifier (hq)."
      },
      {
        q: "'They made my father their president.' What is the syntactic function of 'their president'?",
        topic: "Phrases and Groups",
        options: ["subject complement", "indirect object", "object complement", "direct object"],
        answer: 2,
        explain: "'My father' is the object, and 'their president' says what he was made, so it complements the object."
      },
      {
        q: "'MTN Project Fame begins next week.' The noun phrase 'next week' functions as:",
        topic: "Phrases and Groups",
        options: ["adverbial", "preposition", "indirect object", "object complement"],
        answer: 0,
        explain: "'Next week' tells us when the event begins, so it works as an adverbial."
      },
      {
        q: "What is the major distinction between an auxiliary verb and a lexical verb?",
        topic: "Phrases and Groups",
        options: ["An auxiliary verb has inherent meaning while a lexical verb has none", "A lexical verb has inherent meaning while an auxiliary verb has none", "Both have the same inherent meaning", "Neither of them has an inherent meaning"],
        answer: 1,
        explain: "Lexical verbs such as run and write carry the main meaning. Auxiliaries such as is, has and will mainly add grammatical information."
      },
      {
        q: "In 'Mr John gave his son some money' and 'My father bought John a car', the verbs 'gave' and 'bought' are examples of:",
        topic: "Phrases and Groups",
        options: ["di-transitive verbs", "mono-transitive verbs", "intransitive verbs", "auxiliary verbs"],
        answer: 0,
        explain: "Each verb takes two objects, such as his son and some money, so they are di-transitive verbs."
      },
      {
        q: "'Very beautiful', 'extremely important' and 'too boring' are instances of ____ phrase.",
        topic: "Phrases and Groups",
        options: ["adverbial", "noun", "prepositional", "adjectival"],
        answer: 3,
        explain: "Each phrase is built around an adjective (beautiful, important, boring), so they are adjectival phrases."
      },
      {
        q: "What makes a clause different from a phrase?",
        topic: "Clauses",
        options: ["noun", "non-finite verb", "subject and object", "finite verb"],
        answer: 3,
        explain: "A clause is built around a finite verb. A phrase has no finite verb."
      },
      {
        q: "The verbs 'goes', 'comes', 'jumps', 'killed' and 'slapped' are examples of ____ forms of verb.",
        topic: "Clauses",
        options: ["finite", "non-finite", "auxiliary", "modal"],
        answer: 0,
        explain: "They show tense and agree with their subject, which is what makes a verb finite."
      },
      {
        q: "'I know the boy who slapped her.' What is the grammatical name of the expression 'who slapped her'?",
        topic: "Clauses",
        options: ["nominal clause", "relative clause", "infinitival clause", "adverbial clause"],
        answer: 1,
        explain: "It begins with the relative pronoun who and describes the noun boy, so it is a relative clause."
      },
      {
        q: "'While other students were reading, Clement was playing football.' The expression 'While other students were reading' is an instance of:",
        topic: "Clauses",
        options: ["adverbial clause", "prepositional phrase", "adjectival phrase", "adjectival clause"],
        answer: 0,
        explain: "It tells us when Clement was playing and has its own finite verb, so it is an adverbial clause of time."
      },
      {
        q: "Which of the following is true about a complex sentence?",
        topic: "Sentences",
        options: ["It consists of one main clause and one or more subordinate clauses", "It consists of three independent clauses and one subordinate clause", "It consists of three subordinate clauses and three main clauses", "It consists of just three main clauses"],
        answer: 0,
        explain: "A complex sentence has one main clause and at least one subordinate clause, as in 'Although it rained, we left.'"
      },
      {
        q: "Which of the following is true about a compound sentence?",
        topic: "Sentences",
        options: ["It consists of three subordinate clauses and one main clause", "It consists of one main clause and one subordinate clause", "It consists of two main clauses and two subordinate clauses", "It consists of two or more simple sentences linked together by simple conjunctions"],
        answer: 3,
        explain: "A compound sentence joins two or more main clauses with conjunctions such as and, but and or."
      },
      {
        q: "What is the semantic implication of 'or' in the sentence 'You can take this book or that one'?",
        topic: "Sentences",
        options: ["addition", "choice", "command", "explanation"],
        answer: 1,
        explain: "'Or' gives two alternatives to pick from, so it shows choice."
      },
      {
        q: "____ is the ability to capture, receive and understand important parts of information through a spoken medium.",
        topic: "Listening Skills",
        options: ["Speaking", "Listening", "Reading", "Writing"],
        answer: 1,
        explain: "Listening is receiving and understanding spoken information. It is different from simply hearing sounds."
      },
      {
        q: "To listen effectively, we must be ____ in the communication process.",
        topic: "Listening Skills",
        options: ["passive", "silent", "absent", "active"],
        answer: 3,
        explain: "Effective listening needs the listener to take part by paying attention, thinking and responding."
      },
      {
        q: "One can write without reading.",
        topic: "Reading",
        options: ["True", "False"],
        answer: 1,
        explain: "False. Reading and writing are twin elements of literacy. Good writing is built on reading."
      },
      {
        q: "Reading is less vital and less essential in literacy than writing.",
        topic: "Reading",
        options: ["True", "False"],
        answer: 1,
        explain: "False. Reading and writing are equally important parts of literacy."
      },
      {
        q: "Successful reading and writing come by chance.",
        topic: "Reading",
        options: ["True", "False"],
        answer: 1,
        explain: "False. They are skills built through knowledge, practice and control of the processes."
      },
      {
        q: "SQ3R, a well-known reading and study method, stands for:",
        topic: "Reading",
        options: ["Skim, Quote, Read, Rewrite, Revise", "Scan, Question, Retell, Reflect, Repeat", "Select, Query, Reread, Record, Report", "Survey, Question, Read, Recite, Review"],
        answer: 3,
        explain: "SQ3R guides a reader to survey the text, ask questions, read, recite what was learned and review it."
      },
      {
        q: "After the entry word, the first information that the dictionary gives is usually the ____ information.",
        topic: "The Dictionary",
        options: ["etymological", "pronunciation", "historical", "literary"],
        answer: 1,
        explain: "Most dictionaries show how the entry word is pronounced right after it."
      },
      {
        q: "The two common versions of English orthography are:",
        topic: "The Dictionary",
        options: ["Old and Middle English", "formal and informal", "standard and pidgin", "British and American"],
        answer: 3,
        explain: "British and American English spell some words differently, such as colour and color."
      },
      {
        q: "Languages change over time to meet the challenging contexts and needs of their speech communities.",
        topic: "The Dictionary",
        options: ["True", "False"],
        answer: 0,
        explain: "True. New words come in and old ones fade as people's needs change."
      },
      {
        q: "The way words combine in a language to produce natural-sounding speech and writing is referred to as:",
        topic: "The Dictionary",
        options: ["concord", "syntax", "cohesion", "collocation"],
        answer: 3,
        explain: "Collocation is the habitual way words go together, such as 'heavy rain' and not 'strong rain'."
      },
      {
        q: "Dictionaries help to misconstrue, mystify and ambiguate words.",
        topic: "The Dictionary",
        options: ["True", "False"],
        answer: 1,
        explain: "False. Dictionaries help us to understand words clearly."
      },
      {
        q: "Dictionaries written in a particular language, with meanings explained in that same language, are called ____ dictionaries.",
        topic: "The Dictionary",
        options: ["bilingual", "translation", "picture", "monolingual"],
        answer: 3,
        explain: "A monolingual dictionary uses one language for both the entries and the meanings."
      },
      {
        q: "The initial consonant sound in the word 'gear' is:",
        topic: "Pronunciation",
        options: ["/dʒ/", "/g/", "/j/", "/k/"],
        answer: 1,
        explain: "The g in gear is the hard /g/ sound."
      },
      {
        q: "The initial consonant sound in the word 'white' is:",
        topic: "Pronunciation",
        options: ["/h/", "/wh/", "/v/", "/w/"],
        answer: 3,
        explain: "The wh in white is pronounced /w/."
      },
      {
        q: "The vowel sound in the word 'cares' is:",
        topic: "Pronunciation",
        options: ["/eɪ/", "/eə/", "/e/", "/ɪə/"],
        answer: 1,
        explain: "Cares is written /keəz/ and has the centring diphthong /eə/."
      },
      {
        q: "The vowel sound in the word 'pit' is:",
        topic: "Pronunciation",
        options: ["/iː/", "/e/", "/ɪə/", "/ɪ/"],
        answer: 3,
        explain: "Pit has the short vowel /ɪ/, as in sit. Compare it with the long /iː/ in peat."
      },
      {
        q: "Which of the following is a diphthong?",
        topic: "Pronunciation",
        options: ["/iː/", "/aɪ/", "/ɪ/", "/e/"],
        answer: 1,
        explain: "A diphthong glides from one vowel to another. /aɪ/ starts open and glides towards /ɪ/."
      },
      {
        q: "Which of the following words begins with the voiceless sound /θ/?",
        topic: "Pronunciation",
        options: ["then", "this", "though", "thin"],
        answer: 3,
        explain: "The th in thin is voiceless /θ/. The th in then, this and though is voiced /ð/."
      },
      {
        q: "Morphology is the study of:",
        topic: "Morphology",
        options: ["the sounds of a language", "the structure and formation of words", "the meaning of sentences", "the rules of punctuation"],
        answer: 1,
        explain: "Morphology looks at how words are built from smaller meaningful parts."
      },
      {
        q: "Compounding as a word formation process refers to:",
        topic: "Morphology",
        options: ["removing part of a word", "adding a suffix only", "changing a word's class without changing its form", "joining two or more words to form a new word"],
        answer: 3,
        explain: "Blackboard is made by joining black and board."
      },
      {
        q: "Prefixes are affixes added to the ____ of a word.",
        topic: "Morphology",
        options: ["end", "beginning", "middle", "back"],
        answer: 1,
        explain: "A prefix comes before the base, as un- in unhappy."
      },
      {
        q: "____ type of morpheme is attached to base words.",
        topic: "Morphology",
        options: ["Free", "Lexical", "Root", "Bound"],
        answer: 3,
        explain: "Bound morphemes such as un- and -ness cannot stand alone and attach to a base."
      },
      {
        q: "Which of the following words is an example of blending?",
        topic: "Morphology",
        options: ["exam", "brunch", "teacher", "blackboard"],
        answer: 1,
        explain: "Brunch is formed by blending breakfast and lunch."
      },
      {
        q: "Which of the following is an example of reduplication?",
        topic: "Morphology",
        options: ["unhappy", "teacher", "blackboard", "goody-goody"],
        answer: 3,
        explain: "Reduplication repeats a word or part of it to make a new word."
      },
      {
        q: "In the word 'unhappiness', the prefix is:",
        topic: "Morphology",
        options: ["-ness", "un-", "-happi-", "-i-"],
        answer: 1,
        explain: "Un- comes before the base happy, so it is the prefix. -ness is the suffix."
      },
      {
        q: "The use of the noun 'run' as in 'a morning run', from the verb 'to run', is an example of:",
        topic: "Morphology",
        options: ["compounding", "clipping", "blending", "conversion"],
        answer: 3,
        explain: "Conversion changes a word's class without changing its form."
      },
      {
        q: "All languages have the same word classes.",
        topic: "Word Classes",
        options: ["True", "False"],
        answer: 1,
        explain: "False. Word classes differ from language to language. Only noun and verb are widely treated as universal."
      },
      {
        q: "The most important element in the clause structure is the:",
        topic: "Word Classes",
        options: ["preposition", "adverb", "noun", "verb"],
        answer: 3,
        explain: "The verb is the centre of the clause. It decides what other elements can appear."
      },
      {
        q: "The part of speech that can appear in any position in the clause is the:",
        topic: "Word Classes",
        options: ["noun", "adverb", "verb", "preposition"],
        answer: 1,
        explain: "Adverbs are very flexible. Compare 'Quickly he left', 'He quickly left' and 'He left quickly'."
      },
      {
        q: "The criteria used in determining the class of a word are:",
        topic: "Word Classes",
        options: ["length, spelling and sound", "age, origin and usage", "place, time and manner", "meaning, form and function"],
        answer: 3,
        explain: "A word's class is decided by what it means, how it is formed and what job it does in a sentence."
      },
      {
        q: "'This' and 'those' are examples of ____ pronouns.",
        topic: "Word Classes",
        options: ["personal", "demonstrative", "indefinite", "reflexive"],
        answer: 1,
        explain: "Demonstrative pronouns point to things: this, that, these and those."
      },
      {
        q: "Proper nouns are used with articles.",
        topic: "Word Classes",
        options: ["True", "False"],
        answer: 1,
        explain: "False. Proper nouns such as Lagos and Ngozi normally take no article."
      },
      {
        q: "A lexical word is one which not only has inherent meaning but can also be inflected.",
        topic: "Phrases and Groups",
        options: ["True", "False"],
        answer: 0,
        explain: "True. Nouns, verbs and adjectives carry meaning and can take inflections such as -s, -ed and -er."
      },
      {
        q: "A simple verb phrase consists of:",
        topic: "Phrases and Groups",
        options: ["an auxiliary and a lexical verb", "two auxiliaries only", "a noun and a verb", "a single lexical verb"],
        answer: 3,
        explain: "A simple verb phrase is just one lexical verb, such as 'sings' or 'arrived'."
      },
      {
        q: "Which of the following is a type of lexical verb?",
        topic: "Phrases and Groups",
        options: ["primary auxiliary", "transitive verb", "modal auxiliary", "determiner"],
        answer: 1,
        explain: "Lexical verbs can be transitive, intransitive or di-transitive."
      },
      {
        q: "The finite forms of the auxiliary HAVE are:",
        topic: "Phrases and Groups",
        options: ["have, has and having", "had, having and has", "have, been and had", "have, has and had"],
        answer: 3,
        explain: "Having is a non-finite form. The finite forms are have, has and had."
      },
      {
        q: "A phrase lacks a finite verb in its structure and is dependent on the neighbouring grammatical elements for its meaning.",
        topic: "Clauses",
        options: ["True", "False"],
        answer: 0,
        explain: "True. A phrase has no finite verb, so it depends on the rest of the sentence."
      },
      {
        q: "A subordinate clause is dependent on other elements for its complete sense.",
        topic: "Clauses",
        options: ["True", "False"],
        answer: 0,
        explain: "True. A subordinate clause cannot stand alone, as in 'because it rained'."
      },
      {
        q: "Can a nominal clause be replaced with a pronoun?",
        topic: "Clauses",
        options: ["No", "Yes"],
        answer: 1,
        explain: "Yes. A nominal clause works like a noun, so a pronoun can replace it, as in 'I know it.'"
      },
      {
        q: "When a clause contains a non-finite verb, it is called a:",
        topic: "Clauses",
        options: ["finite clause", "main clause", "compound clause", "non-finite clause"],
        answer: 3,
        explain: "A non-finite clause uses a form such as an infinitive or -ing participle, as in 'To win, we must train.'"
      },
      {
        q: "A relative clause is the same as an adjectival clause by function.",
        topic: "Clauses",
        options: ["True", "False"],
        answer: 0,
        explain: "True. Both describe or qualify a noun."
      },
      {
        q: "The structural classification of sentences includes:",
        topic: "Sentences",
        options: ["declarative, interrogative and imperative", "active, passive and neutral", "long, short and medium", "simple, compound and complex"],
        answer: 3,
        explain: "Sentences are classified by structure as simple, compound or complex."
      },
      {
        q: "The verbs in 'The baby cries' and 'All human beings sleep' are called:",
        topic: "Sentences",
        options: ["mono-transitive verbs", "intransitive verbs", "di-transitive verbs", "transitive verbs"],
        answer: 1,
        explain: "Intransitive verbs do not take an object."
      },
      {
        q: "What is the structure of the sentence 'The boy opened the door'?",
        topic: "Sentences",
        options: ["SPA", "PSC", "SPAC", "SPC"],
        answer: 3,
        explain: "The boy is the Subject, opened is the Predicator and the door is the Complement in the SPCA model."
      },
      {
        q: "Adjuncts are obligatory elements in a clause.",
        topic: "Sentences",
        options: ["True", "False"],
        answer: 1,
        explain: "False. Adjuncts are optional, so a clause stays complete without them."
      },
      {
        q: "When all parts of a sentence contribute to one clear single thought, it is called:",
        topic: "Sentences",
        options: ["coherence", "identification", "emphasis", "unity"],
        answer: 3,
        explain: "Unity means the sentence expresses one main idea."
      },
      {
        q: "Which of the following is a subordinating conjunction used to link noun clauses?",
        topic: "Sentences",
        options: ["but", "that", "and", "or"],
        answer: 1,
        explain: "'That' introduces a noun clause, as in 'I know that he left.'"
      },
      {
        q: "Subject is one of the basic elements in the structure of a typical English sentence and is an obligatory element.",
        topic: "Concord",
        options: ["True", "False"],
        answer: 0,
        explain: "True. A normal English sentence cannot do without a subject."
      },
      {
        q: "The notion of person in grammar does not actually refer to the human figure per se. Rather, it is used to denote the interlocutors in the communication process.",
        topic: "Concord",
        options: ["True", "False"],
        answer: 0,
        explain: "True. First person is the speaker, second person is the listener and third person is anyone or anything else."
      },
      {
        q: "'God is my strength.' In this sentence, the word 'strength' functions as a:",
        topic: "Concord",
        options: ["verb", "adjective", "adverb", "noun"],
        answer: 3,
        explain: "'Strength' names something and follows the verb is, so it is a noun."
      },
      {
        q: "'The rich also cry.' In this sentence, the word 'rich' functions as a:",
        topic: "Concord",
        options: ["adverb", "noun", "adjective", "verb"],
        answer: 1,
        explain: "With 'the' in front and no noun after it, 'rich' stands for rich people, so it works as a noun."
      },
      {
        q: "When 'family' and 'committee' are considered as a unit, they take a ____ verb.",
        topic: "Concord",
        options: ["plural", "past", "modal", "singular"],
        answer: 3,
        explain: "A collective noun taken as one unit takes a singular verb, as in 'The committee has met.'"
      },
      {
        q: "Sixty percent of the unskilled workers ____ yearly by the company.",
        topic: "Concord",
        options: ["is retained", "are retained", "were retained", "are retain"],
        answer: 1,
        explain: "The percentage refers to workers, which is plural, so the verb is plural. The yearly habit calls for the present tense."
      },
      {
        q: "Two hours ____ enough to complete the assignment.",
        topic: "Concord",
        options: ["are", "were", "was", "is"],
        answer: 3,
        explain: "A period of time taken as one amount takes a singular verb."
      },
      {
        q: "The list of successful candidates ____ released yesterday.",
        topic: "Concord",
        options: ["were", "was", "is", "are"],
        answer: 1,
        explain: "The subject is 'the list', which is singular. 'Yesterday' needs the past tense."
      },
      {
        q: "He is one of those who ____ in my school.",
        topic: "Concord",
        options: ["teaches", "is teaching", "are teaching", "teach"],
        answer: 3,
        explain: "The relative pronoun 'who' refers to 'those', which is plural, so the verb is plural."
      },
      {
        q: "The employer, not the salesman and his representative, ____ responsible for the loss.",
        topic: "Concord",
        options: ["are", "is", "are being", "are never"],
        answer: 1,
        explain: "The real subject is 'the employer', which is singular. 'Not the salesman and his representative' is only an aside."
      },
      {
        q: "English verbs have only two basic simple tenses, which are:",
        topic: "Tense",
        options: ["past participle and present continuous", "past continuous and past tense", "present continuous and past continuous", "simple present and simple past"],
        answer: 3,
        explain: "English verbs change form only for present and past. Future is shown with auxiliaries."
      },
      {
        q: "'The boys are dancing now' is an instance of the ____ tense.",
        topic: "Tense",
        options: ["past continuous", "present continuous", "simple present", "future"],
        answer: 1,
        explain: "Are plus the -ing form describes an action in progress now."
      },
      {
        q: "'She coughed and she was coughing' are examples of:",
        topic: "Tense",
        options: ["simple present and simple past", "simple past and present continuous", "future and past continuous", "simple past and past continuous"],
        answer: 3,
        explain: "Coughed is simple past. Was coughing is past continuous."
      },
      {
        q: "What form of the verb HAVE is used in achieving a past perfect tense?",
        topic: "Tense",
        options: ["has", "had", "have", "having"],
        answer: 1,
        explain: "The past perfect is had plus the past participle, as in 'had spoken'."
      },
      {
        q: "Before they ____ deliberations, the jury had reached a verdict.",
        topic: "Tense",
        options: ["begun", "have begun", "begin", "began"],
        answer: 3,
        explain: "The simple past began fits with the earlier action expressed in the past perfect, had reached."
      },
      {
        q: "The man together with his wife ____ travelling to Lagos.",
        topic: "Tense",
        options: ["are", "is", "were", "are going to be"],
        answer: 1,
        explain: "'Together with his wife' is only an addition. The subject is 'the man', which is singular."
      },
      {
        q: "His marriage has broken down and he ____ gone to live in another part of England.",
        topic: "Tense",
        options: ["have", "had", "is", "has"],
        answer: 3,
        explain: "The present perfect needs has with the singular subject he."
      },
      {
        q: "When a speaker uses 'now' in direct speech, it changes to ____ in reported speech.",
        topic: "Reporting",
        options: ["later", "then", "now", "after"],
        answer: 1,
        explain: "Words of time shift when the report is made later. Now becomes then."
      },
      {
        q: "When 'yesterday' is used in direct speech, it changes in reported speech to:",
        topic: "Reporting",
        options: ["now", "later", "that day", "the previous day"],
        answer: 3,
        explain: "Yesterday becomes the day before or the previous day."
      },
      {
        q: "When the action in the indirect report has continuing force at the time of its production, the present tense in the original utterance is retained.",
        topic: "Reporting",
        options: ["True", "False"],
        answer: 0,
        explain: "True. If the statement is still true, the tense can stay unchanged, as in 'He said the earth is round.'"
      },
      {
        q: "The expression 'Did you go there?' Mummy asked can be reported as:",
        topic: "Reporting",
        options: ["Mummy asked if she did go there.", "Mummy asked if I goes to that place.", "Mummy asked if I went the place.", "Mummy asked if I went there."],
        answer: 3,
        explain: "A yes/no question becomes if or whether, in statement word order, with the tense moved back."
      },
      {
        q: "The statement 'I want your pen' can be reported as:",
        topic: "Reporting",
        options: ["He said he wants your pen.", "He said he wanted his/her pen.", "He says he want his/her pen.", "He says that he wanted your pen."],
        answer: 1,
        explain: "The tense moves back, and your changes to his or her."
      },
      {
        q: "Indirect reporting is the commonest form of reporting in everyday language due to its perceived naturalness.",
        topic: "Reporting",
        options: ["True", "False"],
        answer: 0,
        explain: "True. People usually give the gist in their own words, not the exact words."
      },
      {
        q: "In the sentence 'Ojo slapped the boy', Ojo is referred to as the:",
        topic: "Passive Voice",
        options: ["beneficiary", "actor", "affected", "sufferer"],
        answer: 1,
        explain: "The actor is the one who performs the action."
      },
      {
        q: "All these except one are reasons for the preference for the passive in English:",
        topic: "Passive Voice",
        options: ["to direct and maintain focus on the sufferer of the action", "to avoid mentioning the performer, probably for official purposes", "when there is no point mentioning the performer", "to increase the number of performers or doers of action"],
        answer: 3,
        explain: "The passive keeps focus on the affected thing and can leave out the performer. It does not increase the number of performers."
      },
      {
        q: "The auxiliary verb BE has eight forms: be, am, is, are, was, were, ____ and ____.",
        topic: "Passive Voice",
        options: ["being and has", "being and been", "been and have", "do and does"],
        answer: 1,
        explain: "The eight forms are be, am, is, are, was, were, being and been."
      },
      {
        q: "'The police shot the protesting youths.'",
        topic: "Passive Voice",
        options: ["Active", "Passive"],
        answer: 0,
        explain: "The subject, the police, performs the action, so it is active."
      },
      {
        q: "'The boy was warned by his father not to disobey his teachers.'",
        topic: "Passive Voice",
        options: ["Active", "Passive"],
        answer: 1,
        explain: "Was warned by his father shows the boy receiving the action, so it is passive."
      },
      {
        q: "'I am told to always be prayerful.'",
        topic: "Passive Voice",
        options: ["Active", "Passive"],
        answer: 1,
        explain: "Am told means the speaker receives the action, so it is passive."
      },
      {
        q: "'Fried plantain is usually served every Friday.'",
        topic: "Passive Voice",
        options: ["Active", "Passive"],
        answer: 1,
        explain: "The subject, fried plantain, receives the action of serving, so it is passive."
      },
      {
        q: "'The pastor told me to always be fervent in prayers.'",
        topic: "Passive Voice",
        options: ["Active", "Passive"],
        answer: 0,
        explain: "The pastor, the subject, performs the action of telling, so it is active."
      },
      {
        q: "'The president was told by his security adviser not to travel.'",
        topic: "Passive Voice",
        options: ["Active", "Passive"],
        answer: 1,
        explain: "The president receives the action and the performer follows by, so it is passive."
      },
      {
        q: "The American variety denotes chiefly the English of Canada.",
        topic: "Varieties of English",
        options: ["True", "False"],
        answer: 1,
        explain: "False. The American variety is the English of the United States."
      },
      {
        q: "'The cinema' is the British English variety of ____ in American English.",
        topic: "Varieties of English",
        options: ["the theatre", "the movies", "the arena", "the relaxation joint"],
        answer: 1,
        explain: "Americans usually say they are going to the movies. British speakers say the cinema."
      },
      {
        q: "'Restroom' is the American English variety of the word ____ in British English.",
        topic: "Varieties of English",
        options: ["sitting room", "parlour", "kitchen", "toilet"],
        answer: 3,
        explain: "Restroom is the polite American term. British English says toilet."
      },
      {
        q: "'Bukateria' is a lexical item in British English.",
        topic: "Varieties of English",
        options: ["True", "False"],
        answer: 1,
        explain: "False. Bukateria is a Nigerian English word for a small local eatery."
      },
      {
        q: "British English uses the present perfect to talk about a past action which has an effect on the present moment.",
        topic: "Varieties of English",
        options: ["True", "False"],
        answer: 0,
        explain: "True. British speakers say 'I have lost my keys', where Americans often say 'I lost my keys'."
      },
      {
        q: "Semantics, an aspect of linguistics, is the scientific study of:",
        topic: "Meaning in English",
        options: ["sounds", "meaning", "word formation", "sentence structure"],
        answer: 1,
        explain: "Semantics is the study of meaning in language."
      },
      {
        q: "The context of an utterance includes:",
        topic: "Meaning in English",
        options: ["spoken, written and printed contexts", "formal, informal and slang contexts", "past, present and future contexts", "linguistic, situational and cultural contexts"],
        answer: 3,
        explain: "Meaning depends on the words around it, the circumstances, and the culture of the speakers."
      },
      {
        q: "____ context describes the prevailing circumstances under which a word is uttered and this affects its meaning.",
        topic: "Meaning in English",
        options: ["Cultural", "Situational", "Linguistic", "Historical"],
        answer: 1,
        explain: "Situational context covers who is speaking, to whom, where and when."
      },
      {
        q: "Anaphoric reference is reference backward or to a preceding expression.",
        topic: "Meaning in English",
        options: ["True", "False"],
        answer: 0,
        explain: "True. In 'Ada came and she sat', 'she' refers back to Ada."
      },
      {
        q: "Collocation means:",
        topic: "Meaning in English",
        options: ["the meaning of a single word", "the habitual co-occurrence of words", "the spelling of words", "the omission of words"],
        answer: 1,
        explain: "Some words are regularly found together, such as 'make a mistake' and 'do homework'."
      },
      {
        q: "A phrasal verb is an instance of ____ collocation.",
        topic: "Meaning in English",
        options: ["free", "random", "open", "restricted"],
        answer: 3,
        explain: "The verb and particle in a phrasal verb are tied together, which is why it counts as restricted collocation."
      },
      {
        q: "The passive construction of the sentence 'The boy killed the goat' is:",
        topic: "Meaning in English",
        options: ["The goat killed the boy.", "The goat was killed by the boy.", "The boy was killed by the goat.", "The goat is killing the boy."],
        answer: 1,
        explain: "The object becomes the subject, and the verb takes was plus the past participle."
      },
      {
        q: "Denotative meaning is:",
        topic: "Meaning in English",
        options: ["the emotional meaning of a word", "the hidden meaning of a proverb", "the meaning in a particular poem", "the literal, dictionary meaning of a word"],
        answer: 3,
        explain: "Denotation is the basic meaning, while connotation is the feelings and ideas attached to it."
      },
      {
        q: "Ellipsis and reference are examples of grammatical cohesive resources.",
        topic: "Cohesion",
        options: ["True", "False"],
        answer: 0,
        explain: "True. Reference, substitution, ellipsis and conjunction are the grammatical devices."
      },
      {
        q: "The omission of a lexical item which is recoverable from the linguistic context is called:",
        topic: "Cohesion",
        options: ["substitution", "reference", "collocation", "ellipsis"],
        answer: 3,
        explain: "In 'Ada went home and Bayo [went] to school', the verb is left out but can be recovered."
      },
      {
        q: "The connection of a text through the use of lexical items is referred to as:",
        topic: "Cohesion",
        options: ["grammatical cohesion", "lexical cohesion", "ellipsis", "conjunction"],
        answer: 1,
        explain: "Repetition, synonyms and related words can link sentences together."
      },
      {
        q: "Hyponymy is a relationship of inclusion.",
        topic: "Cohesion",
        options: ["True", "False"],
        answer: 0,
        explain: "True. A hyponym is a more specific term included within a general term."
      },
      {
        q: "Substitution is:",
        topic: "Cohesion",
        options: ["the omission of an item", "the replacement of one item by another", "the repetition of an item", "the translation of an item"],
        answer: 1,
        explain: "In 'I like this bag; give me a bigger one', 'one' substitutes for 'bag'."
      },
      {
        q: "Synonyms are words that have:",
        topic: "Cohesion",
        options: ["opposite meanings", "the same sound", "the same spelling", "similar meanings"],
        answer: 3,
        explain: "Big and large are synonyms."
      },
      {
        q: "Mediums of information transmission and social settings often generate variation in language use.",
        topic: "English Registers",
        options: ["True", "False"],
        answer: 0,
        explain: "True. The medium (speech or writing) and the setting change how people use language."
      },
      {
        q: "Scoreboard, ring and point are all words under ____ register.",
        topic: "English Registers",
        options: ["entertainment", "health", "publishing", "sports"],
        answer: 3,
        explain: "These words belong to the language of sports."
      },
      {
        q: "Hull and quay are instances of words under ____ register.",
        topic: "English Registers",
        options: ["road transport", "sea transport", "air transport", "education"],
        answer: 1,
        explain: "A hull is the body of a ship and a quay is where ships dock."
      },
      {
        q: "License, insurance and permit belong to the road transport register.",
        topic: "English Registers",
        options: ["True", "False"],
        answer: 0,
        explain: "True. These are documents associated with driving and vehicles."
      },
      {
        q: "Sensational, stale and correspondent belong to the ____ register.",
        topic: "English Registers",
        options: ["health", "publishing/mass media", "sports", "religion"],
        answer: 1,
        explain: "These words are used in newspapers and journalism."
      },
      {
        q: "Taboo, convert and initiate are examples of words under the register of:",
        topic: "English Registers",
        options: ["sports", "health", "law", "religion"],
        answer: 3,
        explain: "These are words commonly used in religious and spiritual contexts."
      },
      {
        q: "The introduction of the printing press greatly influenced the development of modern English.",
        topic: "English in the Internet Age",
        options: ["True", "False"],
        answer: 0,
        explain: "True. Printing helped to standardise spelling and spread a common form of English."
      },
      {
        q: "Shortened words in written messages on the internet and mobile phones are used in order to save:",
        topic: "English in the Internet Age",
        options: ["time and money", "money and energy", "energy and money", "time and space"],
        answer: 3,
        explain: "Short forms are faster to type and fit into small messages."
      },
      {
        q: "Cyber terminologies make the English language lively and interesting.",
        topic: "English in the Internet Age",
        options: ["True", "False"],
        answer: 0,
        explain: "True. New words and fresh meanings keep the language alive."
      },
      {
        q: "Before the internet, the word 'chips' used to mean:",
        topic: "English in the Internet Age",
        options: ["computer processors", "money online", "internet cables", "fried slices of potato"],
        answer: 3,
        explain: "The computer sense of chips is a later meaning."
      },
      {
        q: "To say 'somebody is 404' means that the person is:",
        topic: "English in the Internet Age",
        options: ["very rich", "clueless", "very fast", "very tall"],
        answer: 1,
        explain: "404 is the error message for a page not found, so a '404' person is lost or has no clue."
      },
      {
        q: "URL, as an internet acronym, stands for:",
        topic: "English in the Internet Age",
        options: ["Universal Radio Link", "United Resource Line", "Unique Reference Letter", "Uniform Resource Locator"],
        answer: 3,
        explain: "A URL is the address of a web page."
      },
      {
        q: "AYSOS is a cyber acronym which means:",
        topic: "English in the Internet Age",
        options: ["are you sure of safety", "are you stupid or something", "all you should observe silence", "always yield to speed"],
        answer: 1,
        explain: "AYSOS is an informal acronym used in chats."
      },
      {
        q: "Before the advent of internet English, 'screen' used to mean:",
        topic: "English in the Internet Age",
        options: ["a computer monitor", "a website", "a video", "a partition or shield"],
        answer: 3,
        explain: "A screen was something that shielded or divided, as in a window screen."
      },
      {
        q: "Sexism is a term used to identify:",
        topic: "Language and Gender",
        options: ["a type of grammar", "unjust references to or treatment of one sex as inferior to the other", "a way of writing formally", "a form of spelling"],
        answer: 1,
        explain: "Sexism means prejudice or discrimination based on sex."
      },
      {
        q: "The preferred term for 'prostitute' is:",
        topic: "Language and Gender",
        options: ["call girl", "lady of the night", "street woman", "sex worker"],
        answer: 3,
        explain: "Sex worker is the neutral and non-judgemental term."
      },
      {
        q: "The gender-neutral alternative for the word 'watchman' is:",
        topic: "Language and Gender",
        options: ["watchwoman", "security guard", "gatekeeper man", "night man"],
        answer: 1,
        explain: "Security guard does not point to a particular sex."
      },
      {
        q: "The gender-neutral alternative for the word 'foreman' is:",
        topic: "Language and Gender",
        options: ["forewoman", "overseer man", "head boy", "supervisor"],
        answer: 3,
        explain: "Supervisor does not suggest a particular sex."
      },
      {
        q: "The gender-neutral alternative for the word 'fireman' is:",
        topic: "Language and Gender",
        options: ["fire boy", "firefighter", "fire guard man", "firewoman"],
        answer: 1,
        explain: "Firefighter includes everyone who does the job."
      },
      {
        q: "Syllabic writing is one of the three systems of writing.",
        topic: "The Writing Skill",
        options: ["True", "False"],
        answer: 0,
        explain: "True. The three systems are word-writing, syllabic writing and alphabetic writing."
      },
      {
        q: "____ writing uses symbols to represent whole syllables.",
        topic: "The Writing Skill",
        options: ["Alphabetic", "Syllabic", "Word-writing", "Phonemic"],
        answer: 1,
        explain: "Each symbol stands for a syllable, as in the Japanese kana."
      },
      {
        q: "A syllabic writing system is possible and efficient only for a language which has a simple syllable structure.",
        topic: "The Writing Skill",
        options: ["True", "False"],
        answer: 0,
        explain: "True. A language with many complicated syllables would need too many symbols."
      },
      {
        q: "Word-writing is still in use in Chinese.",
        topic: "The Writing Skill",
        options: ["True", "False"],
        answer: 0,
        explain: "True. Chinese characters represent words or ideas."
      },
      {
        q: "'Questioning' is one of the tasks that take place in the pre-writing stage.",
        topic: "The Writing Skill",
        options: ["True", "False"],
        answer: 0,
        explain: "True. Asking questions about the topic helps a writer to gather ideas."
      },
      {
        q: "The spelling, grammar and other errors are checked under the ____ stage.",
        topic: "The Writing Skill",
        options: ["pre-writing", "editing", "revision", "publishing"],
        answer: 1,
        explain: "Editing is checking for mistakes in spelling, grammar and punctuation."
      },
      {
        q: "A standard writing system ensures uniformity in ____ among writers of English and the press.",
        topic: "Mechanics of Written English",
        options: ["writing", "reading", "listening", "spelling"],
        answer: 3,
        explain: "Standard spelling means everyone writes the same word the same way."
      },
      {
        q: "Which of the following is an example of confusion of words which sound alike?",
        topic: "Mechanics of Written English",
        options: ["separate/separate", "mail/male", "bath/birth", "receive/receipt"],
        answer: 1,
        explain: "Mail and male sound the same but differ in spelling and meaning."
      },
      {
        q: "Which of the following is the correct spelling of the kitchen tool with small holes used for separating solids from liquids?",
        topic: "Mechanics of Written English",
        options: ["seive", "siev", "sieeve", "sieve"],
        answer: 3,
        explain: "Sieve is spelt s-i-e-v-e."
      },
      {
        q: "Which of the following is the correct spelling of the word describing someone who likes to cause playful trouble?",
        topic: "Mechanics of Written English",
        options: ["mischievious", "mischievous", "mischeivous", "mischievus"],
        answer: 1,
        explain: "Mischievous has three syllables and no extra i before ous."
      },
      {
        q: "Consonants after short vowel sounds are doubled before vowel suffixes.",
        topic: "Mechanics of Written English",
        options: ["True", "False"],
        answer: 0,
        explain: "True. Stop becomes stopping and run becomes running."
      },
      {
        q: "____ serve to reflect in writing the tonal variations and pauses in the spoken form of a language.",
        topic: "Mechanics of Written English",
        options: ["Capital letters", "Punctuation marks", "Synonyms", "Prefixes"],
        answer: 1,
        explain: "Commas, full stops and question marks show pauses and tone in writing."
      },
      {
        q: "The ____ is used to separate two clauses which are related in thought.",
        topic: "Mechanics of Written English",
        options: ["comma", "hyphen", "apostrophe", "semicolon"],
        answer: 3,
        explain: "A semicolon can join two related main clauses, as in 'It rained; we stayed in.'"
      },
      {
        q: "A form in which a letter or letters are omitted and represented with an apostrophe is said to be:",
        topic: "Mechanics of Written English",
        options: ["reduced", "contracted", "cut", "squeezed"],
        answer: 1,
        explain: "'Do not' becomes the contraction 'don't'."
      },
      {
        q: "A paragraph refers to a combination of sentences dealing with different themes and forming different sections of a piece of writing.",
        topic: "The Paragraph",
        options: ["True", "False"],
        answer: 1,
        explain: "False. A paragraph deals with one main idea or theme."
      },
      {
        q: "A paragraph may consist of only a sentence.",
        topic: "The Paragraph",
        options: ["True", "False"],
        answer: 0,
        explain: "True. A one-sentence paragraph is allowed, for emphasis or transition."
      },
      {
        q: "When the topic sentence is situated at the end of the paragraph, all preceding sentences will logically build up to it.",
        topic: "The Paragraph",
        options: ["True", "False"],
        answer: 0,
        explain: "True. This pattern leads the reader step by step to the main point."
      },
      {
        q: "Identify the topic sentence in the paragraph: 'Two changes were made in the attacking formation both on the left and the right wings. The tactic was completely successful. In less than fifteen minutes to regulation time, two quick goals were scored by the newly introduced players.'",
        topic: "The Paragraph",
        options: ["The tactic was completely successful.", "In less than fifteen minutes to regulation time, two quick goals were scored.", "Two quick goals were scored by the newly introduced players.", "Two changes were made in the attacking formation both on the left and the right wings."],
        answer: 3,
        explain: "The first sentence states the main idea. The other sentences give the results."
      },
      {
        q: "____ means that all the ideas in a paragraph flow smoothly from one sentence to the next.",
        topic: "The Paragraph",
        options: ["Unity", "Coherence", "Emphasis", "Summary"],
        answer: 1,
        explain: "A coherent paragraph is easy to follow because its sentences connect logically."
      },
      {
        q: "A paragraph is complete if it is well developed, well rounded and as long as it needs to be.",
        topic: "The Paragraph",
        options: ["True", "False"],
        answer: 0,
        explain: "True. A paragraph should be long enough to develop its idea fully."
      },
      {
        q: "The ____ paragraph summarises all the points made previously in the former paragraphs.",
        topic: "The Paragraph",
        options: ["introductory", "concluding", "body", "developmental"],
        answer: 1,
        explain: "A concluding paragraph rounds off the essay by recalling the main points."
      },
      {
        q: "Transitional words such as 'definitely', 'obviously', 'indeed' and 'in fact' are used to show:",
        topic: "The Paragraph",
        options: ["contrast", "addition", "time", "emphasis"],
        answer: 3,
        explain: "These words stress that a point is certain."
      },
      {
        q: "The outline is an important step in:",
        topic: "Outlining",
        options: ["spelling", "summarising", "pronouncing", "translating"],
        answer: 1,
        explain: "A good outline lists the main points, and this helps the writer to summarise."
      },
      {
        q: "The major divisions and minor subdivisions of the outline should correspond exactly to the main ideas and the important details of the material.",
        topic: "Outlining",
        options: ["True", "False"],
        answer: 0,
        explain: "True. The outline mirrors the structure of the material."
      },
      {
        q: "When identifying the major subdivisions of the topic, the developmental sentence of the introductory paragraph can be used.",
        topic: "Outlining",
        options: ["True", "False"],
        answer: 0,
        explain: "True. That sentence often lists the main points the writing will cover."
      },
      {
        q: "One crucial material to the understanding of most lectures is the:",
        topic: "Note-taking and Note-making",
        options: ["note-taking", "pre-lecture", "skill", "course outline"],
        answer: 3,
        explain: "A course outline shows the topics to be covered, so students can prepare before each lecture."
      },
      {
        q: "Semantic markers are used to introduce relevant points.",
        topic: "Note-taking and Note-making",
        options: ["True", "False"],
        answer: 0,
        explain: "True. Phrases such as 'the main point is' tell the listener that a key point is coming."
      },
      {
        q: "Irrelevant illustrations and obvious digressions aid note-taking.",
        topic: "Note-taking and Note-making",
        options: ["True", "False"],
        answer: 1,
        explain: "False. A good note-taker leaves these out."
      },
      {
        q: "Listening in lectures without taking notes saves time and ensures a smooth path to success.",
        topic: "Note-taking and Note-making",
        options: ["True", "False"],
        answer: 1,
        explain: "False. Without notes, much of what is learned will be forgotten."
      },
      {
        q: "Is the ultimate advantage of a good note to enable a student to excel in the final examination?",
        topic: "Note-taking and Note-making",
        options: ["No", "Yes"],
        answer: 1,
        explain: "Yes. Good notes help students revise well and perform better in examinations."
      },
      {
        q: "In writing a summary, the title must point to the subject matter of the passage.",
        topic: "Summarisation",
        options: ["True", "False"],
        answer: 0,
        explain: "True. A good title tells the reader what the passage is about."
      },
      {
        q: "After summarising a passage, it is always important to compare the written summary with the original passage.",
        topic: "Summarisation",
        options: ["True", "False"],
        answer: 0,
        explain: "True. This checks that nothing important was left out or changed."
      },
      {
        q: "Intelligibility is one of the characteristics of a good summary.",
        topic: "Summarisation",
        options: ["True", "False"],
        answer: 0,
        explain: "True. A summary must be clear and understandable."
      },
      {
        q: "The success of the Use of English course can be measured by the learner's explicit knowledge of rules.",
        topic: "Basic Skills of Communication",
        options: ["True", "False"],
        answer: 1,
        explain: "False. The course aims at communicative competence, which is the ability to use English well in real situations, and not only knowing its rules."
      },
      {
        q: "A diphthong is regarded as two separate vowels.",
        topic: "Pronunciation",
        options: ["True", "False"],
        answer: 1,
        explain: "False. A diphthong is one vowel sound made of two elements in a single syllable, such as /aɪ/ in 'time'."
      },
      {
        q: "Two types of lexical verbs are:",
        topic: "Phrases and Groups",
        options: ["primary and modal", "finite and auxiliary", "transitive and intransitive", "regular and modal"],
        answer: 2,
        explain: "Transitive verbs take an object. Intransitive verbs do not."
      },
      {
        q: "A subjective noun phrase does the work of the grammatical subject by being the ____ of the predicator in a sentence.",
        topic: "Clauses",
        options: ["agent", "recipient", "messenger", "beneficiary"],
        answer: 0,
        explain: "The subject usually names the doer, or agent, of the action."
      },
      {
        q: "Which of these auxiliary verbs does not change in reported speech?",
        topic: "Reporting",
        options: ["will", "can", "should", "may"],
        answer: 2,
        explain: "Will, can and may become would, could and might. Should stays the same."
      },
      {
        q: "Another name for synonymy is:",
        topic: "Cohesion",
        options: ["sameness of meaning", "opposite of meaning", "inclusion of meaning", "many meanings"],
        answer: 0,
        explain: "Synonyms such as big and large have similar meanings."
      },
      {
        q: "An ideogrammatic writing system is one in which:",
        topic: "The Writing Skill",
        options: ["a symbol represents a single sound", "a symbol represents a letter only", "a symbol represents an idea or a whole word", "a symbol represents a syllable"],
        answer: 2,
        explain: "Ideograms, such as Chinese characters, stand for ideas or words and not for sounds."
      },
      {
        q: "Wrong use of punctuation marks can:",
        topic: "Mechanics of Written English",
        options: ["hinder the comprehension of a written material", "make a text shorter", "make the spelling correct", "improve the meaning"],
        answer: 0,
        explain: "'Let's eat, Grandma' and 'Let's eat Grandma' mean very different things."
      },
      {
        q: "Which of the following is a barrier to effective listening?",
        topic: "Listening Skills",
        options: ["eye contact", "taking notes", "noise and distractions", "asking questions"],
        answer: 2,
        explain: "Noise and distractions stop the listener from taking in the message. The other three help listening."
      },
      {
        q: "A dictionary entry usually tells you the word's:",
        topic: "The Dictionary",
        options: ["meaning, pronunciation and word class", "author, price and publisher only", "length and weight", "only its spelling"],
        answer: 0,
        explain: "A typical entry gives how to say the word, what class it belongs to and what it means."
      },
      {
        q: "How many syllables does the word 'communication' have?",
        topic: "Pronunciation",
        options: ["three", "four", "five", "six"],
        answer: 2,
        explain: "The word breaks into com-mu-ni-ca-tion, which is five syllables."
      },
      {
        q: "Which of the following words contains a silent letter?",
        topic: "Pronunciation",
        options: ["knife", "ship", "bed", "milk"],
        answer: 0,
        explain: "The k in knife is not pronounced."
      },
      {
        q: "The word 'church' begins with which sound?",
        topic: "Pronunciation",
        options: ["/ʃ/", "/k/", "/tʃ/", "/dʒ/"],
        answer: 2,
        explain: "The letters ch in church spell the affricate /tʃ/."
      },
      {
        q: "The suffix -ness in the word 'kindness' forms a:",
        topic: "Morphology",
        options: ["noun from an adjective", "verb from a noun", "adverb from an adjective", "adjective from a verb"],
        answer: 0,
        explain: "Kind is an adjective. Adding -ness makes the noun kindness."
      },
      {
        q: "Which of the following words is formed by compounding?",
        topic: "Morphology",
        options: ["happiness", "unkind", "classroom", "teachers"],
        answer: 2,
        explain: "Classroom joins the two words class and room."
      },
      {
        q: "How many morphemes are in the word 'unbelievable'?",
        topic: "Morphology",
        options: ["three", "two", "four", "five"],
        answer: 0,
        explain: "The word is un- + believe + -able, which is three morphemes."
      },
      {
        q: "In the sentence 'She sang beautifully', the adverb is:",
        topic: "Word Classes",
        options: ["she", "sang", "beautifully", "none of the words"],
        answer: 2,
        explain: "Beautifully tells how she sang, so it modifies the verb."
      },
      {
        q: "The word 'honesty' is an example of a(n):",
        topic: "Word Classes",
        options: ["abstract noun", "proper noun", "collective noun", "concrete noun"],
        answer: 0,
        explain: "Honesty names a quality that we cannot see or touch."
      },
      {
        q: "Which of the following is a proper noun?",
        topic: "Word Classes",
        options: ["country", "city", "Nigeria", "river"],
        answer: 2,
        explain: "A proper noun names a particular person or place and begins with a capital letter."
      },
      {
        q: "A simple sentence contains:",
        topic: "Sentences",
        options: ["one independent clause", "two independent clauses", "one main and one subordinate clause", "three subordinate clauses"],
        answer: 0,
        explain: "A simple sentence has just one clause that can stand alone."
      },
      {
        q: "Which of the following is an imperative sentence?",
        topic: "Sentences",
        options: ["Did you close the door?", "The door is closed.", "Close the door.", "What a big door!"],
        answer: 2,
        explain: "An imperative sentence gives a command or request."
      },
      {
        q: "In 'He gave her a book', the word 'her' is the:",
        topic: "Sentences",
        options: ["indirect object", "direct object", "subject", "adjunct"],
        answer: 0,
        explain: "'Her' receives the book, so it is the indirect object."
      },
      {
        q: "Neither of the boys ____ here.",
        topic: "Concord",
        options: ["are", "were", "is", "have been"],
        answer: 2,
        explain: "'Neither' is singular, so it takes is."
      },
      {
        q: "Mathematics ____ my favourite subject.",
        topic: "Concord",
        options: ["is", "are", "were", "have"],
        answer: 0,
        explain: "Names of subjects ending in -ics are singular."
      },
      {
        q: "Each of the girls ____ a book.",
        topic: "Concord",
        options: ["have", "are having", "has", "were"],
        answer: 2,
        explain: "'Each' is singular, so it takes has."
      },
      {
        q: "They ____ football when it started to rain.",
        topic: "Tense",
        options: ["were playing", "play", "have played", "will play"],
        answer: 0,
        explain: "The past continuous shows an action in progress when another past action happened."
      },
      {
        q: "If I ____ rich, I would travel the world.",
        topic: "Tense",
        options: ["am", "was being", "were", "will be"],
        answer: 2,
        explain: "Were is used for unreal conditions in the subjunctive."
      },
      {
        q: "The passive form of 'They are building a house' is:",
        topic: "Passive Voice",
        options: ["A house is being built.", "A house is built.", "A house was being built.", "A house has built."],
        answer: 0,
        explain: "The present continuous passive uses is/are being plus the past participle."
      },
      {
        q: "'I will come tomorrow,' he said. In reported speech this becomes:",
        topic: "Reporting",
        options: ["He said he will come tomorrow.", "He said he came the next day.", "He said he would come the next day.", "He said I would come tomorrow."],
        answer: 2,
        explain: "Will becomes would, and tomorrow becomes the next day."
      },
      {
        q: "The American English word for the British 'lift' is:",
        topic: "Varieties of English",
        options: ["elevator", "escalator", "stairs", "hoist"],
        answer: 0,
        explain: "Americans say elevator and British speakers say lift."
      },
      {
        q: "The American English word for the British 'biscuit' (a small sweet baked item) is:",
        topic: "Varieties of English",
        options: ["cake", "pie", "cookie", "tart"],
        answer: 2,
        explain: "Cookie is American. Biscuit is British."
      },
      {
        q: "In Nigerian English, a 'go-slow' means:",
        topic: "Varieties of English",
        options: ["a traffic jam", "a slow walker", "a strike by workers", "a type of food"],
        answer: 0,
        explain: "Go-slow is a well-known Nigerian English word for heavy, slow traffic."
      },
      {
        q: "Words such as 'plaintiff' and 'verdict' belong to the ____ register.",
        topic: "English Registers",
        options: ["sports", "religion", "law", "agriculture"],
        answer: 2,
        explain: "They are used in courts and legal work."
      },
      {
        q: "Which of the following is a conjunction used to link sentences in a text?",
        topic: "Cohesion",
        options: ["however", "quickly", "table", "beautiful"],
        answer: 0,
        explain: "However links two ideas and shows contrast."
      },
      {
        q: "A question mark is used at the end of a:",
        topic: "Mechanics of Written English",
        options: ["statement", "command", "direct question", "long paragraph"],
        answer: 2,
        explain: "A direct question ends with a question mark."
      },
      {
        q: "Quotation marks are used to:",
        topic: "Mechanics of Written English",
        options: ["enclose direct speech", "end a sentence", "show possession", "separate list items"],
        answer: 0,
        explain: "Quotation marks show the exact words that someone said."
      },
      {
        q: "Which of the following is the correct spelling of the word meaning 'to make someone feel ashamed'?",
        topic: "Mechanics of Written English",
        options: ["embarass", "embarras", "embarrass", "embaras"],
        answer: 2,
        explain: "Embarrass has a double r and a double s."
      },
      {
        q: "Which of the following is the correct spelling of the word meaning 'to divide'?",
        topic: "Mechanics of Written English",
        options: ["separate", "seperate", "separete", "sepparate"],
        answer: 0,
        explain: "Separate has an 'a' in the middle: sep-a-rate."
      },
      {
        q: "Transitional words such as 'however' and 'nevertheless' show:",
        topic: "The Paragraph",
        options: ["addition", "time", "contrast", "result"],
        answer: 2,
        explain: "They tell the reader that the next idea goes against the previous one."
      },
      {
        q: "A good summary is:",
        topic: "Summarisation",
        options: ["shorter than the original and written in your own words", "longer than the original", "a copy of the first paragraph", "full of examples from the passage"],
        answer: 0,
        explain: "A summary keeps the main points and leaves out detail."
      },
      {
        q: "Reading a passage quickly to get the general idea is called:",
        topic: "Reading",
        options: ["scanning", "memorising", "skimming", "proofreading"],
        answer: 2,
        explain: "Skimming means reading fast to get the main idea without reading every word."
      },
      {
        q: "Context clues help a reader to:",
        topic: "Reading",
        options: ["guess the meaning of unknown words", "write faster", "spell better", "speak louder"],
        answer: 0,
        explain: "The words around an unfamiliar word often hint at its meaning."
      },
      {
        q: "Taking notes while listening helps you to:",
        topic: "Listening Skills",
        options: ["talk more", "avoid the speaker", "remember the main points", "stop paying attention"],
        answer: 2,
        explain: "Notes keep the key points for later."
      },
      {
        q: "The students ____ present.",
        topic: "Concord",
        options: ["are", "is", "has been", "was"],
        answer: 0,
        explain: "'Students' is plural, so it takes are."
      },
      {
        q: "I ____ in this town since 2020.",
        topic: "Tense",
        options: ["lived", "am living", "have lived", "will live"],
        answer: 2,
        explain: "'Since' with a past starting point calls for the present perfect."
      },
      {
        q: "The passive form of 'The teacher praised the students' is:",
        topic: "Passive Voice",
        options: ["The students were praised by the teacher.", "The students praised the teacher.", "The teacher was praised by the students.", "The students are praising the teacher."],
        answer: 0,
        explain: "The object becomes the subject, and the verb becomes was or were plus the past participle."
      },
      {
        q: "Which of the following words is an article?",
        topic: "Word Classes",
        options: ["at", "and", "an", "any"],
        answer: 2,
        explain: "A, an and the are the articles."
      },
      {
        q: "A relative clause usually begins with a word such as:",
        topic: "Clauses",
        options: ["who", "but", "and", "so"],
        answer: 0,
        explain: "Who, which, whom, whose and that begin relative clauses."
      },
      {
        q: "Which of the following sentences is punctuated correctly?",
        topic: "Mechanics of Written English",
        options: ["She bought, bread rice and beans.", "She bought bread rice, and, beans.", "She bought bread, rice and beans.", "She bought bread. rice and beans."],
        answer: 2,
        explain: "Commas separate the items in a list."
      },
      {
        q: "Interrupting a speaker again and again is a barrier to:",
        topic: "Listening Skills",
        options: ["effective listening", "good writing", "correct spelling", "clear pronunciation"],
        answer: 0,
        explain: "Interruptions stop the speaker from finishing the message."
      },
      {
        q: "Communication is a fundamental aspect of human interaction, enabling the exchange of:",
        topic: "Rudiments of Communication",
        options: ["money, goods and services", "land, houses and cars", "ideas, information and emotions", "books, pens and papers"],
        answer: 2,
        explain: "Communication lets people share ideas, information and feelings with each other."
      },
      {
        q: "By the end of the first unit, students should be able to define communication and explain its basic:",
        topic: "Rudiments of Communication",
        options: ["components", "rules of spelling", "types of dictionaries", "figures of speech"],
        answer: 0,
        explain: "The unit introduces the basic parts that make up the communication process."
      },
      {
        q: "Understanding the core principles of communication helps individuals to:",
        topic: "Rudiments of Communication",
        options: ["avoid group work", "speak without listening", "connect effectively, build relationships and achieve shared goals", "write without reading"],
        answer: 2,
        explain: "Knowing how communication works makes it easier to deal with other people."
      },
      {
        q: "The core components of communication skills in English are the ability to:",
        topic: "Rudiments of Communication",
        options: ["listen, speak, read and write", "sing, dance, draw and act", "count, add, subtract and divide", "buy, sell, trade and save"],
        answer: 0,
        explain: "The four language skills are listening, speaking, reading and writing."
      },
      {
        q: "Decoding is the receiver's act of interpreting the symbols sent by the sender based on their own experiences, culture and context.",
        topic: "Rudiments of Communication",
        options: ["True", "False"],
        answer: 0,
        explain: "True. The receiver turns the symbols back into meaning using what they know and where they come from."
      },
      {
        q: "The act of interpreting the symbols sent by the sender is called:",
        topic: "Rudiments of Communication",
        options: ["decoding", "encoding", "feedback", "transmission"],
        answer: 0,
        explain: "The receiver decodes the message to find its meaning."
      },
      {
        q: "The receiver in the communication process is the person who:",
        topic: "Rudiments of Communication",
        options: ["creates the message", "encodes the message", "gets and interprets the message", "interrupts the message"],
        answer: 2,
        explain: "The receiver is the target of the message and decodes it."
      },
      {
        q: "The channel in the communication process is:",
        topic: "Rudiments of Communication",
        options: ["the medium through which the message travels", "the sender's feelings", "the receiver's answer", "the meaning of the message"],
        answer: 0,
        explain: "Speech, writing, telephone and email are channels."
      },
      {
        q: "Feedback helps the sender to know:",
        topic: "Rudiments of Communication",
        options: ["the receiver's age", "the price of the message", "whether the message was understood as intended", "the sender's weight"],
        answer: 2,
        explain: "With feedback, the sender can correct or repeat the message if needed."
      },
      {
        q: "Loud music during a conversation is an example of ____ noise.",
        topic: "Rudiments of Communication",
        options: ["physical", "semantic", "psychological", "emotional"],
        answer: 0,
        explain: "Physical noise is a sound or disturbance in the environment."
      },
      {
        q: "A receiver who is not listening because of prejudice against the speaker is facing ____ noise.",
        topic: "Rudiments of Communication",
        options: ["physical", "semantic", "psychological", "mechanical"],
        answer: 2,
        explain: "Psychological noise comes from the mind, such as attitudes and feelings."
      },
      {
        q: "Verbal communication is communication that uses:",
        topic: "Rudiments of Communication",
        options: ["words, spoken or written", "only gestures", "only facial expressions", "only silence"],
        answer: 0,
        explain: "Words, whether spoken or written, are the basis of verbal communication."
      },
      {
        q: "Gestures, posture and facial expressions belong to ____ communication.",
        topic: "Rudiments of Communication",
        options: ["verbal", "written", "non-verbal", "formal"],
        answer: 2,
        explain: "They carry meaning without words."
      },
      {
        q: "Maintaining eye contact while someone speaks usually shows:",
        topic: "Rudiments of Communication",
        options: ["attention and interest", "boredom", "anger only", "fear only"],
        answer: 0,
        explain: "Eye contact tells the speaker that you are listening."
      },
      {
        q: "Which of the following is an example of oral communication?",
        topic: "Rudiments of Communication",
        options: ["a letter", "a memo", "a telephone conversation", "a report"],
        answer: 2,
        explain: "Oral communication uses spoken words."
      },
      {
        q: "Communication between two or more people face to face is called ____ communication.",
        topic: "Rudiments of Communication",
        options: ["interpersonal", "intrapersonal", "mass", "private"],
        answer: 0,
        explain: "Inter means between, so interpersonal communication goes between people."
      },
      {
        q: "Two-way communication differs from one-way communication because it includes:",
        topic: "Rudiments of Communication",
        options: ["noise", "only writing", "feedback", "only a sender"],
        answer: 2,
        explain: "In two-way communication, the receiver responds and the roles can change."
      },
      {
        q: "Communication in which the receiver cannot understand the language used breaks down at the stage of:",
        topic: "Rudiments of Communication",
        options: ["decoding", "encoding", "sending", "listening only"],
        answer: 0,
        explain: "The receiver cannot turn the symbols into meaning."
      },
      {
        q: "Technical words or 'jargon' that the receiver does not know are a ____ barrier.",
        topic: "Rudiments of Communication",
        options: ["physical", "emotional", "semantic", "mechanical"],
        answer: 2,
        explain: "Semantic barriers come from the meaning of words."
      },
      {
        q: "The setting or situation in which communication takes place is called the:",
        topic: "Rudiments of Communication",
        options: ["context", "channel", "noise", "feedback"],
        answer: 0,
        explain: "Context includes the place, time, culture and relationship between the people."
      },
      {
        q: "Which of the following is another name for the sender in the communication process?",
        topic: "Rudiments of Communication",
        options: ["target", "decoder", "source", "noise"],
        answer: 2,
        explain: "The sender is also called the source or the encoder."
      },
      {
        q: "A good message should be:",
        topic: "Rudiments of Communication",
        options: ["clear, concise and complete", "long and confusing", "vague and unfinished", "rude and hurried"],
        answer: 0,
        explain: "Clarity, brevity and completeness help the receiver to understand."
      },
      {
        q: "Formal communication is typically used in:",
        topic: "Rudiments of Communication",
        options: ["chats between close friends", "jokes at a party", "official settings such as offices and schools", "private diaries only"],
        answer: 2,
        explain: "Formal communication follows set rules, such as in letters and meetings."
      },
      {
        q: "Which of the following best describes effective communication?",
        topic: "Rudiments of Communication",
        options: ["the message is understood by the receiver as the sender intended", "the sender speaks the loudest", "the message is as long as possible", "the receiver never replies"],
        answer: 0,
        explain: "Communication is effective when the meaning received matches the meaning sent."
      },
      {
        q: "Hearing a sound and listening to a message differ in that:",
        topic: "Rudiments of Communication",
        options: ["hearing needs training and listening does not", "they mean exactly the same", "listening needs attention and understanding, while hearing happens naturally", "listening is only for the deaf"],
        answer: 2,
        explain: "Hearing is natural. Listening is a skill that has to be practised."
      },
      {
        q: "Which of the following is NOT an element of the communication process?",
        topic: "Rudiments of Communication",
        options: ["Plagiarism", "Channel", "Feedback", "Sender"],
        answer: 0,
        explain: "Sender, message, channel, receiver and feedback make up the communication process. Plagiarism is copying someone's work, not part of the process."
      },
      {
        q: "In the communication process, converting an idea or thought into words, symbols, or gestures is called:",
        topic: "Rudiments of Communication",
        options: ["Feedback", "Decoding", "Encoding", "Transmission"],
        answer: 2,
        explain: "Encoding is turning an idea into words, symbols or gestures. Decoding is what the receiver does to understand them."
      },
      {
        q: "Which component of communication confirms to the sender that the message has been received and understood?",
        topic: "Rudiments of Communication",
        options: ["Feedback", "Context", "Noise", "Medium"],
        answer: 0,
        explain: "Feedback is the receiver's response that shows the message was received and understood."
      },
      {
        q: "A student misses a lecturer's key point because a loud generator is running outside the lecture theatre. This interference is classified as:",
        topic: "Rudiments of Communication",
        options: ["Semantic noise", "Physiological noise", "Psychological noise", "Physical noise"],
        answer: 3,
        explain: "Noise from the surroundings, such as a generator, is physical noise."
      },
      {
        q: "Which of the following pairs consists strictly of the receptive language skills?",
        topic: "Basic Skills of Communication",
        options: ["Speaking and Writing", "Listening and Reading", "Listening and Speaking", "Reading and Writing"],
        answer: 1,
        explain: "Listening and reading are receptive skills because we take in the message. Speaking and writing are productive."
      },
      {
        q: "The productive (expressive) language skills in English are:",
        topic: "Basic Skills of Communication",
        options: ["Reading and Listening", "Speaking and Writing", "Listening and Writing", "Speaking and Reading"],
        answer: 1,
        explain: "Speaking and writing are productive skills because we produce the message."
      },
      {
        q: "Which statement correctly distinguishes hearing from listening?",
        topic: "Listening Skills",
        options: ["Hearing and listening mean exactly the same thing in academic contexts.", "Hearing involves interpreting meaning, while listening only detects sound waves.", "Hearing is a passive physiological process, while listening is an active mental process.", "Hearing requires concentration, while listening is involuntary."],
        answer: 2,
        explain: "Hearing just happens when sound reaches the ear. Listening is a deliberate mental effort to understand."
      },
      {
        q: "When a student listens carefully to a political campaign speech to detect bias, fallacies, and unsupported claims, the student is engaged in:",
        topic: "Listening Skills",
        options: ["Critical listening", "Casual listening", "Empathetic listening", "Appreciative listening"],
        answer: 0,
        explain: "Critical listening means judging what is said, looking for bias, weak arguments and unsupported claims."
      },
      {
        q: "Listening to music, poetry, or a captivating story primarily for pleasure and enjoyment is known as:",
        topic: "Listening Skills",
        options: ["Evaluative listening", "Appreciative listening", "Informational listening", "Discriminative listening"],
        answer: 1,
        explain: "Appreciative listening is listening for enjoyment, as with music, poetry or stories."
      },
      {
        q: "A listener who focuses intently on distinguishing different vowel sounds and stress patterns during a phonetics class is practicing:",
        topic: "Listening Skills",
        options: ["Therapeutic listening", "Selective reading", "Passive listening", "Discriminative listening"],
        answer: 3,
        explain: "Discriminative listening is telling sounds apart, such as vowels and stress patterns."
      },
      {
        q: "Semantic noise occurs during communication when:",
        topic: "Listening Skills",
        options: ["The speaker uses unfamiliar jargon or ambiguous words that confuse the receiver.", "The receiver's mobile phone rings continuously.", "The listener feels anxious about an upcoming examination.", "A speaker has a sore throat and cannot project clearly."],
        answer: 0,
        explain: "Semantic noise comes from the meaning of words, such as jargon or ambiguity. The other options are physical, psychological or physiological noise."
      },
      {
        q: "Which of the following is an effective strategy for active listening during a university lecture?",
        topic: "Listening Skills",
        options: ["Paying attention to discourse markers and signposts like \"however\" and \"in conclusion\".", "Memorizing every word the lecturer utters without questioning.", "Interrupting frequently to argue minor personal opinions.", "Avoiding eye contact to prevent distraction."],
        answer: 0,
        explain: "Discourse markers such as \"however\" and \"in conclusion\" show how the lecturer's ideas are organised, so noticing them helps active listening."
      },
      {
        q: "Quickly moving your eyes across a newspaper or textbook chapter just to get the general idea or gist is called:",
        topic: "Reading",
        options: ["Critical reading", "Skimming", "Scanning", "Intensive reading"],
        answer: 1,
        explain: "Skimming is reading quickly to get the general idea."
      },
      {
        q: "Searching a bus timetable solely to locate the exact departure time for Lagos is an example of:",
        topic: "Reading",
        options: ["Extensive reading", "Scanning", "Skimming", "Proofreading"],
        answer: 1,
        explain: "Scanning is looking for one specific piece of information, such as a time."
      },
      {
        q: "In the SQ3R study reading method, what does the acronym stand for?",
        topic: "Reading",
        options: ["Scan, Question, Read, Record, Repeat", "Study, Query, Read, Recall, Review", "Survey, Question, Read, Recite, Review", "Survey, Quote, Read, Reflect, Revise"],
        answer: 2,
        explain: "SQ3R stands for Survey, Question, Read, Recite, Review."
      },
      {
        q: "Reading long texts such as novels or magazines broadly for pleasure and general language fluency is known as:",
        topic: "Reading",
        options: ["Intensive reading", "Analytical reading", "Scanning", "Extensive reading"],
        answer: 3,
        explain: "Extensive reading is reading long texts for pleasure and fluency."
      },
      {
        q: "Carefully reading a short, dense journal article in order to master every concept, nuance, and supporting detail is termed:",
        topic: "Reading",
        options: ["Extensive reading", "Intensive reading", "Skimming", "Recreational reading"],
        answer: 1,
        explain: "Intensive reading is slow, careful reading of a short text to understand every detail."
      },
      {
        q: "Moving one's eyes backward repeatedly to re-read words or lines already covered is a poor reading habit called:",
        topic: "Reading",
        options: ["Vocalization", "Regression", "Subvocalization", "Fixation"],
        answer: 1,
        explain: "Regression is going back over words already read, which slows reading."
      },
      {
        q: "Silently pronouncing words in one's head or throat while reading, which reduces reading speed, is called:",
        topic: "Reading",
        options: ["Regression", "Scanning", "Skimming", "Subvocalization"],
        answer: 3,
        explain: "Subvocalization is silently saying words while reading, which limits speed."
      },
      {
        q: "Which option correctly explains the difference between note-taking and note-making?",
        topic: "Note-taking and Note-making",
        options: ["Note-taking is done from textbooks; note-making is done during live lectures.", "Note-taking requires full sentences; note-making uses only symbols.", "Note-taking records information from live spoken sources; note-making synthesizes ideas from written sources.", "Note-taking is done only after an exam; note-making is done during an exam."],
        answer: 2,
        explain: "Note-taking records what is heard, for example in a lecture. Note-making builds notes from written material."
      },
      {
        q: "Why is writing verbatim (word-for-word) discouraged during university lectures?",
        topic: "Note-taking and Note-making",
        options: ["It automatically causes semantic noise.", "It prevents the listener from processing, summarizing, and understanding main ideas in real time.", "Lecturers forbid students from writing full words.", "Verbatim notes cannot be read during examinations."],
        answer: 1,
        explain: "Writing every word leaves no time to think, summarise and understand the main ideas."
      },
      {
        q: "In the Cornell note-taking system, the narrow left-hand column is primarily reserved for:",
        topic: "Note-taking and Note-making",
        options: ["Drawing decorative borders.", "Listing cue words, keywords, and review questions.", "Recording attendance dates only.", "Writing full textbook quotations."],
        answer: 1,
        explain: "The Cornell left column holds cue words, keywords and review questions."
      },
      {
        q: "Which reading habit involves tracing every word across the page with a finger or pen, restricting eye span and reading speed?",
        topic: "Reading",
        options: ["Extensive reading", "Head movement", "Surveying", "Finger-pointing"],
        answer: 3,
        explain: "Finger-pointing limits eye span and slows reading."
      },
      {
        q: "During the \"Survey\" stage of SQ3R, a reader should mainly examine:",
        topic: "Reading",
        options: ["The title, headings, subheadings, charts, and summary paragraphs.", "The pronunciation of every unfamiliar word.", "External critiques before opening the text.", "Every footnote in the entire book."],
        answer: 0,
        explain: "Surveying means looking over titles, headings, charts and summaries to get an overview before reading."
      },
      {
        q: "Which abbreviation strategy is recommended when taking fast lecture notes?",
        topic: "Note-taking and Note-making",
        options: ["Writing solely in uppercase letters.", "Removing all verbs from every sentence.", "Using standard, consistent abbreviations (e.g., \"e.g.\", \"govt.\") and keeping a key for custom ones.", "Using completely random symbols that have no clear meaning later."],
        answer: 2,
        explain: "Consistent abbreviations, with a key for your own, save time and stay readable later."
      }
    ]
  },
  {
    code: "LIB 001",
    title: "Library Instruction Programme",
    questions: [
      {
        q: "Which LIB 001 assessment involves retrieving information using the demonstration catalogue?",
        topic: "Course Overview (LIB 001)",
        options: ["The library tour worth 10 marks", "The examination worth 60 marks", "The written test worth 15 marks", "The practical assignment worth 15 marks"],
        answer: 3,
        explain: "The practical assignment (15 marks) involves retrieval of information using the demonstration catalogue."
      },
      {
        q: "How many credit units does LIB 001 carry?",
        topic: "Course Overview (LIB 001)",
        options: ["1 unit", "2 units", "3 units", "0 units"],
        answer: 3,
        explain: "The course information states that LIB 001 is a 0 unit course."
      },
      {
        q: "In which semesters is LIB 001 offered?",
        topic: "Course Overview (LIB 001)",
        options: ["Harmattan and Rain Semesters", "Harmattan Semester only", "Rain Semester only", "Summer Semester only"],
        answer: 0,
        explain: "The study guide lists both the Harmattan and Rain Semesters."
      },
      {
        q: "How many marks are allotted to the library tour in LIB 001?",
        topic: "Course Overview (LIB 001)",
        options: ["10 marks", "20 marks", "15 marks", "60 marks"],
        answer: 0,
        explain: "The assessment breakdown gives the library tour 10 marks."
      },
      {
        q: "What is the minimum score for a pass in LIB 001?",
        topic: "Course Overview (LIB 001)",
        options: ["45", "40", "39", "50"],
        answer: 1,
        explain: "The grading scale is 0 - 39 Fail and 40 and above Pass."
      },
      {
        q: "How many modules are listed for the LIB 001 course?",
        topic: "Course Overview (LIB 001)",
        options: ["10", "12", "15", "7"],
        answer: 2,
        explain: "The module list runs from Module 1 to Module 15."
      },
      {
        q: "Which pair is given in the course outcomes as examples of legal, ethical and economic issues of information use?",
        topic: "Course Overview (LIB 001)",
        options: ["Binding and reprography", "Copyright and plagiarism", "Cataloguing and classification", "Indexing and abstracting"],
        answer: 1,
        explain: "The outcome reads: understand the legal, ethical and economic issues of information use (copyright, plagiarism)."
      },
      {
        q: "Which module of LIB 001 is titled 'Legal and Ethical Issues of Information Use'?",
        topic: "Course Overview (LIB 001)",
        options: ["Module 9", "Module 6", "Module 3", "Module 12"],
        answer: 1,
        explain: "The module list gives Module 6 as Legal and Ethical Issues of Information Use."
      },
      {
        q: "In the Library of Congress Classification Scheme, what do the letters represent?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["The main subject areas", "The publisher's name", "The author's surname", "The year of publication"],
        answer: 0,
        explain: "The notes say letters represent the main subject areas, e.g. Q for Science."
      },
      {
        q: "Whose definition of a library (ALA, 2010) is quoted in Module 1?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Melvil Dewey", "L.O. Aina", "Jesse Shera", "George Eberhart"],
        answer: 3,
        explain: "The notes quote George Eberhart's definition published by ALA in 2010."
      },
      {
        q: "According to Eberhart's definition, what is the mission of a library?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Educating, informing or entertaining a variety of audiences", "Selling books to a variety of audiences", "Printing and publishing new textbooks", "Examining and grading students"],
        answer: 0,
        explain: "The definition gives the mission as educating, informing, or entertaining a variety of audiences."
      },
      {
        q: "Which of these is an objective of the university library?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Conducting semester examinations", "Allocating hostel accommodation", "Marketing of textbooks to students", "Conservation of knowledge amassed from time immemorial"],
        answer: 3,
        explain: "Conservation of knowledge is the first objective listed for the university library."
      },
      {
        q: "What does SDI stand for among the university library's research services?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Subject Directory of Information", "Selective Dissemination of Information", "Serial Document Identification", "Systematic Distribution of Indexes"],
        answer: 1,
        explain: "SDI is spelt out in the notes as Selective Dissemination of Information."
      },
      {
        q: "Which service is listed in the notes both as a research service and as an auxiliary service of the library?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Translation services", "Literature search service", "Document delivery services", "Bindery services"],
        answer: 0,
        explain: "Translation services appear in both lists; bindery is only auxiliary, while literature search and document delivery are only research services."
      },
      {
        q: "Which of the following is one of the four types of libraries named in the notes?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Departmental bookshops", "Mobile libraries", "Commercial libraries", "Special/Research libraries"],
        answer: 3,
        explain: "The four types are public, special/research, school and academic libraries."
      },
      {
        q: "Who is at the top of the organisation of Hezekiah Oluwasanmi Library?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["The Library Officer", "The Sectional Head", "The Vice-Chancellor", "The University Librarian"],
        answer: 3,
        explain: "The organisation list starts with the University Librarian."
      },
      {
        q: "How many departments does Hezekiah Oluwasanmi Library presently have?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Five", "Three", "Four", "Six"],
        answer: 0,
        explain: "The five departments are Collection Development, Readers' Services, Technical Services, ICT E-Resources (Repository) and Research Development."
      },
      {
        q: "Circulation, Reference and Faculty Libraries belong to which department?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Technical Services", "ICT E-Resources (Repository)", "Collection Development", "Readers' Services"],
        answer: 3,
        explain: "Readers' Services is made up of Circulation, Reference and Faculty Libraries."
      },
      {
        q: "Which sections make up the Technical Services department?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Circulation, Reference and Faculty Libraries", "Serials and Orders", "Africana, University Archives and Government Document", "Cataloguing, Reprography and Bindery"],
        answer: 3,
        explain: "Technical Services comprises Cataloguing, Reprography and Bindery."
      },
      {
        q: "Africana, University Archives and the Conservation Unit are under which department?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Research Development", "Collection Development", "Readers' Services", "Technical Services"],
        answer: 0,
        explain: "Research Development covers Africana, University Archives, Government Document, Research Commons, OAU Publications and the Conservation Unit."
      },
      {
        q: "In the typical library organisation chart, which three divisions come directly under Library Administration?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Circulation, Reference and Bindery", "Acquisitions, Cataloging and Serials", "Public Services, Collection Services and Information Technology", "Africana, Archives and Multimedia"],
        answer: 2,
        explain: "The chart shows Public Services, Collection Services and Information Technology under Library Administration."
      },
      {
        q: "What is information organisation in the library?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Repairing damaged information items", "Lending information items to registered users", "Buying new information items for the library", "Arranging information items into a system so they can be easily identified and retrieved"],
        answer: 3,
        explain: "The notes define it as the process of arranging information items or sources into a system for easy identification and retrieval."
      },
      {
        q: "How is classification defined in Module 1?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["The summarising of the contents of a book", "The lending of books for a fixed period", "The orderly arrangement of things in classes according to common characteristics", "The listing of all books bought by a library in one year"],
        answer: 2,
        explain: "Classification is the orderly arrangement of things/items in classes according to common characteristics."
      },
      {
        q: "Which classification scheme is in use at Hezekiah Oluwasanmi Library?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Dewey Decimal Classification Scheme", "Bliss Classification Scheme", "Library of Congress Classification Scheme", "Universal Decimal Classification Scheme"],
        answer: 2,
        explain: "The notes state that HOL uses the Library of Congress Classification (LCC) Scheme."
      },
      {
        q: "What is the Library of Congress Classification notation made up of?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Letters only", "Colours and symbols", "A combination of letters and numbers", "Numbers only"],
        answer: 2,
        explain: "The LCC Scheme is made up of a combination of letters and numbers."
      },
      {
        q: "Which subject is represented by the letter R in the Library of Congress Classification Scheme?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Music", "Agriculture", "Technology", "Medicine"],
        answer: 3,
        explain: "R is assigned to Medicine."
      },
      {
        q: "Class T of the Library of Congress Classification Scheme stands for which subject?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["General works", "Military Science", "Fine Arts", "Technology"],
        answer: 3,
        explain: "T is the class for Technology."
      },
      {
        q: "What does class A stand for in the Library of Congress Classification Scheme?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Agriculture", "Auxiliary Sciences of History", "General works", "Fine Arts"],
        answer: 2,
        explain: "Class A is General works."
      },
      {
        q: "Philosophy, Psychology and Religion fall under which Library of Congress class?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["B", "P", "D", "C"],
        answer: 0,
        explain: "Class B covers Philosophy, Psychology, Religion."
      },
      {
        q: "Classes U and V of the Library of Congress Classification Scheme cover which subjects respectively?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Science and Medicine", "Military Science and Naval Science", "Music and Fine Arts", "Naval Science and Military Science"],
        answer: 1,
        explain: "U is Military Science and V is Naval Science."
      },
      {
        q: "What does the Classification Number or Call Mark denote?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["The price of a book", "The date a book was borrowed", "The number of copies of a book", "The subject content of a book or item"],
        answer: 3,
        explain: "The Call Mark is the code that denotes the subject content of a book or item."
      },
      {
        q: "Where is the Classification Number usually found on a catalogue card?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Centre of the card", "Bottom-right hand corner", "Back of the card", "Top-left hand corner"],
        answer: 3,
        explain: "It is usually found at the top-left hand side corner of the catalogue card or OPAC record."
      },
      {
        q: "About how many volumes of text books does Hezekiah Oluwasanmi Library hold?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Over 75,000", "Over 750,000", "Over 7,500,000", "Over 150,000"],
        answer: 1,
        explain: "The notes state that HOL holds over 750,000 volumes."
      },
      {
        q: "Which classes of books are housed in the South wing of Hezekiah Oluwasanmi Library?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Classes K-Z", "Classes A-Z", "Classes Q-T", "Classes A-J"],
        answer: 3,
        explain: "The South wing houses books in Class A-J."
      },
      {
        q: "Which collection holds rare and other books of primary interest to people in African Studies?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Recent Accessions", "Africana Special Collection", "Document Collection", "Serials Collection"],
        answer: 1,
        explain: "The Africana Special Collection serves those whose fields of interest are in African Studies."
      },
      {
        q: "Official publications of the Federal Government of Nigeria and international agencies belong to which collection?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Reference Collection", "Recent Accessions", "Document Collection", "Africana Special Collection"],
        answer: 2,
        explain: "The Document Collection includes official government publications and those of international agencies."
      },
      {
        q: "Which of these items is shelved in the Reference Room?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Recent accessions", "Old newspapers from the early 60s", "Current journals", "University calendars"],
        answer: 3,
        explain: "The Reference Collection includes dictionaries, encyclopedias, handbooks, directories, atlases and university calendars."
      },
      {
        q: "Where are current journals shelved in Hezekiah Oluwasanmi Library?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["In the Reference Room", "In the display section of the Serials room", "In the Conservation Room", "In the Africana section"],
        answer: 1,
        explain: "Current journals are shelved in the display section of the Serial room."
      },
      {
        q: "What are 'recent back files' in the Serials Collection?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Journals older than ten years", "The latest 10 years of journals", "Newspapers from the early 60s", "Journals received in the current week"],
        answer: 1,
        explain: "Recent back files refer to the latest 10 years of journals."
      },
      {
        q: "What must undergraduate students do to use recent back files of journals?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Obtain a letter from the University Librarian", "Pay a fee at the Reference Desk", "Sign the register at the Loans Desk", "Fill a request form at the Serials Section"],
        answer: 3,
        explain: "Undergraduates and other categories of users are required to fill a request form at the Serials Section."
      },
      {
        q: "Books on display as Recent Accessions may be borrowed immediately by any registered user.",
        topic: "Module 1: The Library and Information Organisation",
        options: ["True", "False"],
        answer: 1,
        explain: "They may not be borrowed while on display but may be reserved at the Loans desk."
      },
      {
        q: "Which room is the depository of newspapers, magazines and some rare books?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Reference Room", "Serials Room", "Conservation Room", "Research Commons"],
        answer: 2,
        explain: "The Conservation room is the depository of newspapers, magazines and some rare books."
      },
      {
        q: "Which two online databases are described as covering all disciplines?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Marketline and Legalpedia", "HeinOnline and Law Pavilion", "Aluka and DATAD", "Ebscohost and JSTOR"],
        answer: 3,
        explain: "The notes label Ebscohost and JSTOR as '(All disciplines)'."
      },
      {
        q: "Which database available through the library provides business information?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Aluka", "HeinOnline", "Biomed Central", "Marketline"],
        answer: 3,
        explain: "Marketline is listed with the note '(Business information)'."
      },
      {
        q: "AGORA, HINARI, OARE, ARDI and GOALI are programmes under which resource?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Research4Life", "JSTOR", "Ebscohost", "Springer Nature"],
        answer: 0,
        explain: "The notes list Research4Life (AGORA, HINARI, OARE, ARDI & GOALI)."
      },
      {
        q: "Which of these is listed among the free online eBook links?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Law Pavilion", "Bookboon", "Marketline", "HeinOnline"],
        answer: 1,
        explain: "Bookboon appears in the list of free online eBooks links."
      },
      {
        q: "About how many computers with Internet facilities do the three E-Library units have?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["Over 1,000", "Over 50", "Over 500", "Over 150"],
        answer: 3,
        explain: "The three units have over 150 computers with Internet facilities."
      },
      {
        q: "What is the Online Public Access Catalogue (OPAC)?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["A database of bibliographic information of books and other materials available in the library", "A list of free online eBooks", "A database of all publications by staff and students", "A wireless Internet service for users"],
        answer: 0,
        explain: "The OPAC is a database of bibliographic information of books and other materials available in the library."
      },
      {
        q: "What is the Institutional Repository (IR)?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["The catalogue of books on the shelves", "The store for old newspapers and magazines", "The University's database for all the publications published by staff or students", "The room where rare books are repaired"],
        answer: 2,
        explain: "The IR is the University's database for all publications published by staff or students, at ir.oauife.edu.ng."
      },
      {
        q: "Users can access the library's collections through the OPAC round the clock from their halls, offices and homes.",
        topic: "Module 1: The Library and Information Organisation",
        options: ["True", "False"],
        answer: 0,
        explain: "The notes say users have round the clock access from their halls or hostels, offices and homes."
      },
      {
        q: "Why are auxiliary services carried out in the library?",
        topic: "Module 1: The Library and Information Organisation",
        options: ["To reduce the number of library users", "To raise money for the university", "To enhance the exploration of the collections or to protect items already acquired", "To replace the work of the University Librarian"],
        answer: 2,
        explain: "Auxiliary services enhance the exploration of the library collections or protect the items already acquired."
      },
      {
        q: "How many types of information are listed in Module 2?",
        topic: "Module 2: Concept of Information",
        options: ["Three", "Four", "Five", "Six"],
        answer: 3,
        explain: "They are oral, textual, numeric, bibliographic, graphical and multimedia information."
      },
      {
        q: "There is a consensus among scholars on the definition of information.",
        topic: "Module 2: Concept of Information",
        options: ["True", "False"],
        answer: 1,
        explain: "The notes say there is no consensus because information is seen from different perspectives."
      },
      {
        q: "Who defined information as summarised or otherwise manipulated data that is useful for decision making?",
        topic: "Module 2: Concept of Information",
        options: ["Aina (2004)", "Shera (1972)", "Williams, Sawyer and Hutchinson (1999)", "Long and Long (1996)"],
        answer: 2,
        explain: "This definition is credited to Williams, Sawyer and Hutchinson (1999)."
      },
      {
        q: "According to Shera (1972), information may be which of the following?",
        topic: "Module 2: Concept of Information",
        options: ["A bit, byte or pixel", "A building, shelf or catalogue", "A patent, trademark or design", "A message, signal or stimulus"],
        answer: 3,
        explain: "Shera said information may be a message, signal or stimulus."
      },
      {
        q: "For the purpose of the LIB 001 course, how is information perceived?",
        topic: "Module 2: Concept of Information",
        options: ["As bits and data", "As a stimulus", "As recorded knowledge", "As a commodity"],
        answer: 2,
        explain: "The notes state that for this course, information will be perceived as recorded knowledge."
      },
      {
        q: "Which of these is among the views of information reviewed by McCreative and Rice (1999)?",
        topic: "Module 2: Concept of Information",
        options: ["Information as a classification scheme", "Information as a citation style", "Information as a library building", "Information as a representation of knowledge"],
        answer: 3,
        explain: "They reviewed information as a representation of knowledge, as data in the environment, as part of communication and as a resource or commodity."
      },
      {
        q: "In the 'Concept of Information' figure, what is knowledge described as?",
        topic: "Module 2: Concept of Information",
        options: ["Captured data and knowledge", "Facts", "Our map of the world", "Informed actions"],
        answer: 2,
        explain: "The figure labels knowledge as 'our map of the world'."
      },
      {
        q: "Which of the following is a use of information stated in the notes?",
        topic: "Module 2: Concept of Information",
        options: ["Decision making", "Entertainment of staff only", "Decoration of offices", "Storage of furniture"],
        answer: 0,
        explain: "The four uses are decision making, validating information, effective operation of organizations and knowledge creation."
      },
      {
        q: "Information that contains all important and related data is said to be:",
        topic: "Module 2: Concept of Information",
        options: ["Complete", "Timely", "Simple", "Secured"],
        answer: 0,
        explain: "Complete: it must contain all important and related data."
      },
      {
        q: "Information that can be used for different purposes is described as:",
        topic: "Module 2: Concept of Information",
        options: ["Flexible", "Timely", "Complete", "Reliable"],
        answer: 0,
        explain: "Flexible: information should be flexible enough to be used for different purposes."
      },
      {
        q: "Which characteristic requires that unauthorized users should not be given access to information?",
        topic: "Module 2: Concept of Information",
        options: ["Available", "Simple", "Secured", "Concise"],
        answer: 2,
        explain: "Secured: access should be granted only to authorized individuals."
      },
      {
        q: "What does it mean for information to be verifiable?",
        topic: "Module 2: Concept of Information",
        options: ["It must be cheap to produce", "It must be kept secret", "There should be a means of cross-checking it", "It must be short and brief"],
        answer: 2,
        explain: "Verifiable: there should be a means of cross-checking the available information."
      },
      {
        q: "Interviews, conversations and eye witness accounts are examples of which type of information?",
        topic: "Module 2: Concept of Information",
        options: ["Oral information", "Bibliographic information", "Textual information", "Numeric information"],
        answer: 0,
        explain: "Oral information refers to interviews, conversation and narration of events or experiences."
      },
      {
        q: "Which type of information consists of references or citations to other works?",
        topic: "Module 2: Concept of Information",
        options: ["Graphical information", "Bibliographic information", "Textual information", "Oral information"],
        answer: 1,
        explain: "Bibliographic information consists of references or citation to other works."
      },
      {
        q: "What is multimedia?",
        topic: "Module 2: Concept of Information",
        options: ["A narration of events by an eye witness", "The integration of multiple forms of media such as text, graphics, audio, animation and video", "Data presented in the form of numbers", "A list of references to other works"],
        answer: 1,
        explain: "Multimedia is the integration of multiple forms of media."
      },
      {
        q: "Why are CDs and DVDs known as multimedia formats, according to the notes?",
        topic: "Module 2: Concept of Information",
        options: ["Because they are cheap to buy", "Because they are read only once", "Because they are made of plastic", "Because they can store a lot of data"],
        answer: 3,
        explain: "The notes say CDs and DVDs are known as multimedia formats because they can store a lot of data."
      },
      {
        q: "Into how many categories are sources of information grouped?",
        topic: "Module 2: Concept of Information",
        options: ["Six", "Three", "Four", "Two"],
        answer: 1,
        explain: "Sources are categorised as primary, secondary and tertiary."
      },
      {
        q: "Primary sources are considered the most important sources of information especially for which disciplines?",
        topic: "Module 2: Concept of Information",
        options: ["Sports and recreation", "Science and technology based disciplines", "Arts and humanities only", "Law and administration only"],
        answer: 1,
        explain: "The notes say they are the most important especially for science and technology based disciplines."
      },
      {
        q: "Which of these is a primary source of information?",
        topic: "Module 2: Concept of Information",
        options: ["A diary", "A biography", "An almanac", "A dictionary"],
        answer: 0,
        explain: "Diaries, letters, memos and personal narratives are listed as primary sources."
      },
      {
        q: "Secondary sources are evidence written by eye-witnesses to events.",
        topic: "Module 2: Concept of Information",
        options: ["True", "False"],
        answer: 1,
        explain: "Secondary sources are not evidence but commentary on evidence, and are not written by eye-witnesses."
      },
      {
        q: "Which of the following is an example of a secondary source?",
        topic: "Module 2: Concept of Information",
        options: ["A patent", "A conference proceeding", "Laboratory notes", "A textbook"],
        answer: 3,
        explain: "Textbooks, edited works, histories and reviews are listed as secondary sources."
      },
      {
        q: "Which item is named in the notes as a secondary source that could also be considered a primary source?",
        topic: "Module 2: Concept of Information",
        options: ["Websites", "Dictionaries", "Directories", "Almanacs"],
        answer: 0,
        explain: "The list of secondary sources includes 'websites (could also be considered primary source)'."
      },
      {
        q: "Which statement about tertiary sources is correct according to the notes?",
        topic: "Module 2: Concept of Information",
        options: ["They are created during the event being studied", "They report new discoveries for the first time", "They are usually not credited to any author and are in volumes", "They are always written by a single eye-witness"],
        answer: 2,
        explain: "The notes say tertiary sources are usually not credited to any author and they are in volumes."
      },
      {
        q: "In the information timeline, which source 'breaks' the story within minutes of an event?",
        topic: "Module 2: Concept of Information",
        options: ["Scholarly journals", "Books", "Social media", "Monthly magazines"],
        answer: 2,
        explain: "The timeline places social media within minutes, noting the information may be incomplete, false or biased."
      },
      {
        q: "According to the information timeline, which source appears 12+ months after an event and gives the most in-depth coverage?",
        topic: "Module 2: Concept of Information",
        options: ["Weekly magazines", "Books", "News sites", "Social media"],
        answer: 1,
        explain: "Books benefit most from hindsight and give the most in-depth coverage, 12+ months later."
      },
      {
        q: "In the information timeline, news sites, TV, radio and daily newspapers report on an event within what period?",
        topic: "Module 2: Concept of Information",
        options: ["Within days", "Within minutes", "3+ months later", "Within a month"],
        answer: 0,
        explain: "The timeline places news sites, TV, radio and daily newspapers 'within days'."
      },
      {
        q: "Which format allows the miniaturization and archiving of large quantities of information into a relatively small space?",
        topic: "Module 2: Concept of Information",
        options: ["Print formats", "Micro-formats or microforms", "Bibliographic formats", "Oral formats"],
        answer: 1,
        explain: "Microforms allow miniaturization and archiving of large quantities of information."
      },
      {
        q: "Microfilm reels are used to store which materials?",
        topic: "Module 2: Concept of Information",
        options: ["Only video recordings", "Only government documents", "Only computer software", "Journals, magazines and other types of documents"],
        answer: 3,
        explain: "Reel microfilm is used to store journals and magazines and other types of documents."
      },
      {
        q: "How many factors are to be considered in evaluating the credibility of an information source?",
        topic: "Module 2: Concept of Information",
        options: ["Five", "Four", "Three", "Seven"],
        answer: 0,
        explain: "They are authority, objectivity, quality, currency and relevance."
      },
      {
        q: "Checking that the language of a work is free of emotion-rousing words and biases relates to which criterion?",
        topic: "Module 2: Concept of Information",
        options: ["Objectivity of the author", "Currency", "Authority of the author", "Relevance of the work"],
        answer: 0,
        explain: "Under objectivity, the language should be free of emotion rousing words and biases."
      },
      {
        q: "Checking for logical structure, grammatical blemishes and correct labelling of tables and charts relates to which criterion?",
        topic: "Module 2: Concept of Information",
        options: ["Quality of the work", "Objectivity of the author", "Authority of the author", "Currency"],
        answer: 0,
        explain: "These checks are listed under the quality of the work."
      },
      {
        q: "When evaluating a website for currency, what is very important?",
        topic: "Module 2: Concept of Information",
        options: ["The date of publication or when it was last updated", "The length of the web address", "The colour scheme of the site", "The number of pictures on the page"],
        answer: 0,
        explain: "For a website, the date of publication or last update is very important."
      },
      {
        q: "Where can you find out who the author of a book is, according to the notes?",
        topic: "Module 2: Concept of Information",
        options: ["The accession register", "The title page of the book", "The spine label", "The back-of-the-book index"],
        answer: 1,
        explain: "The notes say to know the author through the title page of a book, title of articles or the top or bottom of a web page."
      },
      {
        q: "Why is the term 'digital literacies' plural?",
        topic: "Module 3: Information Literacy",
        options: ["Because it applies to plural nouns only", "Because it is used by many countries", "Because it replaced two older terms", "Because it encompasses a broad spectrum and there is not merely one digital literacy"],
        answer: 3,
        explain: "The notes say it is plural because it encompasses a broad spectrum."
      },
      {
        q: "Information literacy transforms an ordinary student into what?",
        topic: "Module 3: Information Literacy",
        options: ["A programmer and web designer", "A publisher and editor", "A librarian and cataloguer", "An information consumer and lifelong learner"],
        answer: 3,
        explain: "The notes say it transforms an ordinary student into an 'information consumer' and 'lifelong learner'."
      },
      {
        q: "Which body defined information literacy as 'knowing when and why you need information, where to find it, and how to evaluate, use and communicate it in an ethical manner'?",
        topic: "Module 3: Information Literacy",
        options: ["UNESCO", "ALA", "APA", "CILIP"],
        answer: 3,
        explain: "This is the CILIP (2011) definition from the UK."
      },
      {
        q: "Which of these is part of the definition of information literacy?",
        topic: "Module 3: Information Literacy",
        options: ["The ability to repair computers", "The ability to type very fast", "The ability to memorise a whole textbook", "The ability to articulate one's information need"],
        answer: 3,
        explain: "The first ability listed is to articulate one's information need."
      },
      {
        q: "The information literacy landscape is made up of which four literacies?",
        topic: "Module 3: Information Literacy",
        options: ["Oral, textual, numeric and graphical literacies", "Print, microform, electronic and web literacies", "Academic, new, digital and media literacies", "Primary, secondary, tertiary and reference literacies"],
        answer: 2,
        explain: "The landscape comprises academic literacies, new literacies, digital literacies and media literacy."
      },
      {
        q: "Which literacy explores reading and writing in academia as social practice?",
        topic: "Module 3: Information Literacy",
        options: ["Academic literacies", "Digital literacies", "New literacies", "Media literacy"],
        answer: 0,
        explain: "Academic literacies is a field exploring reading and writing in academia as social practice."
      },
      {
        q: "How many digital literacies, expressed as action verbs, are identified in the notes?",
        topic: "Module 3: Information Literacy",
        options: ["Three", "Five", "Nine", "Four"],
        answer: 1,
        explain: "They are Locating and Filtering; Sharing and Collaborating; Organizing and Curating; Creating and Generating; Reusing and Repurposing."
      },
      {
        q: "Digital literacy (singular) is often used to refer to what?",
        topic: "Module 3: Information Literacy",
        options: ["The ability to recognise advertising messages", "The ability to write a research question", "The broad ability to work with digital tools and select the appropriate tools for a task", "The ability to read printed newspapers"],
        answer: 2,
        explain: "Digital literacy refers to the broad ability to work with digital tools and select appropriate tools for a given task."
      },
      {
        q: "Television commercials, billboards and product placement in films are examples of messages studied under which literacy?",
        topic: "Module 3: Information Literacy",
        options: ["Bibliographic literacy", "Academic literacies", "Numeric literacy", "Media literacy"],
        answer: 3,
        explain: "These are examples given under media literacy."
      },
      {
        q: "In the Information Literacy Landscape figure, what sits at the centre where the four literacies overlap?",
        topic: "Module 3: Information Literacy",
        options: ["Media literacy", "Computer literacy", "Study skills", "Information literacy"],
        answer: 3,
        explain: "Information literacy (critical thinking and evaluation) is at the centre of the figure."
      },
      {
        q: "Which is given as an importance of information literacy?",
        topic: "Module 3: Information Literacy",
        options: ["It reduces the cost of textbooks", "It removes the need for lecturers", "It increases the size of the library", "It promotes problem solving approaches and thinking skills"],
        answer: 3,
        explain: "The notes say it promotes problem solving approaches and thinking skills."
      },
      {
        q: "Which feature of information literacy involves integrating retrieved information into one's current knowledge base?",
        topic: "Module 3: Information Literacy",
        options: ["PRESENT", "SYNTHESIZE", "EVALUATE", "TRANSLATE"],
        answer: 1,
        explain: "SYNTHESIZE: integrate the information into one's current knowledge base and apply it to the original need."
      },
      {
        q: "Which feature of information literacy means applying these abilities and concepts to new projects and disciplines?",
        topic: "Module 3: Information Literacy",
        options: ["SYNTHESIZE", "PRESENT", "TRANSLATE", "EVALUATE"],
        answer: 2,
        explain: "TRANSLATE these abilities and concepts to new projects and disciplines."
      },
      {
        q: "Which standard says the information literate student evaluates information critically and competently?",
        topic: "Module 3: Information Literacy",
        options: ["Standard Nine", "Standard Five", "Standard Two", "Standard One"],
        answer: 2,
        explain: "Standard Two concerns evaluating information critically and competently."
      },
      {
        q: "Standards Four, Five and Six describe the student as what kind of learner?",
        topic: "Module 3: Information Literacy",
        options: ["An independent learner", "A part-time learner", "A dependent learner", "A postgraduate learner"],
        answer: 0,
        explain: "Standards Four to Six begin 'The student who is an independent learner'."
      },
      {
        q: "Which standard says the student participates effectively in groups to pursue and generate information?",
        topic: "Module 3: Information Literacy",
        options: ["Standard Three", "Standard Four", "Standard Six", "Standard Nine"],
        answer: 3,
        explain: "Standard Nine: participates effectively in groups to pursue and generate information."
      },
      {
        q: "Which standard is about practising ethical behaviour in regard to information and information technology?",
        topic: "Module 3: Information Literacy",
        options: ["Standard Six", "Standard One", "Standard Eight", "Standard Four"],
        answer: 2,
        explain: "Standard Eight concerns ethical behaviour in regard to information and information technology."
      },
      {
        q: "According to the notes, where may information be stored?",
        topic: "Module 3: Information Literacy",
        options: ["Only in printed books", "In a book, technology or even with a human being", "Only in the library catalogue", "Only on the Internet"],
        answer: 1,
        explain: "The notes say information may be stored in book/technology or even with human beings."
      },
      {
        q: "Using information in an ethical manner essentially requires students to understand what?",
        topic: "Module 3: Information Literacy",
        options: ["How to hide their sources", "How to avoid using the library", "How to cite and use information without offending individuals", "How to copy without being noticed"],
        answer: 2,
        explain: "Students must understand how to cite and use information in a way not to impinge, malign or offend individuals."
      },
      {
        q: "At least how many access points (cards) are provided for an item of information in the card catalogue?",
        topic: "Module 4: Information Access Tools",
        options: ["Three", "Five", "One", "Two"],
        answer: 0,
        explain: "At least three access points are provided: author card, title card and subject card."
      },
      {
        q: "What are information access tools?",
        topic: "Module 4: Information Access Tools",
        options: ["Rooms where rare books are kept", "Utilities used to locate, access and retrieve information", "Machines used to print and bind books", "Rules for borrowing library books"],
        answer: 1,
        explain: "They are information finding aids used to locate, access and retrieve information quickly and easily."
      },
      {
        q: "A brief summary of the contents of a research work is known as what?",
        topic: "Module 4: Information Access Tools",
        options: ["A catalogue", "A bibliography", "An index", "An abstract"],
        answer: 3,
        explain: "The module's own solution gives 'Abstract' as the answer."
      },
      {
        q: "Which of these is a use of an abstract?",
        topic: "Module 4: Information Access Tools",
        options: ["It shows the shelf where a book is kept", "It helps the reader to know the purpose of a research work", "It gives the accession number of a book", "It lists names and addresses of organizations"],
        answer: 1,
        explain: "Among its uses, an abstract helps the reader know the purpose of a research work and saves the reader's time."
      },
      {
        q: "What is an index, as defined in Module 4?",
        topic: "Module 4: Information Access Tools",
        options: ["A guide to the contents of a periodical", "A program that searches a database", "A summary of a research article", "A list of all books in a library"],
        answer: 0,
        explain: "An index is a guide to the contents of a periodical, giving references to published articles."
      },
      {
        q: "Which type of index is a list of words that appears at the end of a textbook?",
        topic: "Module 4: Information Access Tools",
        options: ["Back of the Book Index", "Systematic Index", "Specialized Index", "General Index"],
        answer: 0,
        explain: "Back of the book indexes list major words and important concepts used in a text."
      },
      {
        q: "Which category of index covers a broad variety of topics?",
        topic: "Module 4: Information Access Tools",
        options: ["General index", "Subject index", "Specialized index", "Systematic index"],
        answer: 0,
        explain: "The module's solution gives 'General index' as the answer."
      },
      {
        q: "A systematic list of all published materials on a given subject or a country is called what?",
        topic: "Module 4: Information Access Tools",
        options: ["A bibliography", "A directory", "A concordance", "An abstract"],
        answer: 0,
        explain: "The module's solution gives 'Bibliography' as the answer."
      },
      {
        q: "What is a library catalogue?",
        topic: "Module 4: Information Access Tools",
        options: ["A summary of a research article", "A web page for searching the Internet", "A list of words at the end of a textbook", "The alphabetical or classified list of all that a library or group of libraries has in stock"],
        answer: 3,
        explain: "It is the record or inventory of a library's holdings at a particular time."
      },
      {
        q: "Which of the following is NOT one of the forms of catalogue listed in the notes?",
        topic: "Module 4: Information Access Tools",
        options: ["Shelf list", "Online catalogue", "Microfiche catalogue", "Card catalogue"],
        answer: 2,
        explain: "The forms listed are card, printed, shelf list and online catalogue."
      },
      {
        q: "On what size of card are descriptions entered in a card catalogue?",
        topic: "Module 4: Information Access Tools",
        options: ["3 by 5 cards", "8 by 11 cards", "4 by 6 cards", "5 by 8 cards"],
        answer: 0,
        explain: "The notes say descriptions are entered on 3 by 5 cards."
      },
      {
        q: "Which three classification schemes are named as notable in Module 4?",
        topic: "Module 4: Information Access Tools",
        options: ["Dewey Decimal, Bliss and Library of Congress", "Dewey Decimal, Colon and Universal Decimal", "Bliss, Colon and Harvard", "APA, MLA and Chicago"],
        answer: 0,
        explain: "Module 4 names Dewey Decimal, Bliss and Library of Congress Classification Schemes."
      },
      {
        q: "The cards provided for an item in the card catalogue may be as many as:",
        topic: "Module 4: Information Access Tools",
        options: ["Six", "Four", "Fifty", "Fifteen"],
        answer: 3,
        explain: "The notes say in most cases it is far more than three and may be as many as fifteen."
      },
      {
        q: "Why is the main entry so called?",
        topic: "Module 4: Information Access Tools",
        options: ["Because it carries the price of the book", "Because it is filed first in the drawer", "Because it is the largest card in the catalogue", "Because it has tracings of the other entries prepared for the item"],
        answer: 3,
        explain: "It has tracings of other entries and so carries the fullest information."
      },
      {
        q: "If a book has more than three authors, what becomes the main entry in a card catalogue?",
        topic: "Module 4: Information Access Tools",
        options: ["The title", "The first author", "The subject", "The publisher"],
        answer: 0,
        explain: "The notes say if authors are more than three, the main entry is no more the author but the title."
      },
      {
        q: "The rule that a book with more than three authors is entered under title also applies to the electronic catalogue.",
        topic: "Module 4: Information Access Tools",
        options: ["True", "False"],
        answer: 1,
        explain: "The notes say this is not applicable to the electronic catalogue, which provides for as many authors as listed."
      },
      {
        q: "What is an accession number?",
        topic: "Module 4: Information Access Tools",
        options: ["The code that denotes the subject of a book", "The number given to an item as it comes to the library, unique to each copy", "The number of pages in a book", "The international number assigned by the publisher"],
        answer: 1,
        explain: "The accession number is unique to a copy of a title."
      },
      {
        q: "In the sample author card for 'The Benin-Ife Controversy', what is the heading?",
        topic: "Module 4: Information Access Tools",
        options: ["The Benin-Ife controversy", "wadOrm Communications", "Benin - Nigeria - History", "OBOMOGHIE, Wajeed"],
        answer: 3,
        explain: "The author card is headed by the author's surname in upper case followed by other names."
      },
      {
        q: "On the sample author card, what is the year of publication of 'The Benin-Ife Controversy'?",
        topic: "Module 4: Information Access Tools",
        options: ["2021", "2010", "2013", "2004"],
        answer: 2,
        explain: "The card shows 'wadOrm, 2013'."
      },
      {
        q: "What takes the heading of a subject card?",
        topic: "Module 4: Information Access Tools",
        options: ["Each subject discussed in the book", "The name of the author", "The accession number", "The title of the book"],
        answer: 0,
        explain: "Each subject discussed in the book takes the heading of a subject card."
      },
      {
        q: "What is the full meaning of OPAC?",
        topic: "Module 4: Information Access Tools",
        options: ["Official Public Archive Centre", "Online Periodical and Article Collection", "Open Print Access Catalogue", "Online Public Access Catalogue"],
        answer: 3,
        explain: "The module's solution gives Online Public Access Catalogue."
      },
      {
        q: "What is a web search tool?",
        topic: "Module 4: Information Access Tools",
        options: ["A web page where you can conduct a search on the web", "A printed list of websites", "A card catalogue of web pages", "A device for connecting to Wi-Fi"],
        answer: 0,
        explain: "A web search tool is simply a web page where you can conduct search on the web."
      },
      {
        q: "Search tools that are sorted by humans are called what?",
        topic: "Module 4: Information Access Tools",
        options: ["Meta-search engines", "Spiders", "Directories", "Robots"],
        answer: 2,
        explain: "The notes say search tools sorted by humans are called directories."
      },
      {
        q: "Which statement describes directories rather than search engines?",
        topic: "Module 4: Information Access Tools",
        options: ["They cover far more web sites", "They scan each web site visited and record the content in a database", "They are created by computer software programs", "They are created by human editors and cover only a tiny portion of the web"],
        answer: 3,
        explain: "Directories are created by human editors and cover only a tiny portion of the web."
      },
      {
        q: "When is a search engine more useful than a directory?",
        topic: "Module 4: Information Access Tools",
        options: ["When browsing menu categories alphabetically", "When seeking human reviewed sites on broad topics", "When seeking web sites about narrow, specific topics or obscure words or phrases", "When looking for ratings written by editors"],
        answer: 2,
        explain: "Search engines are useful for narrow, specific topics or obscure words or phrases."
      },
      {
        q: "The quality of web sites indexed in a search engine is more consistent than in a directory.",
        topic: "Module 4: Information Access Tools",
        options: ["True", "False"],
        answer: 1,
        explain: "The notes say the quality of web sites indexed in a search engine is less consistent than in a directory."
      },
      {
        q: "Why are subject-oriented information collections sometimes called subject trees?",
        topic: "Module 4: Information Access Tools",
        options: ["Because they branch out from their opening page to many sub-pages", "Because they grow automatically every day", "Because they are printed on paper", "Because they are kept by forestry libraries"],
        answer: 0,
        explain: "They 'branch' out from their opening page to many sub-pages."
      },
      {
        q: "What does a meta-search engine do with the keywords submitted in its search box?",
        topic: "Module 4: Information Access Tools",
        options: ["It transmits the search simultaneously to several individual search engines", "It searches only its own large database of web pages", "It sends the keywords to a librarian", "It stores the keywords for later use"],
        answer: 0,
        explain: "A meta-search engine sends the search simultaneously to several search engines and their databases."
      },
      {
        q: "Which of these is an example of a meta-search engine?",
        topic: "Module 4: Information Access Tools",
        options: ["Dogpile", "Jumia", "WebMD", "Google"],
        answer: 0,
        explain: "Examples given are MetaCrawler, Dogpile, Excite and Mamma."
      },
      {
        q: "Which of these is listed as a medical search engine?",
        topic: "Module 4: Information Access Tools",
        options: ["Hoovers", "Podscope", "MapQuest", "WebMD"],
        answer: 3,
        explain: "GoPubMed, Healia, SearchMedica and WebMD are listed under Medical."
      },
      {
        q: "Jumia, Konga, OLX and Alibaba are examples of which category of search engine?",
        topic: "Module 4: Information Access Tools",
        options: ["All-purpose", "Business", "Social", "Books"],
        answer: 1,
        explain: "They are listed under the Business category."
      },
      {
        q: "Youtube, Podscope and PicSearch belong to which category of search engine?",
        topic: "Module 4: Information Access Tools",
        options: ["Legal", "Question & Answer", "Maps", "Multimedia"],
        answer: 3,
        explain: "They are listed under the Multimedia category."
      },
      {
        q: "Which reference source contains detailed descriptions of places and is intended primarily for the traveller?",
        topic: "Module 5: Reference Sources",
        options: ["Atlas", "Guidebook", "Handbook", "Directory"],
        answer: 1,
        explain: "That is the definition of a guidebook."
      },
      {
        q: "What are reference sources?",
        topic: "Module 5: Reference Sources",
        options: ["Publications meant to be read from cover to cover like novels", "Publications planned and written to be consulted for items of information rather than read from cover to cover", "Unpublished notes kept by lecturers", "Books that can be borrowed for a whole semester"],
        answer: 1,
        explain: "Reference sources are consulted for items of information, not read from cover to cover."
      },
      {
        q: "A reference source can be in the form of a book or other formats.",
        topic: "Module 5: Reference Sources",
        options: ["True", "False"],
        answer: 0,
        explain: "The notes state that a reference source or material can be in the form of a book or other formats."
      },
      {
        q: "What is an atlas?",
        topic: "Module 5: Reference Sources",
        options: ["A book of maps and geographical information", "A list of names and addresses", "A list of events in date order", "A dictionary of geographical places"],
        answer: 0,
        explain: "The atlas represents a book of maps and geographical information."
      },
      {
        q: "A list of important events described in order of the dates on which they occurred is called what?",
        topic: "Module 5: Reference Sources",
        options: ["Directory", "Chronology", "Yearbook", "Concordance"],
        answer: 1,
        explain: "This is the definition of a chronology."
      },
      {
        q: "What is a concordance?",
        topic: "Module 5: Reference Sources",
        options: ["A publication on the events of the previous year", "A dictionary of geographical places", "A list of names and addresses of institutions", "An alphabetical listing of key words or phrases found in the work of an author or a collection of writings"],
        answer: 3,
        explain: "A concordance lists key-words or phrases found in an author's work alphabetically."
      },
      {
        q: "Which reference source covers knowledge or branches of knowledge in a comprehensive but summary fashion?",
        topic: "Module 5: Reference Sources",
        options: ["Index", "Encyclopaedia", "Gazetteer", "Almanac"],
        answer: 1,
        explain: "That is the definition of an encyclopaedia."
      },
      {
        q: "The reference source which provides a brief survey of a particular subject is a:",
        topic: "Module 5: Reference Sources",
        options: ["Concordance", "Guidebook", "Manual", "Handbook"],
        answer: 3,
        explain: "A handbook discusses one broad subject in brief, or gives a brief survey of a particular subject."
      },
      {
        q: "Which reference source contains the trends and events of the previous year?",
        topic: "Module 5: Reference Sources",
        options: ["Yearbook", "Almanac", "Thesaurus", "Chronology"],
        answer: 0,
        explain: "A year-book contains the trends and events of the previous year."
      },
      {
        q: "In Module 5, how is a bibliography described?",
        topic: "Module 5: Reference Sources",
        options: ["A narrative of events in date order", "A dictionary of geographical places", "A compilation of related words", "A guide to other information sources listing author, title and publication information"],
        answer: 3,
        explain: "A bibliography is a list of books and other materials that provides author, title and publication information."
      },
      {
        q: "The Oxford Companion to Film is given as an example of which reference source?",
        topic: "Module 5: Reference Sources",
        options: ["Gazetteer", "Almanac", "Historical table", "Review and criticism source"],
        answer: 3,
        explain: "Review and criticism sources provide reviews or critiques of a person's work."
      },
      {
        q: "For facts and statistics for a single year, which reference source do you need?",
        topic: "Module 5: Reference Sources",
        options: ["Index", "Abstract", "Historical yearbook", "Chronology"],
        answer: 2,
        explain: "Historical yearbooks provide facts and statistics for a single year and may be published annually."
      },
      {
        q: "According to the notes, which source should be consulted first for information about a geographical location?",
        topic: "Module 5: Reference Sources",
        options: ["A gazetteer", "A yearbook", "An encyclopaedia", "A dictionary"],
        answer: 0,
        explain: "A gazetteer is designed for the sole purpose of providing information about geographical names and places."
      },
      {
        q: "Which characteristic of reference books means they give a quick introduction to a topic?",
        topic: "Module 5: Reference Sources",
        options: ["Non-circulating", "Overview", "Tracing", "Cross reference"],
        answer: 1,
        explain: "Overview: reference books provide a quick introduction to your topic, a brief overview."
      },
      {
        q: "Which reference material answers 'What is the meaning of the term ecosphere?'",
        topic: "Module 5: Reference Sources",
        options: ["Directory", "Atlas", "Dictionary", "Encyclopaedia"],
        answer: 2,
        explain: "Language/terms questions correspond to a dictionary."
      },
      {
        q: "Which reference material answers 'What developments have taken place in building technology within the past 5 years?'",
        topic: "Module 5: Reference Sources",
        options: ["Gazetteer", "Yearbook", "Bibliography", "Manual"],
        answer: 1,
        explain: "Trend/development questions correspond to a yearbook."
      },
      {
        q: "Which reference material answers 'Where was the first Nigerian architect educated?'",
        topic: "Module 5: Reference Sources",
        options: ["Atlas/Gazetteer", "Directory", "Encyclopaedia", "Biographical sources"],
        answer: 3,
        explain: "Questions about people correspond to biographical sources."
      },
      {
        q: "Which reference material gives the names and addresses of some universities in East Africa?",
        topic: "Module 5: Reference Sources",
        options: ["Bibliography", "Yearbook", "Directory", "Gazetteer"],
        answer: 2,
        explain: "Organisation questions correspond to a directory."
      },
      {
        q: "Which reference material gives background on a topic such as scientific socialism?",
        topic: "Module 5: Reference Sources",
        options: ["Manual", "Yearbook", "Directory", "Encyclopaedia"],
        answer: 3,
        explain: "Background questions correspond to an encyclopaedia."
      },
      {
        q: "According to the discipline table, which subject matter is linked to Science (Biology) as well as Social Sciences and Humanities?",
        topic: "Module 5: Reference Sources",
        options: ["Gender disparities at work places", "Scientific socialism", "Women and Employment", "Discrimination against women"],
        answer: 0,
        explain: "'Gender disparities at work places' is listed under Science (Biology), Social Sciences, Humanities."
      },
      {
        q: "Which of the following is a right protected under the Copyright Act?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Free use of the work by anyone", "Translation of the work", "Destruction of all copies of the work", "Removal of the author's name"],
        answer: 1,
        explain: "Protected rights include reproduction, translation, derivative works, distribution, public performance and broadcasting."
      },
      {
        q: "What does intellectual property refer to?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["The land and buildings owned by a person", "The books bought by a library", "The money earned from employment", "The intellectual creativity of a creator"],
        answer: 3,
        explain: "Intellectual property refers to the intellectual creativity of a creator."
      },
      {
        q: "What are Intellectual Property Rights (IPR)?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Exclusive rights given to creators for their creations", "Rights of libraries to lend books", "Rights of students to borrow theses", "Rights of governments to tax authors"],
        answer: 0,
        explain: "IPR are the exclusive rights given to creators for their creations."
      },
      {
        q: "What is a patent?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["A right to copy a published book", "A licence to open a library", "An exclusive right granted for an invention", "A sign that identifies a brand"],
        answer: 2,
        explain: "A patent is an exclusive right granted for an invention, a product or process offering a new way of doing something."
      },
      {
        q: "What is the initial term of recognition for a layout design for integrated circuits?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["70 years", "20 years", "5 years", "10 years"],
        answer: 3,
        explain: "The initial term is 10 years, after which it may be renewed from time to time."
      },
      {
        q: "The protection of new plant varieties recognises the role of whom as cultivators and conservers?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Librarians", "Farmers", "Publishers", "Engineers"],
        answer: 1,
        explain: "The objective is to recognise the role of farmers and the contribution of traditional, rural and tribal communities to biodiversity."
      },
      {
        q: "According to the 'Overview of Intellectual Property' figure, how long can registered design rights last?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Up to 20 years", "Up to 25 years", "Forever", "Life plus 70 years"],
        answer: 1,
        explain: "The figure gives 'Up to 25 years' for registered design rights."
      },
      {
        q: "What is the prime objective of copyright as a form of intellectual property?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["The promotion of monopoly", "The protection of creativity", "The censorship of books", "The taxation of authors"],
        answer: 1,
        explain: "Copyright has as its prime objective the protection of creativity."
      },
      {
        q: "Which law governs copyright acquisition and administration in Nigeria?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Trade Marks Act Cap. T13 Laws of the Federation of Nigeria 2010", "National Library Act Cap. N56 Laws of the Federation of Nigeria 2004", "Nigerian Patent Act Cap. P2 Laws of the Federation of Nigeria 1990", "Nigerian Copyright Act Cap. C28 Laws of the Federation of Nigeria 2004"],
        answer: 3,
        explain: "The notes cite the Nigerian Copyright Act Cap. C28 LFN 2004."
      },
      {
        q: "Which principle of copyright holds that the author, being the creator, should enjoy the fruit of his labour?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Natural justice", "The economic argument", "The cultural argument", "The social argument"],
        answer: 0,
        explain: "Natural justice: the author should enjoy the fruit of his labour and prevent others from reaping where they did not sow."
      },
      {
        q: "In which case did the Supreme Court of Nigeria give its imprimatur to the principle of natural justice in copyright?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Plateau Publishing Co. & Ors v Chief Chuks Adophy", "C.F.A.O v Archbold", "Offrey v S.O Ola & Ors", "M.C.S Ltd v Adeokin Records"],
        answer: 0,
        explain: "The notes cite Plateau Publishing Co. & Ors v Chief Chuks Adophy (1986) 4 N.W.L.R (PT. 34) 205."
      },
      {
        q: "Which English court decision was adopted by the Nigerian Supreme Court in Plateau Publishing Co. v Adophy?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Colburn v Simmis", "Akinyemi v The Sun Publishing", "M.C.S v Adeokin", "C.F.A.O v Archbold"],
        answer: 0,
        explain: "The court adopted the English decision in Colburn v Simmis (1843)."
      },
      {
        q: "Which publisher's African writers series is said to have brought out the beauty in African culture?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Prentice Hall", "Kogan Page", "Heinemann Educational Books Ltd", "Bosem Publishers"],
        answer: 2,
        explain: "The notes credit the series by Heinemann Educational Book Ltd."
      },
      {
        q: "Which requirement means a work must be the creator's own ingenuity to qualify for copyright?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Originality", "Fixation", "Publicity", "Nationality"],
        answer: 0,
        explain: "Originality: the work must be an original work of the creator's ingenuity."
      },
      {
        q: "The 'nationality' condition for copyright means the work must be such that could be accorded what?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["National treatment", "A national tax exemption", "A national library number", "A national award"],
        answer: 0,
        explain: "The work must be such that could be accorded 'national treatment', especially when originating from a foreign country."
      },
      {
        q: "According to M.C.S Ltd v Adeokin Records, who can be the legal owner of copyright with the right to seek redress?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["The reader, the borrower or the librarian", "The author, the assignee or the licensee", "The printer, the binder or the seller", "The reviewer, the critic or the editor"],
        answer: 1,
        explain: "The Court of Appeal named the author himself, the assignee and the licensee."
      },
      {
        q: "How long does copyright last in literary, musical or artistic works other than photographs?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Seventy years after the end of the year in which the author dies", "Ten years, renewable from time to time", "Twenty years from the date of filing", "Fifty years after the end of the year in which the author dies"],
        answer: 0,
        explain: "The First Schedule gives seventy years after the end of the year in which the author dies."
      },
      {
        q: "For a literary work owned by government or a body corporate, copyright lasts seventy years from when?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["The end of the year in which the author dies", "The date the work was registered", "The end of the year in which the work was first published", "The date the work was written"],
        answer: 2,
        explain: "For government or a body corporate it is seventy years after the end of the year of first publication."
      },
      {
        q: "What is violation of copyright better known as?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Fixation", "Assignment", "Infringement", "Fair dealing"],
        answer: 2,
        explain: "The notes say violation of copyright is better known as infringement."
      },
      {
        q: "What must circumstantial evidence of copyright infringement typically show?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["That the copier is a registered library user", "That both works were written in the same year", "Substantial similarity between the works and that the copier had access to the original", "That both works have the same publisher"],
        answer: 2,
        explain: "It must show substantial similarity and prove that the copier had access to the original."
      },
      {
        q: "If two works are identical but each was produced through the original and independent work of its creator, there is no infringement.",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["True", "False"],
        answer: 0,
        explain: "The notes say there is no infringement where each work is produced through original and independent work."
      },
      {
        q: "Innocence is a complete defence to an action for infringement of copyright.",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["True", "False"],
        answer: 1,
        explain: "The court held that innocence is no defence to an action for infringement of copyright."
      },
      {
        q: "For private reproduction for personal purposes to be an exception to copyright, it must be what?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["A single copy that is not a substantial part of the work", "Any number of copies for sale", "Up to ten copies of the whole work", "A full copy shared with a class"],
        answer: 0,
        explain: "It must be a single copy, not a substantial part, and must not prejudice the interest of the author."
      },
      {
        q: "In academic parlance, the ethical use of information is most associated with which subject?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Plagiarism and academic dishonesty", "Binding and reprography", "Cataloguing and classification", "Patents and trademarks"],
        answer: 0,
        explain: "The most relevant issue in academic parlance is plagiarism and academic dishonesty."
      },
      {
        q: "Which of these is an incidence of plagiarism?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Putting a quotation in quotation marks and citing the source", "Listing every source in the references", "Copying blocks of text directly without quotation marks and appropriate referencing", "Asking a librarian for help with a search"],
        answer: 2,
        explain: "Copying text directly without quotation marks and referencing is the first example given."
      },
      {
        q: "Paraphrasing another author's ideas without referencing the source is not plagiarism because no direct quotation is used.",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["True", "False"],
        answer: 1,
        explain: "The notes say paraphrasing that substantially reflects another author's ideas without reference is plagiarism."
      },
      {
        q: "According to the 'Privacy Issues' slide, what captures information about you every time you visit a site?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Tracings", "Cookies", "Spiders", "Abstracts"],
        answer: 1,
        explain: "The slide states that cookies capture information about you every time you visit a site."
      },
      {
        q: "Which of these is a privacy issue listed in regard to the ethical use of information?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Length of abstracts", "Risk of identity theft", "Cost of textbooks", "Shortage of catalogue cards"],
        answer: 1,
        explain: "Privacy issues listed include loss of control, misuse of information, risk to physical privacy and identity theft."
      },
      {
        q: "What is the primary purpose of citation or referencing?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["To hide the sources used", "To enable the reader to easily locate the source materials taken from another author's work", "To make the document longer", "To increase the price of the publication"],
        answer: 1,
        explain: "The primary purpose is to enable the reader to easily locate the source materials."
      },
      {
        q: "When is a page number required in an in-text citation?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Only when citing a website", "Whenever a book has more than one author", "Never", "When referring to a quotation or to figures/data"],
        answer: 3,
        explain: "A page number is required if one is referring to a quotation or to figures/data."
      },
      {
        q: "What does CBE stand for among the organizations that have produced style manuals?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["Centre for Book Editing", "Council of British Editors", "Committee on Bibliographic Entries", "Council of Biology Editors"],
        answer: 3,
        explain: "The notes list the Council of Biology Editors (CBE)."
      },
      {
        q: "In the MLA book examples given, where does the year of publication appear?",
        topic: "Module 6: Legal and Ethical Issues of Information Use",
        options: ["At the end, after the publisher", "It is not given", "In brackets after the author's name", "Before the title"],
        answer: 0,
        explain: "In the MLA examples the year comes last, e.g. New York: Vintage books, 1972."
      },
      {
        q: "Which statement about the introduction of a report is correct?",
        topic: "Module 7: Report Writing and Citation",
        options: ["It contains the writer's recommendations", "It is never written in past tense", "It can be written last but is usually presented first", "It must be written first and presented last"],
        answer: 2,
        explain: "The introduction can be written last but is usually presented first."
      },
      {
        q: "Who described a report as a formal, objective and authoritative document designed to address a particular problem?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Akerele (2018)", "Soola (2005)", "Aina (2004)", "Forsyth (2010)"],
        answer: 1,
        explain: "This definition is credited to Soola (2005)."
      },
      {
        q: "Reports form the basis for solving problems and making decisions, often in which subjects?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Business and the sciences", "Sports and recreation", "Music and fine arts", "Religion and philosophy"],
        answer: 0,
        explain: "The notes say often in the subject of business and the sciences."
      },
      {
        q: "Why is a report usually written following a standardized format?",
        topic: "Module 7: Report Writing and Citation",
        options: ["So that only the writer can understand it", "So readers can find information easily and focus on specific areas", "So that it is as long as possible", "So that it cannot be copied"],
        answer: 1,
        explain: "A standardized format allows readers to find the information easily and focus on specific areas."
      },
      {
        q: "Which of these is a characteristic of an effective written report?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Unstructured and informal", "Long, complex and technical", "Emotional and persuasive", "Clear, concise and accurate"],
        answer: 3,
        explain: "An effective report is clear, concise, accurate, easy to understand, appropriate and well organised."
      },
      {
        q: "How many sections of a written report are listed in Module 7?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Five", "Ten", "Twelve", "Seven"],
        answer: 1,
        explain: "From title page to appendices there are ten sections."
      },
      {
        q: "Which section of a report gives the headings, subheadings and page numbers?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Abstract", "References", "Table of contents", "Findings"],
        answer: 2,
        explain: "The table of contents shows the sections of the report with headings, subheadings and page numbers."
      },
      {
        q: "When is the abstract or executive summary of a report prepared?",
        topic: "Module 7: Report Writing and Citation",
        options: ["First", "Last", "Before the investigation", "After the title page only"],
        answer: 1,
        explain: "It is mainly written in past tense and prepared last."
      },
      {
        q: "What does the 'procedure' aspect of a report's introduction outline?",
        topic: "Module 7: Report Writing and Citation",
        options: ["The methods used to collect information", "The key findings of the report", "The list of sources consulted", "The opinions of the writer"],
        answer: 0,
        explain: "The procedure outlines methods such as questionnaire, interviews, observations and/or research."
      },
      {
        q: "When presenting the findings of a report, the writer should include his or her own interpretation.",
        topic: "Module 7: Report Writing and Citation",
        options: ["True", "False"],
        answer: 1,
        explain: "Only facts are given, with no interpretation by the writer during presentation of the findings."
      },
      {
        q: "In which part of a report may the writer analyse, interpret and evaluate the findings?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Appendices", "Discussion", "Table of contents", "Title page"],
        answer: 1,
        explain: "In the discussion you may be required to analyse, interpret and evaluate the findings."
      },
      {
        q: "Which section gives the opinions of the writer about possible changes or solutions to the problems?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Findings", "Introduction", "Abstract", "Recommendations"],
        answer: 3,
        explain: "Recommendations state who should take action, what should be done, when and how."
      },
      {
        q: "Which of these may be included in the appendices of a report?",
        topic: "Module 7: Report Writing and Citation",
        options: ["The title of the report", "Interview questions", "The terms of reference", "The main conclusions"],
        answer: 1,
        explain: "Appendices may include interview questions, surveys, glossary and figures."
      },
      {
        q: "What is a citation, in simple terms?",
        topic: "Module 7: Report Writing and Citation",
        options: ["A summary of a report", "A number given to a book in the library", "A list of chapters in a book", "A reference to an information source"],
        answer: 3,
        explain: "A citation is simply a reference to an information source."
      },
      {
        q: "What does MLA stand for?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Modern Language Association", "Media Literacy Association", "Modern Library Association", "Manual of Literary Authors"],
        answer: 0,
        explain: "MLA style is that of the Modern Language Association."
      },
      {
        q: "Which of the following is NOT one of the four citation styles listed in Module 7?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Bliss style", "APA style", "Chicago/Turabian style", "Harvard style"],
        answer: 0,
        explain: "Bliss is a classification scheme, not a citation style; the four styles are APA, Harvard, MLA and Chicago/Turabian."
      },
      {
        q: "What does in-text citation involve?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Putting the full title of each source in the table of contents", "Writing a summary of each source", "Citing the author's last name, year of publication and/or page number within the body of the write-up", "Listing all sources at the end of the report"],
        answer: 2,
        explain: "In-text citation places author's last names, year and/or page number within the text."
      },
      {
        q: "What is the first step in writing citation?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Identify the citation elements", "Create the in-text citation", "Choose your citation style", "Determine the kind of source"],
        answer: 2,
        explain: "The first step listed is to choose your citation style."
      },
      {
        q: "Which step comes immediately after creating the in-text citation?",
        topic: "Module 7: Report Writing and Citation",
        options: ["Prepare the appendices", "Choose your citation style", "Write the abstract", "Determine the kind of source"],
        answer: 3,
        explain: "After creating the in-text citation, decide what kind of source you want to cite."
      },
      {
        q: "Bibliographic citations usually contain more publication facts than in-text citations.",
        topic: "Module 7: Report Writing and Citation",
        options: ["True", "False"],
        answer: 0,
        explain: "The notes say bibliographic citations usually contain more publication facts than the in-text citation."
      },
      {
        q: "When creating a bibliographic citation, what should you pay particular attention to?",
        topic: "Module 7: Report Writing and Citation",
        options: ["The number of pages in the source", "The price of the source", "The colour of the ink used", "What is and is not capitalized, and the punctuation and spaces separating each part"],
        answer: 3,
        explain: "Pay attention to capitalization and to the punctuation and spaces that separate each part."
      }
    ]
  }
];
