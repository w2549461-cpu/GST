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
  whatsappUrl: "https://whatsapp.com/channel/0029VbCdz9H6rsQoEQkTTV2J",  // official channel link. Students are invited after finishing a test, and see a Join button on the home screen. Leave empty to turn it off.
  groupUrl: "https://chat.whatsapp.com/DZyIWhTEUMsHkJ5hI2mhN1?s=cl&p=a&iam=2",  // student group link
  premiumPrice: "₦2,000",   // shown on the Premium card and in the WhatsApp message
  premiumWhatsApp: "2349058237495",       // your WhatsApp number for premium requests: digits only, with country code, e.g. 2348012345678
  accountNumber: "9058237495",   // payment account shown to free users
  accountName: "Temitope Ayomide",
  bankName: "Moniepoint",        // type your bank's name here, e.g. "OPay"
  freeDailyQuestions: 20,   // most questions a free user can practise in one day. Premium has no limit. Use 0 to remove the limit.
  freeBatchQuestions: 10,   // how many are open at a time
  freeWaitHours: 4,         // hours to wait for the next set (if you change these, also update the moving bar and notices.js)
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
  },
  {
    code: "MTH 101",
    title: "Mathematics",
    questions: [
      {
        q: "Which of the following is a well-defined set?",
        topic: "Set Theory",
        options: ["The set of students in a class whose height exceeds 180 cm", "The set of good lecturers in OAU", "The set of tall students in a class", "The set of beautiful cities in Nigeria"],
        answer: 0,
        explain: "A set is well-defined when we can decide with certainty whether an object belongs to it. A fixed height limit can be measured, but words like tall, beautiful and good are subjective."
      },
      {
        q: "The set A = {x : x is a natural number and x ≤ 5} in roster form is",
        topic: "Set Theory",
        options: ["{1, 2, 3, 4}", "{2, 3, 4, 5}", "{0, 1, 2, 3, 4, 5}", "{1, 2, 3, 4, 5}"],
        answer: 3,
        explain: "Natural numbers start from 1, so the natural numbers up to and including 5 are 1, 2, 3, 4 and 5."
      },
      {
        q: "Let A = {1, 2, 3, 4, 5, 6} and B = {4, 5, 6, 7, 8}. Find A ∪ B.",
        topic: "Set Theory",
        options: ["{1, 2, 3, 7, 8}", "{4, 5, 6}", "{1, 2, 3, 4, 5, 6, 7}", "{1, 2, 3, 4, 5, 6, 7, 8}"],
        answer: 3,
        explain: "The union contains every element that is in A or in B, each listed once."
      },
      {
        q: "Let A = {1, 2, 3, 4, 5, 6} and B = {4, 5, 6, 7, 8}. Find A ∩ B.",
        topic: "Set Theory",
        options: ["{1, 2, 3}", "{7, 8}", "{1, 2, 3, 4, 5, 6, 7, 8}", "{4, 5, 6}"],
        answer: 3,
        explain: "The intersection contains only the elements that are in both A and B."
      },
      {
        q: "Let A = {1, 2, 3, 4, 5, 6} and B = {4, 5, 6, 7, 8}. Find A \\ B (A minus B).",
        topic: "Set Theory",
        options: ["{4, 5, 6}", "{1, 2, 3}", "{7, 8}", "{1, 2, 3, 7, 8}"],
        answer: 1,
        explain: "A \\ B contains the elements of A that are not in B."
      },
      {
        q: "Let A = {1, 2, 3, 4, 5, 6} and B = {4, 5, 6, 7, 8}. The symmetric difference A △ B is",
        topic: "Set Theory",
        options: ["{4, 5, 6}", "{1, 2, 3, 7, 8}", "{1, 2, 3}", "{1, 2, 3, 4, 5, 6, 7, 8}"],
        answer: 1,
        explain: "The symmetric difference contains the elements that are in exactly one of the two sets, that is (A ∪ B) minus (A ∩ B)."
      },
      {
        q: "If the universal set is U = {1, 2, ..., 10} and A = {2, 4, 6, 8, 10}, then the complement A′ is",
        topic: "Set Theory",
        options: ["{0, 1, 3, 5, 7, 9}", "{1, 3, 5, 7}", "{2, 4, 6, 8, 10}", "{1, 3, 5, 7, 9}"],
        answer: 3,
        explain: "The complement contains the elements of U that are not in A, which are the odd numbers from 1 to 9."
      },
      {
        q: "A set with 5 elements has how many subsets?",
        topic: "Set Theory",
        options: ["25", "10", "32", "64"],
        answer: 2,
        explain: "A set with n elements has 2ⁿ subsets, so 2⁵ = 32."
      },
      {
        q: "How many proper subsets does a set with 4 elements have?",
        topic: "Set Theory",
        options: ["8", "14", "16", "15"],
        answer: 3,
        explain: "There are 2⁴ = 16 subsets in all. A proper subset is any subset except the set itself, so 16 − 1 = 15."
      },
      {
        q: "If n(A) = 20, n(B) = 15 and n(A ∩ B) = 6, then n(A ∪ B) equals",
        topic: "Set Theory",
        options: ["29", "41", "21", "35"],
        answer: 0,
        explain: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 20 + 15 − 6 = 29."
      },
      {
        q: "By De Morgan's law, (A ∪ B)′ equals",
        topic: "Set Theory",
        options: ["A′ ∩ B′", "A ∩ B", "A′ ∪ B′", "A ∪ B′"],
        answer: 0,
        explain: "De Morgan's law says the complement of a union is the intersection of the complements."
      },
      {
        q: "The law A ∩ A = A is called the",
        topic: "Set Theory",
        options: ["Associative law", "Commutative law", "Distributive law", "Idempotent law"],
        answer: 3,
        explain: "The idempotent laws state A ∪ A = A and A ∩ A = A."
      },
      {
        q: "The statement A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) is known as the",
        topic: "Set Theory",
        options: ["De Morgan's law", "Idempotent law", "Complement law", "Distributive law"],
        answer: 3,
        explain: "It shows that union is distributive over intersection."
      },
      {
        q: "For any set A, the intersection A ∩ A′ is equal to",
        topic: "Set Theory",
        options: ["The empty set ∅", "A", "A′", "The universal set U"],
        answer: 0,
        explain: "By the complement law, a set and its complement have no element in common."
      },
      {
        q: "If A = {1, 2} and B = {a, b, c}, the number of elements in the Cartesian product A × B is",
        topic: "Set Theory",
        options: ["5", "8", "6", "9"],
        answer: 2,
        explain: "n(A × B) = n(A) × n(B) = 2 × 3 = 6."
      },
      {
        q: "If A = {1, 2} and B = {x}, then A × B is",
        topic: "Set Theory",
        options: ["{(x, 1), (x, 2)}", "{1, 2, x}", "{(1, x), (2, x)}", "{(1, 2), (x, x)}"],
        answer: 2,
        explain: "A × B is the set of ordered pairs with the first entry from A and the second from B."
      },
      {
        q: "The function f(x) = x² has domain {−2, −1, 0, 1, 2}. Its range is",
        topic: "Set Theory",
        options: ["{0, 1, 4}", "{−2, −1, 0, 1, 2}", "{0, 1, 2, 4}", "{1, 4}"],
        answer: 0,
        explain: "Squaring the domain values gives 4, 1, 0, 1, 4, so the range is {0, 1, 4}."
      },
      {
        q: "A function that is both injective (one-to-one) and surjective (onto) is called",
        topic: "Set Theory",
        options: ["Constant", "Many-to-one", "Periodic", "Bijective"],
        answer: 3,
        explain: "A bijective function pairs every element of the domain with exactly one element of the codomain and covers the whole codomain."
      },
      {
        q: "Which of the following functions from R to R is one-to-one?",
        topic: "Set Theory",
        options: ["f(x) = 2x + 3", "f(x) = |x|", "f(x) = cos x", "f(x) = x²"],
        answer: 0,
        explain: "Different inputs always give different outputs for 2x + 3. The others repeat values, for example f(−1) = f(1) for x² and |x|."
      },
      {
        q: "If f(x) = x + 1 and g(x) = 2x, then (f ∘ g)(x) = f(g(x)) is",
        topic: "Set Theory",
        options: ["x + 2", "2x + 2", "3x + 1", "2x + 1"],
        answer: 3,
        explain: "Put g(x) = 2x into f: f(2x) = 2x + 1."
      },
      {
        q: "The domain of the real function f(x) = √(x − 3) is",
        topic: "Set Theory",
        options: ["x > 3", "All real numbers", "x ≥ 3", "x ≤ 3"],
        answer: 2,
        explain: "The expression under the square root must be at least 0, so x − 3 ≥ 0 and x ≥ 3."
      },
      {
        q: "In a class of 40 students, 25 take Mathematics, 20 take Physics and 5 take neither. How many take both subjects?",
        topic: "Set Theory",
        options: ["20", "10", "15", "5"],
        answer: 1,
        explain: "35 students take at least one subject. Both = 25 + 20 − 35 = 10."
      },
      {
        q: "In the same class (40 students, 25 take Mathematics, 20 take Physics, 5 take neither), how many take Mathematics only?",
        topic: "Set Theory",
        options: ["20", "15", "25", "10"],
        answer: 1,
        explain: "Mathematics only = 25 − 10 = 15, since 10 students take both subjects."
      },
      {
        q: "Let S = {1, 2, ..., 25}, A the multiples of 2 and C the multiples of 3 in S. Then A ∩ C is",
        topic: "Set Theory",
        options: ["{6, 12, 18}", "{6, 12, 18, 24}", "{3, 6, 9, 12, 15, 18, 21, 24}", "{12, 24}"],
        answer: 1,
        explain: "A number in both sets is a multiple of 2 and 3, so a multiple of 6."
      },
      {
        q: "Solve the inequality 2x − 3 > 5.",
        topic: "Inequalities",
        options: ["x > 8", "x < 4", "x > 1", "x > 4"],
        answer: 3,
        explain: "Add 3 to both sides to get 2x > 8, then divide by 2 to get x > 4."
      },
      {
        q: "If x > y and z < 0, then",
        topic: "Inequalities",
        options: ["x − z < y − z", "x + z < y + z", "xz < yz", "xz > yz"],
        answer: 2,
        explain: "Multiplying both sides of an inequality by a negative number reverses the inequality sign."
      },
      {
        q: "Solve −3x + 6 ≥ 0.",
        topic: "Inequalities",
        options: ["x ≤ 2", "x ≥ 2", "x ≥ −2", "x ≤ −2"],
        answer: 0,
        explain: "Subtract 6 to get −3x ≥ −6. Dividing by −3 reverses the sign, so x ≤ 2."
      },
      {
        q: "Solve (x − 1)(x − 3) < 0.",
        topic: "Inequalities",
        options: ["1 < x < 3", "x < 1 or x > 3", "x > 3", "x < 1"],
        answer: 0,
        explain: "The product is negative only between the roots 1 and 3."
      },
      {
        q: "Solve x² − 5x + 6 ≥ 0.",
        topic: "Inequalities",
        options: ["x ≤ 2 or x ≥ 3", "2 < x < 3", "2 ≤ x ≤ 3", "x ≤ −3 or x ≥ −2"],
        answer: 0,
        explain: "x² − 5x + 6 = (x − 2)(x − 3). It is non-negative outside the roots, including the roots."
      },
      {
        q: "Solve x² < 4.",
        topic: "Inequalities",
        options: ["−2 < x < 0", "−2 < x < 2", "x < 2", "x > 2 or x < −2"],
        answer: 1,
        explain: "x² < 4 means |x| < 2, so −2 < x < 2."
      },
      {
        q: "The solution of |x| < 3 is",
        topic: "Inequalities",
        options: ["x < 3", "0 < x < 3", "x > 3 or x < −3", "−3 < x < 3"],
        answer: 3,
        explain: "|a| < r with r positive means −r < a < r."
      },
      {
        q: "The solution of |x − 2| ≥ 5 is",
        topic: "Inequalities",
        options: ["−3 < x < 7", "x ≥ 7", "x ≤ −3 or x ≥ 7", "x ≤ −7 or x ≥ 3"],
        answer: 2,
        explain: "|a| ≥ r means a ≥ r or a ≤ −r. So x − 2 ≥ 5 or x − 2 ≤ −5, giving x ≥ 7 or x ≤ −3."
      },
      {
        q: "Solve |2x − 1| < 3.",
        topic: "Inequalities",
        options: ["−2 < x < 1", "−1 < x < 1", "x < −1 or x > 2", "−1 < x < 2"],
        answer: 3,
        explain: "−3 < 2x − 1 < 3. Add 1 to get −2 < 2x < 4, then divide by 2."
      },
      {
        q: "The value of |−7| + |3| is",
        topic: "Inequalities",
        options: ["4", "−4", "10", "−10"],
        answer: 2,
        explain: "The modulus is the distance from zero: |−7| = 7 and |3| = 3, so the sum is 10."
      },
      {
        q: "Solve (x + 2)/(x − 1) > 0.",
        topic: "Inequalities",
        options: ["x > 1", "x < −2 or x > 1", "−2 < x < 1", "x < −2"],
        answer: 1,
        explain: "The fraction is positive when numerator and denominator have the same sign, which happens when x < −2 or x > 1."
      },
      {
        q: "For positive numbers a and b, the arithmetic mean–geometric mean inequality states that",
        topic: "Inequalities",
        options: ["(a + b)/2 = √(ab) always", "(a + b)/2 ≤ √(ab)", "(a + b)/2 < √(ab)", "(a + b)/2 ≥ √(ab)"],
        answer: 3,
        explain: "This follows from (√a − √b)² ≥ 0. Equality holds only when a = b."
      },
      {
        q: "For x > 0, the minimum value of x + 1/x is",
        topic: "Inequalities",
        options: ["2", "4", "0", "1"],
        answer: 0,
        explain: "By the AM–GM inequality, x + 1/x ≥ 2, with equality when x = 1."
      },
      {
        q: "Which point lies in the region x + 2y < 6?",
        topic: "Inequalities",
        options: ["(4, 3)", "(6, 3)", "(1, 4)", "(1, 1)"],
        answer: 3,
        explain: "For (1, 1), 1 + 2 = 3 < 6. The other points give 10, 9 and 12."
      },
      {
        q: "If a > b > 0, then",
        topic: "Inequalities",
        options: ["a² < b²", "1/a > 1/b", "1/a < 1/b", "−a > −b"],
        answer: 2,
        explain: "Taking reciprocals of positive numbers reverses the inequality."
      },
      {
        q: "Solve 3x − 4 ≤ 2x + 1.",
        topic: "Inequalities",
        options: ["x ≤ −3", "x ≤ 5", "x ≥ 5", "x ≥ −3"],
        answer: 1,
        explain: "Subtract 2x and add 4 to both sides to get x ≤ 5."
      },
      {
        q: "The roots of x² − 5x + 6 = 0 are",
        topic: "Quadratic Equations",
        options: ["2 and 3", "1 and 6", "−2 and −3", "−1 and −6"],
        answer: 0,
        explain: "x² − 5x + 6 = (x − 2)(x − 3)."
      },
      {
        q: "The discriminant of 2x² − 3x + 1 = 0 is",
        topic: "Quadratic Equations",
        options: ["7", "1", "−1", "17"],
        answer: 1,
        explain: "D = b² − 4ac = 9 − 8 = 1."
      },
      {
        q: "The roots of x² + 2x + 5 = 0 are",
        topic: "Quadratic Equations",
        options: ["Rational and distinct", "Real and equal", "Complex (non-real)", "Real and distinct"],
        answer: 2,
        explain: "D = 4 − 20 = −16 < 0, so the roots are non-real complex numbers."
      },
      {
        q: "For what value of k does x² − 6x + k = 0 have equal roots?",
        topic: "Quadratic Equations",
        options: ["6", "3", "36", "9"],
        answer: 3,
        explain: "Equal roots need D = 36 − 4k = 0, so k = 9."
      },
      {
        q: "The sum and product of the roots of 2x² − 7x + 3 = 0 are",
        topic: "Quadratic Equations",
        options: ["Sum 7/2 and product 3/2", "Sum 3/2 and product 7/2", "Sum −7/2 and product 3/2", "Sum 7/2 and product 2/3"],
        answer: 0,
        explain: "For ax² + bx + c = 0, the sum is −b/a and the product is c/a."
      },
      {
        q: "A quadratic equation with roots 2 and −3 is",
        topic: "Quadratic Equations",
        options: ["x² − 5x − 6 = 0", "x² − x − 6 = 0", "x² + 5x + 6 = 0", "x² + x − 6 = 0"],
        answer: 3,
        explain: "(x − 2)(x + 3) = x² + x − 6."
      },
      {
        q: "If α and β are the roots of x² − 4x + 1 = 0, then α² + β² equals",
        topic: "Quadratic Equations",
        options: ["15", "18", "16", "14"],
        answer: 3,
        explain: "α + β = 4 and αβ = 1, so α² + β² = (α + β)² − 2αβ = 16 − 2 = 14."
      },
      {
        q: "The equation kx² + 4x + 1 = 0 has real roots when",
        topic: "Quadratic Equations",
        options: ["k ≤ −4", "k < 4 only", "k ≥ 4", "k ≤ 4 (k ≠ 0)"],
        answer: 3,
        explain: "Real roots need D = 16 − 4k ≥ 0, so k ≤ 4. For a quadratic, k ≠ 0."
      },
      {
        q: "The minimum value of x² − 4x + 7 is",
        topic: "Quadratic Equations",
        options: ["3", "−3", "7", "4"],
        answer: 0,
        explain: "x² − 4x + 7 = (x − 2)² + 3, which is smallest when x = 2."
      },
      {
        q: "The equation (a² − a − 2)x² + (a² − 4)x + (a² − 3a + 2) = 0 has more than two roots when a equals",
        topic: "Quadratic Equations",
        options: ["2", "1", "−2", "−1"],
        answer: 0,
        explain: "It must be an identity, so all three coefficients are 0. a² − a − 2 = 0 gives a = −1 or 2, a² − 4 = 0 gives a = ±2, a² − 3a + 2 = 0 gives a = 1 or 2. Only a = 2 satisfies all three."
      },
      {
        q: "Which of the following is an irrational number?",
        topic: "Real Numbers",
        options: ["√2", "0.75", "√16", "22/7"],
        answer: 0,
        explain: "√2 cannot be written as a fraction of two integers. 22/7 and 0.75 are rational, and √16 = 4."
      },
      {
        q: "Which statement is correct?",
        topic: "Real Numbers",
        options: ["Every rational number is an integer", "Every integer is a rational number", "π is a rational number", "Every real number is rational"],
        answer: 1,
        explain: "The sets are nested as N ⊂ Z ⊂ Q ⊂ R, so every integer is rational. For example 3 = 3/1."
      },
      {
        q: "The recurring decimal 0.272727... as a fraction in its simplest form is",
        topic: "Real Numbers",
        options: ["27/90", "3/11", "2/7", "27/100"],
        answer: 1,
        explain: "Let x = 0.2727... Then 100x − x = 27, so x = 27/99 = 3/11."
      },
      {
        q: "The ordered property of the real numbers says that for any a and b, exactly one of the following is true:",
        topic: "Real Numbers",
        options: ["a < b and a > b", "a < b, a = b or a > b", "a + b = b + a", "a(b + c) = ab + ac"],
        answer: 1,
        explain: "Any two real numbers can be compared, and only one of the three relations holds."
      },
      {
        q: "The property that every non-empty subset of R that is bounded above has a least upper bound is called",
        topic: "Real Numbers",
        options: ["The closure property", "The completeness property", "The commutative property", "The distributive property"],
        answer: 1,
        explain: "The least upper bound (supremum) is what makes the real numbers complete, unlike the rationals."
      },
      {
        q: "The least upper bound of the set S = {x ∈ R : x² < 2} is",
        topic: "Real Numbers",
        options: ["2", "1", "√2", "1.5"],
        answer: 2,
        explain: "Every element of S is less than √2, and no smaller number is an upper bound. So √2 is the supremum."
      },
      {
        q: "Which of the following inequalities is true?",
        topic: "Real Numbers",
        options: ["−1 > 0", "4 > 7", "−7 > −2", "−3 > −5"],
        answer: 3,
        explain: "On the number line −3 lies to the right of −5, so −3 is the larger number."
      },
      {
        q: "The set of integers is NOT closed under",
        topic: "Real Numbers",
        options: ["Multiplication", "Division", "Addition", "Subtraction"],
        answer: 1,
        explain: "The sum, difference and product of integers are integers, but a quotient such as 1 ÷ 2 is not."
      },
      {
        q: "Simplify √50.",
        topic: "Surds",
        options: ["10√5", "5√2", "25√2", "2√5"],
        answer: 1,
        explain: "√50 = √(25 × 2) = 5√2."
      },
      {
        q: "Simplify √12 + √27.",
        topic: "Surds",
        options: ["5√3", "√39", "5√6", "6√3"],
        answer: 0,
        explain: "√12 = 2√3 and √27 = 3√3, so the sum is 5√3."
      },
      {
        q: "Rationalise the denominator of 1/√3.",
        topic: "Surds",
        options: ["1/3", "3√3", "√3", "√3/3"],
        answer: 3,
        explain: "Multiply top and bottom by √3 to get √3/3."
      },
      {
        q: "Rationalise 1/(√5 − 2).",
        topic: "Surds",
        options: ["√5 + 4", "(√5 + 2)/9", "√5 + 2", "√5 − 2"],
        answer: 2,
        explain: "Multiply by (√5 + 2)/(√5 + 2). The denominator becomes 5 − 4 = 1."
      },
      {
        q: "Simplify (2 + √3)(2 − √3).",
        topic: "Surds",
        options: ["7", "1", "4 + √3", "−1"],
        answer: 1,
        explain: "This is a difference of two squares: 2² − (√3)² = 4 − 3 = 1."
      },
      {
        q: "Expand (3 + √2)².",
        topic: "Surds",
        options: ["9 + 2√2", "11 + 3√2", "11", "11 + 6√2"],
        answer: 3,
        explain: "(3 + √2)² = 9 + 6√2 + 2 = 11 + 6√2."
      },
      {
        q: "Simplify √8 × √2.",
        topic: "Surds",
        options: ["8", "2", "4", "16"],
        answer: 2,
        explain: "√8 × √2 = √16 = 4."
      },
      {
        q: "Simplify 6/√3.",
        topic: "Surds",
        options: ["2√6", "3√3", "2√3", "6√3"],
        answer: 2,
        explain: "Multiply top and bottom by √3 to get 6√3/3 = 2√3."
      },
      {
        q: "The value of i² is",
        topic: "Complex Numbers",
        options: ["−1", "i", "−i", "1"],
        answer: 0,
        explain: "The imaginary unit is defined by i = √(−1), so i² = −1."
      },
      {
        q: "The value of i⁷ is",
        topic: "Complex Numbers",
        options: ["1", "−1", "i", "−i"],
        answer: 3,
        explain: "i⁴ = 1, so i⁷ = i⁴ · i³ = i³ = −i."
      },
      {
        q: "Find (3 + 2i) + (1 − 5i).",
        topic: "Complex Numbers",
        options: ["4 + 7i", "2 + 7i", "4 − 3i", "2 − 3i"],
        answer: 2,
        explain: "Add the real parts and add the imaginary parts: 3 + 1 = 4 and 2 − 5 = −3."
      },
      {
        q: "Find (2 + 3i)(1 − i).",
        topic: "Complex Numbers",
        options: ["5 − i", "−1 + i", "5 + i", "2 + 3i"],
        answer: 2,
        explain: "(2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i."
      },
      {
        q: "The complex conjugate of 3 − 4i is",
        topic: "Complex Numbers",
        options: ["4 + 3i", "−3 − 4i", "3 + 4i", "−3 + 4i"],
        answer: 2,
        explain: "The conjugate changes the sign of the imaginary part only."
      },
      {
        q: "The modulus of 3 + 4i is",
        topic: "Complex Numbers",
        options: ["7", "5", "25", "1"],
        answer: 1,
        explain: "|3 + 4i| = √(3² + 4²) = √25 = 5."
      },
      {
        q: "Simplify (1 + i)².",
        topic: "Complex Numbers",
        options: ["2i", "2", "−2i", "1 + 2i"],
        answer: 0,
        explain: "(1 + i)² = 1 + 2i + i² = 1 + 2i − 1 = 2i."
      },
      {
        q: "Express (2 + i)/(1 − i) in the form a + bi.",
        topic: "Complex Numbers",
        options: ["(1 + 3i)/2", "(1 − 3i)/2", "(3 + i)/2", "1 + 3i"],
        answer: 0,
        explain: "Multiply top and bottom by the conjugate 1 + i. The numerator is (2 + i)(1 + i) = 1 + 3i and the denominator is 2."
      },
      {
        q: "For z = −5 + 7i, the real part and the imaginary part are",
        topic: "Complex Numbers",
        options: ["Real part −5, imaginary part 7i", "Real part −5, imaginary part 7", "Real part 5, imaginary part −7", "Real part 7, imaginary part −5"],
        answer: 1,
        explain: "For z = a + bi, the real part is a and the imaginary part is the real number b."
      },
      {
        q: "The argument of z = 1 + i is",
        topic: "Complex Numbers",
        options: ["π/3", "π/2", "π/4", "3π/4"],
        answer: 2,
        explain: "tan θ = 1/1 = 1 and z is in the first quadrant, so θ = π/4."
      },
      {
        q: "The polar form of 1 + i is",
        topic: "Complex Numbers",
        options: ["√2(cos π/4 + i sin π/4)", "cos π/4 + i sin π/4", "2(cos π/4 + i sin π/4)", "√2(cos π/2 + i sin π/2)"],
        answer: 0,
        explain: "The modulus is √(1 + 1) = √2 and the argument is π/4."
      },
      {
        q: "The principal argument of z = −1 is",
        topic: "Complex Numbers",
        options: ["π/2", "π", "0", "−π/2"],
        answer: 1,
        explain: "−1 lies on the negative real axis, at an angle of π from the positive real axis."
      },
      {
        q: "The principal argument of z = −1 − i is",
        topic: "Complex Numbers",
        options: ["π/4", "3π/4", "−π/4", "−3π/4"],
        answer: 3,
        explain: "The point is in the third quadrant. The reference angle is π/4, so the principal argument is −π + π/4 = −3π/4."
      },
      {
        q: "De Moivre's theorem states that (cos θ + i sin θ)ⁿ equals",
        topic: "Complex Numbers",
        options: ["cos θ + i sin nθ", "n cos θ + i n sin θ", "cos nθ + i sin nθ", "cosⁿθ + i sinⁿθ"],
        answer: 2,
        explain: "Raising to the power n multiplies the angle by n."
      },
      {
        q: "The value of (1 + i)⁸ is",
        topic: "Complex Numbers",
        options: ["16i", "8", "−16", "16"],
        answer: 3,
        explain: "(1 + i)² = 2i, so (1 + i)⁸ = (2i)⁴ = 16i⁴ = 16."
      },
      {
        q: "The square roots of −9 are",
        topic: "Complex Numbers",
        options: ["±9i", "±3", "3i only", "±3i"],
        answer: 3,
        explain: "(3i)² = −9 and (−3i)² = −9."
      },
      {
        q: "The solutions of x² + 4 = 0 are",
        topic: "Complex Numbers",
        options: ["x = ±2", "x = ±2i", "x = 2i only", "x = ±4i"],
        answer: 1,
        explain: "x² = −4, so x = ±√(−4) = ±2i."
      },
      {
        q: "The solutions of x² − 2x + 5 = 0 are",
        topic: "Complex Numbers",
        options: ["2 ± i", "1 ± i", "−1 ± 2i", "1 ± 2i"],
        answer: 3,
        explain: "x = (2 ± √(4 − 20))/2 = (2 ± 4i)/2 = 1 ± 2i."
      },
      {
        q: "If z = a + bi, then z · z̄ equals",
        topic: "Complex Numbers",
        options: ["a² + b²", "(a + b)²", "a² − b²", "2a"],
        answer: 0,
        explain: "(a + bi)(a − bi) = a² − (bi)² = a² + b², which is |z|²."
      },
      {
        q: "The complex number with modulus 2 and argument π/2 is",
        topic: "Complex Numbers",
        options: ["2", "2 + 2i", "2i", "−2i"],
        answer: 2,
        explain: "2(cos π/2 + i sin π/2) = 2(0 + i) = 2i."
      },
      {
        q: "If (x + 3) + (y − 2)i = 5 + 4i, then",
        topic: "Complex Numbers",
        options: ["x = 8 and y = 2", "x = 5 and y = 4", "x = 2 and y = 6", "x = 2 and y = 2"],
        answer: 2,
        explain: "Equate real parts: x + 3 = 5, so x = 2. Equate imaginary parts: y − 2 = 4, so y = 6."
      },
      {
        q: "The distance between the points representing z₁ = 1 + 2i and z₂ = 4 + 6i on the Argand diagram is",
        topic: "Complex Numbers",
        options: ["7", "25", "5", "√5"],
        answer: 2,
        explain: "|z₂ − z₁| = |3 + 4i| = 5."
      },
      {
        q: "Find |(1 + i)(2 − 2i)|.",
        topic: "Complex Numbers",
        options: ["8", "2", "4", "2√2"],
        answer: 2,
        explain: "|z₁z₂| = |z₁||z₂| = √2 × 2√2 = 4."
      },
      {
        q: "If z = 2 + 3i, then z + z̄ equals",
        topic: "Complex Numbers",
        options: ["13", "0", "6i", "4"],
        answer: 3,
        explain: "z + z̄ = (2 + 3i) + (2 − 3i) = 4, which is twice the real part."
      },
      {
        q: "The sum of the three cube roots of unity is",
        topic: "Complex Numbers",
        options: ["0", "3", "1", "−1"],
        answer: 0,
        explain: "The roots 1, ω and ω² satisfy 1 + ω + ω² = 0."
      },
      {
        q: "On the Argand diagram, the point representing −3 + 4i lies in the",
        topic: "Complex Numbers",
        options: ["Second quadrant", "First quadrant", "Fourth quadrant", "Third quadrant"],
        answer: 0,
        explain: "The real part is negative and the imaginary part is positive, so the point is in the second quadrant."
      },
      {
        q: "The remainder when x³ − 2x² + 3x − 4 is divided by (x − 2) is",
        topic: "Remainder and Factor Theorems",
        options: ["−2", "4", "0", "2"],
        answer: 3,
        explain: "By the remainder theorem the remainder is f(2) = 8 − 8 + 6 − 4 = 2."
      },
      {
        q: "(x − 1) is a factor of which of the following polynomials?",
        topic: "Remainder and Factor Theorems",
        options: ["x³ − 1", "x³ + x + 1", "x² + 1", "x³ + 1"],
        answer: 0,
        explain: "By the factor theorem, check f(1) = 0. Only x³ − 1 gives 0 at x = 1."
      },
      {
        q: "If (x + 2) is a factor of x³ + kx² − 4x − 12, then k equals",
        topic: "Remainder and Factor Theorems",
        options: ["3", "−3", "6", "12"],
        answer: 0,
        explain: "f(−2) = −8 + 4k + 8 − 12 = 4k − 12 = 0, so k = 3."
      },
      {
        q: "The remainder when 2x³ + x² − 5x + 1 is divided by (x + 1) is",
        topic: "Remainder and Factor Theorems",
        options: ["3", "5", "−5", "1"],
        answer: 1,
        explain: "The remainder is f(−1) = −2 + 1 + 5 + 1 = 5."
      },
      {
        q: "(x − a) is a factor of f(x) if and only if",
        topic: "Remainder and Factor Theorems",
        options: ["f(−a) = 0", "f(a) = 1", "f(a) = 0", "f(0) = a"],
        answer: 2,
        explain: "This is the factor theorem: a zero remainder when dividing by (x − a)."
      },
      {
        q: "The remainder when a polynomial f(x) is divided by (2x − 1) is",
        topic: "Remainder and Factor Theorems",
        options: ["f(2)", "f(1/2)", "f(−1/2)", "f(1)"],
        answer: 1,
        explain: "The divisor is zero when x = 1/2, so the remainder is f(1/2)."
      },
      {
        q: "Factorise x³ − 6x² + 11x − 6.",
        topic: "Remainder and Factor Theorems",
        options: ["(x + 1)(x + 2)(x + 3)", "(x − 1)(x − 2)(x − 3)", "(x − 1)(x + 2)(x − 3)", "(x − 1)(x − 2)(x + 3)"],
        answer: 1,
        explain: "Try x = 1: 1 − 6 + 11 − 6 = 0, so (x − 1) is a factor. Dividing gives x² − 5x + 6 = (x − 2)(x − 3)."
      },
      {
        q: "If (x − 3) is a factor of x² − px + 6, then p equals",
        topic: "Remainder and Factor Theorems",
        options: ["−5", "15", "3", "5"],
        answer: 3,
        explain: "f(3) = 9 − 3p + 6 = 0, so p = 5."
      },
      {
        q: "The partial fraction form of (3x + 1)/((x − 1)(x + 2)) is",
        topic: "Partial Fractions",
        options: ["A/(x − 1) + B/(x + 2)", "(Ax + B)/(x − 1) + C/(x + 2)", "A/(x − 1)² + B/(x + 2)", "A/(x² − 1) + B/(x + 2)"],
        answer: 0,
        explain: "Each distinct linear factor in the denominator gets its own constant over that factor."
      },
      {
        q: "Resolve 6x/((x − 1)(x + 2)) into partial fractions.",
        topic: "Partial Fractions",
        options: ["2/(x − 1) + 4/(x + 2)", "4/(x − 1) + 2/(x + 2)", "3/(x − 1) + 3/(x + 2)", "2/(x − 1) − 4/(x + 2)"],
        answer: 0,
        explain: "Write 6x = A(x + 2) + B(x − 1). Put x = 1 to get 6 = 3A, so A = 2. Put x = −2 to get −12 = −3B, so B = 4."
      },
      {
        q: "When the degree of the numerator is greater than or equal to the degree of the denominator, the first step in forming partial fractions is to",
        topic: "Partial Fractions",
        options: ["Carry out a long division", "Put x = 0", "Cross-multiply the fraction", "Factorise the numerator"],
        answer: 0,
        explain: "Rule I: divide first to get a quotient plus a proper fraction, then resolve the proper fraction."
      },
      {
        q: "The quotient when x³ + x² + 4x is divided by x² + x − 2 is",
        topic: "Partial Fractions",
        options: ["6x", "x", "x + 1", "x²"],
        answer: 1,
        explain: "x(x² + x − 2) = x³ + x² − 2x, leaving the remainder 6x."
      },
      {
        q: "To each repeated linear factor (x − a)² in the denominator there correspond partial fractions of the form",
        topic: "Partial Fractions",
        options: ["(Ax + B)/(x − a)²", "A/(x − a)² only", "A/(x − a) + B/(x − a)²", "A/(x − a) + B/(x + a)"],
        answer: 2,
        explain: "A repeated factor needs one term for each power, up to the highest power."
      },
      {
        q: "An irreducible quadratic factor such as x² + 4 in the denominator corresponds to a partial fraction of the form",
        topic: "Partial Fractions",
        options: ["(Ax + B)/(x² + 4)", "A/(x² + 4)", "Ax/(x² + 4)", "A/(x + 2) + B/(x − 2)"],
        answer: 0,
        explain: "The numerator over a quadratic factor must be a general linear expression, Ax + B."
      },
      {
        q: "Resolve 1/(x(x + 1)) into partial fractions.",
        topic: "Partial Fractions",
        options: ["2/x − 1/(x + 1)", "1/x + 1/(x + 1)", "1/x − 1/(x + 1)", "1/(x + 1) − 1/x"],
        answer: 2,
        explain: "1 = A(x + 1) + Bx. Put x = 0 to get A = 1. Put x = −1 to get B = −1."
      },
      {
        q: "Resolve (5x + 3)/((x − 1)(x + 3)) into partial fractions.",
        topic: "Partial Fractions",
        options: ["2/(x − 1) − 3/(x + 3)", "3/(x − 1) + 2/(x + 3)", "5/(x − 1) + 3/(x + 3)", "2/(x − 1) + 3/(x + 3)"],
        answer: 3,
        explain: "5x + 3 = A(x + 3) + B(x − 1). Put x = 1 to get 8 = 4A, so A = 2. Put x = −3 to get −12 = −4B, so B = 3."
      },
      {
        q: "If (3x + 5)/((x + 1)(x + 2)) = A/(x + 1) + B/(x + 2), then A equals",
        topic: "Partial Fractions",
        options: ["3", "2", "1", "−2"],
        answer: 1,
        explain: "Multiply through by the denominator and put x = −1: −3 + 5 = A(1), so A = 2. (Also B = 1.)"
      },
      {
        q: "Resolve x/(x − 1)² into partial fractions.",
        topic: "Partial Fractions",
        options: ["1/(x − 1) − 1/(x − 1)²", "1/(x − 1)² + 2/(x − 1)", "x/(x − 1) + 1/(x − 1)²", "1/(x − 1) + 1/(x − 1)²"],
        answer: 3,
        explain: "x = A(x − 1) + B. Comparing x gives A = 1. Putting x = 1 gives B = 1."
      },
      {
        q: "aᵐ × aⁿ equals",
        topic: "Indices and Logarithms",
        options: ["(2a)ᵐ⁺ⁿ", "aᵐⁿ", "aᵐ⁻ⁿ", "aᵐ⁺ⁿ"],
        answer: 3,
        explain: "When multiplying powers of the same base, add the indices."
      },
      {
        q: "(aᵐ)ⁿ equals",
        topic: "Indices and Logarithms",
        options: ["aᵐⁿ", "aᵐ⁻ⁿ", "aᵐ⁺ⁿ", "aᵐ + aⁿ"],
        answer: 0,
        explain: "A power of a power multiplies the indices."
      },
      {
        q: "The value of 64^(4/3) is",
        topic: "Indices and Logarithms",
        options: ["192", "256", "4096", "16"],
        answer: 1,
        explain: "64^(1/3) = 4, and 4⁴ = 256."
      },
      {
        q: "Simplify (3ᵐ − 3ᵐ⁺¹)/(4 × 3ᵐ − 3ᵐ).",
        topic: "Indices and Logarithms",
        options: ["−1/3", "1/3", "2/3", "−2/3"],
        answer: 3,
        explain: "Factor out 3ᵐ: 3ᵐ(1 − 3)/(3ᵐ(4 − 1)) = −2/3."
      },
      {
        q: "Solve 2ˣ = 8.",
        topic: "Indices and Logarithms",
        options: ["x = 6", "x = 2", "x = 3", "x = 4"],
        answer: 2,
        explain: "8 = 2³, so x = 3."
      },
      {
        q: "The value of log₂ 32 is",
        topic: "Indices and Logarithms",
        options: ["16", "4", "5", "6"],
        answer: 2,
        explain: "2⁵ = 32, so log₂ 32 = 5."
      },
      {
        q: "The value of log₁₀ 0.001 is",
        topic: "Indices and Logarithms",
        options: ["−2", "3", "−3", "−1/3"],
        answer: 2,
        explain: "0.001 = 10⁻³, so log₁₀ 0.001 = −3."
      },
      {
        q: "log₁₀ 2 + log₁₀ 5 equals",
        topic: "Indices and Logarithms",
        options: ["1", "7", "10", "log₁₀ 7"],
        answer: 0,
        explain: "By the product rule, log 2 + log 5 = log 10 = 1."
      },
      {
        q: "Which statement is TRUE for logarithms?",
        topic: "Indices and Logarithms",
        options: ["logₐ(xy) = logₐ x + logₐ y", "logₐ(x − y) = logₐ x − logₐ y", "logₐ(x + y) = logₐ x + logₐ y", "logₐ(x/y) = (logₐ x)/(logₐ y)"],
        answer: 0,
        explain: "There is a product rule and a quotient rule, but no sum or difference rule for logarithms."
      },
      {
        q: "For a > 0 and a ≠ 1, the value of logₐ a is",
        topic: "Indices and Logarithms",
        options: ["0", "Undefined", "a", "1"],
        answer: 3,
        explain: "By definition, a¹ = a, so logₐ a = 1."
      },
      {
        q: "Using the change of base formula, log₂ 7 correct to 4 decimal places is",
        topic: "Indices and Logarithms",
        options: ["2.3219", "0.3562", "3.5000", "2.8074"],
        answer: 3,
        explain: "log₂ 7 = log₁₀ 7 / log₁₀ 2 = 0.8451 / 0.3010 ≈ 2.8074."
      },
      {
        q: "Simplify 5^(−3 log₅ 2).",
        topic: "Indices and Logarithms",
        options: ["1/8", "1/6", "−6", "8"],
        answer: 0,
        explain: "5^(−3 log₅ 2) = 5^(log₅ 2⁻³) = 2⁻³ = 1/8, by the inverse law."
      },
      {
        q: "Solve logₐ(5x − 6) + logₐ(2x + 3) = logₐ(10x² − 3x − 5).",
        topic: "Indices and Logarithms",
        options: ["x = 1", "x = 6/13", "x = 13/3", "x = 13/6"],
        answer: 3,
        explain: "The left side equals logₐ(10x² + 3x − 18). Equating the arguments gives 10x² − 3x − 5 = 10x² + 3x − 18, so 6x = 13."
      },
      {
        q: "Solve 4ˣ − 6(2ˣ) − 7 = 0.",
        topic: "Indices and Logarithms",
        options: ["x = log₇ 2", "x = log₂ 7", "x = 7", "x = 3"],
        answer: 1,
        explain: "Let y = 2ˣ, so y² − 6y − 7 = 0 and y = 7 or −1. Since 2ˣ cannot be negative, 2ˣ = 7 and x = log₂ 7."
      },
      {
        q: "Solve (eˣ + e⁻ˣ)/2 = 1.",
        topic: "Indices and Logarithms",
        options: ["x = 1", "x = ln 2", "x = e", "x = 0"],
        answer: 3,
        explain: "Multiply by eˣ and let y = eˣ: y² − 2y + 1 = 0, so y = 1 and x = 0."
      },
      {
        q: "Solve 3²ˣ + 3ˣ⁺¹ − 4 = 0.",
        topic: "Indices and Logarithms",
        options: ["x = −1", "x = log₃ 4", "x = 0", "x = 1"],
        answer: 2,
        explain: "Let y = 3ˣ, so y² + 3y − 4 = 0, giving y = 1 or −4. Only y = 1 works, so x = 0."
      },
      {
        q: "Solve (∛2)^(2−x) = 2^(x²).",
        topic: "Indices and Logarithms",
        options: ["x = 2/3 or x = −1", "x = 2/3 only", "x = −2 or x = 1/3", "x = 1 or x = −2/3"],
        answer: 0,
        explain: "∛2 = 2^(1/3), so (2−x)/3 = x². This gives 3x² + x − 2 = 0, so (3x − 2)(x + 1) = 0."
      },
      {
        q: "The value of (ln 8)/(ln 4) is",
        topic: "Indices and Logarithms",
        options: ["1/2", "3/2", "4", "2"],
        answer: 1,
        explain: "ln 8 = 3 ln 2 and ln 4 = 2 ln 2, so the ratio is 3/2. It is not equal to ln 2."
      },
      {
        q: "The 10th term of the arithmetic progression 3, 7, 11, ... is",
        topic: "Sequences and Series",
        options: ["43", "40", "39", "35"],
        answer: 2,
        explain: "aₙ = a + (n − 1)d = 3 + 9 × 4 = 39."
      },
      {
        q: "The sum of the first 20 terms of the arithmetic progression 2, 5, 8, ... is",
        topic: "Sequences and Series",
        options: ["610", "590", "1220", "620"],
        answer: 0,
        explain: "Sₙ = (n/2)[2a + (n − 1)d] = 10[4 + 57] = 610."
      },
      {
        q: "The 5th term of the geometric progression 2, 6, 18, ... is",
        topic: "Sequences and Series",
        options: ["486", "162", "32", "54"],
        answer: 1,
        explain: "aₙ = arⁿ⁻¹ = 2 × 3⁴ = 162."
      },
      {
        q: "The sum to infinity of 1 + 1/2 + 1/4 + 1/8 + ... is",
        topic: "Sequences and Series",
        options: ["4", "2", "It does not exist", "3/2"],
        answer: 1,
        explain: "For |r| < 1, S∞ = a/(1 − r) = 1/(1 − 1/2) = 2."
      },
      {
        q: "1 + 2 + 3 + ... + n equals",
        topic: "Sequences and Series",
        options: ["n(n + 1)/2", "n²/2", "n(n − 1)/2", "n(n + 1)"],
        answer: 0,
        explain: "This is the sum of an arithmetic progression with a = 1 and d = 1."
      },
      {
        q: "The common ratio of the geometric progression 81, 27, 9, ... is",
        topic: "Sequences and Series",
        options: ["1/3", "−3", "3", "1/9"],
        answer: 0,
        explain: "27/81 = 1/3."
      },
      {
        q: "The geometric mean of 4 and 9 is",
        topic: "Sequences and Series",
        options: ["36", "13", "6.5", "6"],
        answer: 3,
        explain: "√(4 × 9) = √36 = 6."
      },
      {
        q: "The sum of the first 5 terms of the geometric progression 3, 6, 12, ... is",
        topic: "Sequences and Series",
        options: ["96", "90", "93", "48"],
        answer: 2,
        explain: "Sₙ = a(rⁿ − 1)/(r − 1) = 3(2⁵ − 1)/1 = 93."
      },
      {
        q: "Three numbers in arithmetic progression have sum 15 and product 105. The numbers are",
        topic: "Sequences and Series",
        options: ["2, 5, 8", "3, 5, 7", "4, 5, 6", "1, 5, 9"],
        answer: 1,
        explain: "Let the numbers be 5 − d, 5, 5 + d. Then 5(25 − d²) = 105, so d = 2."
      },
      {
        q: "The sum 1² + 2² + 3² + ... + n² equals",
        topic: "Sequences and Series",
        options: ["n²(n + 1)²/4", "n(n + 1)/2", "n(n + 1)(2n + 1)/6", "n(n + 1)(2n + 1)/3"],
        answer: 2,
        explain: "This is the standard formula for the sum of the first n squares."
      },
      {
        q: "The two main steps in a proof by mathematical induction are",
        topic: "Mathematical Induction",
        options: ["Verify the statement for many values of n by trial", "Prove the statement for n = 1 and n = 2 only", "Prove the statement for n = 1, then show that its truth for n = k implies its truth for n = k + 1", "Prove the statement for n = k + 1 without any assumption"],
        answer: 2,
        explain: "Induction needs a base case and an inductive step. Checking several cases is not a proof."
      },
      {
        q: "When proving 1 + 4 + 7 + ... + (3n − 2) = n(3n − 1)/2, both sides equal what when n = 1?",
        topic: "Mathematical Induction",
        options: ["2", "3", "1", "0"],
        answer: 2,
        explain: "LHS = 3(1) − 2 = 1 and RHS = 1 × 2/2 = 1."
      },
      {
        q: "In proving 1² + 2² + ... + n² = n(n + 1)(2n + 1)/6 by induction, the right-hand side for n = k + 1 is",
        topic: "Mathematical Induction",
        options: ["(k + 2)(k + 3)(2k + 5)/6", "(k + 1)(k + 1)(2k + 1)/6", "(k + 1)(k + 2)(2k + 3)/6", "(k + 1)(k)(2k + 1)/6"],
        answer: 2,
        explain: "Replace n by k + 1 everywhere: (k + 1)((k + 1) + 1)(2(k + 1) + 1)/6."
      },
      {
        q: "For every positive integer n, the number n³ + 2n is divisible by",
        topic: "Mathematical Induction",
        options: ["2", "3", "5", "4"],
        answer: 1,
        explain: "n = 1 gives 3, n = 2 gives 12 and n = 3 gives 33. Induction shows 3 always divides it."
      },
      {
        q: "For every positive integer n, the number 6ⁿ − 1 is divisible by",
        topic: "Mathematical Induction",
        options: ["5", "7", "3", "6"],
        answer: 0,
        explain: "6ⁿ − 1 = (6 − 1)(6ⁿ⁻¹ + ... + 1), so 5 always divides it. For n = 1 it equals 5."
      },
      {
        q: "The sum 1³ + 2³ + 3³ equals (using n²(n + 1)²/4 with n = 3)",
        topic: "Mathematical Induction",
        options: ["18", "36", "27", "14"],
        answer: 1,
        explain: "1 + 8 + 27 = 36, and 9 × 16/4 = 36."
      },
      {
        q: "In an induction proof, the assumption that the statement is true for n = k is called",
        topic: "Mathematical Induction",
        options: ["The contradiction", "The conclusion", "The base case", "The induction hypothesis"],
        answer: 3,
        explain: "We assume the case n = k, then use it to prove the case n = k + 1."
      },
      {
        q: "By induction, the sum 1 + 3 + 5 + ... + (2n − 1) equals",
        topic: "Mathematical Induction",
        options: ["2n²", "n²", "n(n + 1)", "n² + 1"],
        answer: 1,
        explain: "For n = 1 the sum is 1 = 1². Adding (2k + 1) to k² gives (k + 1)²."
      },
      {
        q: "There are 5 routes from station A to B and 4 routes from B to C. The number of ways of going from A to C through B is",
        topic: "Permutation and Combination",
        options: ["9", "25", "20", "1"],
        answer: 2,
        explain: "By the rule of product, 5 × 4 = 20."
      },
      {
        q: "A hall has 12 gates. In how many ways can a man enter through one gate and leave through a different gate?",
        topic: "Permutation and Combination",
        options: ["23", "24", "144", "132"],
        answer: 3,
        explain: "There are 12 ways to enter and then 11 different gates to leave, so 12 × 11 = 132."
      },
      {
        q: "The value of ⁵P₂ is",
        topic: "Permutation and Combination",
        options: ["20", "32", "25", "10"],
        answer: 0,
        explain: "⁵P₂ = 5!/3! = 5 × 4 = 20."
      },
      {
        q: "The value of ⁶C₂ is",
        topic: "Permutation and Combination",
        options: ["12", "30", "15", "36"],
        answer: 2,
        explain: "⁶C₂ = 6!/(2! 4!) = (6 × 5)/2 = 15."
      },
      {
        q: "The number of different arrangements of the letters of the word BOOK is",
        topic: "Permutation and Combination",
        options: ["8", "12", "6", "24"],
        answer: 1,
        explain: "There are 4 letters with O repeated twice, so the number of arrangements is 4!/2! = 12."
      },
      {
        q: "In how many ways can 5 students be arranged in a row?",
        topic: "Permutation and Combination",
        options: ["24", "25", "120", "60"],
        answer: 2,
        explain: "5! = 5 × 4 × 3 × 2 × 1 = 120."
      },
      {
        q: "In how many ways can a committee of 3 be chosen from 8 people?",
        topic: "Permutation and Combination",
        options: ["24", "112", "56", "336"],
        answer: 2,
        explain: "Order does not matter, so use ⁸C₃ = 8!/(3! 5!) = 56."
      },
      {
        q: "The value of ⁹C₇ is",
        topic: "Permutation and Combination",
        options: ["63", "18", "72", "36"],
        answer: 3,
        explain: "ⁿCᵣ = ⁿCₙ₋ᵣ, so ⁹C₇ = ⁹C₂ = (9 × 8)/2 = 36."
      },
      {
        q: "In how many ways can 5 people be seated around a circular table?",
        topic: "Permutation and Combination",
        options: ["60", "120", "12", "24"],
        answer: 3,
        explain: "For circular arrangements of n people the number is (n − 1)! = 4! = 24."
      },
      {
        q: "How many 3-digit numbers can be formed from the digits 1, 2, 3, 4, 5 if no digit is repeated?",
        topic: "Permutation and Combination",
        options: ["60", "120", "125", "10"],
        answer: 0,
        explain: "⁵P₃ = 5 × 4 × 3 = 60."
      },
      {
        q: "The number of arrangements of the letters of the word MATHEMATICS is",
        topic: "Permutation and Combination",
        options: ["9979200", "4989600", "19958400", "39916800"],
        answer: 1,
        explain: "There are 11 letters with M, A and T each appearing twice. The number is 11!/(2! 2! 2!) = 4989600."
      },
      {
        q: "If ⁿC₂ = 45, then n equals",
        topic: "Permutation and Combination",
        options: ["15", "9", "10", "11"],
        answer: 2,
        explain: "n(n − 1)/2 = 45 gives n² − n − 90 = 0, so (n − 10)(n + 9) = 0 and n = 10."
      },
      {
        q: "A committee of 4 is to be chosen from 5 men and 4 women with exactly 2 women. The number of ways is",
        topic: "Permutation and Combination",
        options: ["30", "40", "60", "126"],
        answer: 2,
        explain: "Choose 2 women from 4 and 2 men from 5: ⁴C₂ × ⁵C₂ = 6 × 10 = 60."
      },
      {
        q: "The value of 0! is",
        topic: "Permutation and Combination",
        options: ["Infinity", "1", "0", "Undefined"],
        answer: 1,
        explain: "By definition 0! = 1."
      },
      {
        q: "The coefficient of x² in the expansion of (1 + x)⁵ is",
        topic: "Binomial Theorem",
        options: ["20", "5", "10", "15"],
        answer: 2,
        explain: "The coefficient is ⁵C₂ = 10."
      },
      {
        q: "The expansion of (a + b)ⁿ has how many terms?",
        topic: "Binomial Theorem",
        options: ["n − 1", "n", "n + 1", "2n"],
        answer: 2,
        explain: "The powers of b run from 0 to n, which gives n + 1 terms."
      },
      {
        q: "The general term (the (r + 1)th term) in the expansion of (a + b)ⁿ is",
        topic: "Binomial Theorem",
        options: ["ⁿCᵣ aʳ bⁿ⁺ʳ", "ⁿCᵣ₊₁ aⁿ⁻ʳ bʳ", "ⁿCᵣ aⁿ⁺ʳ bʳ", "ⁿCᵣ aⁿ⁻ʳ bʳ"],
        answer: 3,
        explain: "Term r + 1 has ⁿCᵣ as its coefficient, with the power of a falling and the power of b rising."
      },
      {
        q: "The coefficient of x³ in (1 + 2x)⁵ is",
        topic: "Binomial Theorem",
        options: ["160", "10", "40", "80"],
        answer: 3,
        explain: "The term is ⁵C₃ (2x)³ = 10 × 8x³ = 80x³."
      },
      {
        q: "Expand (2x − 1)³.",
        topic: "Binomial Theorem",
        options: ["2x³ − 3x² + 3x − 1", "8x³ + 12x² + 6x + 1", "8x³ − 6x² + 3x − 1", "8x³ − 12x² + 6x − 1"],
        answer: 3,
        explain: "Using the binomial theorem, (2x − 1)³ = 8x³ − 3(4x²) + 3(2x) − 1."
      },
      {
        q: "The sum of all the binomial coefficients in the expansion of (1 + x)⁶ is",
        topic: "Binomial Theorem",
        options: ["64", "32", "36", "128"],
        answer: 0,
        explain: "Put x = 1: the sum of the coefficients is 2ⁿ = 2⁶ = 64."
      },
      {
        q: "The term independent of x in the expansion of (x + 1/x)⁴ is",
        topic: "Binomial Theorem",
        options: ["6", "1", "8", "4"],
        answer: 0,
        explain: "The general term is ⁴Cᵣ x⁴⁻ʳ x⁻ʳ = ⁴Cᵣ x⁴⁻²ʳ. It is independent of x when r = 2, giving ⁴C₂ = 6."
      },
      {
        q: "The middle term in the expansion of (1 + x)⁶ is",
        topic: "Binomial Theorem",
        options: ["15x³", "20x²", "6x³", "20x³"],
        answer: 3,
        explain: "There are 7 terms, so the middle one is the 4th term, ⁶C₃ x³ = 20x³."
      },
      {
        q: "Using the binomial expansion, (1.01)⁴ is approximately, to 4 decimal places,",
        topic: "Binomial Theorem",
        options: ["1.0610", "1.0406", "1.0400", "1.0404"],
        answer: 1,
        explain: "(1 + 0.01)⁴ = 1 + 4(0.01) + 6(0.01)² + ... = 1 + 0.04 + 0.0006 + ... ≈ 1.0406."
      },
      {
        q: "If A = [1 2; 3 4] and B = [0 1; 1 0], then A + B is",
        topic: "Matrices and Determinants",
        options: ["[1 3; 4 4]", "[1 1; 2 4]", "[1 3; 4 5]", "[0 2; 3 0]"],
        answer: 0,
        explain: "Add the corresponding entries of the two matrices."
      },
      {
        q: "If A = [1 2; 3 4], then 2A is",
        topic: "Matrices and Determinants",
        options: ["[1 4; 9 16]", "[2 4; 6 8]", "[3 4; 5 6]", "[2 2; 6 8]"],
        answer: 1,
        explain: "Multiplying a matrix by a scalar multiplies every entry by that scalar."
      },
      {
        q: "If A = [1 2; 3 4] and B = [0 1; 1 0], then AB is",
        topic: "Matrices and Determinants",
        options: ["[1 3; 4 4]", "[2 1; 4 3]", "[0 2; 3 0]", "[3 4; 1 2]"],
        answer: 1,
        explain: "Row 1 of A times the columns of B gives 1(0) + 2(1) = 2 and 1(1) + 2(0) = 1. Row 2 gives 4 and 3."
      },
      {
        q: "For the matrices A = [1 2; 3 4] and B = [0 1; 1 0], which statement is true?",
        topic: "Matrices and Determinants",
        options: ["AB ≠ BA", "AB is undefined", "BA is undefined", "AB = BA"],
        answer: 0,
        explain: "Here AB = [2 1; 4 3] but BA = [3 4; 1 2]. In general matrix multiplication is not commutative."
      },
      {
        q: "The transpose of a 2 × 3 matrix is a",
        topic: "Matrices and Determinants",
        options: ["3 × 3 matrix", "3 × 2 matrix", "2 × 3 matrix", "2 × 2 matrix"],
        answer: 1,
        explain: "Transposing swaps rows and columns, so the dimensions swap."
      },
      {
        q: "If A is a 2 × 3 matrix and B is a 3 × 4 matrix, the product AB is a",
        topic: "Matrices and Determinants",
        options: ["3 × 3 matrix", "6 × 12 matrix", "2 × 4 matrix", "4 × 2 matrix"],
        answer: 2,
        explain: "The inner dimensions (3 and 3) match, and the product has the outer dimensions 2 × 4."
      },
      {
        q: "If A is a square matrix and I is the identity matrix of the same order, then AI equals",
        topic: "Matrices and Determinants",
        options: ["A⁻¹", "I", "A", "0"],
        answer: 2,
        explain: "The identity matrix leaves any matrix of matching size unchanged under multiplication."
      },
      {
        q: "The rank of the matrix [1 2 3; 2 3 4; 3 5 7] is",
        topic: "Matrices and Determinants",
        options: ["0", "3", "1", "2"],
        answer: 3,
        explain: "Its determinant is 0, so the rank is less than 3. The 2 × 2 minor with rows and columns 1 and 2 is −1, which is not zero, so the rank is 2."
      },
      {
        q: "A square matrix A is singular if",
        topic: "Matrices and Determinants",
        options: ["A = I", "|A| = 0", "|A| = 1", "|A| ≠ 0"],
        answer: 1,
        explain: "A singular matrix has a zero determinant, so it has no inverse."
      },
      {
        q: "The inverse of the matrix [2 1; 5 3] is",
        topic: "Matrices and Determinants",
        options: ["[2 −1; −5 3]", "[3 −1; −5 2]", "[3 1; 5 2]", "[−3 1; 5 −2]"],
        answer: 1,
        explain: "The determinant is 6 − 5 = 1. Swap the diagonal entries and change the signs of the others."
      },
      {
        q: "A matrix A is symmetric if",
        topic: "Matrices and Determinants",
        options: ["Aᵀ = A", "Aᵀ = −A", "A⁻¹ = A", "A² = A"],
        answer: 0,
        explain: "A symmetric matrix equals its own transpose."
      },
      {
        q: "The determinant of [3 2; 1 4] is",
        topic: "Matrices and Determinants",
        options: ["10", "5", "14", "−10"],
        answer: 0,
        explain: "3(4) − 2(1) = 12 − 2 = 10."
      },
      {
        q: "The determinant of [1 2 3; 0 1 4; 0 0 2] is",
        topic: "Matrices and Determinants",
        options: ["1", "2", "0", "6"],
        answer: 1,
        explain: "For a triangular matrix the determinant is the product of the diagonal entries: 1 × 1 × 2 = 2."
      },
      {
        q: "If two rows of a determinant are identical, its value is",
        topic: "Matrices and Determinants",
        options: ["0", "2", "1", "Undefined"],
        answer: 0,
        explain: "Subtracting one identical row from the other gives a row of zeros, so the determinant is 0."
      },
      {
        q: "The determinant of [2 0 −2; 1 −1 3; 3 1 −1] is",
        topic: "Matrices and Determinants",
        options: ["12", "−12", "8", "−8"],
        answer: 1,
        explain: "Expanding along the first row: 2[(−1)(−1) − 3(1)] − 0 + (−2)[1(1) − (−1)(3)] = 2(−2) − 2(4) = −12."
      },
      {
        q: "If |A| = 3 and |B| = −2, then |AB| equals",
        topic: "Matrices and Determinants",
        options: ["−6", "1", "6", "−5"],
        answer: 0,
        explain: "The determinant of a product is the product of the determinants: 3 × (−2) = −6."
      },
      {
        q: "Interchanging two rows of a determinant",
        topic: "Matrices and Determinants",
        options: ["Makes its value zero", "Leaves its value unchanged", "Multiplies its value by −1", "Doubles its value"],
        answer: 2,
        explain: "A row interchange changes the sign of the determinant."
      },
      {
        q: "Solving 2x₁ − 2x₃ = 24, x₁ − x₂ + 3x₃ = −12, 3x₁ + x₂ − x₃ = 6 gives (x₁, x₂, x₃) =",
        topic: "Matrices and Determinants",
        options: ["(3, 12, 9)", "(3, −12, −9)", "(−3, −12, −9)", "(12, 3, −9)"],
        answer: 1,
        explain: "Use x = A⁻¹b with the inverse of the coefficient matrix. Check in the first equation: 2(3) − 2(−9) = 24."
      },
      {
        q: "The solution of x₁ − x₃ = 3, 2x₁ + x₂ + x₃ = 6, −2x₁ − x₃ = −3 is (x₁, x₂, x₃) =",
        topic: "Matrices and Determinants",
        options: ["(2, 3, −1)", "(3, 2, −1)", "(−2, 3, 1)", "(2, −3, 1)"],
        answer: 0,
        explain: "Substitute (2, 3, −1): 2 + 1 = 3, 4 + 3 − 1 = 6 and −4 + 1 = −3. All three equations hold."
      },
      {
        q: "Two linear equations in x and y whose graphs are parallel lines have",
        topic: "Matrices and Determinants",
        options: ["A unique solution", "Infinitely many solutions", "No solution", "Exactly two solutions"],
        answer: 2,
        explain: "Parallel lines never meet, so there is no common point and the system is inconsistent."
      },
      {
        q: "The vectors [1, 2] and [2, 4] are",
        topic: "Matrices and Determinants",
        options: ["Linearly independent", "Zero vectors", "Perpendicular", "Linearly dependent"],
        answer: 3,
        explain: "[2, 4] = 2[1, 2], so a combination 2[1, 2] − [2, 4] = 0 exists with not all coefficients zero."
      },
      {
        q: "The value of cos 60° + sin 30° is",
        topic: "Trigonometry",
        options: ["2", "√3/2", "1", "1/2"],
        answer: 2,
        explain: "cos 60° = 1/2 and sin 30° = 1/2."
      },
      {
        q: "Which of the following is a trigonometric identity?",
        topic: "Trigonometry",
        options: ["sin θ + cos θ = 1", "1 + tan²θ = cosec²θ", "1 + cot²θ = sec²θ", "1 + tan²θ = sec²θ"],
        answer: 3,
        explain: "Dividing sin²θ + cos²θ = 1 by cos²θ gives tan²θ + 1 = sec²θ."
      },
      {
        q: "135° expressed in radians is",
        topic: "Trigonometry",
        options: ["5π/6", "3π/4", "π/4", "2π/3"],
        answer: 1,
        explain: "135° = 135 × π/180 = 3π/4."
      },
      {
        q: "sin(A + B) equals",
        topic: "Trigonometry",
        options: ["cos A cos B − sin A sin B", "sin A cos B + cos A sin B", "sin A cos B − cos A sin B", "sin A sin B + cos A cos B"],
        answer: 1,
        explain: "This is the addition formula for sine."
      },
      {
        q: "The solutions of sin θ = 1/2 for 0° ≤ θ ≤ 360° are",
        topic: "Trigonometry",
        options: ["60° and 120°", "30° and 210°", "30° and 150°", "150° and 330°"],
        answer: 2,
        explain: "Sine is positive in the first and second quadrants, so θ = 30° or 180° − 30° = 150°."
      },
      {
        q: "The value of tan 45° + tan 135° is",
        topic: "Trigonometry",
        options: ["2", "0", "1", "−2"],
        answer: 1,
        explain: "tan 45° = 1 and tan 135° = −1."
      },
      {
        q: "cos 2θ is equal to",
        topic: "Trigonometry",
        options: ["2sin²θ − 1", "2cos θ − 1", "cos²θ + sin²θ", "2cos²θ − 1"],
        answer: 3,
        explain: "From cos 2θ = cos²θ − sin²θ and sin²θ = 1 − cos²θ we get 2cos²θ − 1."
      },
      {
        q: "If sin θ = 3/5 and θ is acute, then cos θ equals",
        topic: "Trigonometry",
        options: ["4/5", "3/4", "5/4", "2/5"],
        answer: 0,
        explain: "cos²θ = 1 − 9/25 = 16/25, and cos θ is positive for an acute angle."
      },
      {
        q: "The period of y = sin x is",
        topic: "Trigonometry",
        options: ["π/2", "2π", "4π", "π"],
        answer: 1,
        explain: "The sine graph repeats itself every 2π radians."
      },
      {
        q: "The exact value of sin 75° is",
        topic: "Trigonometry",
        options: ["√3/2", "(√6 − √2)/4", "(√6 + √2)/4", "(√3 + 1)/2"],
        answer: 2,
        explain: "sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30° = (√6 + √2)/4."
      },
      {
        "q": "Which statement about the set {∅} is correct?",
        "topic": "Set Theory",
        "options": [
          "It has exactly one element",
          "It is the empty set",
          "It has no subsets",
          "It has exactly two elements"
        ],
        "answer": 0,
        "explain": "{∅} contains one element, namely the empty set."
      },
      {
        "q": "Two sets are equivalent when they",
        "topic": "Set Theory",
        "options": [
          "have exactly the same elements",
          "have the same number of elements",
          "have no common element",
          "are both infinite"
        ],
        "answer": 1,
        "explain": "Equivalent means same cardinality; equal means same elements."
      },
      {
        "q": "In a survey of 100 students, 45 read A, 40 read B, 30 read C, 15 read A and B, 10 read A and C, 12 read B and C, and 5 read all three. How many read none?",
        "topic": "Set Theory",
        "options": [
          "83",
          "12",
          "17",
          "22"
        ],
        "answer": 2,
        "explain": "At least one = 45+40+30−15−10−12+5 = 83, so none = 17."
      },
      {
        "q": "100 students: n(A)=45, n(B)=40, n(C)=30, n(A∩B)=15, n(A∩C)=10, n(B∩C)=12, n(A∩B∩C)=5. How many read exactly one?",
        "topic": "Set Theory",
        "options": [
          "61",
          "22",
          "83",
          "56"
        ],
        "answer": 3,
        "explain": "Only A = 25, only B = 18, only C = 13, total 56."
      },
      {
        "q": "Everyone in a group of 60 likes tea (35), coffee (30) or juice (25). Tea and coffee 15, tea and juice 10, coffee and juice 8. How many like all three?",
        "topic": "Set Theory",
        "options": [
          "3",
          "5",
          "7",
          "0"
        ],
        "answer": 0,
        "explain": "60 = 35+30+25−15−10−8+x, so x = 3."
      },
      {
        "q": "If n(U)=50, n(A′)=28, n(B′)=30 and n((A∩B)′)=42, then n(A∪B) is",
        "topic": "Set Theory",
        "options": [
          "42",
          "34",
          "8",
          "16"
        ],
        "answer": 1,
        "explain": "n(A)=22, n(B)=20, n(A∩B)=8, so n(A∪B)=34."
      },
      {
        "q": "If A = {x ∈ Z : |x| < 4} and B = {x ∈ Z : −1 ≤ x ≤ 5}, then A △ B is",
        "topic": "Set Theory",
        "options": [
          "{−1, 0, 1, 2, 3}",
          "{−4, −3, −2, 4, 5}",
          "{−3, −2, 4, 5}",
          "{−3, −2}"
        ],
        "answer": 2,
        "explain": "A\\B = {−3,−2} and B\\A = {4,5}."
      },
      {
        "q": "The inverse of f(x) = 3x − 5 is",
        "topic": "Set Theory",
        "options": [
          "(x − 5)/3",
          "3x + 5",
          "1/(3x − 5)",
          "(x + 5)/3"
        ],
        "answer": 3,
        "explain": "Solve y = 3x − 5 for x: x = (y+5)/3."
      },
      {
        "q": "If f(x) = 2x + 1 and g(x) = x², then (g ∘ f)(x) is",
        "topic": "Set Theory",
        "options": [
          "4x² + 4x + 1",
          "2x² + 1",
          "4x² + 1",
          "2x³ + x²"
        ],
        "answer": 0,
        "explain": "g(f(x)) = (2x+1)²."
      },
      {
        "q": "Solve −3 < 5 − 3x ≤ 11.",
        "topic": "Inequalities",
        "options": [
          "−2 < x ≤ 8/3",
          "−2 ≤ x < 8/3",
          "x < −2",
          "−8/3 < x ≤ 2"
        ],
        "answer": 1,
        "explain": "The first part gives x < 8/3 and the second x ≥ −2."
      },
      {
        "q": "Find x satisfying both 2(3 − x) > 9 and (x+1)/2 + (2x−1)/3 ≥ 1.",
        "topic": "Inequalities",
        "options": [
          "x < −3/2",
          "x ≥ 5/7",
          "No value of x",
          "−3/2 < x ≤ 5/7"
        ],
        "answer": 2,
        "explain": "x < −3/2 and x ≥ 5/7 cannot both hold."
      },
      {
        "q": "Solve (2x + 1)/(x + 2) > 1/2.",
        "topic": "Inequalities",
        "options": [
          "−2 < x < 0",
          "x > −2",
          "x < 0 or x > 2",
          "x < −2 or x > 0"
        ],
        "answer": 3,
        "explain": "Multiplying by 2(x+2)² gives 3x(x+2) > 0."
      },
      {
        "q": "Solve (x − 1)/(x − 2) > (x − 2)/(x − 3).",
        "topic": "Inequalities",
        "options": [
          "2 < x < 3",
          "x < 2 or x > 3",
          "x > 3",
          "1 < x < 2"
        ],
        "answer": 0,
        "explain": "The difference is −1/((x−2)(x−3)), positive only when 2 < x < 3."
      },
      {
        "q": "Solve (x + 2)/(x − 3) < (x + 4)/(x − 2).",
        "topic": "Inequalities",
        "options": [
          "x < 2 or 3 < x < 8",
          "2 < x < 3 or x > 8",
          "3 < x < 8",
          "x > 8 only"
        ],
        "answer": 1,
        "explain": "It reduces to (8−x)/((x−2)(x−3)) < 0."
      },
      {
        "q": "Solve 1 ≤ log₂(x² + x + 2) ≤ 2.",
        "topic": "Inequalities",
        "options": [
          "−2 ≤ x ≤ 1",
          "−1 ≤ x ≤ 0",
          "−2 ≤ x ≤ −1 or 0 ≤ x ≤ 1",
          "x ≤ −2 or x ≥ 1"
        ],
        "answer": 2,
        "explain": "2 ≤ x²+x+2 ≤ 4 needs x(x+1) ≥ 0 and (x+2)(x−1) ≤ 0."
      },
      {
        "q": "Which x satisfy 2x² − 7x + 9 < x² − 2x + 3?",
        "topic": "Inequalities",
        "options": [
          "x < 2 or x > 3",
          "−3 < x < −2",
          "1 < x < 6",
          "2 < x < 3"
        ],
        "answer": 3,
        "explain": "x² − 5x + 6 < 0."
      },
      {
        "q": "Solve (2x − 1)/(x + 3) < 2/3.",
        "topic": "Inequalities",
        "options": [
          "−3 < x < 9/4",
          "x < −3 or x > 9/4",
          "x < 9/4",
          "−9/4 < x < 3"
        ],
        "answer": 0,
        "explain": "It reduces to (4x−9)/(x+3) < 0."
      },
      {
        "q": "Solve (2x² − 3x − 5)/(x² + 2x + 6) < 1/2.",
        "topic": "Inequalities",
        "options": [
          "x < −4/3 or x > 4",
          "−4/3 < x < 4",
          "−4 < x < 4/3",
          "−1 < x < 5/2"
        ],
        "answer": 1,
        "explain": "The denominator is positive, giving 3x² − 8x − 16 < 0."
      },
      {
        "q": "Solve −5 ≤ x/3 − 1 ≤ 1.",
        "topic": "Inequalities",
        "options": [
          "−18 ≤ x ≤ 0",
          "−4 ≤ x ≤ 2",
          "−12 ≤ x ≤ 6",
          "−6 ≤ x ≤ 12"
        ],
        "answer": 2,
        "explain": "Add 1, then multiply by 3."
      },
      {
        "q": "The difference of the roots of a quadratic is 3 and their product is 4. The equation can be",
        "topic": "Quadratic Equations",
        "options": [
          "x² − 3x + 4 = 0",
          "x² − 4x + 3 = 0",
          "x² − 7x + 4 = 0",
          "x² − 5x + 4 = 0"
        ],
        "answer": 3,
        "explain": "(α+β)² = 9 + 16 = 25, so α+β = ±5."
      },
      {
        "q": "If the roots of x² − bx + c = 0 are consecutive integers, then b² − 4c equals",
        "topic": "Quadratic Equations",
        "options": [
          "1",
          "0",
          "2",
          "4"
        ],
        "answer": 0,
        "explain": "b² − 4c is the square of the difference of the roots."
      },
      {
        "q": "How many positive integers a make the roots of 6x² − 11x + a = 0 rational?",
        "topic": "Quadratic Equations",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "answer": 1,
        "explain": "121 − 24a is a perfect square for a = 3, 4, 5."
      },
      {
        "q": "Find the values of k if x² − 5x + 6 = 0 and x² + 2kx − 3 = 0 have exactly one common root.",
        "topic": "Quadratic Equations",
        "options": [
          "1/4 or 1",
          "−1/2 or −2",
          "−1/4 or −1",
          "0 or −1"
        ],
        "answer": 2,
        "explain": "Substitute x = 2 and x = 3 into the second equation."
      },
      {
        "q": "For which integer k is x² − 2(3k − 1)x + 8k² − 7 > 0 for all real x?",
        "topic": "Quadratic Equations",
        "options": [
          "2",
          "4",
          "1",
          "3"
        ],
        "answer": 3,
        "explain": "D < 0 gives (k−2)(k−4) < 0."
      },
      {
        "q": "The range of (x² − x − 1)/(x² + x + 1) for real x is",
        "topic": "Quadratic Equations",
        "options": [
          "[−1, 5/3]",
          "[−5/3, 1]",
          "(−∞, −1]",
          "[1, 5/3]"
        ],
        "answer": 0,
        "explain": "D ≥ 0 gives (y+1)(5−3y) ≥ 0."
      },
      {
        "q": "Both roots of x² − 2kx + k² + k − 5 = 0 are less than 5 when",
        "topic": "Quadratic Equations",
        "options": [
          "k > 5",
          "k < 4",
          "4 < k < 5",
          "k ≤ 6"
        ],
        "answer": 1,
        "explain": "Need D ≥ 0, k < 5 and f(5) > 0, giving k < 4."
      },
      {
        "q": "Exactly one root of 4x² − 4(a − 2)x + a − 2 = 0 lies in (0, 1/2) when",
        "topic": "Quadratic Equations",
        "options": [
          "2 < a < 3",
          "a < 3",
          "a < 2 or a > 3",
          "a > 2"
        ],
        "answer": 2,
        "explain": "f(0)·f(1/2) = (a−2)(3−a) < 0."
      },
      {
        "q": "If 1 is a root of 3x² + mx − 2 = 0 and m(x² + 6x) − n = 0 has equal roots, then n is",
        "topic": "Quadratic Equations",
        "options": [
          "−9",
          "6",
          "36",
          "9"
        ],
        "answer": 3,
        "explain": "m = −1, so x² + 6x + n = 0 and 36 = 4n."
      },
      {
        "q": "The roots of 3x² + kx − 1 = 0 are a and b, with 1/a² + 1/b² = 15. Then 6(a³ + b³)² equals",
        "topic": "Quadratic Equations",
        "options": [
          "24",
          "4",
          "12",
          "36"
        ],
        "answer": 0,
        "explain": "k² = 9, a+b = ∓1, a³+b³ = ±2."
      },
      {
        "q": "Let p > q be the roots of x² − 6x − 2 = 0 and aₙ = pⁿ − qⁿ. Then (a₁₀ − 2a₈)/(2a₉) equals",
        "topic": "Quadratic Equations",
        "options": [
          "6",
          "3",
          "2",
          "1"
        ],
        "answer": 1,
        "explain": "a₁₀ − 6a₉ − 2a₈ = 0."
      },
      {
        "q": "The sum 1/(3·5) + 1/(5·7) + ... + 1/((2n+1)(2n+3)) equals",
        "topic": "Mathematical Induction",
        "options": [
          "n/(2n + 3)",
          "n/(3(2n + 1))",
          "n/(3(2n + 3))",
          "(n + 1)/(5(2n + 3))"
        ],
        "answer": 2,
        "explain": "At n = 1 it gives 1/15, and induction confirms it."
      },
      {
        "q": "Find z if (z + 3)² = −1.",
        "topic": "Complex Numbers",
        "options": [
          "3 ± i",
          "±i − 1",
          "−1 ± 3i",
          "−3 ± i"
        ],
        "answer": 3,
        "explain": "z + 3 = ±i."
      },
      {
        "q": "The modulus of 3 + (5/2)i is",
        "topic": "Complex Numbers",
        "options": [
          "√61/2",
          "11/2",
          "√34/2",
          "61/4"
        ],
        "answer": 0,
        "explain": "√(9 + 25/4) = √61/2."
      },
      {
        "q": "The principal argument of −1 + i is",
        "topic": "Complex Numbers",
        "options": [
          "−π/4",
          "3π/4",
          "π/4",
          "−3π/4"
        ],
        "answer": 1,
        "explain": "The point is in the second quadrant."
      },
      {
        "q": "The principal argument of (1/2 + (√3/2)i)/(−1 − i) is",
        "topic": "Complex Numbers",
        "options": [
          "13π/12",
          "−5π/12",
          "−11π/12",
          "π/12"
        ],
        "answer": 2,
        "explain": "π/3 − (−3π/4) = 13π/12; subtract 2π."
      },
      {
        "q": "Simplify (−1 − i)(2 + 8i).",
        "topic": "Complex Numbers",
        "options": [
          "−10 − 10i",
          "6 + 10i",
          "−10 + 6i",
          "6 − 10i"
        ],
        "answer": 3,
        "explain": "Expand and use i² = −1."
      },
      {
        "q": "Solve x − 3y + z = −1, 2x + y − 4z = −1, 6x − 7y + 8z = 7.",
        "topic": "Matrices and Determinants",
        "options": [
          "x = 1, y = 1, z = 1",
          "x = 2, y = 1, z = 0",
          "x = 1, y = 0, z = −2",
          "x = −1, y = 0, z = 0"
        ],
        "answer": 0,
        "explain": "Row reduction gives z = 1, then y = 1 and x = 1."
      },
      {
        "q": "Solve x + y + z = 4, 2x + 5y − 2z = 3, x − 7y − 7z = 5.",
        "topic": "Matrices and Determinants",
        "options": [
          "(33/8, 11/14, −37/56)",
          "(33/8, −11/14, 37/56)",
          "(31/8, −11/14, 51/56)",
          "(4, −1, 1)"
        ],
        "answer": 1,
        "explain": "Elimination gives y + z = −1/8 and 3y − 4z = −5."
      },
      {
        "q": "The system 2x − 5y + 7z = 6, x − 3y + 4z = 3, 3x − 8y + 11z = 11 has",
        "topic": "Matrices and Determinants",
        "options": [
          "exactly one solution",
          "exactly two solutions",
          "no solution",
          "infinitely many solutions"
        ],
        "answer": 2,
        "explain": "The first two add to 3x − 8y + 11z = 9, contradicting 11."
      },
      {
        "q": "Solve x + 2y + z = 2, 3x + y − 2z = 1, 4x − 3y − z = 3, 2x + 4y + 2z = 4.",
        "topic": "Matrices and Determinants",
        "options": [
          "x = 0, y = 1, z = 0",
          "x = 2, y = 0, z = 0",
          "No solution",
          "x = 1, y = 0, z = 1"
        ],
        "answer": 3,
        "explain": "The fourth is twice the first; the others give (1, 0, 1)."
      },
      {
        "q": "If A = [3, 1, −4] and B = [2, 2, −3], then 2A − 5B is",
        "topic": "Matrices and Determinants",
        "options": [
          "[−4, −8, 7]",
          "[16, 12, −23]",
          "[−4, 8, −7]",
          "[1, −1, −1]"
        ],
        "answer": 0,
        "explain": "[6,2,−8] − [10,10,−15] = [−4,−8,7]."
      },
      {
        "q": "A system of linear equations that has at least one solution is called",
        "topic": "Matrices and Determinants",
        "options": [
          "inconsistent",
          "consistent",
          "singular",
          "equivalent"
        ],
        "answer": 1,
        "explain": "A system with no solution is inconsistent."
      },
      {
        "q": "A set has 32 subsets. How many elements does it have?",
        "topic": "Set Theory",
        "options": [
          "5",
          "4",
          "6",
          "16"
        ],
        "answer": 0,
        "explain": "2ⁿ = 32 gives n = 5."
      },
      {
        "q": "If n(A) = 3 and n(B) = 4, the number of relations from A to B is",
        "topic": "Set Theory",
        "options": [
          "12",
          "4096",
          "64",
          "81"
        ],
        "answer": 1,
        "explain": "A × B has 12 elements, so it has 2¹² subsets."
      },
      {
        "q": "The function f: R → R given by f(x) = x³ is",
        "topic": "Set Theory",
        "options": [
          "one-to-one but not onto",
          "onto but not one-to-one",
          "bijective",
          "neither one-to-one nor onto"
        ],
        "answer": 2,
        "explain": "Every real number has exactly one real cube root."
      },
      {
        "q": "If n(A) = 30, n(A∩B) = 12, n(A∩C) = 9 and n(A∩B∩C) = 4, then the number in A only is",
        "topic": "Set Theory",
        "options": [
          "9",
          "5",
          "17",
          "13"
        ],
        "answer": 3,
        "explain": "30 − 12 − 9 + 4 = 13."
      },
      {
        "q": "The inverse of f(x) = (2x + 1)/(x − 3), x ≠ 3, is",
        "topic": "Set Theory",
        "options": [
          "(3x + 1)/(x − 2)",
          "(x − 3)/(2x + 1)",
          "(3x − 1)/(x + 2)",
          "(2x − 1)/(x + 3)"
        ],
        "answer": 0,
        "explain": "Solve y(x − 3) = 2x + 1 for x."
      },
      {
        "q": "Solve |3x + 2| ≤ 7.",
        "topic": "Inequalities",
        "options": [
          "−5/3 ≤ x ≤ 3",
          "−3 ≤ x ≤ 5/3",
          "x ≤ −3 or x ≥ 5/3",
          "−3 ≤ x ≤ 3"
        ],
        "answer": 1,
        "explain": "−7 ≤ 3x + 2 ≤ 7."
      },
      {
        "q": "Solve x² − 4x − 5 < 0.",
        "topic": "Inequalities",
        "options": [
          "x < −1 or x > 5",
          "−5 < x < 1",
          "−1 < x < 5",
          "1 < x < 5"
        ],
        "answer": 2,
        "explain": "(x − 5)(x + 1) < 0."
      },
      {
        "q": "Solve (x − 4)/(x + 1) ≤ 0.",
        "topic": "Inequalities",
        "options": [
          "−1 ≤ x ≤ 4",
          "x < −1 or x ≥ 4",
          "−4 ≤ x < 1",
          "−1 < x ≤ 4"
        ],
        "answer": 3,
        "explain": "The sign is negative between −1 and 4, and x cannot be −1."
      },
      {
        "q": "Solve x(x − 2)(x + 3) > 0.",
        "topic": "Inequalities",
        "options": [
          "−3 < x < 0 or x > 2",
          "x < −3 or 0 < x < 2",
          "−2 < x < 0 or x > 3",
          "x > 2 only"
        ],
        "answer": 0,
        "explain": "Test the sign between the roots −3, 0 and 2."
      },
      {
        "q": "Solve |x + 1| > |x − 3|.",
        "topic": "Inequalities",
        "options": [
          "x < 1",
          "x > 1",
          "x > 3",
          "x > −1"
        ],
        "answer": 1,
        "explain": "Squaring gives 8x > 8."
      },
      {
        "q": "The roots of x² − 5x + 6 = 0 are α and β. The equation with roots 2α and 2β is",
        "topic": "Quadratic Equations",
        "options": [
          "x² − 10x + 12 = 0",
          "x² − 5x + 24 = 0",
          "x² − 10x + 24 = 0",
          "x² + 10x + 24 = 0"
        ],
        "answer": 2,
        "explain": "The new sum is 10 and the new product is 24."
      },
      {
        "q": "If α and β are the roots of 3x² − 6x + 2 = 0, then 1/α + 1/β equals",
        "topic": "Quadratic Equations",
        "options": [
          "2",
          "1/3",
          "−3",
          "3"
        ],
        "answer": 3,
        "explain": "(α+β)/(αβ) = 2 ÷ (2/3) = 3."
      },
      {
        "q": "If α and β are the roots of x² − 3x + 1 = 0, then α³ + β³ equals",
        "topic": "Quadratic Equations",
        "options": [
          "18",
          "27",
          "24",
          "36"
        ],
        "answer": 0,
        "explain": "(α+β)³ − 3αβ(α+β) = 27 − 9."
      },
      {
        "q": "The maximum value of 5 + 4x − x² is",
        "topic": "Quadratic Equations",
        "options": [
          "5",
          "9",
          "2",
          "13"
        ],
        "answer": 1,
        "explain": "It equals 9 − (x − 2)²."
      },
      {
        "q": "x² + kx + 9 = 0 has no real roots when",
        "topic": "Quadratic Equations",
        "options": [
          "k > 6",
          "k < −6",
          "−6 < k < 6",
          "k = 6"
        ],
        "answer": 2,
        "explain": "k² − 36 < 0."
      },
      {
        "q": "The vertex of the parabola y = x² − 5x − 6 is",
        "topic": "Quadratic Equations",
        "options": [
          "(−5/2, −49/4)",
          "(5/2, 49/4)",
          "(5, −6)",
          "(5/2, −49/4)"
        ],
        "answer": 3,
        "explain": "The vertex is at x = −b/2a = 5/2."
      },
      {
        "q": "The recurring decimal 0.1666... equals",
        "topic": "Real Numbers",
        "options": [
          "1/6",
          "16/99",
          "1/16",
          "5/33"
        ],
        "answer": 0,
        "explain": "If x = 0.1666..., then 90x = 15."
      },
      {
        "q": "The sum of a rational number and an irrational number is always",
        "topic": "Real Numbers",
        "options": [
          "rational",
          "irrational",
          "an integer",
          "zero"
        ],
        "answer": 1,
        "explain": "Otherwise the irrational number would be a difference of two rationals."
      },
      {
        "q": "Simplify √75 − √48 + √27.",
        "topic": "Surds",
        "options": [
          "2√3",
          "6√3",
          "4√3",
          "3√6"
        ],
        "answer": 2,
        "explain": "5√3 − 4√3 + 3√3."
      },
      {
        "q": "Simplify (√3 + 1)/(√3 − 1).",
        "topic": "Surds",
        "options": [
          "2 − √3",
          "4 + 2√3",
          "√3",
          "2 + √3"
        ],
        "answer": 3,
        "explain": "Multiply top and bottom by √3 + 1."
      },
      {
        "q": "The positive square root of 7 + 4√3 is",
        "topic": "Surds",
        "options": [
          "2 + √3",
          "√7 + 2",
          "4 + √3",
          "1 + 2√3"
        ],
        "answer": 0,
        "explain": "(2 + √3)² = 7 + 4√3."
      },
      {
        "q": "Solve √(x + 5) = x − 1.",
        "topic": "Surds",
        "options": [
          "x = −1 only",
          "x = 4 only",
          "x = 4 or x = −1",
          "x = 5"
        ],
        "answer": 1,
        "explain": "x² − 3x − 4 = 0, but x = −1 does not satisfy the original equation."
      },
      {
        "q": "The value of i²⁰²⁶ is",
        "topic": "Complex Numbers",
        "options": [
          "1",
          "i",
          "−1",
          "−i"
        ],
        "answer": 2,
        "explain": "2026 leaves remainder 2 when divided by 4."
      },
      {
        "q": "Express (3 + 4i)/(1 − 2i) in the form a + bi.",
        "topic": "Complex Numbers",
        "options": [
          "1 − 2i",
          "11/5 − 2i/5",
          "−1 − 2i",
          "−1 + 2i"
        ],
        "answer": 3,
        "explain": "Multiply by (1 + 2i)/(1 + 2i)."
      },
      {
        "q": "Find |(3 − 4i)/(1 + i)|.",
        "topic": "Complex Numbers",
        "options": [
          "5/√2",
          "5√2",
          "5",
          "7/2"
        ],
        "answer": 0,
        "explain": "The modulus is |3 − 4i| ÷ |1 + i|."
      },
      {
        "q": "The value of (cos 30° + i sin 30°)⁶ is",
        "topic": "Complex Numbers",
        "options": [
          "1",
          "−1",
          "i",
          "−i"
        ],
        "answer": 1,
        "explain": "De Moivre gives cos 180° + i sin 180°."
      },
      {
        "q": "The principal argument of −√3 + i is",
        "topic": "Complex Numbers",
        "options": [
          "−π/6",
          "2π/3",
          "5π/6",
          "π/6"
        ],
        "answer": 2,
        "explain": "Second quadrant with reference angle π/6."
      },
      {
        "q": "The locus |z − 2| = 3 on the Argand diagram is a circle with",
        "topic": "Complex Numbers",
        "options": [
          "centre (−2, 0), radius 3",
          "centre (0, 2), radius 3",
          "centre (2, 0), radius 9",
          "centre (2, 0), radius 3"
        ],
        "answer": 3,
        "explain": "|z − a| = r is a circle with centre a and radius r."
      },
      {
        "q": "The remainder when x⁴ + 1 is divided by (x + 1) is",
        "topic": "Remainder and Factor Theorems",
        "options": [
          "2",
          "0",
          "1",
          "−2"
        ],
        "answer": 0,
        "explain": "f(−1) = 2."
      },
      {
        "q": "x³ + ax + b is divisible by both (x − 1) and (x + 2). Then (a, b) is",
        "topic": "Remainder and Factor Theorems",
        "options": [
          "(3, −4)",
          "(−3, 2)",
          "(−2, 1)",
          "(2, −3)"
        ],
        "answer": 1,
        "explain": "Solve 1 + a + b = 0 and −8 − 2a + b = 0."
      },
      {
        "q": "The roots of x³ − 7x + 6 = 0 are",
        "topic": "Remainder and Factor Theorems",
        "options": [
          "−1, −2, 3",
          "1, −2, 3",
          "1, 2, −3",
          "1, 2, 3"
        ],
        "answer": 2,
        "explain": "Each of 1, 2 and −3 makes the expression zero."
      },
      {
        "q": "The remainder when 4x² − 2x + 3 is divided by (2x − 1) is",
        "topic": "Remainder and Factor Theorems",
        "options": [
          "5",
          "2",
          "0",
          "3"
        ],
        "answer": 3,
        "explain": "f(1/2) = 1 − 1 + 3."
      },
      {
        "q": "Resolve (2x + 3)/(x + 1)² into partial fractions.",
        "topic": "Partial Fractions",
        "options": [
          "2/(x+1) + 1/(x+1)²",
          "1/(x+1) + 2/(x+1)²",
          "2/(x+1) + 3/(x+1)²",
          "3/(x+1) − 1/(x+1)²"
        ],
        "answer": 0,
        "explain": "2x + 3 = 2(x + 1) + 1."
      },
      {
        "q": "Resolve 1/(x² − 4) into partial fractions.",
        "topic": "Partial Fractions",
        "options": [
          "1/(4(x+2)) − 1/(4(x−2))",
          "1/(4(x−2)) − 1/(4(x+2))",
          "1/(2(x−2)) − 1/(2(x+2))",
          "1/(x−2) − 1/(x+2)"
        ],
        "answer": 1,
        "explain": "Cover-up gives 1/4 and −1/4."
      },
      {
        "q": "Resolve (x + 7)/((x − 2)(x + 1)) into partial fractions.",
        "topic": "Partial Fractions",
        "options": [
          "2/(x−2) − 3/(x+1)",
          "3/(x+1) − 2/(x−2)",
          "3/(x−2) − 2/(x+1)",
          "3/(x−2) + 2/(x+1)"
        ],
        "answer": 2,
        "explain": "Put x = 2 and x = −1 in the cover-up method."
      },
      {
        "q": "Evaluate 27^(−2/3).",
        "topic": "Indices and Logarithms",
        "options": [
          "9",
          "−18",
          "1/18",
          "1/9"
        ],
        "answer": 3,
        "explain": "The cube root of 27 is 3, and 3⁻² = 1/9."
      },
      {
        "q": "Solve 9^(x+1) = 27^x.",
        "topic": "Indices and Logarithms",
        "options": [
          "x = 2",
          "x = 1",
          "x = 3",
          "x = −2"
        ],
        "answer": 0,
        "explain": "2x + 2 = 3x."
      },
      {
        "q": "The value of log₃ 81 − log₃ 9 is",
        "topic": "Indices and Logarithms",
        "options": [
          "9",
          "2",
          "4",
          "72"
        ],
        "answer": 1,
        "explain": "4 − 2 = 2."
      },
      {
        "q": "Solve log₁₀ x + log₁₀ (x − 3) = 1.",
        "topic": "Indices and Logarithms",
        "options": [
          "x = −2",
          "x = 5 or x = −2",
          "x = 5",
          "x = 13/2"
        ],
        "answer": 2,
        "explain": "x(x − 3) = 10, and x must exceed 3."
      },
      {
        "q": "Given log 2 = 0.3010 and log 3 = 0.4771, log 12 is",
        "topic": "Indices and Logarithms",
        "options": [
          "0.7781",
          "1.2552",
          "0.1436",
          "1.0791"
        ],
        "answer": 3,
        "explain": "log 12 = 2 log 2 + log 3."
      },
      {
        "q": "The 3rd term of an AP is 11 and the 7th term is 27. The first term is",
        "topic": "Sequences and Series",
        "options": [
          "3",
          "4",
          "7",
          "1"
        ],
        "answer": 0,
        "explain": "4d = 16, so d = 4 and a = 11 − 8."
      },
      {
        "q": "How many terms are in the AP 5, 9, 13, ..., 101?",
        "topic": "Sequences and Series",
        "options": [
          "24",
          "25",
          "26",
          "23"
        ],
        "answer": 1,
        "explain": "101 = 5 + 4(n − 1)."
      },
      {
        "q": "The sum to infinity of 6 − 2 + 2/3 − ... is",
        "topic": "Sequences and Series",
        "options": [
          "9",
          "4",
          "9/2",
          "18"
        ],
        "answer": 2,
        "explain": "a = 6 and r = −1/3."
      },
      {
        "q": "If the sum of the first n terms of a series is n² + 2n, its nth term is",
        "topic": "Sequences and Series",
        "options": [
          "2n + 2",
          "n + 2",
          "2n − 1",
          "2n + 1"
        ],
        "answer": 3,
        "explain": "Subtract S(n−1) from S(n)."
      },
      {
        "q": "The 2nd term of a GP is 6 and the 5th term is 48. The first term is",
        "topic": "Sequences and Series",
        "options": [
          "3",
          "2",
          "12",
          "4"
        ],
        "answer": 0,
        "explain": "r³ = 8, so r = 2."
      },
      {
        "q": "For every positive integer n, 7ⁿ − 1 is always divisible by",
        "topic": "Mathematical Induction",
        "options": [
          "4",
          "6",
          "5",
          "7"
        ],
        "answer": 1,
        "explain": "7 − 1 is a factor of 7ⁿ − 1."
      },
      {
        "q": "For every positive integer n, the product n(n + 1)(n + 2) is divisible by",
        "topic": "Mathematical Induction",
        "options": [
          "4",
          "5",
          "6",
          "12"
        ],
        "answer": 2,
        "explain": "Three consecutive integers include a multiple of 2 and of 3."
      },
      {
        "q": "The number of arrangements of the letters of the word LEVEL is",
        "topic": "Permutation and Combination",
        "options": [
          "60",
          "120",
          "20",
          "30"
        ],
        "answer": 3,
        "explain": "5!/(2! 2!) = 30."
      },
      {
        "q": "Ten people each shake hands once with every other person. The number of handshakes is",
        "topic": "Permutation and Combination",
        "options": [
          "45",
          "90",
          "100",
          "20"
        ],
        "answer": 0,
        "explain": "¹⁰C₂ = 45."
      },
      {
        "q": "The number of diagonals of an octagon is",
        "topic": "Permutation and Combination",
        "options": [
          "28",
          "20",
          "16",
          "24"
        ],
        "answer": 1,
        "explain": "⁸C₂ − 8 = 20."
      },
      {
        "q": "In how many ways can 5 people stand in a row if two particular people must be together?",
        "topic": "Permutation and Combination",
        "options": [
          "24",
          "120",
          "48",
          "72"
        ],
        "answer": 2,
        "explain": "2 × 4! = 48."
      },
      {
        "q": "The coefficient of x² in (2 − x)⁴ is",
        "topic": "Binomial Theorem",
        "options": [
          "−24",
          "6",
          "16",
          "24"
        ],
        "answer": 3,
        "explain": "⁴C₂ × 2² = 24."
      },
      {
        "q": "The term independent of x in (x² + 1/x)⁶ is",
        "topic": "Binomial Theorem",
        "options": [
          "15",
          "20",
          "6",
          "1"
        ],
        "answer": 0,
        "explain": "It needs 12 − 3r = 0, so r = 4."
      },
      {
        "q": "The coefficient of x³ in (1 − x)⁵ is",
        "topic": "Binomial Theorem",
        "options": [
          "10",
          "−10",
          "−5",
          "5"
        ],
        "answer": 1,
        "explain": "⁵C₃ × (−1)³."
      },
      {
        "q": "For what value of k is the matrix [2 3; 4 k] singular?",
        "topic": "Matrices and Determinants",
        "options": [
          "−6",
          "8/3",
          "6",
          "12"
        ],
        "answer": 2,
        "explain": "2k − 12 = 0."
      },
      {
        "q": "The inverse of [4 7; 2 6] is",
        "topic": "Matrices and Determinants",
        "options": [
          "(1/10)[4 −7; −2 6]",
          "(1/10)[6 7; 2 4]",
          "(1/38)[6 −7; −2 4]",
          "(1/10)[6 −7; −2 4]"
        ],
        "answer": 3,
        "explain": "The determinant is 24 − 14 = 10."
      },
      {
        "q": "The transpose of a product, (AB)ᵀ, equals",
        "topic": "Matrices and Determinants",
        "options": [
          "BᵀAᵀ",
          "AᵀBᵀ",
          "BA",
          "AB"
        ],
        "answer": 0,
        "explain": "Transposing reverses the order."
      },
      {
        "q": "The exact value of tan 15° is",
        "topic": "Trigonometry",
        "options": [
          "2 + √3",
          "2 − √3",
          "√3 − 1",
          "1/√3"
        ],
        "answer": 1,
        "explain": "Use tan(45° − 30°)."
      },
      {
        "q": "The period of y = tan x is",
        "topic": "Trigonometry",
        "options": [
          "2π",
          "π/2",
          "π",
          "4π"
        ],
        "answer": 2,
        "explain": "tan(x + π) = tan x."
      },
      {
        "q": "If tan θ = 5/12 and θ is acute, then sin θ is",
        "topic": "Trigonometry",
        "options": [
          "12/13",
          "5/12",
          "13/5",
          "5/13"
        ],
        "answer": 3,
        "explain": "The hypotenuse is 13."
      }
    ]
  },
  {
    code: "CHM 101",
    title: "Chemistry",
    questions: [
      {
        q: "Which of the following best defines chemistry?",
        topic: "Matter and Bonding",
        options: ["The study of the structure of the earth", "The study of living organisms and their environment", "The study of energy without considering matter", "The study of matter, its properties and the changes it undergoes"],
        answer: 3,
        explain: "Chemistry deals with matter, what it is made of, how it behaves and how it changes."
      },
      {
        q: "A student records the mass of a substance as 0.004560 g. How many significant figures does the measurement contain?",
        topic: "Measurement and Errors",
        options: ["5", "6", "3", "4"],
        answer: 3,
        explain: "Leading zeros are not significant. The significant figures are 4, 5, 6 and the final 0, which gives 4."
      },
      {
        q: "Which of the following is an example of an intensive property of matter?",
        topic: "Matter and Bonding",
        options: ["Density", "Volume", "Mass", "Length"],
        answer: 0,
        explain: "An intensive property does not depend on the amount of matter. Density is the same for a small or large sample of the same substance."
      },
      {
        q: "The experiment that established the existence of the atomic nucleus through the scattering of alpha particles was conducted by",
        topic: "Atomic Structure",
        options: ["J.J. Thomson", "John Dalton", "Niels Bohr", "Ernest Rutherford"],
        answer: 3,
        explain: "In the gold foil experiment, a few alpha particles bounced back, showing a small, dense, positively charged nucleus."
      },
      {
        q: "Which of the following statements about isotopes is correct?",
        topic: "Atomic Structure",
        options: ["They have the same atomic number but different mass numbers.", "They have the same number of neutrons but different protons.", "They have different atomic numbers but the same mass numbers.", "They have different numbers of electrons and protons in neutral atoms."],
        answer: 0,
        explain: "Isotopes are atoms of the same element, so they have the same number of protons, but different numbers of neutrons."
      },
      {
        q: "Calculate the density of a substance having a mass of 72 g and a volume of 24 cm³.",
        topic: "Measurement and Errors",
        options: ["3 g/cm³", "2 g/cm³", "4 g/cm³", "6 g/cm³"],
        answer: 0,
        explain: "Density = mass ÷ volume = 72 ÷ 24 = 3 g/cm³."
      },
      {
        q: "Which of the following quantum numbers determines the orientation of an orbital in space?",
        topic: "Atomic Structure",
        options: ["Spin quantum number", "Azimuthal quantum number", "Principal quantum number", "Magnetic quantum number"],
        answer: 3,
        explain: "The magnetic quantum number (mₗ) gives the orientation of the orbital. The azimuthal number gives its shape."
      },
      {
        q: "Which principle states that no two electrons in an atom can have identical values for all four quantum numbers?",
        topic: "Atomic Structure",
        options: ["Hund's rule", "Aufbau principle", "Pauli exclusion principle", "Heisenberg uncertainty principle"],
        answer: 2,
        explain: "Pauli's principle means an orbital holds at most two electrons, with opposite spins."
      },
      {
        q: "The electronic configuration of an element with atomic number 17 is",
        topic: "Periodicity",
        options: ["1s² 2s² 2p⁵ 3s² 3p⁶", "1s² 2s² 2p⁶ 3s² 3p⁵", "1s² 2s² 2p⁶ 3s¹ 3p⁶", "1s² 2s² 2p⁶ 3s² 3p³"],
        answer: 1,
        explain: "Seventeen electrons fill 1s² (2), 2s² (4), 2p⁶ (10), 3s² (12) and 3p⁵ (17)."
      },
      {
        q: "Which of the following elements has the highest electronegativity?",
        topic: "Periodicity",
        options: ["Nitrogen", "Chlorine", "Oxygen", "Fluorine"],
        answer: 3,
        explain: "Fluorine is the most electronegative element, followed by oxygen."
      },
      {
        q: "Which of the following is a heterogeneous mixture?",
        topic: "Matter and Bonding",
        options: ["Air", "Salt solution", "Sand and water", "Sugar solution"],
        answer: 2,
        explain: "In sand and water the components are visibly separate. The others are uniform throughout."
      },
      {
        q: "A compound contains 40% carbon, 6.67% hydrogen and 53.33% oxygen by mass. What is its empirical formula?",
        topic: "Mole Concept and Stoichiometry",
        options: ["C₂H₄O", "CHO", "C₂H₂O₂", "CH₂O"],
        answer: 3,
        explain: "Divide by atomic masses: C 40/12 = 3.33, H 6.67/1 = 6.67, O 53.33/16 = 3.33. The ratio is 1 : 2 : 1."
      },
      {
        q: "Which of the following statements correctly describes a precipitation reaction?",
        topic: "Chemical Reactions",
        options: ["A reaction involving the complete decomposition of a compound", "A reaction in which an insoluble substance forms when two solutions are mixed", "A reaction in which a gas is always produced", "A reaction in which only water is produced"],
        answer: 1,
        explain: "A precipitation reaction forms an insoluble solid, the precipitate, from solutions of soluble substances."
      },
      {
        q: "How many moles are present in 18 g of water? (H = 1, O = 16)",
        topic: "Mole Concept and Stoichiometry",
        options: ["1.5 mol", "2.0 mol", "0.5 mol", "1.0 mol"],
        answer: 3,
        explain: "The molar mass of H₂O is 18 g/mol, so 18 ÷ 18 = 1.0 mol."
      },
      {
        q: "Which of the following is the correct SI unit of pressure?",
        topic: "Gases and Intermolecular Forces",
        options: ["Pascal", "Newton", "Joule", "Watt"],
        answer: 0,
        explain: "Pressure is force per unit area, measured in pascals (N/m²)."
      },
      {
        q: "What is the oxidation number of sulphur in H₂SO₄?",
        topic: "Redox and Electrochemistry",
        options: ["+2", "+6", "−2", "+4"],
        answer: 1,
        explain: "2(+1) + S + 4(−2) = 0, so S = +6."
      },
      {
        q: "Which of the following is NOT a characteristic of gases?",
        topic: "Gases and Intermolecular Forces",
        options: ["They are highly compressible.", "They fill the container in which they are placed.", "They have no fixed volume.", "They have a fixed shape."],
        answer: 3,
        explain: "Gases take the shape of their container and have no fixed shape."
      },
      {
        q: "A measurement is said to be precise when",
        topic: "Measurement and Errors",
        options: ["It is very close to the accepted true value.", "It is obtained using an expensive instrument.", "It contains no experimental error.", "Repeated measurements are close to one another."],
        answer: 3,
        explain: "Precision is about agreement between repeated readings. Closeness to the true value is accuracy."
      },
      {
        q: "Which of the following is the correct electronic configuration of copper (atomic number 29)?",
        topic: "Periodicity",
        options: ["[Ar] 4s¹ 3d¹⁰", "[Ar] 4s² 3d¹⁰", "[Ar] 4s⁰ 3d⁹", "[Ar] 4s² 3d⁹"],
        answer: 0,
        explain: "A completely filled 3d subshell is extra stable, so one 4s electron moves to 3d. Copper is [Ar] 4s¹ 3d¹⁰."
      },
      {
        q: "How many molecules are present in 2 moles of a substance? (Avogadro's constant = 6.022 × 10²³ mol⁻¹)",
        topic: "Mole Concept and Stoichiometry",
        options: ["3.011 × 10²³", "6.022 × 10²³", "1.806 × 10²⁴", "1.204 × 10²⁴"],
        answer: 3,
        explain: "Number of molecules = moles × Avogadro's constant = 2 × 6.022 × 10²³ = 1.204 × 10²⁴."
      },
      {
        q: "Which of the following is a systematic error?",
        topic: "Measurement and Errors",
        options: ["Slight variations in repeated readings", "Unpredictable differences in experimental readings", "An incorrectly calibrated balance", "Random fluctuations during measurement"],
        answer: 2,
        explain: "A systematic error shifts every reading in the same direction, as a badly calibrated instrument does."
      },
      {
        q: "What is the maximum number of electrons that can occupy the third principal energy level?",
        topic: "Atomic Structure",
        options: ["18", "32", "10", "8"],
        answer: 0,
        explain: "The maximum is 2n² = 2 × 3² = 18."
      },
      {
        q: "Which of the following has the strongest intermolecular attraction?",
        topic: "Gases and Intermolecular Forces",
        options: ["H₂", "Ne", "CH₄", "HF"],
        answer: 3,
        explain: "HF forms hydrogen bonds. CH₄, H₂ and Ne have only weak dispersion forces."
      },
      {
        q: "The number of significant figures in 100.50 is",
        topic: "Measurement and Errors",
        options: ["5", "3", "6", "4"],
        answer: 0,
        explain: "Zeros between non-zero digits and trailing zeros after a decimal point are significant, so all five digits count."
      },
      {
        q: "Which scientist proposed that the atomic number, rather than atomic mass, determines the position of an element in the periodic table?",
        topic: "Periodicity",
        options: ["Robert Millikan", "John Dalton", "Henry Moseley", "Ernest Rutherford"],
        answer: 2,
        explain: "Moseley's X-ray work showed that elements should be arranged by atomic number."
      },
      {
        q: "What volume of 0.20 M HCl is required to completely neutralize 50 mL of 0.10 M NaOH?",
        topic: "Acids, Bases and Equilibrium",
        options: ["25 mL", "100 mL", "50 mL", "12.5 mL"],
        answer: 0,
        explain: "Moles of NaOH = 0.10 × 0.050 = 0.0050 mol. HCl reacts 1 : 1, so volume = 0.0050 ÷ 0.20 = 0.025 L = 25 mL."
      },
      {
        q: "Which of the following is an example of an extensive property?",
        topic: "Matter and Bonding",
        options: ["Temperature", "Mass", "Boiling point", "Density"],
        answer: 1,
        explain: "An extensive property depends on the amount of matter. Mass doubles when the amount doubles."
      },
      {
        q: "The bond formed by the transfer of electrons from one atom to another is known as",
        topic: "Matter and Bonding",
        options: ["Covalent bond", "Ionic bond", "Hydrogen bond", "Metallic bond"],
        answer: 1,
        explain: "Electron transfer creates oppositely charged ions that attract, which is an ionic bond."
      },
      {
        q: "Which of the following has the largest atomic radius?",
        topic: "Periodicity",
        options: ["K", "Li", "Rb", "Na"],
        answer: 2,
        explain: "Atomic radius increases down a group, and Rb is lowest in Group 1 here."
      },
      {
        q: "A reaction that absorbs heat from its surroundings is described as",
        topic: "Thermochemistry and Thermodynamics",
        options: ["Catalytic", "Exothermic", "Endothermic", "Spontaneous"],
        answer: 2,
        explain: "Endothermic reactions take in heat, so ΔH is positive."
      },
      {
        q: "What is the empirical formula of a compound containing 0.2 mol of carbon, 0.4 mol of hydrogen and 0.1 mol of oxygen?",
        topic: "Mole Concept and Stoichiometry",
        options: ["CH₂O", "C₂H₄O", "C₂H₂O", "CH₄O"],
        answer: 1,
        explain: "Divide by the smallest number, 0.1: C 2, H 4, O 1."
      },
      {
        q: "Which of the following gases occupies the greatest volume at the same temperature and pressure?",
        topic: "Gases and Intermolecular Forces",
        options: ["1 mole of oxygen", "All occupy equal volumes", "1 mole of nitrogen", "1 mole of carbon dioxide"],
        answer: 1,
        explain: "By Avogadro's law, equal moles of any gas occupy the same volume at the same temperature and pressure."
      },
      {
        q: "According to Boyle's law, at constant temperature, the volume of a fixed mass of gas is",
        topic: "Gases and Intermolecular Forces",
        options: ["Directly proportional to its pressure", "Directly proportional to its temperature", "Inversely proportional to its pressure", "Independent of pressure"],
        answer: 2,
        explain: "Boyle's law: PV = constant, so if pressure rises the volume falls."
      },
      {
        q: "Which of the following is the correct expression for Gibbs free energy change at constant temperature?",
        topic: "Thermochemistry and Thermodynamics",
        options: ["ΔG = ΔH + TΔS", "ΔG = ΔS − TΔH", "ΔG = TΔH − ΔS", "ΔG = ΔH − TΔS"],
        answer: 3,
        explain: "The Gibbs free energy change combines the enthalpy and entropy changes: ΔG = ΔH − TΔS."
      },
      {
        q: "The number of orbitals present in a p-subshell is",
        topic: "Atomic Structure",
        options: ["3", "2", "1", "5"],
        answer: 0,
        explain: "A p-subshell has three orbitals: pₓ, p_y and p_z."
      },
      {
        q: "What mass of NaCl is required to prepare 500 mL of a 0.20 M solution? (Na = 23, Cl = 35.5)",
        topic: "Mole Concept and Stoichiometry",
        options: ["5.85 g", "29.25 g", "2.925 g", "11.70 g"],
        answer: 0,
        explain: "Moles = 0.20 × 0.500 = 0.10 mol. Mass = 0.10 × 58.5 = 5.85 g."
      },
      {
        q: "Which of the following statements about a catalyst is correct?",
        topic: "Chemical Kinetics",
        options: ["It increases the equilibrium constant of a reaction.", "It lowers the activation energy of a reaction.", "It permanently changes into a product.", "It increases the enthalpy of a reaction."],
        answer: 1,
        explain: "A catalyst gives the reaction an easier path with a lower activation energy. It is not used up and does not change K or ΔH."
      },
      {
        q: "Which of the following represents the correct relationship between the number of moles (n), concentration (C) and volume (V)?",
        topic: "Mole Concept and Stoichiometry",
        options: ["n = C ÷ V", "n = C + V", "n = V ÷ C", "n = C × V"],
        answer: 3,
        explain: "Concentration is moles per unit volume, so moles = concentration × volume."
      },
      {
        q: "Which of the following elements belongs to the d-block?",
        topic: "Periodicity",
        options: ["Calcium", "Iron", "Sodium", "Chlorine"],
        answer: 1,
        explain: "Iron is a transition metal, with its outer electrons filling the 3d subshell."
      },
      {
        q: "What is the oxidation number of manganese in KMnO₄?",
        topic: "Redox and Electrochemistry",
        options: ["+4", "+2", "+7", "+6"],
        answer: 2,
        explain: "(+1) + Mn + 4(−2) = 0, so Mn = +7."
      },
      {
        q: "Which of the following is a state function?",
        topic: "Thermochemistry and Thermodynamics",
        options: ["Work", "Heat", "Enthalpy", "Path length"],
        answer: 2,
        explain: "A state function depends only on the state of the system. Heat and work depend on the path taken."
      },
      {
        q: "Calculate the percentage yield if the theoretical yield is 50 g and the actual yield is 40 g.",
        topic: "Mole Concept and Stoichiometry",
        options: ["70%", "90%", "80%", "60%"],
        answer: 2,
        explain: "Percentage yield = (actual ÷ theoretical) × 100 = (40 ÷ 50) × 100 = 80%."
      },
      {
        q: "Which of the following is the strongest acid?",
        topic: "Acids, Bases and Equilibrium",
        options: ["HCN", "HCl", "H₂CO₃", "CH₃COOH"],
        answer: 1,
        explain: "HCl is a strong acid and ionises completely. The others are weak acids."
      },
      {
        q: "What is the pH of a solution with a hydrogen ion concentration of 1.0 × 10⁻³ mol dm⁻³?",
        topic: "Acids, Bases and Equilibrium",
        options: ["2", "3", "1", "11"],
        answer: 1,
        explain: "pH = −log[H⁺] = −log(10⁻³) = 3."
      },
      {
        q: "Which of the following is the correct statement of the first law of thermodynamics?",
        topic: "Thermochemistry and Thermodynamics",
        options: ["Energy can neither be created nor destroyed, but can be transformed.", "Energy can be created but not destroyed.", "Heat always flows from cold to hot bodies.", "Entropy of every system is always zero."],
        answer: 0,
        explain: "The first law is the law of conservation of energy."
      },
      {
        q: "The shape of a methane molecule, CH₄, is",
        topic: "Matter and Bonding",
        options: ["Pyramidal", "Tetrahedral", "Linear", "Trigonal planar"],
        answer: 1,
        explain: "Four bonding pairs and no lone pairs around carbon give a tetrahedral shape, with bond angles of 109.5°."
      },
      {
        q: "Which of the following quantum numbers specifies the main energy level of an electron?",
        topic: "Atomic Structure",
        options: ["Spin quantum number", "Principal quantum number", "Azimuthal quantum number", "Magnetic quantum number"],
        answer: 1,
        explain: "The principal quantum number n gives the main energy level (1, 2, 3, ...)."
      },
      {
        q: "A gas occupies 600 cm³ at a pressure of 2 atm. What will its volume be if the pressure is increased to 4 atm at constant temperature?",
        topic: "Gases and Intermolecular Forces",
        options: ["1,200 cm³", "200 cm³", "150 cm³", "300 cm³"],
        answer: 3,
        explain: "Boyle's law: P₁V₁ = P₂V₂, so V₂ = (2 × 600) ÷ 4 = 300 cm³."
      },
      {
        q: "Which of the following processes involves an increase in entropy?",
        topic: "Thermochemistry and Thermodynamics",
        options: ["Formation of a solid from a liquid", "Freezing of water", "Sublimation of iodine", "Condensation of steam"],
        answer: 2,
        explain: "Sublimation turns a solid into a gas, which is a large increase in disorder."
      },
      {
        q: "Which of the following statements correctly describes the limiting reagent?",
        topic: "Mole Concept and Stoichiometry",
        options: ["It is the reactant that is completely consumed first.", "It is the reactant with the highest molar mass.", "It is always the most expensive reactant.", "It is the reactant present in the largest amount."],
        answer: 0,
        explain: "The limiting reagent runs out first and so limits the amount of product formed."
      },
      {
        q: "Which of the following is the correct order of increasing intermolecular attraction?",
        topic: "Gases and Intermolecular Forces",
        options: ["Gas, liquid, solid", "Liquid, gas, solid", "Gas, solid, liquid", "Solid, liquid, gas"],
        answer: 0,
        explain: "Particles are furthest apart in gases and closest in solids, so attraction increases from gas to liquid to solid."
      },
      {
        q: "In the reaction Zn + Cu²⁺ → Zn²⁺ + Cu, which substance undergoes oxidation?",
        topic: "Redox and Electrochemistry",
        options: ["Copper", "Both zinc and copper ions", "Copper(II) ion", "Zinc"],
        answer: 3,
        explain: "Zinc loses two electrons (0 → +2), so it is oxidised."
      },
      {
        q: "What is the molar mass of Ca(OH)₂? (Ca = 40, O = 16, H = 1)",
        topic: "Mole Concept and Stoichiometry",
        options: ["90 g/mol", "58 g/mol", "56 g/mol", "74 g/mol"],
        answer: 3,
        explain: "40 + 2(16 + 1) = 40 + 34 = 74 g/mol."
      },
      {
        q: "Which of the following best explains why the boiling point of water is relatively high compared with that of methane?",
        topic: "Gases and Intermolecular Forces",
        options: ["Water has weaker intermolecular forces.", "Water has a greater molecular mass.", "Water molecules form hydrogen bonds.", "Methane contains ionic bonds."],
        answer: 2,
        explain: "Hydrogen bonds between water molecules are much stronger than the weak forces between methane molecules."
      },
      {
        q: "If the equilibrium constant, K, of a reaction is very large, it indicates that",
        topic: "Acids, Bases and Equilibrium",
        options: ["Reactants are favoured at equilibrium.", "Products are favoured at equilibrium.", "The reaction cannot occur.", "The reaction rate is necessarily very slow."],
        answer: 1,
        explain: "A large K means the equilibrium mixture contains mostly products. K says nothing about speed."
      },
      {
        q: "Which of the following is NOT a postulate of Dalton's atomic theory in its original form?",
        topic: "Atomic Structure",
        options: ["Matter consists of atoms.", "Atoms contain protons, neutrons and electrons.", "Atoms of different elements have different properties.", "Atoms of the same element have identical masses."],
        answer: 1,
        explain: "Dalton thought atoms were indivisible. Subatomic particles were discovered later."
      },
      {
        q: "Calculate the mass of 0.5 mole of CO₂. (C = 12, O = 16)",
        topic: "Mole Concept and Stoichiometry",
        options: ["11 g", "44 g", "22 g", "88 g"],
        answer: 2,
        explain: "Molar mass of CO₂ = 44 g/mol, so mass = 0.5 × 44 = 22 g."
      },
      {
        q: "Which of the following factors will increase the rate of a chemical reaction?",
        topic: "Chemical Kinetics",
        options: ["Removing the catalyst", "Increasing the temperature", "Decreasing the temperature", "Decreasing the concentration of reactants"],
        answer: 1,
        explain: "Higher temperature gives particles more energy, so more collisions are successful."
      },
      {
        q: "Which of the following is a characteristic of a homogeneous mixture?",
        topic: "Matter and Bonding",
        options: ["It cannot be separated by physical methods.", "Its composition is uniform throughout.", "Its components are always visible.", "It contains only one element."],
        answer: 1,
        explain: "In a homogeneous mixture the composition is the same throughout, and it can be separated by physical methods."
      },
      {
        q: "The standard enthalpy change of formation refers to the enthalpy change when",
        topic: "Thermochemistry and Thermodynamics",
        options: ["One mole of a substance is completely burned.", "A substance changes from liquid to gas.", "One mole of a gas is compressed.", "One mole of a compound is formed from its constituent elements in their standard states."],
        answer: 3,
        explain: "This is the definition of ΔH°f."
      },
      {
        q: "How many electrons can be accommodated in an orbital?",
        topic: "Atomic Structure",
        options: ["10", "6", "1", "2"],
        answer: 3,
        explain: "An orbital holds at most two electrons, with opposite spins."
      },
      {
        q: "Which of the following is the correct formula for percentage composition by mass of an element in a compound?",
        topic: "Mole Concept and Stoichiometry",
        options: ["(Mass of the element in one mole of the compound ÷ molar mass of the compound) × 100", "(Mass of the compound ÷ mass of the element) × 100", "Mass of the element × molar mass of the compound × 100", "(Molar mass of the compound ÷ mass of the element) × 100"],
        answer: 0,
        explain: "Percentage composition is the part (mass of the element) divided by the whole (molar mass), as a percentage."
      },
      {
        q: "A solution contains 0.25 mole of solute in 500 cm³ of solution. What is its molar concentration?",
        topic: "Mole Concept and Stoichiometry",
        options: ["0.125 M", "0.50 M", "0.25 M", "2.00 M"],
        answer: 1,
        explain: "500 cm³ = 0.500 dm³, so C = 0.25 ÷ 0.500 = 0.50 mol/dm³."
      },
      {
        q: "Which of the following statements about electron affinity is correct?",
        topic: "Periodicity",
        options: ["It measures the size of an atomic nucleus.", "It is the energy required to remove an electron from an atom.", "It measures the ease with which an atom gains an electron.", "It is the energy required to break a chemical bond."],
        answer: 2,
        explain: "Electron affinity is the energy change when an atom gains an electron. Removing an electron is ionisation energy."
      },
      {
        q: "Which of the following molecules is non-polar despite containing polar bonds?",
        topic: "Matter and Bonding",
        options: ["NH₃", "H₂O", "CO₂", "HCl"],
        answer: 2,
        explain: "CO₂ is linear, so its two polar C=O bonds cancel and the molecule has no overall dipole."
      },
      {
        q: "In a galvanic cell, electrical energy is produced from",
        topic: "Redox and Electrochemistry",
        options: ["The absorption of light only", "The application of an external electric current", "A spontaneous chemical reaction", "A non-spontaneous chemical reaction"],
        answer: 2,
        explain: "A galvanic cell converts the energy of a spontaneous redox reaction into electricity."
      },
      {
        q: "What is the oxidation number of chromium in K₂Cr₂O₇?",
        topic: "Redox and Electrochemistry",
        options: ["+4", "+7", "+3", "+6"],
        answer: 3,
        explain: "2(+1) + 2Cr + 7(−2) = 0, so 2Cr = +12 and Cr = +6."
      },
      {
        q: "Which of the following correctly describes an ideal gas?",
        topic: "Gases and Intermolecular Forces",
        options: ["Its molecules cannot collide with one another.", "Its pressure is independent of temperature.", "Its molecules have significant intermolecular attraction.", "Its molecules occupy a negligible volume compared with the container."],
        answer: 3,
        explain: "An ideal gas has point-like particles with no intermolecular forces."
      },
      {
        q: "Calculate the number of moles in 11.2 litres of an ideal gas at STP, assuming a molar gas volume of 22.4 L mol⁻¹.",
        topic: "Mole Concept and Stoichiometry",
        options: ["0.50 mol", "0.25 mol", "1.00 mol", "2.00 mol"],
        answer: 0,
        explain: "n = 11.2 ÷ 22.4 = 0.50 mol."
      },
      {
        q: "Which of the following best describes the function of a salt bridge in an electrochemical cell?",
        topic: "Redox and Electrochemistry",
        options: ["It increases the temperature of the cell.", "It supplies electrons to the cathode.", "It maintains electrical neutrality by allowing ion movement.", "It prevents the oxidation reaction from occurring."],
        answer: 2,
        explain: "The salt bridge lets ions flow between the half-cells, so charge does not build up."
      },
      {
        q: "What is the number of protons in an atom with atomic number 26?",
        topic: "Atomic Structure",
        options: ["56", "30", "26", "13"],
        answer: 2,
        explain: "The atomic number equals the number of protons."
      },
      {
        q: "Which of the following changes will cause the equilibrium position of an exothermic forward reaction to shift towards the products?",
        topic: "Acids, Bases and Equilibrium",
        options: ["Increasing the temperature", "Removing the catalyst", "Increasing the activation energy", "Decreasing the temperature"],
        answer: 3,
        explain: "By Le Chatelier's principle, lowering the temperature favours the exothermic direction, which is the forward reaction."
      },
      {
        q: "Which of the following is the correct relationship between Gibbs free energy (G), enthalpy (H), entropy (S) and temperature (T)?",
        topic: "Thermochemistry and Thermodynamics",
        options: ["G = H + TS", "G = TH − S", "G = H − TS", "G = S − TH"],
        answer: 2,
        explain: "Gibbs free energy is defined as G = H − TS."
      },
      {
        q: "A compound has a molecular formula of C₆H₁₂O₆. What is its empirical formula?",
        topic: "Mole Concept and Stoichiometry",
        options: ["C₂H₄O₂", "CH₂O", "C₃H₆O₃", "C₆H₆O"],
        answer: 1,
        explain: "Divide all subscripts by 6, their highest common factor."
      },
      {
        q: "Which of the following statements about the second law of thermodynamics is correct?",
        topic: "Thermochemistry and Thermodynamics",
        options: ["The entropy of an isolated system tends to increase in a spontaneous process.", "The entropy of every system must always decrease.", "All chemical reactions are spontaneous.", "Energy is continuously created during chemical reactions."],
        answer: 0,
        explain: "The second law says the total entropy of an isolated system does not decrease in a spontaneous process."
      },
      {
        q: "Which of the following is the correct expression for the rate of disappearance of a reactant?",
        topic: "Chemical Kinetics",
        options: ["Change in temperature divided by time", "Decrease in concentration divided by time", "Increase in concentration divided by time", "Change in pressure multiplied by time"],
        answer: 1,
        explain: "Rate = −Δ[reactant] ÷ Δt, the fall in concentration per unit time."
      },
      {
        q: "Which scientist determined the charge of the electron using the oil-drop experiment?",
        topic: "Atomic Structure",
        options: ["James Chadwick", "J.J. Thomson", "Robert Millikan", "Ernest Rutherford"],
        answer: 2,
        explain: "Millikan's oil-drop experiment gave the charge on a single electron."
      },
      {
        q: "What volume of 0.5 M NaOH contains 0.1 mole of NaOH?",
        topic: "Mole Concept and Stoichiometry",
        options: ["200 mL", "100 mL", "50 mL", "500 mL"],
        answer: 0,
        explain: "V = n ÷ C = 0.1 ÷ 0.5 = 0.2 L = 200 mL."
      },
      {
        q: "Which of the following Period 3 elements has the lowest first ionisation energy?",
        topic: "Periodicity",
        options: ["Si", "Na", "Mg", "Al"],
        answer: 1,
        explain: "Sodium has a single outer electron that is the easiest to remove. Ionisation energy generally increases across the period."
      },
      {
        q: "The hybridization of the central carbon atom in methane is",
        topic: "Matter and Bonding",
        options: ["sp²", "dsp²", "sp", "sp³"],
        answer: 3,
        explain: "Carbon mixes one s and three p orbitals to form four sp³ hybrid orbitals."
      },
      {
        q: "Which of the following substances is most likely to undergo hydrogen bonding between its molecules?",
        topic: "Gases and Intermolecular Forces",
        options: ["NH₃", "CO₂", "CH₄", "H₂S"],
        answer: 0,
        explain: "Hydrogen bonding needs H bonded to a very electronegative atom such as N, O or F. In NH₃, H is bonded to N."
      },
      {
        q: "A reaction has an activation energy of 80 kJ/mol. What is the major effect of introducing a suitable catalyst?",
        topic: "Chemical Kinetics",
        options: ["The equilibrium constant becomes zero.", "The activation energy increases to 100 kJ/mol.", "The activation energy decreases.", "The enthalpy change becomes zero."],
        answer: 2,
        explain: "A catalyst provides a pathway with lower activation energy."
      },
      {
        q: "Which of the following is the correct formula for the number of particles in a given number of moles?",
        topic: "Mole Concept and Stoichiometry",
        options: ["Number of particles = moles × Avogadro's constant", "Number of particles = moles ÷ Avogadro's constant", "Number of particles = mass × molar mass", "Number of particles = volume ÷ density"],
        answer: 0,
        explain: "One mole contains 6.022 × 10²³ particles, so multiply the moles by that number."
      },
      {
        q: "What is the conjugate base of H₂SO₄ after the loss of one proton?",
        topic: "Acids, Bases and Equilibrium",
        options: ["H₂S", "HSO₄⁻", "SO₄²⁻", "H₃SO₄⁺"],
        answer: 1,
        explain: "A conjugate base is formed when the acid loses H⁺: H₂SO₄ → H⁺ + HSO₄⁻."
      },
      {
        q: "Which of the following represents a decomposition reaction?",
        topic: "Chemical Reactions",
        options: ["2H₂O → 2H₂ + O₂", "Zn + CuSO₄ → ZnSO₄ + Cu", "N₂ + 3H₂ → 2NH₃", "HCl + NaOH → NaCl + H₂O"],
        answer: 0,
        explain: "A decomposition reaction breaks one compound into simpler substances. The others are combination, displacement and neutralisation."
      },
      {
        q: "Calculate the number of moles of oxygen atoms present in 2 moles of CO₂.",
        topic: "Mole Concept and Stoichiometry",
        options: ["1 mole", "6 moles", "4 moles", "2 moles"],
        answer: 2,
        explain: "Each CO₂ has 2 oxygen atoms, so 2 × 2 = 4 mol of O atoms."
      },
      {
        q: "Which of the following conditions favours the formation of ammonia in the Haber process, N₂(g) + 3H₂(g) ⇌ 2NH₃(g)?",
        topic: "Acids, Bases and Equilibrium",
        options: ["High temperature and low pressure", "Low temperature and low pressure", "High temperature and high pressure", "Low temperature and high pressure"],
        answer: 3,
        explain: "The forward reaction is exothermic and reduces the number of gas moles from 4 to 2, so low temperature and high pressure favour ammonia."
      },
      {
        q: "Which of the following statements about the cathode in a galvanic cell is correct?",
        topic: "Redox and Electrochemistry",
        options: ["Oxidation occurs at the cathode.", "Electrons are released from the cathode into the external circuit.", "Reduction occurs at the cathode.", "The cathode is always negatively charged."],
        answer: 2,
        explain: "Reduction always takes place at the cathode. In a galvanic cell the cathode is the positive electrode."
      },
      {
        q: "A student obtains the following titre values: 24.90 mL, 24.95 mL, 24.92 mL and 25.80 mL. Which value is most likely an outlier?",
        topic: "Measurement and Errors",
        options: ["25.80 mL", "24.95 mL", "24.92 mL", "24.90 mL"],
        answer: 0,
        explain: "The other three titres agree closely. 25.80 mL is far from them."
      },
      {
        q: "Which of the following quantities remains constant during an isothermal change of an ideal gas?",
        topic: "Gases and Intermolecular Forces",
        options: ["Temperature", "Volume", "Density", "Pressure"],
        answer: 0,
        explain: "Isothermal means constant temperature."
      },
      {
        q: "What is the total number of electrons in the chloride ion, Cl⁻? (Atomic number of chlorine = 17)",
        topic: "Atomic Structure",
        options: ["19", "18", "16", "17"],
        answer: 1,
        explain: "A chlorine atom has 17 electrons, and Cl⁻ gains one more, giving 18."
      },
      {
        q: "A 10 g sample of calcium carbonate decomposes completely according to CaCO₃ → CaO + CO₂. What mass of CO₂ will be produced? (CaCO₃ = 100 g/mol; CO₂ = 44 g/mol)",
        topic: "Mole Concept and Stoichiometry",
        options: ["2.2 g", "8.8 g", "5.6 g", "4.4 g"],
        answer: 3,
        explain: "10 g of CaCO₃ is 0.1 mol, which gives 0.1 mol of CO₂ = 0.1 × 44 = 4.4 g."
      },
      {
        q: "Which of the following is the correct unit for molar entropy?",
        topic: "Thermochemistry and Thermodynamics",
        options: ["J mol⁻¹ K⁻¹", "J K⁻²", "K mol⁻¹", "J mol⁻¹"],
        answer: 0,
        explain: "Entropy is measured in joules per kelvin, and molar entropy is per mole."
      },
      {
        q: "The molecular geometry of ammonia, NH₃, is",
        topic: "Matter and Bonding",
        options: ["Trigonal pyramidal", "Tetrahedral", "Trigonal planar", "Linear"],
        answer: 0,
        explain: "Nitrogen has three bonding pairs and one lone pair, giving a pyramidal shape."
      },
      {
        q: "Which of the following statements about a chemical equilibrium system is correct?",
        topic: "Acids, Bases and Equilibrium",
        options: ["The concentrations of reactants and products must be equal.", "All reactants must be completely consumed.", "The forward and reverse reaction rates are equal.", "The forward reaction stops completely."],
        answer: 2,
        explain: "At equilibrium both reactions continue at the same rate, so the concentrations stay constant."
      },
      {
        q: "A current of 2 amperes flows through an electrolytic cell for 30 seconds. Calculate the quantity of electricity passed.",
        topic: "Redox and Electrochemistry",
        options: ["90 C", "15 C", "30 C", "60 C"],
        answer: 3,
        explain: "Q = I × t = 2 × 30 = 60 coulombs."
      },
      {
        q: "Which of the following is the correct relationship between the wavelength (λ) and frequency (f) of electromagnetic radiation, where c is the speed of light?",
        topic: "Atomic Structure",
        options: ["λ = c × f", "λ = c ÷ f", "λ = c + f", "λ = f ÷ c"],
        answer: 1,
        explain: "The speed of light c = fλ, so λ = c ÷ f."
      },
      {
        q: "What is the pH of a neutral aqueous solution at 25°C?",
        topic: "Acids, Bases and Equilibrium",
        options: ["0", "7", "5", "14"],
        answer: 1,
        explain: "At 25°C, [H⁺] = 1.0 × 10⁻⁷ mol/dm³ in pure water, so pH = 7."
      },
      {
        q: "A reaction has a negative Gibbs free energy change, ΔG. What does this indicate under the specified conditions?",
        topic: "Thermochemistry and Thermodynamics",
        options: ["The reaction is spontaneous.", "The reaction is non-spontaneous.", "The reaction has no enthalpy change.", "The reaction is necessarily very fast."],
        answer: 0,
        explain: "A negative ΔG means the reaction can proceed spontaneously. It says nothing about how fast."
      },
      {
        q: "A mixture contains 2 moles of nitrogen and 3 moles of hydrogen. For the reaction N₂ + 3H₂ → 2NH₃, assuming complete reaction, which statement is correct?",
        topic: "Mole Concept and Stoichiometry",
        options: ["Both reactants are in excess.", "No ammonia will be produced.", "Hydrogen is the limiting reactant.", "Nitrogen is the limiting reactant."],
        answer: 2,
        explain: "2 mol of N₂ would need 6 mol of H₂, but only 3 mol is present. So hydrogen is used up first."
      },
      {
        "q": "Measurement is best described as the comparison of a physical quantity with:",
        "topic": "Measurement and Errors",
        "options": [
          "Another physical quantity",
          "A chemical reaction",
          "An established standard or unit",
          "An estimated value"
        ],
        "answer": 2,
        "explain": "Measuring compares a quantity with an agreed standard."
      },
      {
        "q": "A complete measurement consists of:",
        "topic": "Measurement and Errors",
        "options": [
          "Figure, unit and uncertainty",
          "Mass, volume and density",
          "Figure, temperature and pressure",
          "Unit, length and time"
        ],
        "answer": 0,
        "explain": "A value needs its number, unit and uncertainty."
      },
      {
        "q": "Which of the following is an SI base unit for mass?",
        "topic": "Measurement and Errors",
        "options": [
          "Gram",
          "Kilogram",
          "Newton",
          "Pound"
        ],
        "answer": 1,
        "explain": "The kilogram is the SI base unit of mass."
      },
      {
        "q": "The density of a substance is calculated using:",
        "topic": "Measurement and Errors",
        "options": [
          "Volume ÷ mass",
          "Mass × volume",
          "Mass ÷ volume",
          "Mass + volume"
        ],
        "answer": 2,
        "explain": "Density is mass per unit volume."
      },
      {
        "q": "A substance has a mass of 24 g and a volume of 8 cm³. Its density is:",
        "topic": "Measurement and Errors",
        "options": [
          "2 g/cm³",
          "3 g/cm³",
          "4 g/cm³",
          "6 g/cm³"
        ],
        "answer": 1,
        "explain": "24 ÷ 8 = 3 g/cm³."
      },
      {
        "q": "Which of the following zeros is generally not significant?",
        "topic": "Measurement and Errors",
        "options": [
          "Zeros between non-zero digits",
          "Zeros after a decimal point at the end of a number",
          "Leading zeros before the first non-zero digit",
          "Zeros between two significant figures"
        ],
        "answer": 2,
        "explain": "Leading zeros only locate the decimal point."
      },
      {
        "q": "How many significant figures are present in 0.00450?",
        "topic": "Measurement and Errors",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "answer": 1,
        "explain": "The 4, 5 and final zero are significant."
      },
      {
        "q": "Matter is defined in the lecture material as anything that:",
        "topic": "Matter and Bonding",
        "options": [
          "Has colour and taste",
          "Has weight and occupies space",
          "Can dissolve in water",
          "Can undergo combustion"
        ],
        "answer": 1,
        "explain": "Matter has weight (mass) and takes up space."
      },
      {
        "q": "Which of the following represents the three common states of matter?",
        "topic": "Matter and Bonding",
        "options": [
          "Solid, liquid and gas",
          "Metal, non-metal and gas",
          "Atom, molecule and ion",
          "Element, compound and mixture"
        ],
        "answer": 0,
        "explain": "The common states are solid, liquid and gas."
      },
      {
        "q": "An element is a substance that:",
        "topic": "Matter and Bonding",
        "options": [
          "Contains two or more different compounds",
          "Can always be separated by filtration",
          "Consists of one type of atom",
          "Must contain both metals and non-metals"
        ],
        "answer": 2,
        "explain": "An element has only one kind of atom."
      },
      {
        "q": "A compound is formed when:",
        "topic": "Matter and Bonding",
        "options": [
          "Different substances are physically mixed",
          "Atoms of different elements combine chemically in fixed proportions",
          "Two liquids are mixed without a reaction",
          "A substance is separated into its components physically"
        ],
        "answer": 1,
        "explain": "Compounds are chemical combinations in fixed ratios."
      },
      {
        "q": "Which of the following is an example of a homogeneous mixture?",
        "topic": "Matter and Bonding",
        "options": [
          "Sand and water",
          "Oil and water",
          "Salt solution",
          "Soil"
        ],
        "answer": 2,
        "explain": "A salt solution is uniform throughout."
      },
      {
        "q": "A chemical reaction is generally identified by:",
        "topic": "Chemical Reactions",
        "options": [
          "A change in the container's shape",
          "The formation of new substances",
          "A change in the size of the container",
          "The physical separation of a mixture"
        ],
        "answer": 1,
        "explain": "Chemical change produces new substances."
      },
      {
        "q": "A reaction in which two or more substances combine to form one product is called:",
        "topic": "Chemical Reactions",
        "options": [
          "Decomposition reaction",
          "Combination reaction",
          "Displacement reaction",
          "Neutralization reaction"
        ],
        "answer": 1,
        "explain": "Several reactants give one product."
      },
      {
        "q": "The reaction AB → A + B is an example of:",
        "topic": "Chemical Reactions",
        "options": [
          "Combination",
          "Decomposition",
          "Double displacement",
          "Neutralization"
        ],
        "answer": 1,
        "explain": "One substance breaks into simpler ones."
      },
      {
        "q": "In a single displacement reaction:",
        "topic": "Chemical Reactions",
        "options": [
          "Two compounds exchange ions",
          "One element replaces another in a compound",
          "Two elements combine to form a compound",
          "One compound breaks down using heat only"
        ],
        "answer": 1,
        "explain": "A free element takes the place of another."
      },
      {
        "q": "The balancing of a chemical equation is based on the principle of:",
        "topic": "Chemical Reactions",
        "options": [
          "Conservation of mass",
          "Conservation of temperature",
          "Conservation of volume",
          "Conservation of pressure"
        ],
        "answer": 0,
        "explain": "Atoms are neither created nor destroyed."
      },
      {
        "q": "A scientific theory is generally accepted after:",
        "topic": "Measurement and Errors",
        "options": [
          "It is suggested by one student",
          "It is published without investigation",
          "It undergoes verification and receives scientific acceptance",
          "It is supported by popular opinion"
        ],
        "answer": 2,
        "explain": "Theories must be tested and verified."
      },
      {
        "q": "Who proposed the first modern atomic theory?",
        "topic": "Atomic Structure",
        "options": [
          "Ernest Rutherford",
          "John Dalton",
          "Niels Bohr",
          "Henry Moseley"
        ],
        "answer": 1,
        "explain": "Dalton proposed it in the early 1800s."
      },
      {
        "q": "Which statement from Dalton's original atomic theory was later shown to be incorrect?",
        "topic": "Atomic Structure",
        "options": [
          "Atoms of different elements differ",
          "Matter is composed of atoms",
          "Atoms are indivisible particles",
          "Atoms combine to form compounds"
        ],
        "answer": 2,
        "explain": "Atoms contain subatomic particles."
      },
      {
        "q": "The discovery of the electron is associated with:",
        "topic": "Atomic Structure",
        "options": [
          "J.J. Thomson",
          "James Chadwick",
          "John Dalton",
          "Henry Moseley"
        ],
        "answer": 0,
        "explain": "Thomson identified it using cathode rays."
      },
      {
        "q": "Niels Bohr proposed that electrons occupy:",
        "topic": "Atomic Structure",
        "options": [
          "Random positions around the nucleus",
          "Definite energy levels or shells",
          "The nucleus itself",
          "Identical energy levels at all distances"
        ],
        "answer": 1,
        "explain": "Bohr's electrons move in fixed energy levels."
      },
      {
        "q": "Which subatomic particle has a positive charge?",
        "topic": "Atomic Structure",
        "options": [
          "Electron",
          "Neutron",
          "Proton",
          "Photon"
        ],
        "answer": 2,
        "explain": "Protons carry positive charge."
      },
      {
        "q": "Which subatomic particle has a negative charge?",
        "topic": "Atomic Structure",
        "options": [
          "Proton",
          "Neutron",
          "Electron",
          "Nucleon"
        ],
        "answer": 2,
        "explain": "Electrons carry negative charge."
      },
      {
        "q": "The neutron is electrically:",
        "topic": "Atomic Structure",
        "options": [
          "Positive",
          "Negative",
          "Neutral",
          "Double positive"
        ],
        "answer": 2,
        "explain": "A neutron has no charge."
      },
      {
        "q": "The atomic number of an element is equal to the number of:",
        "topic": "Atomic Structure",
        "options": [
          "Neutrons",
          "Protons",
          "Protons and neutrons",
          "Electrons and neutrons"
        ],
        "answer": 1,
        "explain": "Atomic number counts protons."
      },
      {
        "q": "The mass number of an atom represents the total number of:",
        "topic": "Atomic Structure",
        "options": [
          "Protons and neutrons",
          "Electrons and protons",
          "Electrons and neutrons",
          "Electrons only"
        ],
        "answer": 0,
        "explain": "Mass number counts nucleons."
      },
      {
        "q": "How many neutrons are present in chlorine-37, given that its atomic number is 17?",
        "topic": "Atomic Structure",
        "options": [
          "17",
          "18",
          "20",
          "37"
        ],
        "answer": 2,
        "explain": "37 − 17 = 20."
      },
      {
        "q": "How many electrons are present in S²⁻ if the atomic number of sulphur is 16?",
        "topic": "Atomic Structure",
        "options": [
          "14",
          "16",
          "18",
          "20"
        ],
        "answer": 2,
        "explain": "16 + 2 = 18."
      },
      {
        "q": "How many electrons are present in Ca²⁺ if calcium has atomic number 20?",
        "topic": "Atomic Structure",
        "options": [
          "18",
          "20",
          "22",
          "40"
        ],
        "answer": 0,
        "explain": "20 − 2 = 18."
      },
      {
        "q": "Isotopes are atoms of the same element that have:",
        "topic": "Atomic Structure",
        "options": [
          "Different proton numbers and the same mass number",
          "The same atomic number but different mass numbers",
          "The same number of neutrons and protons",
          "Different atomic numbers and the same electron number"
        ],
        "answer": 1,
        "explain": "They differ only in neutron number."
      },
      {
        "q": "Isobars are nuclides that have the same:",
        "topic": "Atomic Structure",
        "options": [
          "Atomic number",
          "Number of protons",
          "Mass number",
          "Number of electrons"
        ],
        "answer": 2,
        "explain": "Isobars share a mass number."
      },
      {
        "q": "Isotones are nuclides that have the same number of:",
        "topic": "Atomic Structure",
        "options": [
          "Protons",
          "Electrons",
          "Neutrons",
          "Nucleons"
        ],
        "answer": 2,
        "explain": "Isotones share a neutron number."
      },
      {
        "q": "The relative atomic mass of an element is the:",
        "topic": "Atomic Structure",
        "options": [
          "Mass of its most abundant isotope only",
          "Weighted mean of the masses of its isotopes",
          "Total number of its protons and electrons",
          "Difference between its proton and neutron numbers"
        ],
        "answer": 1,
        "explain": "It is weighted by isotopic abundance."
      },
      {
        "q": "Chlorine has two isotopes, chlorine-35 and chlorine-37, in the ratio 3:1. Its relative atomic mass is:",
        "topic": "Atomic Structure",
        "options": [
          "35.0",
          "35.5",
          "36.0",
          "36.5"
        ],
        "answer": 1,
        "explain": "(3 × 35 + 37) ÷ 4 = 35.5."
      },
      {
        "q": "One mole of a substance contains approximately:",
        "topic": "Mole Concept and Stoichiometry",
        "options": [
          "6.02 × 10²⁰ particles",
          "6.02 × 10²¹ particles",
          "6.02 × 10²³ particles",
          "6.02 × 10²⁵ particles"
        ],
        "answer": 2,
        "explain": "This is Avogadro's number."
      },
      {
        "q": "The Aufbau principle states that electrons:",
        "topic": "Atomic Structure",
        "options": [
          "Occupy higher-energy orbitals before lower ones",
          "Fill lower-energy orbitals before higher-energy orbitals",
          "Must always occur in pairs",
          "Occupy only p orbitals"
        ],
        "answer": 1,
        "explain": "Orbitals fill from lowest energy upward."
      },
      {
        "q": "According to Hund's rule:",
        "topic": "Atomic Structure",
        "options": [
          "Electrons pair up before occupying empty degenerate orbitals",
          "Degenerate orbitals are occupied singly before pairing begins",
          "Electrons occupy only the s subshell",
          "All electrons have the same spin"
        ],
        "answer": 1,
        "explain": "Single occupation comes before pairing."
      },
      {
        "q": "An electron with quantum numbers n = 4 and l = 0 occupies which orbital?",
        "topic": "Atomic Structure",
        "options": [
          "4p",
          "3s",
          "4s",
          "4d"
        ],
        "answer": 2,
        "explain": "l = 0 is an s orbital in shell 4."
      },
      {
        "q": "The azimuthal quantum number l = 1 represents which type of subshell?",
        "topic": "Atomic Structure",
        "options": [
          "s",
          "p",
          "d",
          "f"
        ],
        "answer": 1,
        "explain": "l = 0, 1, 2, 3 are s, p, d, f."
      },
      {
        "q": "What are the possible magnetic quantum numbers for a p subshell?",
        "topic": "Atomic Structure",
        "options": [
          "0 only",
          "−1, 0 and +1",
          "−2, −1, 0, +1 and +2",
          "−3 to +3"
        ],
        "answer": 1,
        "explain": "m ranges from −l to +l, with l = 1."
      },
      {
        "q": "What is the correct ground-state electronic configuration of chlorine (atomic number 17)?",
        "topic": "Atomic Structure",
        "options": [
          "1s² 2s² 2p⁶ 3s² 3p⁵",
          "1s² 2s² 2p⁶ 3s¹ 3p⁶",
          "1s² 2s² 2p⁵ 3s² 3p⁶",
          "1s² 2s² 2p⁶ 3s² 3p⁶"
        ],
        "answer": 0,
        "explain": "Chlorine has 17 electrons."
      },
      {
        "q": "Which electronic configuration represents copper (atomic number 29)?",
        "topic": "Atomic Structure",
        "options": [
          "[Ar] 4s² 3d⁹",
          "[Ar] 4s¹ 3d¹⁰",
          "[Ar] 4s² 3d¹⁰",
          "[Ar] 4s¹ 3d⁹"
        ],
        "answer": 1,
        "explain": "A full 3d subshell is more stable."
      },
      {
        "q": "Atomic radius is defined as the distance from the:",
        "topic": "Periodicity",
        "options": [
          "Outermost electron to the next atom",
          "Nucleus to the outermost electron",
          "Proton to the nearest neutron",
          "Centre of one atom to the centre of another molecule"
        ],
        "answer": 1,
        "explain": "It measures the size of the atom from its nucleus."
      },
      {
        "q": "Atomic radius generally increases down a group because:",
        "topic": "Periodicity",
        "options": [
          "Nuclear charge decreases",
          "Additional electron shells are occupied",
          "Electrons disappear from the atom",
          "The number of protons becomes zero"
        ],
        "answer": 1,
        "explain": "Each step down adds a shell."
      },
      {
        "q": "Across a period from left to right, atomic radius generally:",
        "topic": "Periodicity",
        "options": [
          "Increases",
          "Decreases",
          "Remains constant",
          "First doubles and then becomes zero"
        ],
        "answer": 1,
        "explain": "Stronger nuclear pull shrinks the atom."
      },
      {
        "q": "One major reason atomic radius decreases across a period is that:",
        "topic": "Periodicity",
        "options": [
          "The number of occupied shells increases",
          "Nuclear charge increases while the number of occupied shells remains the same",
          "The number of neutrons becomes constant",
          "Electron shielding increases without limit"
        ],
        "answer": 1,
        "explain": "More protons pull the same shell closer."
      },
      {
        "q": "First ionization energy is the energy required to remove:",
        "topic": "Periodicity",
        "options": [
          "A neutron from a nucleus",
          "One electron from an isolated gaseous atom",
          "A proton from a nucleus",
          "Two electrons from a solid metal"
        ],
        "answer": 1,
        "explain": "It refers to one electron from a gaseous atom."
      },
      {
        "q": "Second ionization energy refers to the removal of an electron from:",
        "topic": "Periodicity",
        "options": [
          "A neutral atom",
          "A singly positively charged ion",
          "A negatively charged ion",
          "A neutral molecule only"
        ],
        "answer": 1,
        "explain": "The first electron has already gone."
      },
      {
        "q": "Ionization energy generally increases across a period because:",
        "topic": "Periodicity",
        "options": [
          "Atomic radius and nuclear attraction both decrease",
          "Nuclear charge increases and atomic radius decreases",
          "The number of occupied shells increases",
          "The outermost electrons become completely unbound"
        ],
        "answer": 1,
        "explain": "Outer electrons are held more tightly."
      },
      {
        "q": "Ionization energy generally decreases down a group because:",
        "topic": "Periodicity",
        "options": [
          "Added shells increase the distance of outer electrons from the nucleus",
          "Nuclear charge becomes zero",
          "The number of protons decreases",
          "Atoms lose all their electrons"
        ],
        "answer": 0,
        "explain": "Distant electrons are easier to remove."
      },
      {
        "q": "Electron affinity is associated with the energy change when a gaseous atom:",
        "topic": "Periodicity",
        "options": [
          "Loses a neutron",
          "Accepts an electron",
          "Loses a proton",
          "Gains a proton"
        ],
        "answer": 1,
        "explain": "It concerns gaining an electron."
      },
      {
        "q": "Which group of elements generally has a high affinity for electrons?",
        "topic": "Periodicity",
        "options": [
          "Non-metals",
          "Alkali metals only",
          "Noble gases only",
          "All metals equally"
        ],
        "answer": 0,
        "explain": "Non-metals readily gain electrons."
      },
      {
        "q": "Electronegativity is the relative ability of an atom in a molecule to:",
        "topic": "Periodicity",
        "options": [
          "Repel protons",
          "Attract electrons",
          "Lose neutrons",
          "Increase its mass number"
        ],
        "answer": 1,
        "explain": "It is the pull on bonding electrons."
      },
      {
        "q": "Electronegativity generally:",
        "topic": "Periodicity",
        "options": [
          "Decreases across a period and increases down a group",
          "Increases across a period and decreases down a group",
          "Remains constant throughout the periodic table",
          "Increases in both directions"
        ],
        "answer": 1,
        "explain": "It is highest towards the top right."
      },
      {
        "q": "Metallic character generally decreases:",
        "topic": "Periodicity",
        "options": [
          "Down a group",
          "Across a period from left to right",
          "From top to bottom and left to right",
          "Only among noble gases"
        ],
        "answer": 1,
        "explain": "Elements lose electrons less readily across a period."
      },
      {
        "q": "Down a group, metallic character generally:",
        "topic": "Periodicity",
        "options": [
          "Increases",
          "Decreases",
          "Remains constant",
          "Disappears immediately"
        ],
        "answer": 0,
        "explain": "Outer electrons are lost more easily."
      },
      {
        "q": "Which of the following is a factor that determines atomic radius?",
        "topic": "Periodicity",
        "options": [
          "Shielding of outer electrons by inner electrons",
          "Colour of the element",
          "Physical shape of the sample",
          "Atmospheric humidity"
        ],
        "answer": 0,
        "explain": "Shielding reduces the nuclear pull."
      },
      {
        "q": "The first ionization energy of potassium given in the lecture material is approximately:",
        "topic": "Periodicity",
        "options": [
          "418.4 kJ/mol",
          "760.0 kJ/mol",
          "1,500 kJ/mol",
          "3,068 kJ/mol"
        ],
        "answer": 0,
        "explain": "Potassium loses its 4s electron easily."
      },
      {
        "q": "The second ionization energy of potassium is much greater than its first because the second electron is removed from:",
        "topic": "Periodicity",
        "options": [
          "A neutral potassium atom",
          "A positively charged potassium ion",
          "A neutron",
          "A different element"
        ],
        "answer": 1,
        "explain": "K⁺ holds its electrons tightly in a full shell."
      },
      {
        "q": "Which equation correctly represents electron affinity?",
        "topic": "Periodicity",
        "options": [
          "Y(g) → Y⁺(g) + e⁻",
          "Y(g) + e⁻ → Y⁻(g)",
          "Y⁻(g) → Y(g) + e⁻",
          "Y(g) → Y²⁺(g) + 2e⁻"
        ],
        "answer": 1,
        "explain": "A gaseous atom gains an electron."
      },
      {
        "q": "The modern periodic table arranges elements according to increasing:",
        "topic": "Periodicity",
        "options": [
          "Relative atomic mass",
          "Atomic number",
          "Number of neutrons",
          "Density"
        ],
        "answer": 1,
        "explain": "Moseley ordered elements by atomic number."
      },
      {
        "q": "Isotopes of the same element generally have similar chemical properties because they possess the same:",
        "topic": "Periodicity",
        "options": [
          "Number of neutrons",
          "Number of protons and electron arrangement in neutral atoms",
          "Mass number",
          "Relative atomic mass"
        ],
        "answer": 1,
        "explain": "Chemistry depends on electron arrangement."
      }
    ]
  },
  {
    "code": "PHY 101",
    "title": "Physics",
    "questions": [
      {
        "q": "The period of a simple pendulum is T = 2π√(l/g). If the percentage errors in l and g are 2% and 4% respectively, the maximum percentage error in T is:",
        "topic": "Measurements and Errors",
        "options": [
          "3%",
          "6%",
          "1%",
          "4%"
        ],
        "answer": 0,
        "explain": "Half of 2% plus half of 4% is 3%."
      },
      {
        "q": "Which of the following observers is necessarily in a non-inertial frame of reference?",
        "topic": "Time and Space",
        "options": [
          "An observer in a train moving with constant velocity on a straight track",
          "An observer in a stationary laboratory",
          "An observer in a car accelerating along a straight road",
          "An observer in a spacecraft moving with constant velocity"
        ],
        "answer": 2,
        "explain": "An accelerating frame is non-inertial."
      },
      {
        "q": "An inertial frame of reference is one in which:",
        "topic": "Time and Space",
        "options": [
          "Every object must remain at rest",
          "Newton's first law is valid",
          "All objects accelerate uniformly",
          "Centrifugal force must always exist"
        ],
        "answer": 1,
        "explain": "Newton's first law holds in inertial frames."
      },
      {
        "q": "If Z = A²/B and the percentage errors in A and B are 1.0% and 3.0% respectively, the maximum percentage error in Z is:",
        "topic": "Measurements and Errors",
        "options": [
          "5%",
          "2%",
          "4%",
          "1%"
        ],
        "answer": 0,
        "explain": "2 × 1% + 3% = 5%."
      },
      {
        "q": "Dimensional analysis can be used to establish that:",
        "topic": "Measurements and Errors",
        "options": [
          "An equation is physically correct in every respect",
          "All numerical constants in an equation are correct",
          "The dimensions on both sides of a valid equation must agree",
          "Every physical equation must contain all three dimensions"
        ],
        "answer": 2,
        "explain": "A valid equation is dimensionally consistent."
      },
      {
        "q": "When two connected bodies are treated as a single system to calculate their acceleration, the tension in the connecting string is:",
        "topic": "Forces",
        "options": [
          "Always the largest external force",
          "An internal force that cancels when considering the whole system",
          "Always equal to the weight of the heavier body",
          "The force responsible for changing the total mass"
        ],
        "answer": 1,
        "explain": "The two tension forces are internal to the system."
      },
      {
        "q": "A collision has a coefficient of restitution of zero. The collision is:",
        "topic": "Momentum",
        "options": [
          "Perfectly elastic",
          "Partially elastic",
          "Perfectly inelastic",
          "An explosion"
        ],
        "answer": 2,
        "explain": "With e = 0 the bodies do not separate."
      },
      {
        "q": "A force performs zero work on a body undergoing displacement when:",
        "topic": "Forces",
        "options": [
          "The force and displacement are parallel",
          "The force and displacement are perpendicular",
          "The force is twice the displacement",
          "The displacement is zero only"
        ],
        "answer": 1,
        "explain": "W = Fs cos θ, and cos 90° = 0."
      },
      {
        "q": "Newton's third-law force pairs:",
        "topic": "Forces",
        "options": [
          "Act on the same body and cancel each other",
          "Always act vertically",
          "Are equal only when bodies have equal masses",
          "Act on different bodies"
        ],
        "answer": 3,
        "explain": "Action and reaction act on different bodies."
      },
      {
        "q": "The magnitude of a unit vector is:",
        "topic": "Scalars and Vectors",
        "options": [
          "Zero",
          "Equal to the magnitude of the original vector",
          "One",
          "Dependent on the coordinate system"
        ],
        "answer": 2,
        "explain": "A unit vector has magnitude one."
      },
      {
        "q": "For a satellite in a circular orbit, the magnitude of its gravitational potential energy is:",
        "topic": "Gravitation",
        "options": [
          "Equal to its kinetic energy",
          "Half its kinetic energy",
          "Three times its kinetic energy",
          "Twice its kinetic energy"
        ],
        "answer": 3,
        "explain": "U = −GMm/r and KE = GMm/2r."
      },
      {
        "q": "Which type of experimental error is not generally reduced by repeating a measurement and taking the average?",
        "topic": "Measurements and Errors",
        "options": [
          "Random error",
          "Systematic error",
          "Timing fluctuation",
          "Random parallax variation"
        ],
        "answer": 1,
        "explain": "A systematic error shifts every reading the same way."
      },
      {
        "q": "A force acts perpendicular to the instantaneous velocity of a moving particle. The instantaneous power delivered by the force is:",
        "topic": "Forces",
        "options": [
          "Maximum",
          "Zero",
          "Negative",
          "Equal to the kinetic energy"
        ],
        "answer": 1,
        "explain": "P = Fv cos 90° = 0."
      },
      {
        "q": "Which statement about escape velocity is correct?",
        "topic": "Gravitation",
        "options": [
          "It increases with the mass of the escaping object",
          "It depends only on the escaping object's mass",
          "It decreases when the planet's mass increases",
          "It is independent of the mass of the escaping object"
        ],
        "answer": 3,
        "explain": "v = √(2GM/r) does not contain the object's mass."
      },
      {
        "q": "Which of the following correctly describes an event in an accelerating reference frame?",
        "topic": "Time and Space",
        "options": [
          "Newton's first law must hold without modification",
          "No fictitious forces can appear",
          "The frame is necessarily inertial",
          "Fictitious forces may be introduced to describe motion within the frame"
        ],
        "answer": 3,
        "explain": "Fictitious forces account for the frame's acceleration."
      },
      {
        "q": "A quantity is defined as P = x³/y². If the percentage errors in x and y are 1% and 2% respectively, the maximum percentage error in P is:",
        "topic": "Measurements and Errors",
        "options": [
          "5%",
          "7%",
          "4%",
          "1%"
        ],
        "answer": 1,
        "explain": "3 × 1% + 2 × 2% = 7%."
      },
      {
        "q": "A system initially moves with a constant centre-of-mass velocity. If only internal forces act on the system, the centre of mass:",
        "topic": "Centre of Mass",
        "options": [
          "Must stop moving",
          "Must accelerate",
          "Continues with constant velocity",
          "Must move in a circular path"
        ],
        "answer": 2,
        "explain": "Internal forces cannot accelerate the centre of mass."
      },
      {
        "q": "If two vectors are interchanged in a cross product, the result:",
        "topic": "Scalars and Vectors",
        "options": [
          "Remains unchanged",
          "Becomes zero",
          "Doubles",
          "Reverses direction"
        ],
        "answer": 3,
        "explain": "B × A = −(A × B)."
      },
      {
        "q": "The trajectory of an ideal projectile launched at an angle to the horizontal (other than vertically) is:",
        "topic": "Motion",
        "options": [
          "Parabolic",
          "Circular",
          "Elliptical",
          "Straight"
        ],
        "answer": 0,
        "explain": "Height is a quadratic function of horizontal distance."
      },
      {
        "q": "A dimensionally homogeneous equation is:",
        "topic": "Measurements and Errors",
        "options": [
          "Guaranteed to describe the correct physical law",
          "Not guaranteed to be physically correct",
          "Guaranteed to have the correct numerical constants",
          "Always experimentally verified"
        ],
        "answer": 1,
        "explain": "Dimensions cannot check numerical constants."
      },
      {
        "q": "Two equal masses undergo a one-dimensional perfectly elastic collision. The second mass is initially stationary. After collision:",
        "topic": "Momentum",
        "options": [
          "Both masses move at half the initial speed",
          "Both masses remain stationary",
          "The first mass stops and the second takes its initial velocity",
          "The first mass reverses direction with the same speed"
        ],
        "answer": 2,
        "explain": "Equal masses exchange velocities."
      },
      {
        "q": "At a point where the net gravitational field due to several masses is zero, the gravitational potential must:",
        "topic": "Gravitation",
        "options": [
          "Be zero",
          "Not necessarily be zero",
          "Be positive",
          "Be infinite"
        ],
        "answer": 1,
        "explain": "Potentials are scalars and do not cancel like fields."
      },
      {
        "q": "Which of the following is a scalar quantity?",
        "topic": "Scalars and Vectors",
        "options": [
          "Acceleration",
          "Momentum",
          "Displacement",
          "Work"
        ],
        "answer": 3,
        "explain": "Work has magnitude only."
      },
      {
        "q": "If the orbital radius of a satellite becomes four times its original value, its new orbital period is:",
        "topic": "Gravitation",
        "options": [
          "Eight times the original period",
          "Four times the original period",
          "Twice the original period",
          "Sixteen times the original period"
        ],
        "answer": 0,
        "explain": "T is proportional to r^1.5, and 4^1.5 = 8."
      },
      {
        "q": "Pressure is defined as:",
        "topic": "Forces",
        "options": [
          "Force multiplied by area",
          "Force per unit area",
          "Work per unit time",
          "Momentum per unit volume"
        ],
        "answer": 1,
        "explain": "P = F/A."
      },
      {
        "q": "Two vectors of equal magnitude act in opposite directions. Their resultant is:",
        "topic": "Scalars and Vectors",
        "options": [
          "Twice either vector",
          "Equal to either vector",
          "Half either vector",
          "Zero"
        ],
        "answer": 3,
        "explain": "They cancel."
      },
      {
        "q": "In an ideal system consisting of a massless string passing over a frictionless pulley, the tension is:",
        "topic": "Forces",
        "options": [
          "Different on each side",
          "Zero at the pulley",
          "Uniform throughout the string",
          "Equal to the combined weight of the bodies"
        ],
        "answer": 2,
        "explain": "An ideal string and pulley give equal tension throughout."
      },
      {
        "q": "According to Kepler's first law, planetary orbits are:",
        "topic": "Gravitation",
        "options": [
          "Perfect circles with the Sun at the centre",
          "Ellipses with the Sun at one focus",
          "Parabolas with the Sun at one end",
          "Straight lines through the Sun"
        ],
        "answer": 1,
        "explain": "This is Kepler's law of ellipses."
      },
      {
        "q": "A quantity is given by Z = A²B³/C. If the percentage errors in A, B and C are 1%, 2% and 3% respectively, the maximum percentage error in Z is:",
        "topic": "Measurements and Errors",
        "options": [
          "7%",
          "9%",
          "10%",
          "11%"
        ],
        "answer": 3,
        "explain": "2(1%) + 3(2%) + 3% = 11%."
      },
      {
        "q": "A stationary bomb explodes into two fragments. Neglecting external forces, the total momentum immediately after the explosion is:",
        "topic": "Momentum",
        "options": [
          "Zero",
          "Equal to the sum of the kinetic energies",
          "Positive",
          "Negative"
        ],
        "answer": 0,
        "explain": "Momentum is conserved from zero."
      },
      {
        "q": "A physical quantity F is related to displacement x, velocity v, and a constant k by F = kx²/v. What is the dimensional formula of k?",
        "topic": "Measurements and Errors",
        "options": [
          "MLT⁻³",
          "MT⁻²",
          "ML⁻¹T⁻¹",
          "MT⁻³"
        ],
        "answer": 3,
        "explain": "[F] = MLT⁻² and [x²/v] = LT. Therefore [k] = MLT⁻²/(LT) = MT⁻³."
      },
      {
        "q": "Two vectors are given by A = 3i − 4j and B = 4i + 3j. The angle between them is:",
        "topic": "Scalars and Vectors",
        "options": [
          "0°",
          "45°",
          "90°",
          "180°"
        ],
        "answer": 2,
        "explain": "A·B = 3(4) + (−4)(3) = 0. A zero dot product for non-zero vectors means they are perpendicular."
      },
      {
        "q": "A projectile is fired with an initial speed of 25 m/s at an angle whose sine and cosine are respectively 0.8 and 0.6. If it lands at the same level, its time of flight is: (Take g = 10 m/s².)",
        "topic": "Motion",
        "options": [
          "2 seconds",
          "4 seconds",
          "5 seconds",
          "8 seconds"
        ],
        "answer": 1,
        "explain": "T = 2u sinθ/g = 2(25)(0.8)/10 = 4 s."
      },
      {
        "q": "Two point masses exert a gravitational force F on each other. If their separation is doubled without changing their masses, the new force is:",
        "topic": "Gravitation",
        "options": [
          "4F",
          "2F",
          "F/2",
          "F/4"
        ],
        "answer": 3,
        "explain": "Newton's law gives F ∝ 1/r². Doubling r gives F' = F/2² = F/4."
      },
      {
        "q": "A block of mass 5 kg is pulled horizontally by a force of 50 N on a rough surface. If the coefficient of kinetic friction is 0.2, its acceleration is: (Take g = 10 m/s².)",
        "topic": "Forces",
        "options": [
          "5 m/s²",
          "6 m/s²",
          "8 m/s²",
          "10 m/s²"
        ],
        "answer": 2,
        "explain": "N = mg = 50 N; fk = μkN = 10 N. a = (50 − 10)/5 = 8 m/s²."
      },
      {
        "q": "A bullet of mass 0.02 kg travels at 300 m/s and embeds itself in a stationary wooden block of mass 1.48 kg. The common velocity immediately after impact is:",
        "topic": "Momentum",
        "options": [
          "2 m/s",
          "4 m/s",
          "6 m/s",
          "8 m/s"
        ],
        "answer": 1,
        "explain": "Conservation of momentum: v = (0.02×300)/(0.02+1.48) = 6/1.5 = 4 m/s."
      },
      {
        "q": "Two particles of masses 1 kg and 3 kg are located at x = 0 and x = 8 m, respectively. The centre of mass is located:",
        "topic": "Centre of Mass",
        "options": [
          "6 m from the origin",
          "4 m from the origin",
          "2 m from the origin",
          "8 m from the origin"
        ],
        "answer": 0,
        "explain": "xCM = (1×0 + 3×8)/(1+3) = 24/4 = 6 m."
      },
      {
        "q": "The position vector of a particle is r = (2t³ − 3t)i + 4t²j. What is the magnitude of its acceleration at t = 2 s?",
        "topic": "Motion",
        "options": [
          "8√2 m/s²",
          "8√5 m/s²",
          "8√8 m/s²",
          "8√10 m/s²"
        ],
        "answer": 3,
        "explain": "a = d²r/dt² = 12t i + 8j. At t=2, a = 24i + 8j; |a| = √(24²+8²) = 8√10 m/s²."
      },
      {
        "q": "The dimensional formula of the coefficient of viscosity is:",
        "topic": "Measurements and Errors",
        "options": [
          "MLT⁻²",
          "ML⁻¹T⁻¹",
          "ML²T⁻²",
          "ML⁻²T⁻¹"
        ],
        "answer": 1,
        "explain": "Viscosity η = shear stress / velocity gradient, giving dimensions ML⁻¹T⁻¹."
      },
      {
        "q": "Two trains move towards each other with speeds of 20 m/s and 15 m/s. Their relative speed of approach is:",
        "topic": "Motion",
        "options": [
          "5 m/s",
          "20 m/s",
          "35 m/s",
          "300 m/s"
        ],
        "answer": 2,
        "explain": "For opposite directions, relative speed of approach = 20 + 15 = 35 m/s."
      },
      {
        "q": "Two measured quantities are A = (5.0 ± 0.1) m and B = (2.0 ± 0.2) m. What is the maximum percentage error in A + B?",
        "topic": "Measurements and Errors",
        "options": [
          "Approximately 4.29%",
          "3%",
          "5%",
          "6%"
        ],
        "answer": 0,
        "explain": "Sum = 7.0 m; maximum absolute error = 0.1 + 0.2 = 0.3 m. Percentage error = (0.3/7)×100 ≈ 4.29%."
      },
      {
        "q": "Given A = 2i + j and B = 3i − 6j, the cross product A × B is:",
        "topic": "Scalars and Vectors",
        "options": [
          "15k",
          "9k",
          "−9k",
          "−15k"
        ],
        "answer": 3,
        "explain": "A×B has k-component AxBy − AyBx = 2(−6) − 1(3) = −15."
      },
      {
        "q": "Two particles of masses 3 kg and 2 kg are connected by a light string over a smooth pulley. Taking g = 10 m/s², the acceleration of the system and the tension are respectively:",
        "topic": "Forces",
        "options": [
          "1 m/s², 20 N",
          "2 m/s², 24 N",
          "4 m/s², 30 N",
          "5 m/s², 15 N"
        ],
        "answer": 1,
        "explain": "Atwood acceleration a = (3−2)g/(3+2) = 2 m/s². T = 2(10+2) = 24 N for the lighter mass."
      },
      {
        "q": "A car completes one full revolution around a circular track of circumference 400 m. Which statement is correct at the end of the revolution?",
        "topic": "Time and Space",
        "options": [
          "Distance and displacement are both zero",
          "Distance is zero, displacement is 400 m",
          "Distance is 400 m, displacement is zero",
          "Distance and displacement are both 400 m"
        ],
        "answer": 2,
        "explain": "A complete circuit has path length 400 m but ends at the starting point, so displacement is zero."
      },
      {
        "q": "Two particles of masses 2 kg and 3 kg move along the same straight line with velocities 3 m/s and −1 m/s, respectively. The velocity of their centre of mass is:",
        "topic": "Centre of Mass",
        "options": [
          "0.6 m/s",
          "1.0 m/s",
          "1.5 m/s",
          "2.0 m/s"
        ],
        "answer": 0,
        "explain": "vCM = (2×3 + 3×(−1))/(2+3) = 3/5 = 0.6 m/s."
      },
      {
        "q": "The gravitational potential at a point a distance r from the centre of a planet is V. At a distance 2r, the potential is:",
        "topic": "Gravitation",
        "options": [
          "2V",
          "4V",
          "V/4",
          "V/2"
        ],
        "answer": 3,
        "explain": "V = −GM/r, so at 2r the potential is −GM/(2r) = V/2."
      },
      {
        "q": "The dimensional formula of the universal gravitational constant G is:",
        "topic": "Measurements and Errors",
        "options": [
          "ML³T⁻²",
          "M⁻¹L³T⁻²",
          "M⁻¹LT⁻²",
          "ML⁻²T⁻¹"
        ],
        "answer": 1,
        "explain": "From F = Gm₁m₂/r², [G] = [F][r²]/[m²] = M⁻¹L³T⁻²."
      },
      {
        "q": "A person walks 6 m east and then 8 m north. The magnitude and direction of the resultant displacement are approximately:",
        "topic": "Scalars and Vectors",
        "options": [
          "14 m, 53.1° north of east",
          "10 m, 36.9° north of east",
          "10 m, 53.1° north of east",
          "14 m, 36.9° north of east"
        ],
        "answer": 2,
        "explain": "Resultant magnitude = √(6²+8²) = 10 m; direction = tan⁻¹(8/6) = 53.1° north of east."
      },
      {
        "q": "A projectile is launched vertically with a speed of 20 m/s. The time taken to reach maximum height is: (Take g = 10 m/s².)",
        "topic": "Motion",
        "options": [
          "1 second",
          "4 seconds",
          "2 seconds",
          "5 seconds"
        ],
        "answer": 2,
        "explain": "At maximum height, v = 0 = u − gt; t = u/g = 20/10 = 2 s."
      },
      {
        "q": "A 10 kg block rests on a smooth plane inclined at 60° to the horizontal. Its normal reaction is: (Take g = 10 m/s².)",
        "topic": "Forces",
        "options": [
          "100 N",
          "50 N",
          "86.6 N",
          "25 N"
        ],
        "answer": 1,
        "explain": "On an incline N = mg cos60° = 10×10×0.5 = 50 N."
      },
      {
        "q": "A ball of mass 0.2 kg approaches a wall at 15 m/s and rebounds in the opposite direction at 10 m/s. The magnitude of the impulse delivered by the wall is:",
        "topic": "Momentum",
        "options": [
          "1 Ns",
          "2 Ns",
          "3 Ns",
          "5 Ns"
        ],
        "answer": 3,
        "explain": "Take toward the wall as positive: Δp = m(−10−15) = −5 Ns. Magnitude = 5 Ns."
      },
      {
        "q": "A point has Cartesian coordinates (−3, 4). Its polar coordinates, taking the angle anticlockwise from the positive x-axis, are approximately:",
        "topic": "Time and Space",
        "options": [
          "(5, 126.9°)",
          "(5, 53.1°)",
          "(7, 126.9°)",
          "(5, 306.9°)"
        ],
        "answer": 0,
        "explain": "r = √(9+16) = 5. The point is in quadrant II, so θ = 180°−tan⁻¹(4/3) ≈ 126.9°."
      },
      {
        "q": "If A = 5i − 2j and B = 3i + 4j, then A − B is:",
        "topic": "Scalars and Vectors",
        "options": [
          "8i + 2j",
          "2i − 6j",
          "2i + 6j",
          "8i − 6j"
        ],
        "answer": 1,
        "explain": "A−B = (5−3)i + (−2−4)j = 2i−6j."
      },
      {
        "q": "At an altitude equal to the radius of a planet above its surface, the acceleration due to gravity is:",
        "topic": "Gravitation",
        "options": [
          "g/2",
          "g/3",
          "g/8",
          "g/4"
        ],
        "answer": 3,
        "explain": "At h=R, distance from the centre is 2R. gh/g = (R/2R)² = 1/4."
      },
      {
        "q": "The dimensional formula of pressure is:",
        "topic": "Measurements and Errors",
        "options": [
          "ML⁻¹T⁻²",
          "MLT⁻²",
          "ML²T⁻²",
          "M⁻¹LT⁻²"
        ],
        "answer": 0,
        "explain": "Pressure = force/area = (MLT⁻²)/L² = ML⁻¹T⁻²."
      },
      {
        "q": "Two projectiles are launched with the same speed at angles 30° and 60° to the horizontal. If they land at their launch level, their ranges are:",
        "topic": "Motion",
        "options": [
          "In the ratio 1:2",
          "In the ratio 2:1",
          "Equal",
          "In the ratio √3:1"
        ],
        "answer": 2,
        "explain": "Range R = u²sin2θ/g. For 30° and 60°, sin60° = sin120°, hence equal ranges."
      },
      {
        "q": "The orbital radius of a satellite is doubled while the central planet remains unchanged. The new orbital period is:",
        "topic": "Gravitation",
        "options": [
          "Twice the original period",
          "Four times the original period",
          "Eight times the original period",
          "2√2 times the original period"
        ],
        "answer": 3,
        "explain": "Kepler's third law gives T ∝ r³ᐟ². Doubling r multiplies T by 2³ᐟ² = 2√2."
      },
      {
        "q": "A stone is dropped from rest from a height. How far does it fall in the first three seconds, assuming g = 10 m/s²?",
        "topic": "Motion",
        "options": [
          "15 m",
          "30 m",
          "45 m",
          "90 m"
        ],
        "answer": 2,
        "explain": "s = ½gt² = ½×10×3² = 45 m."
      },
      {
        "q": "A vector has components Ax = −8 and Ay = 6. Its magnitude is:",
        "topic": "Scalars and Vectors",
        "options": [
          "14",
          "10",
          "2",
          "48"
        ],
        "answer": 1,
        "explain": "|A| = √[(-8)²+6²] = √100 = 10."
      },
      {
        "q": "At a depth equal to one-quarter of a planet's radius beneath its surface, the acceleration due to gravity is:",
        "topic": "Gravitation",
        "options": [
          "g/4",
          "g/2",
          "3g/4",
          "g"
        ],
        "answer": 2,
        "explain": "For uniform density, gd = g(1−d/R) = g(1−1/4) = 3g/4."
      },
      {
        "q": "Which of the following has the dimensions of power?",
        "topic": "Measurements and Errors",
        "options": [
          "ML²T⁻²",
          "MLT⁻²",
          "ML²T⁻³",
          "ML⁻¹T⁻²"
        ],
        "answer": 2,
        "explain": "Power = work/time = force×velocity, with dimensions ML²T⁻³."
      },
      {
        "q": "Static friction:",
        "topic": "Forces",
        "options": [
          "Always has magnitude μsN",
          "Is always greater than the applied force",
          "Acts in the direction of impending motion",
          "Adjusts up to a maximum value of μsN"
        ],
        "answer": 3,
        "explain": "Static friction adjusts to the value needed, up to its limiting value fs,max = μsN."
      },
      {
        "q": "Two masses of 5 kg and 3 kg are connected over a smooth pulley. What are the acceleration and tension, respectively? (Take g = 10 m/s².)",
        "topic": "Forces",
        "options": [
          "2.5 m/s², 37.5 N",
          "2 m/s², 30 N",
          "5 m/s², 25 N",
          "1.5 m/s², 40 N"
        ],
        "answer": 0,
        "explain": "a = (5−3)g/(5+3) = 2.5 m/s². T = 3(10+2.5) = 37.5 N."
      },
      {
        "q": "In a two-dimensional collision where external impulse is negligible, which quantities must be conserved?",
        "topic": "Momentum",
        "options": [
          "Kinetic energy in both directions for every collision",
          "Momentum separately along the x- and y-axes",
          "Speed of every individual object",
          "The velocity of each object separately"
        ],
        "answer": 1,
        "explain": "With negligible external impulse, total momentum is conserved separately in each Cartesian direction."
      },
      {
        "q": "Two point masses of 100 kg and 400 kg are separated by 3 m. The point between them where the net gravitational field is zero is:",
        "topic": "Gravitation",
        "options": [
          "1 m from the 100 kg mass",
          "1.5 m from the 100 kg mass",
          "2 m from the 100 kg mass",
          "2.5 m from the 100 kg mass"
        ],
        "answer": 0,
        "explain": "Set G100/x² = G400/(3−x)². Then (3−x)/x=2, giving x=1 m from the lighter mass."
      },
      {
        "q": "A projectile is launched at 30 m/s at an angle of 45° to the horizontal. Its maximum horizontal range, for g = 10 m/s², is:",
        "topic": "Motion",
        "options": [
          "45 m",
          "60 m",
          "90 m",
          "120 m"
        ],
        "answer": 2,
        "explain": "Maximum range occurs at 45°: Rmax = u²/g = 30²/10 = 90 m."
      },
      {
        "q": "A constant force of 10 N acts on a body through a displacement of 20 m. If the angle between the force and displacement is 60°, the work done is:",
        "topic": "Forces",
        "options": [
          "50 J",
          "100 J",
          "150 J",
          "200 J"
        ],
        "answer": 1,
        "explain": "W = Fs cos60° = 10×20×0.5 = 100 J."
      },
      {
        "q": "The velocity of A relative to B is given by:",
        "topic": "Motion",
        "options": [
          "vB − vA",
          "vA + vB",
          "vA − vB",
          "vA vB"
        ],
        "answer": 2,
        "explain": "Relative velocity vA/B = vA−vB."
      },
      {
        "q": "A quantity Q with the dimensions of work is related to mass m and velocity v by Q = kmᵃvᵇ, where k is dimensionless. What are the required values of a and b?",
        "topic": "Measurements and Errors",
        "options": [
          "a = 1, b = 2",
          "a = −1, b = 1",
          "a = 0, b = −1",
          "a = 1, b = −2"
        ],
        "answer": 0,
        "explain": "[Q]=ML²T⁻² and [mᵃvᵇ]=MᵃLᵇT⁻ᵇ. Equating powers gives a=1 and b=2."
      },
      {
        "q": "The position vector of a particle is r = 2i − 3j + 6k. Its distance from the origin is:",
        "topic": "Time and Space",
        "options": [
          "5 m",
          "6 m",
          "7 m",
          "9 m"
        ],
        "answer": 2,
        "explain": "Magnitude = √(2²+(−3)²+6²) = √49 = 7 m."
      },
      {
        "q": "A body of mass 2 kg is acted upon by two horizontal forces of 10 N eastward and 6 N westward. Its acceleration is:",
        "topic": "Forces",
        "options": [
          "8 m/s² eastward",
          "2 m/s² eastward",
          "2 m/s² westward",
          "4 m/s² eastward"
        ],
        "answer": 1,
        "explain": "Net force = 10−6=4 N east. a=F/m=4/2=2 m/s² east."
      },
      {
        "q": "At the highest point of the trajectory of a projectile launched at an angle other than 90°, which statement is correct?",
        "topic": "Motion",
        "options": [
          "Both horizontal and vertical velocities are zero",
          "Both horizontal and vertical accelerations are zero",
          "Horizontal velocity is zero but vertical velocity is maximum",
          "Vertical velocity is zero, but horizontal velocity is non-zero"
        ],
        "answer": 3,
        "explain": "At the top, vertical velocity is zero but horizontal velocity u cosθ remains non-zero."
      },
      {
        "q": "A 2 kg object changes its velocity from +5 m/s to −3 m/s in 0.4 s. Its average resultant force is:",
        "topic": "Momentum",
        "options": [
          "40 N in the positive direction",
          "20 N in the negative direction",
          "40 N in the negative direction",
          "16 N in the positive direction"
        ],
        "answer": 2,
        "explain": "Average force = m(vf−vi)/Δt = 2(−3−5)/0.4 = −40 N; magnitude 40 N in the negative direction."
      },
      {
        "q": "A block rests on a horizontal surface. If its normal reaction is 100 N and the coefficient of static friction is 0.4, the maximum possible static friction is:",
        "topic": "Forces",
        "options": [
          "40 N",
          "100 N",
          "25 N",
          "400 N"
        ],
        "answer": 0,
        "explain": "Limiting static friction = μsN = 0.4×100 = 40 N."
      },
      {
        "q": "Two particles of masses 2 kg and 3 kg are located at x = 1 m and x = 5 m, respectively. The centre of mass is at:",
        "topic": "Centre of Mass",
        "options": [
          "2.4 m",
          "3.4 m",
          "4.0 m",
          "3.0 m"
        ],
        "answer": 1,
        "explain": "xCM = (2×1 + 3×5)/5 = 17/5 = 3.4 m."
      },
      {
        "q": "Torque and work have the same dimensions. These dimensions are:",
        "topic": "Measurements and Errors",
        "options": [
          "MLT⁻²",
          "ML⁻¹T⁻²",
          "ML²T⁻²",
          "ML²T⁻³"
        ],
        "answer": 2,
        "explain": "Torque = force×distance, so dimensions are MLT⁻²×L = ML²T⁻², the same as work."
      },
      {
        "q": "An event in classical space-time is specified by:",
        "topic": "Time and Space",
        "options": [
          "(x, y, z, t)",
          "(x, y, t) only",
          "(x, y, z) only",
          "(v, t)"
        ],
        "answer": 0,
        "explain": "An event is specified by three spatial coordinates and one time coordinate: (x,y,z,t)."
      },
      {
        "q": "Two vectors, each of magnitude 10 N, act at an angle of 120° to each other. Their resultant magnitude is:",
        "topic": "Scalars and Vectors",
        "options": [
          "20 N",
          "10√3 N",
          "5√3 N",
          "10 N"
        ],
        "answer": 3,
        "explain": "R² = A²+B²+2ABcos120° = 100+100−100=100; R=10 N."
      },
      {
        "q": "The period of a simple pendulum is assumed to depend on its length l and gravitational acceleration g, such that T = klᵃgᵇ. What are the correct values of a and b?",
        "topic": "Measurements and Errors",
        "options": [
          "a = 1, b = −1",
          "a = 1/2, b = −1/2",
          "a = −1/2, b = 1/2",
          "a = 1, b = 1/2"
        ],
        "answer": 1,
        "explain": "Matching dimensions in T=klᵃgᵇ gives a=1/2 and b=−1/2."
      },
      {
        "q": "The position of a particle moving in a straight line is given by x = 4t² − 2t. Its velocity at t = 3 s is:",
        "topic": "Motion",
        "options": [
          "18 m/s",
          "20 m/s",
          "22 m/s",
          "24 m/s"
        ],
        "answer": 2,
        "explain": "v=dx/dt=8t−2; at t=3, v=24−2=22 m/s."
      },
      {
        "q": "A 5 kg block rests on a horizontal surface. A vertical force of 20 N pulls it upward without lifting it from the surface. The normal reaction is: (Take g = 10 m/s².)",
        "topic": "Forces",
        "options": [
          "30 N",
          "50 N",
          "70 N",
          "20 N"
        ],
        "answer": 0,
        "explain": "Vertical equilibrium gives N+20−50=0, so N=30 N."
      },
      {
        "q": "Two equal masses collide perfectly inelastically. One mass moves at 6 m/s, while the other is initially at rest. If each mass is 2 kg, the kinetic energy lost is:",
        "topic": "Momentum",
        "options": [
          "9 J",
          "18 J",
          "27 J",
          "36 J"
        ],
        "answer": 1,
        "explain": "Initial KE=½(2)(6²)=36 J. Final speed=3 m/s, final KE=½(4)(3²)=18 J. Loss=18 J."
      },
      {
        "q": "The gravitational force between two objects is F. The mass of one object in a gravitational interaction is tripled, while the distance between the two objects is also tripled. The new gravitational force is:",
        "topic": "Gravitation",
        "options": [
          "3F",
          "9F",
          "F/3",
          "F/9"
        ],
        "answer": 2,
        "explain": "Force scales as m/r². Multiplying one mass by 3 and r by 3 gives 3/9 = 1/3 of F."
      },
      {
        "q": "Two bodies of masses 4 kg and 6 kg are connected by a light string over a frictionless pulley. Their acceleration and string tension are: (Take g = 10 m/s².)",
        "topic": "Forces",
        "options": [
          "1 m/s², 40 N",
          "2 m/s², 48 N",
          "4 m/s², 36 N",
          "2 m/s², 40 N"
        ],
        "answer": 1,
        "explain": "Atwood acceleration a=(6−4)g/(6+4)=2 m/s². For the lighter 4 kg mass moving upward, T−4g=4a, so T=4(10+2)=48 N."
      },
      {
        "q": "A constant force of 100 N acts on an object for 0.03 s. The impulse delivered is:",
        "topic": "Momentum",
        "options": [
          "3 Ns",
          "30 Ns",
          "0.3 Ns",
          "300 Ns"
        ],
        "answer": 0,
        "explain": "Impulse J=FΔt=100×0.03=3 Ns."
      },
      {
        "q": "A satellite moves in a circular orbit around a planet with speed v. If its orbital radius is doubled, its orbital speed becomes:",
        "topic": "Gravitation",
        "options": [
          "v/√2",
          "2v",
          "4v",
          "v/2"
        ],
        "answer": 0,
        "explain": "Circular orbital speed v=√(GM/r). Doubling r gives v'=v/√2."
      },
      {
        "q": "A projectile is launched at 20 m/s at 45° to the horizontal. Its maximum horizontal range, taking g = 10 m/s², is:",
        "topic": "Motion",
        "options": [
          "20 m",
          "30 m",
          "40 m",
          "80 m"
        ],
        "answer": 2,
        "explain": "Rmax=u²/g=20²/10=40 m."
      },
      {
        "q": "An object has a mass of 5 kg. If gravitational acceleration on another planet is 1.6 m/s², its weight there is:",
        "topic": "Forces",
        "options": [
          "50 N",
          "8 N",
          "5 N",
          "31.25 N"
        ],
        "answer": 1,
        "explain": "Weight W=mg=5×1.6=8 N."
      },
      {
        "q": "A body moves along a straight line with initial velocity u = 5 m/s and constant acceleration a = 3 m/s². Its velocity after 4 s is:",
        "topic": "Motion",
        "options": [
          "12 m/s",
          "15 m/s",
          "17 m/s",
          "20 m/s"
        ],
        "answer": 2,
        "explain": "v=u+at=5+(3×4)=17 m/s."
      },
      {
        "q": "A block is placed on an incline of 30°. If the coefficient of static friction is 0.7, which statement is correct?",
        "topic": "Forces",
        "options": [
          "The block must slide because the angle is non-zero",
          "The block slides at constant speed",
          "Kinetic friction must act immediately",
          "The block can remain at rest because static friction is sufficient"
        ],
        "answer": 3,
        "explain": "Sliding begins if tanφ>μs. Here tan30°≈0.577<0.7, so static friction can hold the block."
      },
      {
        "q": "The centre of mass of a uniform straight rod of length 2 m is located:",
        "topic": "Centre of Mass",
        "options": [
          "1 m from either end",
          "0.5 m from one end",
          "2 m from one end",
          "At one-quarter of its length"
        ],
        "answer": 0,
        "explain": "A uniform rod's centre of mass is at its geometric midpoint, 1 m from either end."
      },
      {
        "q": "The position vector of a particle is r = t²i + t³j. What is the magnitude of its acceleration at t = 1 s?",
        "topic": "Motion",
        "options": [
          "2√2 m/s²",
          "4√2 m/s²",
          "2√10 m/s²",
          "6 m/s²"
        ],
        "answer": 2,
        "explain": "a=d²r/dt²=2i+6tj. At t=1, |a|=√(2²+6²)=√40=2√10 m/s²."
      },
      {
        "q": "A 50 N force acts at 37° above the horizontal. Taking cos 37° = 0.8 and sin 37° = 0.6, its horizontal and vertical components are:",
        "topic": "Scalars and Vectors",
        "options": [
          "25 N and 25 N",
          "40 N and 30 N",
          "30 N and 40 N",
          "50 N and 30 N"
        ],
        "answer": 1,
        "explain": "Fx=50cos37°=40 N; Fy=50sin37°=30 N."
      },
      {
        "q": "Newton's second law in momentum form is:",
        "topic": "Forces",
        "options": [
          "Fnet = dp/dt",
          "Fnet = pt",
          "Fnet = m/v",
          "Fnet = dv/dt for every possible changing-mass system"
        ],
        "answer": 0,
        "explain": "Newton's general momentum form is Fnet=dp/dt."
      },
      {
        "q": "A point has coordinates x < 0 and y > 0. It lies in which quadrant?",
        "topic": "Time and Space",
        "options": [
          "First",
          "Second",
          "Third",
          "Fourth"
        ],
        "answer": 1,
        "explain": "x<0 and y>0 identifies quadrant II."
      },
      {
        "q": "At the same distance from a planet's centre, the escape speed ve and circular orbital speed vo are related by:",
        "topic": "Gravitation",
        "options": [
          "ve = vo",
          "ve = 2vo",
          "ve = vo/2",
          "ve = √2 vo"
        ],
        "answer": 3,
        "explain": "ve=√(2GM/r), while vo=√(GM/r); therefore ve=√2 vo."
      },
      {
        "q": "The total mechanical energy of a satellite in a circular orbit of radius r around a planet of mass M is:",
        "topic": "Gravitation",
        "options": [
          "−GMm/r",
          "+GMm/2r",
          "−GMm/2r",
          "+GMm/r"
        ],
        "answer": 2,
        "explain": "For a circular orbit, E=KE+PE=GMm/(2r)−GMm/r=−GMm/(2r)."
      },
      {
        "q": "A 2 kg object moving at 3 m/s collides with a 1 kg object moving at −4 m/s. They stick together. Their final velocity is:",
        "topic": "Momentum",
        "options": [
          "2 m/s",
          "−2/3 m/s",
          "2/3 m/s",
          "4/3 m/s"
        ],
        "answer": 2,
        "explain": "Total momentum = 2(3)+1(−4)=2 kg m/s. Combined mass=3 kg; v=2/3 m/s."
      },
      {
        "q": "For ordinary dry surfaces, which relationship generally holds?",
        "topic": "Forces",
        "options": [
          "μs > μk",
          "μs < μk",
          "μs = μk = 0",
          "μs = 0 in every stationary situation"
        ],
        "answer": 0,
        "explain": "For ordinary dry surfaces, the limiting static-friction coefficient is generally greater than the kinetic-friction coefficient."
      },
      {
        "q": "A particle moves from point A(1, 2, 3) to point B(4, 6, 3), with coordinates measured in metres. The magnitude of its displacement is:",
        "topic": "Time and Space",
        "options": [
          "3 m",
          "4 m",
          "7 m",
          "5 m"
        ],
        "answer": 3,
        "explain": "Displacement vector=(3,4,0); magnitude=√(9+16)=5 m."
      },
      {
        "q": "According to the uniform-density Earth approximation, the value of g at a depth equal to half the Earth's radius is:",
        "topic": "Gravitation",
        "options": [
          "g",
          "g/2",
          "g/4",
          "2g"
        ],
        "answer": 1,
        "explain": "At depth d=R/2, gd=g(1−d/R)=g/2."
      },
      {
        "q": "The normal reaction on a stationary block on a smooth plane inclined at angle θ to the horizontal is:",
        "topic": "Forces",
        "options": [
          "mg sin θ",
          "mg tan θ",
          "mg cos θ",
          "mg/cos θ"
        ],
        "answer": 2,
        "explain": "Perpendicular force balance on a smooth incline gives N=mg cosθ."
      },
      {
        "q": "The unit vector in the direction of A = 3i + 4j is:",
        "topic": "Scalars and Vectors",
        "options": [
          "0.6i + 0.8j",
          "3i + 4j",
          "0.8i + 0.6j",
          "0.3i + 0.4j"
        ],
        "answer": 0,
        "explain": "|A|=5, so unit vector A/|A|=(3/5)i+(4/5)j=0.6i+0.8j."
      },
      {
        "q": "If Z = A/B, where the percentage errors in A and B are 2% and 3%, respectively, the maximum percentage error in Z is:",
        "topic": "Measurements and Errors",
        "options": [
          "1%",
          "2%",
          "3%",
          "5%"
        ],
        "answer": 3,
        "explain": "For division, fractional errors add: 2%+3%=5%."
      },
      {
        "q": "For a system of constant mass, the expression Fnet = dp/dt reduces to:",
        "topic": "Forces",
        "options": [
          "F = mv",
          "F = m/v",
          "F = ma",
          "F = at"
        ],
        "answer": 2,
        "explain": "For constant mass p=mv, so dp/dt=m dv/dt=ma."
      },
      {
        "q": "Surface tension is defined as force per unit length. Its dimensional formula is:",
        "topic": "Measurements and Errors",
        "options": [
          "MLT⁻²",
          "ML⁻¹T⁻²",
          "MT⁻²",
          "ML²T⁻²"
        ],
        "answer": 2,
        "explain": "Surface tension=force/length; [S]=(MLT⁻²)/L=MT⁻²."
      },
      {
        "q": "A body of mass 3 kg moves with a speed of 4 m/s. Its kinetic energy is:",
        "topic": "Forces",
        "options": [
          "12 J",
          "16 J",
          "24 J",
          "48 J"
        ],
        "answer": 2,
        "explain": "KE=½mv²=½×3×4²=24 J."
      },
      {
        "q": "A boat crosses a river with the shortest possible crossing time. In which direction should it be pointed relative to the river current?",
        "topic": "Motion",
        "options": [
          "Directly upstream",
          "Perpendicular to the current",
          "Directly downstream",
          "At 45° downstream"
        ],
        "answer": 1,
        "explain": "For minimum crossing time, the boat's velocity relative to water is directed perpendicular to the current, maximising the across-river component."
      },
      {
        "q": "A vector has components Ax = 6 and Ay = −8. Its magnitude is:",
        "topic": "Scalars and Vectors",
        "options": [
          "14",
          "8",
          "10",
          "2"
        ],
        "answer": 2,
        "explain": "Magnitude=√(6²+(−8)²)=√100=10."
      },
      {
        "q": "A 10 kg block is pulled horizontally with a force of 50 N over a rough horizontal surface. If μk = 0.3, its acceleration is: (Take g = 10 m/s².)",
        "topic": "Forces",
        "options": [
          "2 m/s²",
          "3 m/s²",
          "5 m/s²",
          "8 m/s²"
        ],
        "answer": 0,
        "explain": "Friction=0.3×100=30 N. Net force=20 N, so a=20/10=2 m/s²."
      },
      {
        "q": "Two particles of masses 2 kg and 6 kg are separated by 8 m. How far is their centre of mass from the 2 kg particle?",
        "topic": "Centre of Mass",
        "options": [
          "2 m",
          "4 m",
          "5 m",
          "6 m"
        ],
        "answer": 3,
        "explain": "Distance of CM from the 2 kg mass = m₂d/(m₁+m₂)=6×8/8=6 m."
      },
      {
        "q": "A constant force of 20 N acts on an object for 0.5 s. The magnitude of the impulse is:",
        "topic": "Momentum",
        "options": [
          "5 Ns",
          "20 Ns",
          "10 Ns",
          "40 Ns"
        ],
        "answer": 2,
        "explain": "J=FΔt=20×0.5=10 Ns."
      },
      {
        "q": "The position of a particle is r = 3t²i + 2t³j. What is the magnitude of acceleration at t = 2 s?",
        "topic": "Motion",
        "options": [
          "6√17 m/s²",
          "6√2 m/s²",
          "12√2 m/s²",
          "18 m/s²"
        ],
        "answer": 0,
        "explain": "a=d²r/dt²=6i+12t j. At t=2, a=6i+24j; |a|=√(36+576)=√612=6√17 m/s²."
      },
      {
        "q": "The dimension of angular velocity is:",
        "topic": "Measurements and Errors",
        "options": [
          "LT⁻¹",
          "T⁻¹",
          "T⁻²",
          "LT⁻²"
        ],
        "answer": 1,
        "explain": "Angular velocity is angle per time; angle is dimensionless, so dimension is T⁻¹."
      },
      {
        "q": "A projectile is launched with an initial speed of 20 m/s at 30° above the horizontal. Its maximum height, taking g = 10 m/s², is:",
        "topic": "Motion",
        "options": [
          "2.5 m",
          "7.5 m",
          "10 m",
          "5 m"
        ],
        "answer": 3,
        "explain": "H=u²sin²θ/(2g)=400×(1/2)²/20=5 m."
      },
      {
        "q": "A planet has twice the mass and twice the radius of another planet. The ratio of their surface gravitational accelerations, larger planet to smaller planet, is:",
        "topic": "Gravitation",
        "options": [
          "2",
          "4",
          "1/2",
          "1/4"
        ],
        "answer": 2,
        "explain": "g∝M/R². Ratio=(2M)/(2R)² divided by M/R² = 1/2."
      },
      {
        "q": "A 10 kg block rests on a horizontal surface. A force of 20 N pulls it at 30° above the horizontal. The normal reaction is: (Take g = 10 m/s².)",
        "topic": "Forces",
        "options": [
          "90 N",
          "100 N",
          "110 N",
          "80 N"
        ],
        "answer": 0,
        "explain": "Vertical equilibrium: N+20sin30°=mg, hence N=100−10=90 N."
      },
      {
        "q": "A 4 kg block on a frictionless horizontal table is connected by a light string over a pulley to a hanging mass of 2 kg. Taking g = 10 m/s², the acceleration and tension are approximately:",
        "topic": "Forces",
        "options": [
          "2 m/s², 10 N",
          "5 m/s², 20 N",
          "3.33 m/s², 13.33 N",
          "4 m/s², 15 N"
        ],
        "answer": 2,
        "explain": "a=mg/(m_table+m_hanging)=20/6=3.33 m/s². T=m_table a=4×3.33≈13.33 N."
      },
      {
        "q": "If the dot product of two non-zero vectors is zero, the vectors are:",
        "topic": "Scalars and Vectors",
        "options": [
          "Parallel",
          "Perpendicular",
          "Antiparallel",
          "Equal in magnitude"
        ],
        "answer": 1,
        "explain": "A·B=0 implies cosθ=0 for non-zero vectors; the vectors are perpendicular."
      },
      {
        "q": "Which statement describes the treatment of time in classical Newtonian mechanics?",
        "topic": "Time and Space",
        "options": [
          "Time changes with the observer's speed",
          "Time is different for every inertial observer",
          "Time is absolute",
          "Time has no relationship with events"
        ],
        "answer": 2,
        "explain": "In Newtonian mechanics, time is treated as absolute and the same for inertial observers."
      },
      {
        "q": "Two spherical masses of radii R1 and R2 are just touching. The distance r to use in Newton's gravitational force equation is:",
        "topic": "Gravitation",
        "options": [
          "R1 + R2",
          "R1 − R2",
          "R1R2",
          "Zero"
        ],
        "answer": 0,
        "explain": "For just-touching spheres, centre-to-centre separation is R₁+R₂."
      },
      {
        "q": "Which mathematical inequality correctly describes static friction?",
        "topic": "Forces",
        "options": [
          "fs = μsN at all times",
          "fs < 0 always",
          "fs ≥ μsN",
          "fs ≤ μsN"
        ],
        "answer": 3,
        "explain": "Static friction adjusts from zero to its limiting value: fs≤μsN."
      },
      {
        "q": "Two bodies approach each other with a relative speed of 10 m/s. After collision, their relative speed of separation is 6 m/s. The coefficient of restitution is:",
        "topic": "Momentum",
        "options": [
          "1.6",
          "0.6",
          "0.4",
          "0.3"
        ],
        "answer": 1,
        "explain": "e = relative speed of separation / relative speed of approach = 6/10 = 0.6."
      },
      {
        "q": "A projectile is launched with an initial speed of 20 m/s. At a point 15 m above its launch position, its speed is: (Take g = 10 m/s².)",
        "topic": "Motion",
        "options": [
          "5 m/s",
          "15 m/s",
          "10 m/s",
          "20 m/s"
        ],
        "answer": 2,
        "explain": "Using v²=u²−2gh: v²=20²−2(10)(15)=100, so v=10 m/s."
      },
      {
        "q": "The dimensional formula of the spring constant k, defined by F = kx, is:",
        "topic": "Measurements and Errors",
        "options": [
          "MT⁻²",
          "MLT⁻²",
          "ML²T⁻²",
          "ML⁻¹T⁻²"
        ],
        "answer": 0,
        "explain": "k=F/x, so [k]=(MLT⁻²)/L=MT⁻²."
      },
      {
        "q": "A system has a total mass of 3 kg and experiences a net external force of 12 N. The acceleration of its centre of mass is:",
        "topic": "Centre of Mass",
        "options": [
          "2 m/s²",
          "6 m/s²",
          "12 m/s²",
          "4 m/s²"
        ],
        "answer": 3,
        "explain": "aCM=Fext/M=12/3=4 m/s²."
      },
      {
        "q": "Two satellites orbit the same planet in circular orbits of radii r and 4r. Their orbital periods are in the ratio T1:T2:",
        "topic": "Gravitation",
        "options": [
          "1:8",
          "1:4",
          "1:2",
          "1:16"
        ],
        "answer": 0,
        "explain": "Kepler's law gives T∝r³ᐟ²; (T₁/T₂)=(r/4r)³ᐟ²=1/8."
      },
      {
        "q": "The cross product i × k is:",
        "topic": "Scalars and Vectors",
        "options": [
          "j",
          "−j",
          "k",
          "−i"
        ],
        "answer": 1,
        "explain": "Using cyclic products k×i=j, reversing order gives i×k=−j."
      },
      {
        "q": "A boat moves relative to the water while the water itself moves relative to the ground. The velocity of the boat relative to the ground is:",
        "topic": "Motion",
        "options": [
          "vboat/water − vwater/ground",
          "vboat/water + vwater/ground",
          "vwater/ground − vboat/water",
          "The product of the two velocities"
        ],
        "answer": 1,
        "explain": "Galilean velocity addition: vboat/ground=vboat/water+vwater/ground."
      },
      {
        "q": "A body starts from rest and accelerates uniformly at 2 m/s² for 5 s. Its displacement is:",
        "topic": "Motion",
        "options": [
          "10 m",
          "20 m",
          "25 m",
          "50 m"
        ],
        "answer": 2,
        "explain": "s=ut+½at²=0+½(2)(25)=25 m."
      },
      {
        "q": "The gravitational potential energy of two point masses M and m, separated by distance r, taking zero potential energy at infinity, is:",
        "topic": "Gravitation",
        "options": [
          "GMm/r",
          "−GMm/r",
          "−GMm/r²",
          "GMm/r²"
        ],
        "answer": 1,
        "explain": "With zero potential at infinity, U=−GMm/r."
      },
      {
        "q": "A block is placed on a rough plane inclined at 30°. If the coefficient of static friction is 0.5, the block will:",
        "topic": "Forces",
        "options": [
          "Begin to slide because tan 30° > 0.5",
          "Remain at rest because tan 30° < 0.5",
          "Move up the plane",
          "Experience no gravitational force along the plane"
        ],
        "answer": 0,
        "explain": "Sliding begins if tanφ>μs. tan30°≈0.577>0.5, so static friction is insufficient."
      },
      {
        "q": "Two particles of masses 1 kg and 2 kg are located at (0,0) and (3,0) m, respectively. Their centre of mass is:",
        "topic": "Centre of Mass",
        "options": [
          "(2,0) m",
          "(1,0) m",
          "(3,0) m",
          "(1.5,0) m"
        ],
        "answer": 0,
        "explain": "xCM=(1×0+2×3)/3=2 m; yCM=0."
      },
      {
        "q": "What is the magnitude of the vector A = 2i + 3j + 6k?",
        "topic": "Scalars and Vectors",
        "options": [
          "5",
          "6",
          "7",
          "11"
        ],
        "answer": 2,
        "explain": "Magnitude=√(2²+3²+6²)=√49=7."
      },
      {
        "q": "A force of 4 N acts on an object moving at 3 m/s. If the angle between the force and velocity is 60°, the instantaneous power delivered is:",
        "topic": "Forces",
        "options": [
          "12 W",
          "6 W",
          "4 W",
          "3 W"
        ],
        "answer": 1,
        "explain": "P=Fv cos60°=4×3×0.5=6 W."
      },
      {
        "q": "Two perpendicular vectors have magnitudes 3 and 4 units. The magnitude of their resultant is:",
        "topic": "Scalars and Vectors",
        "options": [
          "7 units",
          "1 unit",
          "12 units",
          "5 units"
        ],
        "answer": 3,
        "explain": "For perpendicular vectors R=√(3²+4²)=5."
      },
      {
        "q": "A 1 kg body moving at 8 m/s collides elastically in one dimension with a stationary 3 kg body. The final velocity of the 1 kg body is:",
        "topic": "Momentum",
        "options": [
          "−4 m/s",
          "+4 m/s",
          "−2 m/s",
          "+2 m/s"
        ],
        "answer": 0,
        "explain": "For 1D elastic collision with v₂=0, v₁'=[(m₁−m₂)/(m₁+m₂)]v₁=(−2/4)×8=−4 m/s."
      },
      {
        "q": "For Z = √A/B², the maximum fractional error in Z is:",
        "topic": "Measurements and Errors",
        "options": [
          "(ΔA/A) + (ΔB/B)",
          "(1/2)(ΔA/A) + 2(ΔB/B)",
          "(1/2)(ΔA/A) − 2(ΔB/B)",
          "2(ΔA/A) + (1/2)(ΔB/B)"
        ],
        "answer": 1,
        "explain": "For A¹ᐟ²/B², fractional error = ½(ΔA/A)+2(ΔB/B)."
      },
      {
        "q": "A person of mass 50 kg stands on a scale in a lift accelerating upward at 2 m/s². Taking g = 10 m/s², the scale reading is:",
        "topic": "Forces",
        "options": [
          "500 N",
          "400 N",
          "600 N",
          "100 N"
        ],
        "answer": 2,
        "explain": "For upward acceleration, N=m(g+a)=50(10+2)=600 N."
      },
      {
        "q": "A satellite of mass m moves in a circular orbit of radius r around a planet of mass M. Its kinetic energy is:",
        "topic": "Gravitation",
        "options": [
          "−GMm/r",
          "GMm/r",
          "−GMm/2r",
          "GMm/2r"
        ],
        "answer": 3,
        "explain": "For a circular orbit, gravitational force supplies centripetal force: KE=GMm/(2r)."
      },
      {
        "q": "An object is released from rest and falls freely for 4 s. Its final speed, taking g = 10 m/s², is:",
        "topic": "Motion",
        "options": [
          "10 m/s",
          "20 m/s",
          "30 m/s",
          "40 m/s"
        ],
        "answer": 3,
        "explain": "v=u+gt=0+10×4=40 m/s."
      },
      {
        "q": "At a depth of R/3 below the surface of a planet, where R is its radius, the gravitational acceleration is:",
        "topic": "Gravitation",
        "options": [
          "g/3",
          "g/2",
          "2g/3",
          "3g/2"
        ],
        "answer": 2,
        "explain": "At depth d=R/3, gd=g(1−d/R)=2g/3."
      },
      {
        "q": "A vector of magnitude 10 units makes an angle of 30° with the positive vertical axis towards the right. Its horizontal and vertical components are approximately:",
        "topic": "Scalars and Vectors",
        "options": [
          "5 and 8.66",
          "8.66 and 5",
          "10 and 5",
          "5 and 5"
        ],
        "answer": 0,
        "explain": "The angle is measured from the vertical: horizontal component=10sin30°=5; vertical=10cos30°≈8.66."
      },
      {
        "q": "Which of the following statements about dimensional analysis is most accurate?",
        "topic": "Measurements and Errors",
        "options": [
          "It can determine every dimensionless numerical constant",
          "It can prove an equation experimentally correct",
          "It cannot detect missing pure numerical factors",
          "It can distinguish all physically possible equations"
        ],
        "answer": 2,
        "explain": "Dimensional analysis cannot reveal pure numerical factors such as 1/2 or 2π."
      },
      {
        "q": "When the net external impulse on an isolated system is zero:",
        "topic": "Momentum",
        "options": [
          "Its kinetic energy must be zero",
          "Its total linear momentum remains constant",
          "Its centre of mass must be stationary in every reference frame",
          "Its individual particles must remain stationary"
        ],
        "answer": 1,
        "explain": "Zero net external impulse means total linear momentum remains constant."
      },
      {
        "q": "For two non-parallel vectors A and B, their cross product is directed:",
        "topic": "Scalars and Vectors",
        "options": [
          "Parallel to both vectors",
          "Along the direction of the resultant",
          "Perpendicular to both vectors",
          "Opposite to both vectors in every case"
        ],
        "answer": 2,
        "explain": "The cross product is perpendicular to both vectors by definition (right-hand rule)."
      },
      {
        "q": "A particle moves from x = 5 m to x = −3 m along a straight line. Its displacement is:",
        "topic": "Time and Space",
        "options": [
          "8 m",
          "2 m",
          "−3 m",
          "−8 m"
        ],
        "answer": 3,
        "explain": "Displacement=xf−xi=−3−5=−8 m."
      },
      {
        "q": "The approximate escape speed from Earth's surface, using g = 9.8 m/s² and R = 6.4 × 10⁶ m, is closest to:",
        "topic": "Gravitation",
        "options": [
          "5.6 km/s",
          "11.2 km/s",
          "15.8 km/s",
          "22.4 km/s"
        ],
        "answer": 1,
        "explain": "ve=√(2gR)=√(2×9.8×6.4×10⁶)=11,200 m/s=11.2 km/s."
      },
      {
        "q": "Two point masses attract each other with a force F. If their separation is reduced to half its original value while their masses remain unchanged, the new force is:",
        "topic": "Gravitation",
        "options": [
          "F/2",
          "2F",
          "3F",
          "4F"
        ],
        "answer": 3,
        "explain": "Inverse-square law: halving r increases force by (1/(1/2)²)=4, so F'=4F."
      },
      {
        "q": "A particle moves from A(2, −1, 3) to B(5, 3, −1). The magnitude of its displacement is:",
        "topic": "Time and Space",
        "options": [
          "√41 m",
          "5 m",
          "7 m",
          "√25 m"
        ],
        "answer": 0,
        "explain": "Displacement components=(3,4,−4); magnitude=√(9+16+16)=√41 m."
      },
      {
        "q": "A body of mass 5 kg, initially at rest, receives an impulse of 10 Ns. Its final speed is:",
        "topic": "Momentum",
        "options": [
          "0.5 m/s",
          "5 m/s",
          "2 m/s",
          "10 m/s"
        ],
        "answer": 2,
        "explain": "Impulse=change in momentum=mv; v=J/m=10/5=2 m/s."
      },
      {
        "q": "A block slides down a rough incline of 37° to the horizontal. The coefficient of kinetic friction is 0.25. Given sin 37° = 0.6, cos 37° = 0.8, and g = 10 m/s², its acceleration down the plane is:",
        "topic": "Forces",
        "options": [
          "2 m/s²",
          "4 m/s²",
          "6 m/s²",
          "8 m/s²"
        ],
        "answer": 1,
        "explain": "a=g(sin37°−μkcos37°)=10(0.6−0.25×0.8)=4 m/s²."
      },
      {
        "q": "Two particles of masses 2 kg and 3 kg are positioned at (1,0,0) and (0,2,0), respectively. Their centre of mass is:",
        "topic": "Centre of Mass",
        "options": [
          "(1,2,0)",
          "(0.5,1,0)",
          "(1.2,0.8,0)",
          "(0.4,1.2,0)"
        ],
        "answer": 3,
        "explain": "xCM=(2×1+3×0)/5=0.4; yCM=(2×0+3×2)/5=1.2; zCM=0."
      },
      {
        "q": "A vector has Cartesian components −3 and −4. Its magnitude is:",
        "topic": "Scalars and Vectors",
        "options": [
          "5",
          "7",
          "1",
          "25"
        ],
        "answer": 0,
        "explain": "Magnitude=√[(-3)²+(-4)²]=5."
      },
      {
        "q": "The dimensional formula of frequency is:",
        "topic": "Measurements and Errors",
        "options": [
          "LT⁻¹",
          "T⁻²",
          "T⁻¹",
          "MLT⁻¹"
        ],
        "answer": 2,
        "explain": "Frequency is reciprocal time, so its dimension is T⁻¹."
      },
      {
        "q": "Two projectiles are launched with equal initial speeds at angles of 35° and 55° to the horizontal. Assuming equal launch and landing heights, they have:",
        "topic": "Motion",
        "options": [
          "Different ranges, with the 55° projectile travelling farther",
          "Equal horizontal ranges",
          "Different ranges, with the 35° projectile travelling farther",
          "Equal maximum heights"
        ],
        "answer": 1,
        "explain": "35° and 55° are complementary, and sin(2×35°)=sin(2×55°); therefore the ranges are equal."
      },
      {
        "q": "A 5 kg block rests on a horizontal surface. A force of 50 N acts on it at 37° below the horizontal. Using g = 10 m/s² and sin 37° = 0.6, the normal reaction is:",
        "topic": "Forces",
        "options": [
          "50 N",
          "60 N",
          "70 N",
          "80 N"
        ],
        "answer": 3,
        "explain": "The downward force component is 50sin37°=30 N. N=mg+30=50+30=80 N."
      },
      {
        "q": "Two cars travel in the same direction at speeds of 25 m/s and 15 m/s. The speed of one relative to the other is:",
        "topic": "Motion",
        "options": [
          "10 m/s",
          "40 m/s",
          "375 m/s",
          "20 m/s"
        ],
        "answer": 0,
        "explain": "For same-direction motion, relative speed is the difference: 25−15=10 m/s."
      },
      {
        "q": "For a satellite in a circular orbit, which relationship between its total energy E, kinetic energy KE, and gravitational potential energy PE is correct?",
        "topic": "Gravitation",
        "options": [
          "E = PE + KE = 0",
          "E = 2KE",
          "E = −KE = PE/2",
          "E = PE = KE"
        ],
        "answer": 2,
        "explain": "For a circular orbit PE=−2KE and E=KE+PE=−KE=PE/2."
      },
      {
        "q": "A force of 10 N acts through a displacement of 4 m, making an angle of 120° with the displacement. The work done is:",
        "topic": "Forces",
        "options": [
          "−20 J",
          "20 J",
          "40 J",
          "−40 J"
        ],
        "answer": 0,
        "explain": "W=Fs cos120°=10×4×(−1/2)=−20 J."
      },
      {
        "q": "At the maximum height of an ideal projectile's trajectory, its acceleration is:",
        "topic": "Motion",
        "options": [
          "Zero",
          "Horizontal",
          "Vertically downward with magnitude g",
          "Vertically upward with magnitude g"
        ],
        "answer": 2,
        "explain": "At every point in ideal projectile motion, acceleration is gravitational and vertically downward, including at the top."
      },
      {
        "q": "A block is placed on a 30° incline. If its coefficient of static friction is 0.6, the block:",
        "topic": "Forces",
        "options": [
          "Must slide down immediately",
          "Can remain at rest",
          "Must slide up the incline",
          "Experiences no component of gravitational force down the plane"
        ],
        "answer": 1,
        "explain": "tan30°≈0.577<0.6, so static friction can balance the downslope component."
      },
      {
        "q": "The acceleration due to gravity generally increases:",
        "topic": "Gravitation",
        "options": [
          "From the poles towards the equator",
          "With increasing altitude",
          "At the Earth's centre",
          "From the equator towards the poles"
        ],
        "answer": 3,
        "explain": "The guide notes that g increases from the equator towards the poles due to Earth's rotation and shape."
      },
      {
        "q": "Two bodies of masses 2 kg and 3 kg undergo a perfectly inelastic collision. Their initial velocities are 5 m/s and 0 m/s, respectively. The kinetic energy lost is:",
        "topic": "Momentum",
        "options": [
          "15 J",
          "10 J",
          "25 J",
          "5 J"
        ],
        "answer": 0,
        "explain": "Initial KE=½(2)(5²)=25 J. Stuck speed=(2×5)/5=2 m/s. Final KE=½(5)(2²)=10 J; loss=15 J."
      },
      {
        "q": "Given A = 2i + 3j and B = 3i − 2j, the angle between the vectors is:",
        "topic": "Scalars and Vectors",
        "options": [
          "0°",
          "45°",
          "90°",
          "180°"
        ],
        "answer": 2,
        "explain": "A·B=2(3)+3(−2)=0, so the vectors meet at 90°."
      },
      {
        "q": "The displacement of a particle is x = t³ − 6t² + 9t. Its acceleration at t = 3 s is:",
        "topic": "Motion",
        "options": [
          "3 m/s²",
          "6 m/s²",
          "9 m/s²",
          "12 m/s²"
        ],
        "answer": 1,
        "explain": "a=d²x/dt²=6t−12; at t=3, a=6 m/s²."
      },
      {
        "q": "Which of the following represents the SI unit of linear momentum?",
        "topic": "Momentum",
        "options": [
          "N/m",
          "kg m/s²",
          "kg m²/s",
          "kg m/s"
        ],
        "answer": 3,
        "explain": "Momentum p=mv, so SI unit is kg m/s (equivalent to N s)."
      },
      {
        "q": "If A = i + 2j and B = 2i − j, then A × B is:",
        "topic": "Scalars and Vectors",
        "options": [
          "−5k",
          "5k",
          "4k",
          "−4k"
        ],
        "answer": 0,
        "explain": "For 2D vectors, k-component = AxBy−AyBx = 1(−1)−2(2)=−5."
      },
      {
        "q": "An object is dropped from rest from a height of 80 m. Taking g = 10 m/s², the time required to reach the ground is:",
        "topic": "Motion",
        "options": [
          "2 seconds",
          "3 seconds",
          "4 seconds",
          "8 seconds"
        ],
        "answer": 2,
        "explain": "h=½gt²; 80=5t², so t²=16 and t=4 s."
      },
      {
        "q": "An observer standing inside a rotating merry-go-round is using a reference frame that is:",
        "topic": "Time and Space",
        "options": [
          "Necessarily inertial",
          "Non-inertial",
          "Stationary relative to the universe",
          "Inertial because the observer is at rest relative to the platform"
        ],
        "answer": 1,
        "explain": "A rotating reference frame is non-inertial because it has angular acceleration/centripetal acceleration relative to an inertial frame."
      },
      {
        "q": "For two unequal point masses, the point between them where their gravitational fields cancel is:",
        "topic": "Gravitation",
        "options": [
          "Always at the midpoint",
          "Closer to the heavier mass",
          "Outside the line joining the masses",
          "Closer to the lighter mass"
        ],
        "answer": 3,
        "explain": "Between unequal masses, the null point lies closer to the weaker (lighter) mass so their field magnitudes can balance."
      },
      {
        "q": "Two masses of 7 kg and 3 kg are connected by a light string over a smooth pulley. Taking g = 10 m/s², the acceleration and tension are:",
        "topic": "Forces",
        "options": [
          "4 m/s², 42 N",
          "3 m/s², 35 N",
          "5 m/s², 30 N",
          "2 m/s², 50 N"
        ],
        "answer": 0,
        "explain": "a=(7−3)10/(7+3)=4 m/s². T=7(10−4)=42 N."
      },
      {
        "q": "Two projectiles launched with the same speed at complementary angles have equal ranges because:",
        "topic": "Motion",
        "options": [
          "Their vertical components are equal",
          "Their horizontal components are equal",
          "The values of sin 2θ are equal",
          "Their maximum heights are equal"
        ],
        "answer": 2,
        "explain": "Range R=u²sin2θ/g. Complementary angles have equal sin2θ, hence equal ranges."
      },
      {
        "q": "A 4 kg block is stationary on a smooth incline of 30°. Its normal reaction is: (Take g = 10 m/s².)",
        "topic": "Forces",
        "options": [
          "40 N",
          "20√3 N",
          "20 N",
          "40√3 N"
        ],
        "answer": 1,
        "explain": "N=mgcos30°=4×10×(√3/2)=20√3 N."
      },
      {
        "q": "A man standing on a frictionless frozen lake throws a ball horizontally. If the man-ball system was initially at rest and external horizontal forces are negligible, the centre of mass of the system:",
        "topic": "Centre of Mass",
        "options": [
          "Moves in the direction of the ball",
          "Moves opposite to the ball",
          "Accelerates continuously",
          "Remains stationary"
        ],
        "answer": 3,
        "explain": "No external horizontal force means total horizontal momentum and the centre-of-mass velocity remain unchanged; initially both are zero."
      },
      {
        "q": "A satellite is transferred from a lower circular orbit to a higher circular orbit around the same planet. The total orbital mechanical energy:",
        "topic": "Gravitation",
        "options": [
          "Increases, becoming less negative",
          "Decreases, becoming more negative",
          "Remains unchanged",
          "Becomes zero immediately"
        ],
        "answer": 0,
        "explain": "E=−GMm/(2r). A higher orbit has larger r, so E becomes less negative (increases)."
      },
      {
        "q": "Two vectors of magnitudes 3 and 4 have a dot product of 6. The angle between them is:",
        "topic": "Scalars and Vectors",
        "options": [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        "answer": 2,
        "explain": "A·B=|A||B|cosθ; 6=3×4 cosθ, so cosθ=1/2 and θ=60°."
      },
      {
        "q": "The period of a simple pendulum is measured using its length and gravitational acceleration. If the percentage errors in length and gravity are 4% and 2%, respectively, the maximum percentage error in the period is:",
        "topic": "Measurements and Errors",
        "options": [
          "6%",
          "3%",
          "2%",
          "1%"
        ],
        "answer": 1,
        "explain": "For T∝l¹ᐟ²g⁻¹ᐟ², error = ½(4%)+½(2%)=3%."
      },
      {
        "q": "The dimensional formula of power is:",
        "topic": "Measurements and Errors",
        "options": [
          "ML²T⁻²",
          "MLT⁻³",
          "ML⁻¹T⁻²",
          "ML²T⁻³"
        ],
        "answer": 3,
        "explain": "Power = energy/time; dimensions ML²T⁻³."
      },
      {
        "q": "A body is at an altitude of R/2 above the surface of a planet of radius R. The gravitational acceleration there is:",
        "topic": "Gravitation",
        "options": [
          "4g/9",
          "g/2",
          "2g/3",
          "g/4"
        ],
        "answer": 0,
        "explain": "At h=R/2, centre distance=3R/2. g'/g=(R/(3R/2))²=4/9."
      },
      {
        "q": "Two particles of masses 2 kg and 3 kg have velocities 4 m/s and −2 m/s, respectively, along the same line. The centre-of-mass velocity is:",
        "topic": "Centre of Mass",
        "options": [
          "2 m/s",
          "−2 m/s",
          "0.4 m/s",
          "1 m/s"
        ],
        "answer": 2,
        "explain": "vCM=(2×4+3×(−2))/(2+3)=(8−6)/5=0.4 m/s."
      },
      {
        "q": "For a satellite in a circular orbit at altitude h above a planet of radius R, the orbital radius used in Kepler's law is:",
        "topic": "Gravitation",
        "options": [
          "h",
          "R + h",
          "R − h",
          "2R + h"
        ],
        "answer": 1,
        "explain": "For orbital motion, radius is measured from the planet's centre: r=R+h."
      },
      {
        "q": "In ideal projectile motion, neglecting air resistance, the acceleration components are:",
        "topic": "Motion",
        "options": [
          "ax = g, ay = 0",
          "ax = g, ay = g",
          "ax = 0, ay = g upward",
          "ax = 0, ay = −g when upward is positive"
        ],
        "answer": 3,
        "explain": "Taking upward as positive, the projectile has ax=0 and ay=−g."
      },
      {
        "q": "A ball of mass 0.5 kg strikes a wall at 8 m/s and rebounds at 8 m/s in the opposite direction. The magnitude of the impulse is:",
        "topic": "Momentum",
        "options": [
          "8 Ns",
          "4 Ns",
          "2 Ns",
          "Zero"
        ],
        "answer": 0,
        "explain": "Take toward wall as positive: Δp=0.5(−8−8)=−8 Ns; magnitude=8 Ns."
      },
      {
        "q": "A force is related to displacement and velocity by F = kx²v. The dimensional formula of k is:",
        "topic": "Measurements and Errors",
        "options": [
          "MLT⁻³",
          "ML⁻¹T⁻¹",
          "ML⁻²T⁻¹",
          "MT⁻²"
        ],
        "answer": 2,
        "explain": "[k]=[F]/([x]²[v])=(MLT⁻²)/(L²×LT⁻¹)=ML⁻²T⁻¹."
      },
      {
        "q": "A force acts in exactly the opposite direction to the displacement of a body. The work done by the force is:",
        "topic": "Forces",
        "options": [
          "Positive",
          "Negative",
          "Zero",
          "Always infinite"
        ],
        "answer": 1,
        "explain": "W=Fs cos180°=−Fs, so work is negative."
      },
      {
        "q": "The trajectory equation of a projectile launched from the origin with speed u at an angle θ is:",
        "topic": "Motion",
        "options": [
          "y = x tan θ + gx²/(2u²cos²θ)",
          "y = x sin θ",
          "y = x cos θ",
          "y = x tan θ − gx²/(2u²cos²θ)"
        ],
        "answer": 3,
        "explain": "Eliminating time from x=u cosθ t and y=u sinθ t−½gt² gives y=x tanθ−gx²/(2u²cos²θ)."
      },
      {
        "q": "The SI unit of gravitational potential is:",
        "topic": "Gravitation",
        "options": [
          "J/kg",
          "J",
          "N/kg",
          "N m²/kg"
        ],
        "answer": 0,
        "explain": "Gravitational potential is potential energy per unit mass, measured in J/kg."
      },
      {
        "q": "The kinetic frictional force acting on a sliding body is given by:",
        "topic": "Forces",
        "options": [
          "fk = μsN",
          "fk = μkmg in every situation",
          "fk = μkN",
          "fk = N/μk"
        ],
        "answer": 2,
        "explain": "Kinetic friction magnitude is fk=μkN."
      },
      {
        "q": "Which of the following is a valid Newton's third-law pair?",
        "topic": "Forces",
        "options": [
          "The weight of a book and the normal force on the book",
          "The Earth pulling a book downward and the book pulling the Earth upward",
          "The weight of a book and its acceleration",
          "The frictional force and normal force acting on the same book"
        ],
        "answer": 1,
        "explain": "The Earth-on-book and book-on-Earth gravitational forces are equal and opposite and act on different bodies."
      },
      {
        "q": "If two vectors lie entirely in the xy-plane, their cross product must be:",
        "topic": "Scalars and Vectors",
        "options": [
          "Within the xy-plane in every case",
          "Along the x-axis only",
          "Along the y-axis only",
          "Along the z-axis or zero if the vectors are parallel"
        ],
        "answer": 3,
        "explain": "The cross product of two vectors in the xy-plane is perpendicular to that plane, along ±z; if the vectors are parallel, the cross product is zero."
      },
      {
        "q": "For a system of total mass M, the acceleration of its centre of mass is determined by:",
        "topic": "Centre of Mass",
        "options": [
          "The net external force divided by total mass",
          "The sum of all internal forces divided by total mass",
          "The total kinetic energy divided by mass",
          "The momentum divided by time, without regard to total mass"
        ],
        "answer": 0,
        "explain": "For the whole system, internal forces cancel; aCM=Fext,net/M."
      },
      {
        "q": "In which type of collision is total kinetic energy conserved, provided the system is isolated?",
        "topic": "Momentum",
        "options": [
          "Every inelastic collision",
          "Every explosion",
          "Perfectly elastic collision",
          "Perfectly inelastic collision"
        ],
        "answer": 2,
        "explain": "Kinetic energy is conserved in an isolated perfectly elastic collision."
      },
      {
        "q": "Two vectors are A = 3i + 4j and B = −i + 2j. The magnitude of their resultant is:",
        "topic": "Scalars and Vectors",
        "options": [
          "2√2",
          "2√10",
          "6√2",
          "10"
        ],
        "answer": 1,
        "explain": "A+B=(3−1)i+(4+2)j=2i+6j; magnitude=√(4+36)=2√10."
      },
      {
        "q": "If the circular orbital speed at a planet's surface is vo, its escape speed from the same surface is:",
        "topic": "Gravitation",
        "options": [
          "vo/2",
          "2vo",
          "vo",
          "√2vo"
        ],
        "answer": 3,
        "explain": "At the same radius, ve=√(2GM/r)=√2√(GM/r)=√2 vo."
      },
      {
        "q": "The dimensions of torque are:",
        "topic": "Measurements and Errors",
        "options": [
          "ML²T⁻²",
          "MLT⁻²",
          "ML²T⁻³",
          "ML⁻¹T⁻²"
        ],
        "answer": 0,
        "explain": "Torque=force×perpendicular distance; dimensions = MLT⁻²×L=ML²T⁻²."
      },
      {
        "q": "According to Kepler's second law, the line joining a planet to the Sun sweeps out equal areas in equal time intervals. Which conclusion follows for an elliptical orbit?",
        "topic": "Gravitation",
        "options": [
          "The planet moves faster when nearer the Sun and slower when farther away",
          "The planet moves at constant speed throughout its orbit",
          "The planet's acceleration is zero at aphelion",
          "The orbital period is independent of the orbit size"
        ],
        "answer": 0,
        "explain": "Kepler's second law expresses conservation of areal velocity (angular momentum): the planet moves faster when closer to the Sun and slower when farther away."
      },
      {
        "q": "A boat moves at 5 m/s relative to still water across a river flowing at 3 m/s. To land directly opposite its starting point, at what angle should it be aimed upstream from the direction perpendicular to the bank?",
        "topic": "Motion",
        "options": [
          "30°",
          "36.9°",
          "45°",
          "53.1°"
        ],
        "answer": 1,
        "explain": "To cancel the 3 m/s river current, the upstream component of the boat's 5 m/s velocity must be 3 m/s. sinθ=3/5, so θ=sin⁻¹(0.6)=36.9° upstream from straight across."
      }
    ]
  },
  {
    "code": "BIO 101",
    "title": "Biology",
    "questions": [
      {
        "q": "Which of the following best distinguishes living organisms from non-living objects when considered at the cellular level?",
        "topic": "The Living World and Classification",
        "options": [
          "Ability to increase in size",
          "Ability to undergo metabolism",
          "Ability to respond to external stimuli",
          "Possession of a definite shape"
        ],
        "answer": 1,
        "explain": "The correct answer is: Ability to undergo metabolism."
      },
      {
        "q": "The taxonomic hierarchy arranged from the highest to the lowest category is:",
        "topic": "The Living World and Classification",
        "options": [
          "Kingdom → Class → Phylum → Order → Genus → Family → Species",
          "Kingdom → Phylum → Class → Order → Family → Genus → Species",
          "Species → Genus → Family → Order → Class → Phylum → Kingdom",
          "Kingdom → Division → Family → Class → Order → Species → Genus"
        ],
        "answer": 1,
        "explain": "The correct answer is: Kingdom → Phylum → Class → Order → Family → Genus → Species."
      },
      {
        "q": "In the scientific name Mangifera indica, the word indica represents the:",
        "topic": "The Living World and Classification",
        "options": [
          "Generic name",
          "Family name",
          "Specific epithet",
          "Taxonomic order"
        ],
        "answer": 2,
        "explain": "The correct answer is: Specific epithet."
      },
      {
        "q": "Which branch of taxonomy uses chromosome number and structure as its principal basis for classification?",
        "topic": "The Living World and Classification",
        "options": [
          "Chemotaxonomy",
          "Cytotaxonomy",
          "Numerical taxonomy",
          "Alpha taxonomy"
        ],
        "answer": 1,
        "explain": "The correct answer is: Cytotaxonomy."
      },
      {
        "q": "A taxonomist selects a specimen from the original material because the original holotype is unavailable. This specimen is called:",
        "topic": "The Living World and Classification",
        "options": [
          "Isotype",
          "Neotype",
          "Lectotype",
          "Paratype"
        ],
        "answer": 2,
        "explain": "A lectotype is chosen from the original material when there is no holotype; a neotype is used when no original material exists."
      },
      {
        "q": "Which of the following correctly describes a herbarium?",
        "topic": "The Living World and Classification",
        "options": [
          "A collection of living plants maintained in natural conditions",
          "A storehouse of dried, pressed and preserved plant specimens",
          "A collection of preserved animal skeletons",
          "A publication containing information about one taxon"
        ],
        "answer": 1,
        "explain": "The correct answer is: A storehouse of dried, pressed and preserved plant specimens."
      },
      {
        "q": "The five-kingdom classification system was proposed by:",
        "topic": "The Living World and Classification",
        "options": [
          "Carolus Linnaeus",
          "Ernst Haeckel",
          "R.H. Whittaker",
          "Carl Woese"
        ],
        "answer": 2,
        "explain": "The correct answer is: R.H. Whittaker."
      },
      {
        "q": "Which kingdom contains organisms that lack a membrane-bound nucleus?",
        "topic": "The Living World and Classification",
        "options": [
          "Protista",
          "Fungi",
          "Monera",
          "Plantae"
        ],
        "answer": 2,
        "explain": "The correct answer is: Monera."
      },
      {
        "q": "An organism possesses 70S ribosomes, naked DNA and no membrane-bound organelles. It is most likely:",
        "topic": "The Living World and Classification",
        "options": [
          "A protozoan",
          "A bacterium",
          "A fungus",
          "A green alga"
        ],
        "answer": 1,
        "explain": "The correct answer is: A bacterium."
      },
      {
        "q": "Which of the following is correctly associated with archaebacteria?",
        "topic": "The Living World and Classification",
        "options": [
          "Cellulose cell wall",
          "Peptidoglycan cell wall",
          "Cell wall containing protein and non-cellulosic polysaccharides",
          "Complete absence of a cell wall in all members"
        ],
        "answer": 2,
        "explain": "The correct answer is: Cell wall containing protein and non-cellulosic polysaccharides."
      },
      {
        "q": "The ability of cyanobacteria to fix atmospheric nitrogen is associated with:",
        "topic": "The Living World and Classification",
        "options": [
          "Mesosomes",
          "Heterocysts",
          "Ribosomes",
          "Plasmids"
        ],
        "answer": 1,
        "explain": "The correct answer is: Heterocysts."
      },
      {
        "q": "Which bacterial structure primarily facilitates attachment rather than locomotion?",
        "topic": "The Living World and Classification",
        "options": [
          "Flagellum",
          "Fimbriae",
          "Capsule",
          "Nucleoid"
        ],
        "answer": 1,
        "explain": "The correct answer is: Fimbriae."
      },
      {
        "q": "A bacterium transfers genetic material to another bacterium through a bacteriophage. The process is:",
        "topic": "The Living World and Classification",
        "options": [
          "Transformation",
          "Conjugation",
          "Transduction",
          "Binary fission"
        ],
        "answer": 2,
        "explain": "The correct answer is: Transduction."
      },
      {
        "q": "The transfer of genetic material through sex pili is known as:",
        "topic": "The Living World and Classification",
        "options": [
          "Transduction",
          "Conjugation",
          "Transformation",
          "Budding"
        ],
        "answer": 1,
        "explain": "The correct answer is: Conjugation."
      },
      {
        "q": "Which organism is commonly called the joker of the living world because of its pleomorphic nature and absence of a cell wall?",
        "topic": "The Living World and Classification",
        "options": [
          "Nostoc",
          "Mycoplasma",
          "Rhizobium",
          "Spirogyra"
        ],
        "answer": 1,
        "explain": "The correct answer is: Mycoplasma."
      },
      {
        "q": "Which of the following organisms is correctly classified as a eukaryotic unicellular organism?",
        "topic": "The Living World and Classification",
        "options": [
          "Mycoplasma",
          "Nostoc",
          "Amoeba",
          "Anabaena"
        ],
        "answer": 2,
        "explain": "The correct answer is: Amoeba."
      },
      {
        "q": "The phenomenon of bioluminescence is commonly associated with:",
        "topic": "The Living World and Classification",
        "options": [
          "Dinoflagellates",
          "Cyanobacteria",
          "Mycoplasma",
          "Methanogens"
        ],
        "answer": 0,
        "explain": "The correct answer is: Dinoflagellates."
      },
      {
        "q": "Diatomaceous earth is formed primarily from the accumulated remains of:",
        "topic": "The Living World and Classification",
        "options": [
          "Dinoflagellates",
          "Diatoms",
          "Euglenoids",
          "Slime moulds"
        ],
        "answer": 1,
        "explain": "The correct answer is: Diatoms."
      },
      {
        "q": "Which of the following is NOT a characteristic shared by most members of Protista?",
        "topic": "The Living World and Classification",
        "options": [
          "Presence of a well-defined nucleus",
          "Presence of membrane-bound organelles",
          "Prokaryotic cellular organisation",
          "Predominantly aquatic habitat"
        ],
        "answer": 2,
        "explain": "The correct answer is: Prokaryotic cellular organisation."
      },
      {
        "q": "Which classification system first separated archaebacteria from eubacteria?",
        "topic": "The Living World and Classification",
        "options": [
          "Two-kingdom system",
          "Three-kingdom system",
          "Five-kingdom system",
          "Six-kingdom system"
        ],
        "answer": 3,
        "explain": "The correct answer is: Six-kingdom system."
      },
      {
        "q": "Which of the following plant groups is characterised by a dominant gametophyte generation?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Gymnosperms",
          "Angiosperms",
          "Bryophytes",
          "Pteridophytes"
        ],
        "answer": 2,
        "explain": "The correct answer is: Bryophytes."
      },
      {
        "q": "The term amphibians of the plant kingdom is used for bryophytes because:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "They possess both roots and shoots",
          "They require water for sexual reproduction",
          "They live exclusively in water",
          "They produce seeds without fertilisation"
        ],
        "answer": 1,
        "explain": "The correct answer is: They require water for sexual reproduction."
      },
      {
        "q": "Which of the following possesses vascular tissues but does not produce seeds?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Marchantia",
          "Funaria",
          "Selaginella",
          "Pinus"
        ],
        "answer": 2,
        "explain": "The correct answer is: Selaginella."
      },
      {
        "q": "In pteridophytes, the dominant plant body is:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Haploid gametophyte",
          "Diploid sporophyte",
          "Haploid sporophyte",
          "Diploid gametophyte"
        ],
        "answer": 1,
        "explain": "The correct answer is: Diploid sporophyte."
      },
      {
        "q": "Heterospory is significant in the evolution of land plants because it:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Eliminates the need for fertilisation",
          "Encourages the development of separate male and female gametophytes",
          "Prevents spore formation",
          "Converts gametophytes into sporophytes directly"
        ],
        "answer": 1,
        "explain": "The correct answer is: Encourages the development of separate male and female gametophytes."
      },
      {
        "q": "Which of the following is a characteristic feature of gymnosperms?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Seeds enclosed within fruits",
          "Naked seeds",
          "Absence of vascular tissues",
          "Dominant gametophyte generation"
        ],
        "answer": 1,
        "explain": "The correct answer is: Naked seeds."
      },
      {
        "q": "Double fertilisation in angiosperms involves:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Two sperm cells fusing with two egg cells",
          "Syngamy and triple fusion",
          "Two pollen grains entering one ovule",
          "Fusion of two polar nuclei only"
        ],
        "answer": 1,
        "explain": "The correct answer is: Syngamy and triple fusion."
      },
      {
        "q": "The endosperm of most angiosperms is:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Haploid",
          "Diploid",
          "Triploid",
          "Tetraploid"
        ],
        "answer": 2,
        "explain": "The correct answer is: Triploid."
      },
      {
        "q": "Which of the following correctly represents the sequence of plant life-cycle events?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Fertilisation → Meiosis → Gamete formation → Zygote",
          "Meiosis → Spore formation → Gametophyte development → Gamete formation",
          "Gamete formation → Spore formation → Meiosis → Fertilisation",
          "Spore formation → Fertilisation → Meiosis → Gamete formation"
        ],
        "answer": 1,
        "explain": "The correct answer is: Meiosis → Spore formation → Gametophyte development → Gamete formation."
      },
      {
        "q": "Which animal phylum possesses a water vascular system?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Mollusca",
          "Arthropoda",
          "Echinodermata",
          "Annelida"
        ],
        "answer": 2,
        "explain": "The correct answer is: Echinodermata."
      },
      {
        "q": "The presence of a notochord at some stage of development is the defining feature of:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Arthropoda",
          "Chordata",
          "Mollusca",
          "Echinodermata"
        ],
        "answer": 1,
        "explain": "The correct answer is: Chordata."
      },
      {
        "q": "Which of the following is correctly associated with Porifera?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Jointed appendages",
          "Canal system",
          "Closed circulatory system",
          "Segmented body"
        ],
        "answer": 1,
        "explain": "The correct answer is: Canal system."
      },
      {
        "q": "The presence of cnidoblasts is characteristic of:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Platyhelminthes",
          "Cnidaria",
          "Annelida",
          "Aschelminthes"
        ],
        "answer": 1,
        "explain": "The correct answer is: Cnidaria."
      },
      {
        "q": "Which of the following animals possesses a pseudocoelom?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Planaria",
          "Ascaris",
          "Earthworm",
          "Starfish"
        ],
        "answer": 1,
        "explain": "The correct answer is: Ascaris."
      },
      {
        "q": "Metameric segmentation is most clearly represented in:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Hydra",
          "Taenia",
          "Earthworm",
          "Ascaris"
        ],
        "answer": 2,
        "explain": "The correct answer is: Earthworm."
      },
      {
        "q": "Which animal group is characterised by jointed appendages and a chitinous exoskeleton?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Mollusca",
          "Arthropoda",
          "Annelida",
          "Echinodermata"
        ],
        "answer": 1,
        "explain": "The correct answer is: Arthropoda."
      },
      {
        "q": "The body of a typical mollusc is divided into:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Head, thorax and abdomen",
          "Head, muscular foot and visceral mass",
          "Cephalothorax and abdomen",
          "Proboscis, collar and trunk"
        ],
        "answer": 1,
        "explain": "The correct answer is: Head, muscular foot and visceral mass."
      },
      {
        "q": "Which of the following is a deuterostome?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Earthworm",
          "Cockroach",
          "Starfish",
          "Snail"
        ],
        "answer": 2,
        "explain": "The correct answer is: Starfish."
      },
      {
        "q": "In an open circulatory system, blood:",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Always remains inside blood vessels",
          "Directly bathes tissues in body spaces",
          "Flows only through arteries and veins",
          "Never comes into contact with organs"
        ],
        "answer": 1,
        "explain": "The correct answer is: Directly bathes tissues in body spaces."
      },
      {
        "q": "Which of the following combinations is correct?",
        "topic": "Plant and Animal Kingdoms",
        "options": [
          "Earthworm – Open circulation",
          "Cockroach – Closed circulation",
          "Frog – Closed circulation",
          "Starfish – Closed circulation"
        ],
        "answer": 2,
        "explain": "The correct answer is: Frog – Closed circulation."
      },
      {
        "q": "Which cell organelle is primarily responsible for modifying, packaging and distributing proteins?",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Lysosome",
          "Golgi apparatus",
          "Ribosome",
          "Nucleolus"
        ],
        "answer": 1,
        "explain": "The correct answer is: Golgi apparatus."
      },
      {
        "q": "A cell actively synthesising proteins for export would be expected to possess abundant:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Smooth endoplasmic reticulum",
          "Rough endoplasmic reticulum",
          "Lysosomes",
          "Peroxisomes"
        ],
        "answer": 1,
        "explain": "The correct answer is: Rough endoplasmic reticulum."
      },
      {
        "q": "Which organelle contains hydrolytic enzymes responsible for intracellular digestion?",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Ribosome",
          "Lysosome",
          "Centrosome",
          "Chloroplast"
        ],
        "answer": 1,
        "explain": "The correct answer is: Lysosome."
      },
      {
        "q": "The fluid mosaic model of plasma membrane structure was proposed by:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Watson and Crick",
          "Singer and Nicolson",
          "Schleiden and Schwann",
          "Robert Hooke and Leeuwenhoek"
        ],
        "answer": 1,
        "explain": "The correct answer is: Singer and Nicolson."
      },
      {
        "q": "The major structural component of the plasma membrane is:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Cellulose and starch",
          "Phospholipid bilayer and proteins",
          "DNA and RNA",
          "Glycogen and chitin"
        ],
        "answer": 1,
        "explain": "The correct answer is: Phospholipid bilayer and proteins."
      },
      {
        "q": "Which organelle is semi-autonomous because it possesses its own DNA and ribosomes?",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Golgi apparatus",
          "Mitochondrion",
          "Lysosome",
          "Vacuole"
        ],
        "answer": 1,
        "explain": "The correct answer is: Mitochondrion."
      },
      {
        "q": "The 9+2 arrangement of microtubules is typically associated with:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Centrioles",
          "Cilia and flagella",
          "Ribosomes",
          "Nuclear pores"
        ],
        "answer": 1,
        "explain": "The correct answer is: Cilia and flagella."
      },
      {
        "q": "Which of the following is absent in a typical prokaryotic cell?",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Ribosome",
          "Plasma membrane",
          "Membrane-bound nucleus",
          "Cytoplasm"
        ],
        "answer": 2,
        "explain": "The correct answer is: Membrane-bound nucleus."
      },
      {
        "q": "A cell placed in a hypertonic solution will most likely:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Gain water and swell",
          "Lose water and shrink",
          "Remain unchanged in all circumstances",
          "Burst immediately"
        ],
        "answer": 1,
        "explain": "The correct answer is: Lose water and shrink."
      },
      {
        "q": "The movement of water across a selectively permeable membrane from a region of higher water potential to lower water potential is:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Diffusion",
          "Active transport",
          "Osmosis",
          "Facilitated diffusion"
        ],
        "answer": 2,
        "explain": "The correct answer is: Osmosis."
      },
      {
        "q": "Which of the following substances is a reducing sugar?",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Sucrose",
          "Maltose",
          "Cellulose",
          "Starch"
        ],
        "answer": 1,
        "explain": "The correct answer is: Maltose."
      },
      {
        "q": "The primary linkage joining amino acids in proteins is:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Glycosidic bond",
          "Peptide bond",
          "Hydrogen bond",
          "Phosphodiester bond"
        ],
        "answer": 1,
        "explain": "The correct answer is: Peptide bond."
      },
      {
        "q": "The secondary structure of proteins is primarily stabilised by:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Ionic bonds alone",
          "Hydrogen bonds",
          "Phosphodiester bonds",
          "Glycosidic bonds"
        ],
        "answer": 1,
        "explain": "The correct answer is: Hydrogen bonds."
      },
      {
        "q": "Which biomolecule contains the greatest amount of stored energy per unit mass?",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Carbohydrates",
          "Proteins",
          "Lipids",
          "Nucleic acids"
        ],
        "answer": 2,
        "explain": "The correct answer is: Lipids."
      },
      {
        "q": "The bond joining adjacent nucleotides in a nucleic acid strand is:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Peptide bond",
          "Phosphodiester bond",
          "Glycosidic bond",
          "Disulphide bond"
        ],
        "answer": 1,
        "explain": "The correct answer is: Phosphodiester bond."
      },
      {
        "q": "An enzyme increases the rate of a biochemical reaction by:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Increasing the activation energy",
          "Decreasing the activation energy",
          "Changing the equilibrium constant",
          "Increasing the temperature permanently"
        ],
        "answer": 1,
        "explain": "The correct answer is: Decreasing the activation energy."
      },
      {
        "q": "A competitive inhibitor reduces enzyme activity by:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Destroying the enzyme permanently",
          "Binding to the active site and competing with the substrate",
          "Increasing substrate concentration",
          "Removing the enzyme's cofactor"
        ],
        "answer": 1,
        "explain": "The correct answer is: Binding to the active site and competing with the substrate."
      },
      {
        "q": "The optimum temperature of an enzyme is the temperature at which:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "The enzyme is completely denatured",
          "The enzyme shows maximum catalytic activity",
          "Substrate concentration becomes zero",
          "The reaction becomes irreversible"
        ],
        "answer": 1,
        "explain": "The correct answer is: The enzyme shows maximum catalytic activity."
      },
      {
        "q": "Which of the following is an example of a nucleotide?",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Glucose",
          "Adenosine triphosphate",
          "Glycine",
          "Palmitic acid"
        ],
        "answer": 1,
        "explain": "The correct answer is: Adenosine triphosphate."
      },
      {
        "q": "When a protein loses its normal three-dimensional structure due to extreme pH, the process is called:",
        "topic": "Cell Biology and Biomolecules",
        "options": [
          "Hydrolysis",
          "Denaturation",
          "Polymerisation",
          "Dehydration synthesis"
        ],
        "answer": 1,
        "explain": "The correct answer is: Denaturation."
      },
      {
        "q": "DNA replication occurs during which stage of the cell cycle?",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "G1 phase",
          "S phase",
          "G2 phase",
          "M phase"
        ],
        "answer": 1,
        "explain": "The correct answer is: S phase."
      },
      {
        "q": "A diploid cell with 2n = 24 undergoes meiosis. The chromosome number in each normal gamete will be:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "24",
          "48",
          "12",
          "6"
        ],
        "answer": 2,
        "explain": "The correct answer is: 12."
      },
      {
        "q": "Crossing over normally occurs during which stage of meiosis?",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Leptotene",
          "Zygotene",
          "Pachytene",
          "Diakinesis"
        ],
        "answer": 2,
        "explain": "The correct answer is: Pachytene."
      },
      {
        "q": "The major biological significance of meiosis is that it:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Produces genetically identical daughter cells",
          "Maintains chromosome number across generations after fertilisation",
          "Doubles chromosome number in gametes",
          "Prevents genetic variation"
        ],
        "answer": 1,
        "explain": "The correct answer is: Maintains chromosome number across generations after fertilisation."
      },
      {
        "q": "During mitotic anaphase, the centromeres divide and:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Homologous chromosomes pair",
          "Sister chromatids move to opposite poles",
          "Nuclear membranes disappear",
          "Chromosomes replicate"
        ],
        "answer": 1,
        "explain": "The correct answer is: Sister chromatids move to opposite poles."
      },
      {
        "q": "A cell has 16 chromosomes at the beginning of mitosis. Each daughter cell will normally contain:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "8 chromosomes",
          "16 chromosomes",
          "32 chromosomes",
          "64 chromosomes"
        ],
        "answer": 1,
        "explain": "The correct answer is: 16 chromosomes."
      },
      {
        "q": "Mendel's law of segregation states that:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Dominant alleles always eliminate recessive alleles",
          "Alleles of a gene separate during gamete formation",
          "All genes are inherited together",
          "Genes cannot undergo independent assortment"
        ],
        "answer": 1,
        "explain": "The correct answer is: Alleles of a gene separate during gamete formation."
      },
      {
        "q": "In a monohybrid cross between two heterozygous individuals, the expected phenotypic ratio under complete dominance is:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "1:1",
          "1:2:1",
          "3:1",
          "9:3:3:1"
        ],
        "answer": 2,
        "explain": "The correct answer is: 3:1."
      },
      {
        "q": "In the cross Aa × Aa, what is the probability of obtaining aa offspring?",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "0.75",
          "0.50",
          "0.25",
          "1.00"
        ],
        "answer": 2,
        "explain": "The correct answer is: 0.25."
      },
      {
        "q": "A cross between an individual with a dominant phenotype and a homozygous recessive individual is called:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Dihybrid cross",
          "Test cross",
          "Reciprocal cross",
          "Back mutation"
        ],
        "answer": 1,
        "explain": "The correct answer is: Test cross."
      },
      {
        "q": "In incomplete dominance, crossing two heterozygotes usually produces which phenotypic ratio?",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "3:1",
          "1:2:1",
          "9:3:3:1",
          "1:1"
        ],
        "answer": 1,
        "explain": "The correct answer is: 1:2:1."
      },
      {
        "q": "The physical location of a gene on a chromosome is called its:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Allele",
          "Locus",
          "Phenotype",
          "Genotype"
        ],
        "answer": 1,
        "explain": "A locus is the position of a gene on a chromosome."
      },
      {
        "q": "Which of the following is a purine base?",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Cytosine",
          "Thymine",
          "Adenine",
          "Uracil"
        ],
        "answer": 2,
        "explain": "The correct answer is: Adenine."
      },
      {
        "q": "Which enzyme is responsible for joining Okazaki fragments during DNA replication?",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "DNA helicase",
          "DNA ligase",
          "RNA polymerase",
          "Primase"
        ],
        "answer": 1,
        "explain": "The correct answer is: DNA ligase."
      },
      {
        "q": "The enzyme that unwinds the DNA double helix during replication is:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Ligase",
          "Helicase",
          "Amylase",
          "Peptidase"
        ],
        "answer": 1,
        "explain": "The correct answer is: Helicase."
      },
      {
        "q": "The process by which information encoded in DNA is copied into RNA is called:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Translation",
          "Transcription",
          "Replication",
          "Transduction"
        ],
        "answer": 1,
        "explain": "The correct answer is: Transcription."
      },
      {
        "q": "The codon AUG generally serves as:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "A stop codon",
          "A start codon",
          "A mutation codon",
          "A termination signal only"
        ],
        "answer": 1,
        "explain": "The correct answer is: A start codon."
      },
      {
        "q": "Which RNA molecule carries amino acids to the ribosome during protein synthesis?",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "mRNA",
          "rRNA",
          "tRNA",
          "snRNA"
        ],
        "answer": 2,
        "explain": "The correct answer is: tRNA."
      },
      {
        "q": "A mutation involving the substitution of one nucleotide for another is called:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Deletion",
          "Inversion",
          "Point mutation",
          "Translocation"
        ],
        "answer": 2,
        "explain": "Swapping one nucleotide for another is a point mutation."
      },
      {
        "q": "The major purpose of DNA fingerprinting is to:",
        "topic": "Cell Cycle, Genetics and Molecular Biology",
        "options": [
          "Increase chromosome number",
          "Identify individuals through characteristic DNA patterns",
          "Produce proteins directly",
          "Prevent mutations"
        ],
        "answer": 1,
        "explain": "The correct answer is: Identify individuals through characteristic DNA patterns."
      },
      {
        "q": "The upward movement of water through xylem vessels is primarily explained by:",
        "topic": "Plant Physiology",
        "options": [
          "Root pressure alone",
          "Cohesion-tension mechanism",
          "Active transport of water molecules",
          "Diffusion through phloem"
        ],
        "answer": 1,
        "explain": "The correct answer is: Cohesion-tension mechanism."
      },
      {
        "q": "Which property of water allows it to form a continuous column within xylem vessels?",
        "topic": "Plant Physiology",
        "options": [
          "Adhesion only",
          "Cohesion",
          "Low surface tension",
          "High viscosity"
        ],
        "answer": 1,
        "explain": "The correct answer is: Cohesion."
      },
      {
        "q": "The loss of water vapour from aerial parts of plants, mainly through stomata, is called:",
        "topic": "Plant Physiology",
        "options": [
          "Guttation",
          "Translocation",
          "Transpiration",
          "Respiration"
        ],
        "answer": 2,
        "explain": "Loss of water vapour from aerial parts is transpiration."
      },
      {
        "q": "The opening and closing of stomata are primarily controlled by changes in:",
        "topic": "Plant Physiology",
        "options": [
          "Epidermal cell division",
          "Guard cell turgidity",
          "Xylem pressure alone",
          "Root hair length"
        ],
        "answer": 1,
        "explain": "The correct answer is: Guard cell turgidity."
      },
      {
        "q": "Which of the following is responsible for transporting manufactured food from leaves to other plant organs?",
        "topic": "Plant Physiology",
        "options": [
          "Xylem",
          "Phloem",
          "Cambium",
          "Epidermis"
        ],
        "answer": 1,
        "explain": "Phloem carries manufactured food."
      },
      {
        "q": "According to the pressure-flow hypothesis, phloem translocation occurs due to:",
        "topic": "Plant Physiology",
        "options": [
          "A pressure gradient between source and sink",
          "Water movement against a concentration gradient without energy",
          "Root pressure alone",
          "Diffusion of starch molecules through xylem"
        ],
        "answer": 0,
        "explain": "Flow is driven by a pressure difference from source to sink."
      },
      {
        "q": "Which of the following is classified as a macronutrient required by plants?",
        "topic": "Plant Physiology",
        "options": [
          "Zinc",
          "Copper",
          "Nitrogen",
          "Molybdenum"
        ],
        "answer": 2,
        "explain": "The correct answer is: Nitrogen."
      },
      {
        "q": "The element that forms an essential part of chlorophyll is:",
        "topic": "Plant Physiology",
        "options": [
          "Calcium",
          "Magnesium",
          "Iron",
          "Sodium"
        ],
        "answer": 1,
        "explain": "The correct answer is: Magnesium."
      },
      {
        "q": "A plant exhibiting chlorosis in older leaves may be deficient in a mobile mineral nutrient such as:",
        "topic": "Plant Physiology",
        "options": [
          "Nitrogen",
          "Calcium",
          "Boron",
          "Iron"
        ],
        "answer": 0,
        "explain": "Nitrogen is mobile, so shortage shows first in older leaves."
      },
      {
        "q": "Hydroponics involves:",
        "topic": "Plant Physiology",
        "options": [
          "Growing plants exclusively in sandy soil",
          "Growing plants in nutrient solutions without soil",
          "Growing plants without mineral nutrients",
          "Growing plants using only organic manure"
        ],
        "answer": 1,
        "explain": "The correct answer is: Growing plants in nutrient solutions without soil."
      },
      {
        "q": "The light-dependent reactions of photosynthesis occur primarily in the:",
        "topic": "Plant Physiology",
        "options": [
          "Stroma",
          "Thylakoid membranes",
          "Cytoplasm",
          "Mitochondrial matrix"
        ],
        "answer": 1,
        "explain": "The correct answer is: Thylakoid membranes."
      },
      {
        "q": "The Calvin cycle takes place in the:",
        "topic": "Plant Physiology",
        "options": [
          "Thylakoid lumen",
          "Stroma",
          "Outer chloroplast membrane",
          "Cytoplasm"
        ],
        "answer": 1,
        "explain": "The correct answer is: Stroma."
      },
      {
        "q": "The primary carbon dioxide-fixing enzyme in the Calvin cycle is:",
        "topic": "Plant Physiology",
        "options": [
          "ATP synthase",
          "RuBisCO",
          "Catalase",
          "PEP carboxykinase"
        ],
        "answer": 1,
        "explain": "The correct answer is: RuBisCO."
      },
      {
        "q": "During non-cyclic photophosphorylation, the electrons originate from:",
        "topic": "Plant Physiology",
        "options": [
          "Carbon dioxide",
          "Water",
          "Glucose",
          "NADPH"
        ],
        "answer": 1,
        "explain": "The correct answer is: Water."
      },
      {
        "q": "The oxygen released during photosynthesis originates from:",
        "topic": "Plant Physiology",
        "options": [
          "Carbon dioxide",
          "Glucose",
          "Water",
          "Chlorophyll"
        ],
        "answer": 2,
        "explain": "Splitting of water releases the oxygen."
      },
      {
        "q": "Photorespiration is particularly associated with:",
        "topic": "Plant Physiology",
        "options": [
          "RuBisCO acting as an oxygenase",
          "Complete absence of oxygen",
          "Exclusive activity of PEP carboxylase",
          "Breakdown of starch in roots"
        ],
        "answer": 0,
        "explain": "The correct answer is: RuBisCO acting as an oxygenase."
      },
      {
        "q": "Which of the following plants is most likely to exhibit Kranz anatomy?",
        "topic": "Plant Physiology",
        "options": [
          "Wheat",
          "Maize",
          "Rice",
          "Potato"
        ],
        "answer": 1,
        "explain": "Maize is a C4 plant with Kranz anatomy."
      },
      {
        "q": "The first stable product of carbon fixation in C4 plants is:",
        "topic": "Plant Physiology",
        "options": [
          "3-phosphoglycerate",
          "Oxaloacetic acid",
          "Ribulose bisphosphate",
          "Glucose"
        ],
        "answer": 1,
        "explain": "The correct answer is: Oxaloacetic acid."
      },
      {
        "q": "Glycolysis occurs in the:",
        "topic": "Plant Physiology",
        "options": [
          "Mitochondrial matrix",
          "Cytoplasm",
          "Chloroplast stroma only",
          "Inner mitochondrial membrane"
        ],
        "answer": 1,
        "explain": "Glycolysis takes place in the cytoplasm."
      },
      {
        "q": "The final electron acceptor in aerobic respiration is:",
        "topic": "Plant Physiology",
        "options": [
          "Carbon dioxide",
          "Oxygen",
          "NADH",
          "Pyruvate"
        ],
        "answer": 1,
        "explain": "The correct answer is: Oxygen."
      },
      {
        "q": "The Krebs cycle occurs in the mitochondrial:",
        "topic": "Plant Physiology",
        "options": [
          "Outer membrane",
          "Intermembrane space",
          "Matrix",
          "Cytoplasm"
        ],
        "answer": 2,
        "explain": "The correct answer is: Matrix."
      },
      {
        "q": "The respiratory quotient of carbohydrates under complete aerobic oxidation is generally:",
        "topic": "Plant Physiology",
        "options": [
          "0.5",
          "0.7",
          "1.0",
          "1.5"
        ],
        "answer": 2,
        "explain": "The correct answer is: 1.0."
      },
      {
        "q": "Which plant hormone is primarily associated with cell elongation and apical dominance?",
        "topic": "Plant Physiology",
        "options": [
          "Ethylene",
          "Auxin",
          "Abscisic acid",
          "Cytokinin"
        ],
        "answer": 1,
        "explain": "The correct answer is: Auxin."
      },
      {
        "q": "Which hormone is commonly associated with fruit ripening?",
        "topic": "Plant Physiology",
        "options": [
          "Gibberellin",
          "Cytokinin",
          "Ethylene",
          "Auxin"
        ],
        "answer": 2,
        "explain": "Ethylene promotes ripening."
      },
      {
        "q": "A plant exposed to prolonged unfavourable environmental conditions may enter a state of reduced metabolic activity known as:",
        "topic": "Plant Physiology",
        "options": [
          "Phototropism",
          "Seed dormancy",
          "Transpiration",
          "Germination"
        ],
        "answer": 1,
        "explain": "The correct answer is: Seed dormancy."
      },
      {
        "q": "The enzyme responsible for initiating starch digestion in the human mouth is:",
        "topic": "Human Physiology",
        "options": [
          "Pepsin",
          "Salivary amylase",
          "Trypsin",
          "Lipase"
        ],
        "answer": 1,
        "explain": "The correct answer is: Salivary amylase."
      },
      {
        "q": "Pepsin functions most effectively in the:",
        "topic": "Human Physiology",
        "options": [
          "Alkaline environment of the small intestine",
          "Acidic environment of the stomach",
          "Neutral environment of the mouth",
          "Alkaline environment of the pancreas"
        ],
        "answer": 1,
        "explain": "The correct answer is: Acidic environment of the stomach."
      },
      {
        "q": "Bile assists digestion primarily by:",
        "topic": "Human Physiology",
        "options": [
          "Hydrolysing proteins",
          "Emulsifying fats",
          "Breaking down starch",
          "Converting amino acids into glucose"
        ],
        "answer": 1,
        "explain": "The correct answer is: Emulsifying fats."
      },
      {
        "q": "The main site of absorption of digested nutrients in humans is the:",
        "topic": "Human Physiology",
        "options": [
          "Stomach",
          "Large intestine",
          "Small intestine",
          "Oesophagus"
        ],
        "answer": 2,
        "explain": "Most absorption occurs in the small intestine."
      },
      {
        "q": "Which structure increases the absorptive surface area of the small intestine?",
        "topic": "Human Physiology",
        "options": [
          "Alveoli",
          "Villi and microvilli",
          "Nephrons",
          "Gastric pits"
        ],
        "answer": 1,
        "explain": "The correct answer is: Villi and microvilli."
      },
      {
        "q": "The functional unit of the human kidney is the:",
        "topic": "Human Physiology",
        "options": [
          "Alveolus",
          "Nephron",
          "Neuron",
          "Sarcomere"
        ],
        "answer": 1,
        "explain": "The correct answer is: Nephron."
      },
      {
        "q": "Ultrafiltration of blood in the kidney occurs primarily at the:",
        "topic": "Human Physiology",
        "options": [
          "Loop of Henle",
          "Glomerulus",
          "Collecting duct",
          "Distal convoluted tubule"
        ],
        "answer": 1,
        "explain": "The correct answer is: Glomerulus."
      },
      {
        "q": "Which hormone increases water reabsorption in the kidney collecting ducts?",
        "topic": "Human Physiology",
        "options": [
          "Insulin",
          "ADH",
          "Thyroxine",
          "Glucagon"
        ],
        "answer": 1,
        "explain": "The correct answer is: ADH."
      },
      {
        "q": "The counter-current mechanism in the kidney is associated mainly with:",
        "topic": "Human Physiology",
        "options": [
          "Proximal convoluted tubule and Bowman's capsule",
          "Loop of Henle and vasa recta",
          "Ureter and urinary bladder",
          "Glomerulus and renal artery"
        ],
        "answer": 1,
        "explain": "The correct answer is: Loop of Henle and vasa recta."
      },
      {
        "q": "The normal major nitrogenous waste product excreted by humans is:",
        "topic": "Human Physiology",
        "options": [
          "Ammonia",
          "Urea",
          "Uric acid",
          "Creatine"
        ],
        "answer": 1,
        "explain": "The correct answer is: Urea."
      },
      {
        "q": "During inspiration in humans:",
        "topic": "Human Physiology",
        "options": [
          "The diaphragm relaxes and becomes dome-shaped",
          "Thoracic volume decreases",
          "The diaphragm contracts and flattens",
          "Intrapulmonary pressure increases above atmospheric pressure"
        ],
        "answer": 2,
        "explain": "The diaphragm contracts and flattens, increasing thoracic volume."
      },
      {
        "q": "The exchange of gases between alveolar air and pulmonary blood occurs primarily through:",
        "topic": "Human Physiology",
        "options": [
          "Active transport",
          "Simple diffusion",
          "Osmosis",
          "Facilitated diffusion requiring ATP"
        ],
        "answer": 1,
        "explain": "The correct answer is: Simple diffusion."
      },
      {
        "q": "Most oxygen in human blood is transported:",
        "topic": "Human Physiology",
        "options": [
          "Dissolved in plasma",
          "Bound to haemoglobin",
          "As bicarbonate ions",
          "Bound to platelets"
        ],
        "answer": 1,
        "explain": "The correct answer is: Bound to haemoglobin."
      },
      {
        "q": "Most carbon dioxide in human blood is transported in the form of:",
        "topic": "Human Physiology",
        "options": [
          "Carbaminohaemoglobin",
          "Dissolved carbon dioxide",
          "Bicarbonate ions",
          "Carbonic acid alone"
        ],
        "answer": 2,
        "explain": "Most carbon dioxide travels as bicarbonate ions."
      },
      {
        "q": "The pacemaker of the human heart is the:",
        "topic": "Human Physiology",
        "options": [
          "AV node",
          "SA node",
          "Bundle of His",
          "Purkinje fibres"
        ],
        "answer": 1,
        "explain": "The correct answer is: SA node."
      },
      {
        "q": "Which blood component is primarily responsible for blood clotting?",
        "topic": "Human Physiology",
        "options": [
          "Erythrocytes",
          "Leukocytes",
          "Platelets",
          "Plasma proteins alone"
        ],
        "answer": 2,
        "explain": "Platelets start clot formation."
      },
      {
        "q": "Which blood vessel carries oxygenated blood from the lungs to the heart?",
        "topic": "Human Physiology",
        "options": [
          "Pulmonary artery",
          "Pulmonary vein",
          "Vena cava",
          "Hepatic portal vein"
        ],
        "answer": 1,
        "explain": "The correct answer is: Pulmonary vein."
      },
      {
        "q": "The hepatic portal vein carries blood from:",
        "topic": "Human Physiology",
        "options": [
          "Heart to liver",
          "Digestive organs to liver",
          "Liver to lungs",
          "Kidneys to heart"
        ],
        "answer": 1,
        "explain": "The correct answer is: Digestive organs to liver."
      },
      {
        "q": "The functional contractile unit of skeletal muscle is the:",
        "topic": "Human Physiology",
        "options": [
          "Myofibril",
          "Sarcomere",
          "Sarcoplasm",
          "Sarcolemma"
        ],
        "answer": 1,
        "explain": "The correct answer is: Sarcomere."
      },
      {
        "q": "During muscle contraction, calcium ions bind to:",
        "topic": "Human Physiology",
        "options": [
          "Myosin",
          "Troponin",
          "Actin directly",
          "ATP synthase"
        ],
        "answer": 1,
        "explain": "The correct answer is: Troponin."
      },
      {
        "q": "Which part of the nervous system is responsible for integrating information and coordinating voluntary responses?",
        "topic": "Human Physiology",
        "options": [
          "Central nervous system",
          "Peripheral nervous system only",
          "Autonomic nervous system only",
          "Enteric nervous system only"
        ],
        "answer": 0,
        "explain": "The brain and spinal cord integrate information."
      },
      {
        "q": "The resting membrane potential of a typical neuron is maintained mainly by:",
        "topic": "Human Physiology",
        "options": [
          "Equal distribution of sodium and potassium ions",
          "Selective membrane permeability and the sodium-potassium pump",
          "Continuous entry of calcium ions",
          "Absence of membrane proteins"
        ],
        "answer": 1,
        "explain": "The correct answer is: Selective membrane permeability and the sodium-potassium pump."
      },
      {
        "q": "At a chemical synapse, neurotransmitters are released from the:",
        "topic": "Human Physiology",
        "options": [
          "Postsynaptic membrane",
          "Presynaptic terminal",
          "Myelin sheath",
          "Axon hillock only"
        ],
        "answer": 1,
        "explain": "The correct answer is: Presynaptic terminal."
      },
      {
        "q": "Which part of the brain is chiefly responsible for maintaining posture and coordinating voluntary muscular movements?",
        "topic": "Human Physiology",
        "options": [
          "Cerebrum",
          "Cerebellum",
          "Medulla oblongata",
          "Hypothalamus"
        ],
        "answer": 1,
        "explain": "The correct answer is: Cerebellum."
      },
      {
        "q": "The hormone insulin is secreted by:",
        "topic": "Human Physiology",
        "options": [
          "Alpha cells of the pancreas",
          "Beta cells of the pancreas",
          "Adrenal cortex",
          "Thyroid follicular cells"
        ],
        "answer": 1,
        "explain": "The correct answer is: Beta cells of the pancreas."
      },
      {
        "q": "Which hormone is primarily responsible for increasing blood calcium levels?",
        "topic": "Human Physiology",
        "options": [
          "Calcitonin",
          "Parathyroid hormone",
          "Insulin",
          "Aldosterone"
        ],
        "answer": 1,
        "explain": "The correct answer is: Parathyroid hormone."
      },
      {
        "q": "The hormone thyroxine requires which mineral element for its synthesis?",
        "topic": "Human Physiology",
        "options": [
          "Iron",
          "Iodine",
          "Calcium",
          "Magnesium"
        ],
        "answer": 1,
        "explain": "The correct answer is: Iodine."
      },
      {
        "q": "Which part of the eye controls the amount of light entering through the pupil?",
        "topic": "Human Physiology",
        "options": [
          "Retina",
          "Iris",
          "Cornea",
          "Optic nerve"
        ],
        "answer": 1,
        "explain": "The correct answer is: Iris."
      },
      {
        "q": "The organ of Corti is responsible for:",
        "topic": "Human Physiology",
        "options": [
          "Maintenance of body equilibrium only",
          "Hearing",
          "Vision",
          "Smell"
        ],
        "answer": 1,
        "explain": "The correct answer is: Hearing."
      },
      {
        "q": "Which of the following correctly describes a reflex action?",
        "topic": "Human Physiology",
        "options": [
          "A voluntary response requiring conscious decision-making",
          "A rapid, automatic response to a stimulus",
          "A response involving only endocrine glands",
          "A response that always originates in the cerebrum"
        ],
        "answer": 1,
        "explain": "The correct answer is: A rapid, automatic response to a stimulus."
      },
      {
        "q": "The formation of haploid gametes from diploid germ cells is achieved through:",
        "topic": "Reproduction and Development",
        "options": [
          "Mitosis",
          "Meiosis",
          "Binary fission",
          "Budding"
        ],
        "answer": 1,
        "explain": "The correct answer is: Meiosis."
      },
      {
        "q": "In flowering plants, the pollen grain represents:",
        "topic": "Reproduction and Development",
        "options": [
          "The female gametophyte",
          "The male gametophyte",
          "The sporophyte",
          "The zygote"
        ],
        "answer": 1,
        "explain": "The correct answer is: The male gametophyte."
      },
      {
        "q": "The megaspore mother cell undergoes meiosis to produce:",
        "topic": "Reproduction and Development",
        "options": [
          "Two diploid megaspores",
          "Four haploid megaspores",
          "Eight diploid nuclei",
          "Four diploid pollen grains"
        ],
        "answer": 1,
        "explain": "The correct answer is: Four haploid megaspores."
      },
      {
        "q": "The structure that receives pollen during pollination is the:",
        "topic": "Reproduction and Development",
        "options": [
          "Ovary",
          "Stigma",
          "Anther",
          "Ovule"
        ],
        "answer": 1,
        "explain": "The correct answer is: Stigma."
      },
      {
        "q": "Which event occurs immediately after successful pollination in a compatible flowering plant?",
        "topic": "Reproduction and Development",
        "options": [
          "Fruit maturation",
          "Pollen germination",
          "Seed dispersal",
          "Embryo dormancy"
        ],
        "answer": 1,
        "explain": "The correct answer is: Pollen germination."
      },
      {
        "q": "In humans, fertilisation normally occurs in the:",
        "topic": "Reproduction and Development",
        "options": [
          "Uterus",
          "Cervix",
          "Ampullary region of the oviduct",
          "Vagina"
        ],
        "answer": 2,
        "explain": "Fertilisation normally occurs in the ampulla of the oviduct."
      },
      {
        "q": "The acrosome of a sperm cell contains:",
        "topic": "Reproduction and Development",
        "options": [
          "Mitochondria for ATP production",
          "Enzymes that assist penetration of egg coverings",
          "Ribosomes for protein synthesis",
          "DNA responsible for cell division"
        ],
        "answer": 1,
        "explain": "The correct answer is: Enzymes that assist penetration of egg coverings."
      },
      {
        "q": "Which hormone triggers ovulation in the human female?",
        "topic": "Reproduction and Development",
        "options": [
          "FSH",
          "LH",
          "Progesterone",
          "Prolactin"
        ],
        "answer": 1,
        "explain": "The correct answer is: LH."
      },
      {
        "q": "The corpus luteum primarily secretes:",
        "topic": "Reproduction and Development",
        "options": [
          "Testosterone",
          "Progesterone",
          "Oxytocin",
          "Thyroxine"
        ],
        "answer": 1,
        "explain": "The correct answer is: Progesterone."
      },
      {
        "q": "Implantation in humans refers to:",
        "topic": "Reproduction and Development",
        "options": [
          "Release of an ovum from the ovary",
          "Attachment of the blastocyst to the uterine endometrium",
          "Fusion of sperm and ovum",
          "Formation of sperm cells"
        ],
        "answer": 1,
        "explain": "The correct answer is: Attachment of the blastocyst to the uterine endometrium."
      },
      {
        "q": "The placenta performs all the following functions EXCEPT:",
        "topic": "Reproduction and Development",
        "options": [
          "Exchange of nutrients",
          "Exchange of respiratory gases",
          "Production of certain hormones",
          "Direct mixing of maternal and foetal blood under normal conditions"
        ],
        "answer": 3,
        "explain": "Maternal and foetal blood do not normally mix."
      },
      {
        "q": "Which reproductive technology involves the transfer of an embryo into the fallopian tube?",
        "topic": "Reproduction and Development",
        "options": [
          "GIFT",
          "ZIFT",
          "IUI",
          "Vasectomy"
        ],
        "answer": 1,
        "explain": "The correct answer is: ZIFT."
      },
      {
        "q": "The major function of the hormone oxytocin during childbirth is to:",
        "topic": "Reproduction and Development",
        "options": [
          "Inhibit uterine contractions",
          "Stimulate uterine contractions",
          "Prevent milk production",
          "Stop ovulation"
        ],
        "answer": 1,
        "explain": "The correct answer is: Stimulate uterine contractions."
      },
      {
        "q": "Which of the following sexually transmitted infections is caused by a bacterium?",
        "topic": "Reproduction and Development",
        "options": [
          "AIDS",
          "Genital herpes",
          "Gonorrhoea",
          "Hepatitis B"
        ],
        "answer": 2,
        "explain": "Gonorrhoea is bacterial; the others listed are viral."
      },
      {
        "q": "Lactation is primarily stimulated by:",
        "topic": "Reproduction and Development",
        "options": [
          "Testosterone",
          "Prolactin",
          "Thyroxine",
          "Adrenaline"
        ],
        "answer": 1,
        "explain": "The correct answer is: Prolactin."
      },
      {
        "q": "The theory of natural selection is most closely associated with:",
        "topic": "Evolution and Human Health",
        "options": [
          "Lamarck",
          "Darwin",
          "Mendel",
          "Pasteur"
        ],
        "answer": 1,
        "explain": "The correct answer is: Darwin."
      },
      {
        "q": "The phrase survival of the fittest was coined by:",
        "topic": "Evolution and Human Health",
        "options": [
          "Charles Darwin",
          "Herbert Spencer",
          "Hugo de Vries",
          "Gregor Mendel"
        ],
        "answer": 1,
        "explain": "The correct answer is: Herbert Spencer."
      },
      {
        "q": "Which of the following provides the strongest evidence of common ancestry among organisms?",
        "topic": "Evolution and Human Health",
        "options": [
          "Similar habitats",
          "Homologous structures",
          "Similar body size",
          "Identical feeding habits"
        ],
        "answer": 1,
        "explain": "The correct answer is: Homologous structures."
      },
      {
        "q": "The forelimbs of humans, whales and bats are considered homologous because they:",
        "topic": "Evolution and Human Health",
        "options": [
          "Perform identical functions",
          "Have similar basic structural organisation due to common ancestry",
          "Are found in the same habitat",
          "Have identical external appearances"
        ],
        "answer": 1,
        "explain": "The correct answer is: Have similar basic structural organisation due to common ancestry."
      },
      {
        "q": "Analogous organs are structures that:",
        "topic": "Evolution and Human Health",
        "options": [
          "Have the same evolutionary origin and different functions",
          "Perform similar functions but have different evolutionary origins",
          "Have identical internal structures",
          "Are always vestigial"
        ],
        "answer": 1,
        "explain": "The correct answer is: Perform similar functions but have different evolutionary origins."
      },
      {
        "q": "Which of the following evolutionary mechanisms introduces new alleles into a population?",
        "topic": "Evolution and Human Health",
        "options": [
          "Natural selection alone",
          "Mutation",
          "Genetic drift alone",
          "Non-random mating alone"
        ],
        "answer": 1,
        "explain": "The correct answer is: Mutation."
      },
      {
        "q": "Genetic drift has the greatest influence on allele frequencies in:",
        "topic": "Evolution and Human Health",
        "options": [
          "Very large populations",
          "Small populations",
          "Populations with no genetic variation",
          "Populations with unlimited gene flow"
        ],
        "answer": 1,
        "explain": "The correct answer is: Small populations."
      },
      {
        "q": "The founder effect occurs when:",
        "topic": "Evolution and Human Health",
        "options": [
          "A population becomes extinct",
          "A small group establishes a new population",
          "All individuals reproduce equally",
          "Natural selection stops permanently"
        ],
        "answer": 1,
        "explain": "The correct answer is: A small group establishes a new population."
      },
      {
        "q": "Which scientist proposed the mutation theory of evolution?",
        "topic": "Evolution and Human Health",
        "options": [
          "Lamarck",
          "Hugo de Vries",
          "Darwin",
          "Wallace"
        ],
        "answer": 1,
        "explain": "The correct answer is: Hugo de Vries."
      },
      {
        "q": "The modern synthetic theory of evolution combines natural selection with:",
        "topic": "Evolution and Human Health",
        "options": [
          "Classical embryology alone",
          "Genetics and population biology",
          "Spontaneous generation",
          "Use and disuse of organs"
        ],
        "answer": 1,
        "explain": "The correct answer is: Genetics and population biology."
      },
      {
        "q": "The ability of an organism to resist disease through specific immune responses is associated with:",
        "topic": "Evolution and Human Health",
        "options": [
          "Digestion",
          "Immunity",
          "Excretion",
          "Respiration"
        ],
        "answer": 1,
        "explain": "The correct answer is: Immunity."
      },
      {
        "q": "Which immune cells are primarily responsible for antibody production?",
        "topic": "Evolution and Human Health",
        "options": [
          "Neutrophils",
          "Plasma cells",
          "Erythrocytes",
          "Platelets"
        ],
        "answer": 1,
        "explain": "Plasma cells secrete antibodies."
      },
      {
        "q": "Vaccination generally works by:",
        "topic": "Evolution and Human Health",
        "options": [
          "Destroying all white blood cells",
          "Stimulating immunological memory",
          "Preventing the production of antibodies",
          "Increasing body temperature permanently"
        ],
        "answer": 1,
        "explain": "The correct answer is: Stimulating immunological memory."
      },
      {
        "q": "HIV primarily attacks which immune cells?",
        "topic": "Evolution and Human Health",
        "options": [
          "Red blood cells",
          "CD4+ T-helper lymphocytes",
          "Platelets",
          "Neutrophils only"
        ],
        "answer": 1,
        "explain": "The correct answer is: CD4+ T-helper lymphocytes."
      },
      {
        "q": "Which of the following is an example of an autoimmune disorder?",
        "topic": "Evolution and Human Health",
        "options": [
          "Malaria",
          "Rheumatoid arthritis",
          "Cholera",
          "Tuberculosis"
        ],
        "answer": 1,
        "explain": "The correct answer is: Rheumatoid arthritis."
      },
      {
        "q": "The uncontrolled proliferation of abnormal cells is characteristic of:",
        "topic": "Evolution and Human Health",
        "options": [
          "Anaemia",
          "Cancer",
          "Diabetes insipidus",
          "Scurvy"
        ],
        "answer": 1,
        "explain": "The correct answer is: Cancer."
      },
      {
        "q": "Antibiotics are generally ineffective against viral infections because viruses:",
        "topic": "Evolution and Human Health",
        "options": [
          "Have exceptionally thick cell walls",
          "Lack the cellular structures and metabolic machinery targeted by many antibiotics",
          "Are larger than bacteria",
          "Contain no genetic material"
        ],
        "answer": 1,
        "explain": "The correct answer is: Lack the cellular structures and metabolic machinery targeted by many antibiotics."
      },
      {
        "q": "An individual develops an immediate allergic reaction following exposure to an allergen. Which antibody class is most strongly associated with this response?",
        "topic": "Evolution and Human Health",
        "options": [
          "IgA",
          "IgG",
          "IgE",
          "IgM"
        ],
        "answer": 2,
        "explain": "IgE mediates immediate allergic reactions."
      },
      {
        "q": "Which of the following diseases is caused by a protozoan parasite?",
        "topic": "Evolution and Human Health",
        "options": [
          "Tuberculosis",
          "Malaria",
          "Cholera",
          "Typhoid"
        ],
        "answer": 1,
        "explain": "The correct answer is: Malaria."
      },
      {
        "q": "The development of antibiotic resistance in bacterial populations is an example of:",
        "topic": "Evolution and Human Health",
        "options": [
          "Artificial selection only",
          "Natural selection",
          "Spontaneous generation",
          "Genetic equilibrium"
        ],
        "answer": 1,
        "explain": "The correct answer is: Natural selection."
      },
      {
        "q": "The functional role of an organism in an ecosystem is its:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Habitat",
          "Ecological niche",
          "Biome",
          "Population density"
        ],
        "answer": 1,
        "explain": "The correct answer is: Ecological niche."
      },
      {
        "q": "Which ecological pyramid is always upright?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Pyramid of numbers",
          "Pyramid of biomass",
          "Pyramid of energy",
          "All ecological pyramids"
        ],
        "answer": 2,
        "explain": "Energy is lost at each level, so the energy pyramid is upright."
      },
      {
        "q": "Approximately what percentage of energy is transferred from one trophic level to the next according to the ten-percent law?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "1%",
          "10%",
          "50%",
          "90%"
        ],
        "answer": 1,
        "explain": "The correct answer is: 10%."
      },
      {
        "q": "If producers contain 20,000 kJ of energy, approximately how much energy will be available to secondary consumers under the ten-percent law?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "2,000 kJ",
          "200 kJ",
          "20 kJ",
          "10,000 kJ"
        ],
        "answer": 1,
        "explain": "The correct answer is: 200 kJ."
      },
      {
        "q": "Which organisms are primarily responsible for decomposition in most terrestrial ecosystems?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Producers",
          "Fungi and bacteria",
          "Herbivores",
          "Carnivores"
        ],
        "answer": 1,
        "explain": "The correct answer is: Fungi and bacteria."
      },
      {
        "q": "The primary source of energy for most ecosystems is:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Soil minerals",
          "Solar radiation",
          "Wind",
          "Decomposing organic matter"
        ],
        "answer": 1,
        "explain": "The correct answer is: Solar radiation."
      },
      {
        "q": "Which of the following best describes a food web?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "A single linear feeding relationship",
          "Interconnected food chains within an ecosystem",
          "A collection of non-living environmental factors",
          "A diagram showing only producers"
        ],
        "answer": 1,
        "explain": "The correct answer is: Interconnected food chains within an ecosystem."
      },
      {
        "q": "The gradual and predictable replacement of one biological community by another is called:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Migration",
          "Ecological succession",
          "Biomagnification",
          "Stratification"
        ],
        "answer": 1,
        "explain": "The correct answer is: Ecological succession."
      },
      {
        "q": "Primary succession begins in an area where:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "A mature forest has been cleared but soil remains",
          "No previously developed soil exists",
          "A grassland has been fertilised",
          "A population has undergone migration"
        ],
        "answer": 1,
        "explain": "The correct answer is: No previously developed soil exists."
      },
      {
        "q": "Which of the following represents a density-dependent factor?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Earthquake",
          "Flood",
          "Competition for limited food",
          "Volcanic eruption"
        ],
        "answer": 2,
        "explain": "Competition for food intensifies as density rises."
      },
      {
        "q": "The carrying capacity of an environment refers to:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "The maximum number of species in the world",
          "The maximum population size an environment can sustainably support",
          "The total number of producers only",
          "The rate of mutation in a population"
        ],
        "answer": 1,
        "explain": "The correct answer is: The maximum population size an environment can sustainably support."
      },
      {
        "q": "Which population growth model produces an S-shaped curve?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Exponential growth",
          "Logistic growth",
          "Linear growth",
          "Geometric decline"
        ],
        "answer": 1,
        "explain": "The correct answer is: Logistic growth."
      },
      {
        "q": "The interaction in which both species benefit is:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Competition",
          "Mutualism",
          "Predation",
          "Amensalism"
        ],
        "answer": 1,
        "explain": "The correct answer is: Mutualism."
      },
      {
        "q": "Which of the following is an example of commensalism?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Tapeworm in a human intestine",
          "Orchid growing on a tree",
          "Lion feeding on a zebra",
          "Two plants competing for light"
        ],
        "answer": 1,
        "explain": "The correct answer is: Orchid growing on a tree."
      },
      {
        "q": "The greatest biodiversity is generally found in:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Polar regions",
          "Tropical rainforests",
          "Deserts",
          "Tundra regions"
        ],
        "answer": 1,
        "explain": "The correct answer is: Tropical rainforests."
      },
      {
        "q": "The variety of genes within a particular species is known as:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Species diversity",
          "Genetic diversity",
          "Ecosystem diversity",
          "Community diversity"
        ],
        "answer": 1,
        "explain": "The correct answer is: Genetic diversity."
      },
      {
        "q": "The extinction of a species from a particular geographical area, while it still exists elsewhere, is called:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Global extinction",
          "Local extinction",
          "Speciation",
          "Adaptive radiation"
        ],
        "answer": 1,
        "explain": "The correct answer is: Local extinction."
      },
      {
        "q": "Which of the following is an example of in-situ conservation?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Seed bank",
          "Botanical garden",
          "National park",
          "Zoological park"
        ],
        "answer": 2,
        "explain": "A national park protects species in their natural habitat."
      },
      {
        "q": "Biomagnification refers to:",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Increase in the size of organisms along a food chain",
          "Increase in the concentration of persistent pollutants at higher trophic levels",
          "Decrease in energy transfer between trophic levels",
          "Increase in species diversity following succession"
        ],
        "answer": 1,
        "explain": "The correct answer is: Increase in the concentration of persistent pollutants at higher trophic levels."
      },
      {
        "q": "Which gas is primarily responsible for ozone layer depletion through catalytic destruction of ozone?",
        "topic": "Ecology and Biodiversity",
        "options": [
          "Oxygen",
          "Chlorofluorocarbons-derived chlorine radicals",
          "Nitrogen",
          "Hydrogen"
        ],
        "answer": 1,
        "explain": "The correct answer is: Chlorofluorocarbons-derived chlorine radicals."
      },
      {
        "q": "Restriction endonucleases are used in genetic engineering because they:",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "Join amino acids together",
          "Cut DNA at specific recognition sequences",
          "Produce ATP",
          "Replicate entire chromosomes independently"
        ],
        "answer": 1,
        "explain": "The correct answer is: Cut DNA at specific recognition sequences."
      },
      {
        "q": "Which enzyme is commonly used to join DNA fragments during recombinant DNA technology?",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "DNA helicase",
          "DNA ligase",
          "RNA polymerase",
          "Reverse transcriptase"
        ],
        "answer": 1,
        "explain": "The correct answer is: DNA ligase."
      },
      {
        "q": "During gel electrophoresis, DNA fragments move towards the:",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "Negative electrode because DNA is positively charged",
          "Positive electrode because DNA is negatively charged",
          "Negative electrode because DNA is neutral",
          "Positive electrode because DNA contains proteins"
        ],
        "answer": 1,
        "explain": "The correct answer is: Positive electrode because DNA is negatively charged."
      },
      {
        "q": "Which of the following is commonly used as a vector in genetic engineering?",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "Ribosome",
          "Plasmid",
          "Lysosome",
          "Golgi apparatus"
        ],
        "answer": 1,
        "explain": "The correct answer is: Plasmid."
      },
      {
        "q": "The bacterium commonly used in the production of human insulin through recombinant DNA technology is:",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "Escherichia coli",
          "Plasmodium falciparum",
          "Rhizopus stolonifer",
          "Lactobacillus bulgaricus"
        ],
        "answer": 0,
        "explain": "Escherichia coli is widely used to make recombinant insulin."
      },
      {
        "q": "Which of the following best describes a bioreactor?",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "An instrument used exclusively for observing cells",
          "A vessel used to carry out biological processes under controlled conditions",
          "A device used only for separating DNA fragments",
          "A structure responsible for photosynthesis"
        ],
        "answer": 1,
        "explain": "The correct answer is: A vessel used to carry out biological processes under controlled conditions."
      },
      {
        "q": "The excessive enrichment of water bodies with nutrients, leading to algal blooms, is called:",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "Biomagnification",
          "Eutrophication",
          "Desertification",
          "Acidification"
        ],
        "answer": 1,
        "explain": "The correct answer is: Eutrophication."
      },
      {
        "q": "Which of the following is a major contributor to anthropogenic global warming?",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "Increased atmospheric greenhouse gases",
          "Increased oxygen concentration",
          "Reduced solar radiation",
          "Decreased atmospheric water vapour"
        ],
        "answer": 0,
        "explain": "Extra greenhouse gases trap more heat."
      },
      {
        "q": "Acid rain is primarily associated with atmospheric emissions of:",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "Oxygen and hydrogen",
          "Sulphur dioxide and nitrogen oxides",
          "Carbon monoxide and methane",
          "Nitrogen and argon"
        ],
        "answer": 1,
        "explain": "The correct answer is: Sulphur dioxide and nitrogen oxides."
      },
      {
        "q": "Which of the following best explains the importance of biodiversity conservation?",
        "topic": "Biotechnology and Environmental Biology",
        "options": [
          "It eliminates all competition between organisms",
          "It maintains ecosystem stability and preserves biological resources",
          "It prevents every form of natural selection",
          "It ensures that all species have identical population sizes"
        ],
        "answer": 1,
        "explain": "The correct answer is: It maintains ecosystem stability and preserves biological resources."
      }
    ]
  }
];
