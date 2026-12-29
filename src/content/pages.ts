// Sample content. Shaped like the planned Sanity schemas. Every name, figure and quote is invented.

export const serviceDetails = [
  {
    id: "strategy",
    title: "Strategy",
    summary: "Decide which markets, products and branches deserve your money.",
    problems: [
      "Growth has slowed and nobody agrees why.",
      "New branches or products are chosen on instinct.",
      "The leadership team has too many priorities.",
    ],
    delivered: [
      "A clear view of where profit comes from today",
      "Two or three growth options, compared side by side",
      "A one-page plan with owners and dates",
    ],
    faqs: [
      { q: "How long does a strategy project take?", a: "Most take six to ten weeks, depending on how many parts of the business are involved." },
      { q: "Who needs to be involved?", a: "The managing director and the people who run each main part of the business. We keep meetings short." },
    ],
  },
  {
    id: "operations",
    title: "Operations",
    summary: "Remove the delays and waste between an order and its delivery.",
    problems: [
      "Orders are late and customers call to chase them.",
      "Staff redo work because information is missing.",
      "Stock is high but the item you need is out.",
    ],
    delivered: [
      "A map of how work moves today, with the delays marked",
      "A simpler process, tested with your team",
      "A few weekly measures you can check at a glance",
    ],
    faqs: [
      { q: "Will this disrupt daily work?", a: "We observe first and test changes in one area before rolling them out." },
      { q: "Do we need new software?", a: "Often not. We fix the process first, then decide whether a tool would help." },
    ],
  },
  {
    id: "finance",
    title: "Finance",
    summary: "See your cash position clearly and plan the next twelve months.",
    problems: [
      "Sales are good but cash is always tight.",
      "Management accounts arrive too late to act on.",
      "A lender or investor is asking for a forecast.",
    ],
    delivered: [
      "A rolling cash forecast your team can update",
      "A monthly report that fits on two pages",
      "Advice on payment terms and collections",
    ],
    faqs: [
      { q: "Do you replace our accountant?", a: "No. We work with your accountant and use the records you already keep." },
      { q: "Is our information kept private?", a: "Yes. We agree in writing who can see it before any figures are shared." },
    ],
  },
];

export const caseStudies = [
  {
    slug: "delivery-dates",
    client: "Volta Freight (sample)",
    service: "Operations",
    title: "A distributor that kept missing delivery dates",
    figure: "31%",
    figureLabel: "shorter delivery time (sample figure)",
    summary: "We traced the delay to how orders moved between sales and the warehouse, then redesigned that handover.",
    situation: "Orders were taken by phone and message, then copied by hand for the warehouse. Details went missing, and drivers left late.",
    work: ["Followed thirty orders from first call to delivery", "Agreed one order form used by sales and warehouse", "Set a daily cut-off time and a short morning check"],
    result: "Delivery time fell and the number of chasing calls dropped. The team kept the morning check after we left.",
  },
  {
    slug: "cash-forecast",
    client: "Adom Foods (sample)",
    service: "Finance",
    title: "A food producer that could not see its cash",
    figure: "13",
    figureLabel: "weeks of cash visibility (sample figure)",
    summary: "We built a weekly forecast the finance team now updates without us.",
    situation: "Large ingredient orders and slow-paying shops meant the company borrowed at short notice several times a year.",
    work: ["Listed every regular payment and collection", "Built a thirteen-week forecast in a spreadsheet", "Changed how overdue shops were followed up"],
    result: "Directors could see shortfalls weeks ahead and plan orders around them.",
  },
  {
    slug: "branch-choice",
    client: "Osu Clinics (sample)",
    service: "Strategy",
    title: "A clinic group choosing its next branch",
    figure: "1 of 4",
    figureLabel: "locations recommended (sample figure)",
    summary: "We compared four sites on demand, cost and staffing before any lease was signed.",
    situation: "The directors had four possible locations and a strong opinion for each.",
    work: ["Studied where current patients travel from", "Estimated costs and staffing for each site", "Ran one workshop to agree the choice"],
    result: "The group agreed on one site and paused the other three.",
  },
];

export const insights = [
  {
    slug: "profitable-but-short-of-cash",
    topic: "Finance",
    title: "Why profitable companies still run out of cash",
    summary: "How slow collections and large stock orders drain money, and what to watch each week.",
    body: [
      { heading: "Profit is not money in the bank", text: ["A sale counts towards profit when you make it. The cash arrives when the customer pays, which may be months later.", "In between, you still pay salaries, rent and suppliers. A growing company can feel this more, because each new order costs money before it earns any."] },
      { heading: "Where the money hides", text: ["Look first at what customers owe you, then at stock on the shelf. Both are money you have spent and not yet recovered."] },
      { heading: "What to check each week", text: ["Cash in the bank, payments due in the next four weeks, and the five largest overdue invoices. Fifteen minutes is enough, if someone owns it."] },
    ],
  },
  {
    slug: "the-handover-problem",
    topic: "Operations",
    title: "Most delays start at a handover",
    summary: "Work rarely stalls while someone is doing it. It stalls while it waits for the next person.",
    body: [
      { heading: "Follow one order", text: ["Pick a real order and write down every time it changes hands. Note how long it waits at each step."] },
      { heading: "Fix the waiting first", text: ["Agree what the next person needs, and send it all at once. One clear form often does more than a new system."] },
    ],
  },
  {
    slug: "fewer-priorities",
    topic: "Strategy",
    title: "Three priorities are enough",
    summary: "A long list of goals is a sign that the hard choice has not been made yet.",
    body: [
      { heading: "Why lists grow", text: ["Adding a goal is easy and removing one upsets somebody. So the list grows, and attention thins."] },
      { heading: "How to cut", text: ["Ask which three would matter most if nothing else got done this year. Give each one an owner and a date. Park the rest in writing."] },
    ],
  },
];

export const values = [
  { title: "Plain talk", text: "We say what we found in words your whole team understands." },
  { title: "Evidence first", text: "We check the figures and watch the work before we advise." },
  { title: "Leave it working", text: "A change counts when your people can run it without us." },
];

// Stock photos with invented names. Labelled as sample profiles on the page.
export const team = [
  { name: "Abena Owusu", role: "Managing partner", image: "/images/team-1.jpg" },
  { name: "Efua Mensah", role: "Finance lead", image: "/images/team-2.jpg" },
  { name: "Kwame Asante", role: "Operations lead", image: "/images/team-3.jpg" },
];
