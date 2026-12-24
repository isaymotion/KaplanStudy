/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Point at .ch-head, not .modes, on the study guide: scrolling down to .modes slides the jump bar over the tabs. */
window.HOWTO = {
  prefix: 'ks:v1:',
  restore: ['last', 'recentPages', 'teachPrefs', 'beePlan'],   // tours open Chapters 1 and 10, Quiz Bee prep and Teaching mode; put the reader's own place, plan and choices back afterwards
  quick: ['around', 'chapters', 'review', 'lookup', 'display', 'backup'],
  topics: [
    {
      id: 'chapters', title: 'Study a chapter', summary: 'Study guide, high yield, cards and cases',
      body: [
        'Tap **Chapters** and pick one. Each chapter has a row of tabs at the top:',
        { list: ['**Study guide**: the whole chapter, organized for learning.', '**High yield**: the facts most likely to come out in exams, with a handout you can print.', '**Diagnosis**, **Pharmacology** and **Foundations**: flashcards.', '**Clinical cases**: practice questions with explanations.'] },
        'Slide the row sideways to see all the tabs. In the study guide, **Jump to a section** takes you straight to one part, and dotted words show their definition when you tap them.',
        'Home remembers the last chapter you opened, so you can continue from there.'
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar [data-tab="chapters"]', { sel: ['#sidenav .nav-item--ch'], title: 'Pick a chapter', text: 'The chapters are listed here in book order. Click one to open it.' }], title: 'Pick a chapter', text: 'Every chapter is here in book order, with your progress in each one.' },
        { quick: true, at: '#/c/ch01/guide', target: '.ch-head', title: 'Everything for one chapter', text: 'The tabs under the title hold the study guide, high yield, flashcards and clinical cases. Slide them sideways for more.' },
        { at: '#/c/ch01/guide', target: ['.toc-mobile summary', '.toc-mobile', '.toc'], title: 'Jump to a section', text: 'Go straight to the part you need instead of scrolling.' },
        { at: '#/c/ch01/high-yield', target: '.modes .is-active', title: 'High yield', text: 'The facts exams keep coming back to. You can also print them as a handout from this page.' }
      ]
    },
    {
      id: 'review', title: 'Review with flashcards', summary: 'A few cards a day, spaced for you',
      body: [
        'Tap **Review** for today’s cards. Cards that are due come first, then new ones.',
        { steps: ['Read the question and answer it in your head.', 'Tap the card, or **Flip card**, to see the answer.', 'Rate yourself honestly: **Again**, **Hard**, **Good** or **Easy**.'] },
        '**Again** brings the card back in a few cards. The others push it further into the future.',
        'At the top of the page you can change how many new cards you get each day, and which **Card types** to include.'
      ],
      tour: [
        { quick: true, at: '#/review', target: ['#fc', '#flip'], title: 'Today’s cards', text: 'Answer in your head first, then check.', act: 'Tap the card to flip it.', try: true },
        { quick: true, at: '#/review', target: ['.rate', '#fc'], title: 'Rate how well you knew it', text: 'Again brings the card back soon. Good and Easy save it for later, so you spend time on what you don’t know yet.' },
        { at: '#/review', target: '#rv-new', title: 'Set your pace', text: 'Choose how many new cards you get each day.' }
      ]
    },
    {
      id: 'lookup', title: 'Look something up', summary: 'Drugs, look-alikes, helpers and scales',
      body: [
        { list: ['**Drugs**: each drug’s mechanism, dosing, side effects and monitoring. **Compare drugs** puts up to four side by side.', '**Look-alikes**: conditions that are easy to confuse, side by side.', '**Diagnostic helpers**: answer a few questions and see the likely diagnosis or workup, with the reasoning.', '**Clinical tools**: rating scales such as the PHQ-9 and CIWA-Ar, and dose calculators. Nothing you enter is saved.', '**Glossary**: signs, symptoms and terms.'] },
        'Drugs is at the bottom of the screen on a phone. The rest are in the menu under Study tools.',
        { note: 'Check doses against current prescribing information, and use your clinical judgment with any scale or helper.' }
      ],
      tour: [
        { quick: true, at: '#/drugs', target: '#df-q', title: 'Look up a drug', text: 'Type a generic or brand name, then open the drug for its dosing, side effects and monitoring.' },
        { at: '#/drugs', target: 'main a[href="#/drugs/compare"]', title: 'Compare drugs', text: 'Put up to four drugs side by side.' },
        { at: '#/helpers', target: 'main a[href="#/helpers/psychosis"]', title: 'Diagnostic helpers', text: 'Answer a few questions and see the likely diagnosis, with the reasoning shown.' },
        { at: '#/tools', target: 'main a[href="#/tools/phq9"]', title: 'Rating scales and calculators', text: 'Scales add up as you go. Nothing you enter here is saved.' }
      ]
    },
    {
      id: 'exam', title: 'Practice for exams', summary: 'Timed exams, mistakes and weak topics',
      body: [
        'Open **Board-style exam** from Home or the menu and choose your chapters. Timed exams give you 90 seconds per question.',
        'Questions you miss are collected under **Mistakes**. **Weak topics** ranks what you miss most, once you have tried a topic at least 3 times.'
      ],
      tour: [
        { at: '#/exam', target: 'main h1', title: 'Build your exam', text: 'Choose your chapters, then set the other options below them.' },
        { at: '#/mistakes', target: 'main h1', title: 'Your mistakes', text: 'Questions you miss are kept here until you are ready to try them again.' },
        { at: '#/weak', target: 'main h1', title: 'Find your weak topics', text: 'After some practice, this page shows where to spend your next hour.' }
      ]
    },
    {
      id: 'bee', title: 'Get ready for the Quiz Bee', summary: 'Study plan, rapid fire and team rounds',
      body: [
        'Open **Quiz Bee prep** in the menu. It has a countdown to June, a study plan and the book divided across the four weeks of June.',
        'For each week, **Rapid fire** gives you timed questions and **Team round** lets a group take turns on one phone.',
        'The weeks start as an even split of the book. When the real division is announced, change it with **Edit the weeks**.'
      ],
      tour: [
        { at: '#/bee', target: 'main a[href="#/bee/plan"]', title: 'Follow a study plan', text: 'See which chapters to study each week from now until June.' },
        { at: '#/bee', target: 'main a[href="#/bee/rapid/w1/mix"]', title: 'Practice under time', text: 'Rapid fire gives you timed questions from that week’s chapters.' }
      ]
    },
    {
      id: 'listen', title: 'Listen to a chapter', summary: 'Hear study guides and high-yield pages',
      body: [
        'Tap **Listen** at the top of any study guide or high-yield page. A small player opens at the bottom, and keeps going while you look at other pages. In a study guide, the small speaker beside a section title starts from that section.',
        'In the player you can pause, go back a little, or skip to the next section. Tap the section name to choose another section. Tables are not read out; the voice tells you to look at the screen.',
        'To change the voice or speed, tap **Voice** in the player, or open the menu and tap **Read-aloud voice**. **Device voice** works offline. **Isabella** sounds more natural but needs internet, about 0.5 MB for each section.',
        { note: 'Isabella is being recorded chapter by chapter. Read-aloud voice shows which chapters are ready. Everywhere else, the device voice reads instead.' }
      ],
      tour: [
        { optional: true, at: '#/c/ch10/guide', target: '.listen-btn', title: 'Listen to the chapter', text: 'Reads this study guide aloud, section by section. High-yield pages have the same button.' },
        { optional: true, at: '#/c/ch10/guide', target: '.g-listen', title: 'Start from one section', text: 'The small speaker beside a title starts reading from there.' }
      ]
    },
    {
      id: 'teach', title: 'Teach with it', summary: 'Slides, teaching mode and handouts',
      body: ['**Present**, at the top of every study guide, turns the chapter into slides. Choose the length and the parts to include on the first slide. You can also save it there as a PowerPoint file.', '**Teaching mode**, in the menu under Study tools, shows questions or cards full screen for a group. Count the room’s votes, reveal the answer, and see a summary at the end. It does not change anyone’s review schedule or mistakes.', 'Any high-yield page can be printed as a handout. **All high-yield (PDF)** in the same part of the menu covers every chapter.'],
      tour: [{ at: '#/c/ch01/guide', target: '.g-present a', title: 'Present a chapter', text: 'Turns this chapter into slides. Choose Short, Standard or Full on the first slide.' },
        { at: '#/teach', target: ['#t-kind', 'main h1'], title: 'Choose what to present', text: 'Pick the chapter and the kind of questions, then show it on a big screen.' }]
    }
  ]
};
