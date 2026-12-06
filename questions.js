/* ==========================================================
   GST CBT: settings and question bank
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
  freeDailyQuestions: 30,   // free users can practise this many questions a day (in 10s, 20s or 30s). Premium has no limit. Use 0 to remove the limit.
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
      }
    ]
  }
];
