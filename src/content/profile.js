/**
 * All of the site's words live in this one file.
 *
 * Anything wrapped in todo() is a gap that only Arun can fill. It shows on the
 * page as a dashed "To fill" marker so nothing half-finished goes live by
 * accident. `npm run check:placeholders` lists every one that is left.
 *
 *   todo(hint)              -> nothing known yet; the hint says what to add
 *   todo(hint, suggestion)  -> a suggested wording to confirm or replace
 *
 * To fill one in, replace the whole todo(...) call with a plain string,
 * for example:  role: "Senior Visual Designer",
 */
import kpmg from "../assets/logos/kpmg.png";
import accenture from "../assets/logos/accenture.png";
import ey from "../assets/logos/ey.png";
import fidelity from "../assets/logos/fidelity.png";

export const todo = (hint, suggestion = "") => ({ __todo: true, hint, suggestion });
export const isTodo = (value) => Boolean(value && value.__todo);

export const profile = {
  name: "Arun Chacko",
  firstName: "Arun",
  role: "Visual Designer & Developer",
  // The one sentence a reviewer should remember.
  headline:
    "I create videos, websites, apps and brands, and I design them and build them in code.",
  intro: todo(
    "Two sentences on the value you bring a team, in your own words",
    "Most designers hand off a file. I hand off the finished thing: the visual system, the motion, and the working code behind it."
  ),
  location: todo("Confirm the city you want shown", "Bengaluru, India"),
  availability: todo(
    "What you are open to (role, type of work, remote or on-site)",
    "Open to art director and senior visual design roles"
  ),
  languages: todo("Languages you work in", "English, Malayalam"),
  email: todo("Your email address, used by every Contact button"),
  phone: null, // optional, e.g. "+91 ..."; leave null to hide
  resumePdf: todo(
    "Put your resume PDF in the public folder and write its file name here",
    "arun-chacko-resume.pdf"
  ),
  portrait: null, // optional: import a photo and set it here
};

// Short facts shown under the hero. Keep them true and checkable.
export const quickFacts = [
  { value: todo("Total years of experience", "X+"), label: "years designing and building" },
  { value: "4", label: "global brands worked with" },
  { value: "3", label: "crafts: design, motion and code" },
];

export const socials = [
  { name: "LinkedIn", href: todo("Your LinkedIn profile link") },
  { name: "Behance", href: todo("Your Behance profile link") },
  { name: "GitHub", href: "https://github.com/arunc93" },
  { name: "YouTube", href: todo("Your YouTube channel link") },
  { name: "X", href: todo("Your X profile link, or remove this line") },
];

export const brands = [
  { name: "KPMG", logo: kpmg },
  { name: "Accenture", logo: accenture },
  { name: "EY", logo: ey },
  { name: "Fidelity Investments", logo: fidelity },
];

/**
 * Case studies. Reviewers read these first, so each one answers:
 * what was the problem, what did you do, and what changed.
 * `suggested: true` marks projects suggested from Arun's own channels and
 * tools; keep, edit or delete each one.
 */
export const work = [
  {
    id: "pocket-pusthakam",
    suggested: true,
    title: "Pocket Pusthakam",
    kicker: "Animated explainer series · Malayalam",
    summary:
      "A Malayalam YouTube Shorts series that explains one idea from a book at a time, in animation.",
    role: "Creator: writing, art direction, animation and the production pipeline",
    problem:
      "Good ideas from books rarely reach Malayalam audiences in a short, visual form, and animating every episode by hand doesn't scale.",
    approach: [
      "Built a writing framework that turns a one-line book topic into a simple, convincing Short script.",
      "Designed a consistent visual language so every episode is recognisable at a glance.",
      "Built the episodes as code with React and Remotion, with an AI agent in the loop, so each script becomes a finished Short through a repeatable process.",
    ],
    outcome: todo("One or two results: episodes published, views, subscribers, time saved per episode"),
    tools: ["React", "Remotion", "AI agents", "Motion design", "Scriptwriting"],
    link: todo("Link to the channel or a best episode"),
    accent: ["#7C3AED", "#F59E0B"],
  },
  {
    id: "powerpoint-ui-in-code",
    suggested: true,
    title: "PowerPoint UI in code",
    kicker: "Tooling · Video automation",
    summary:
      "PowerPoint's interface rebuilt as code, so tutorial videos can be scripted and rendered instead of screen-recorded.",
    role: "Designer and developer",
    problem:
      "Screen-recording software tutorials is slow, hard to redo, and every small mistake means recording again.",
    approach: [
      "Rebuilt PowerPoint's windows, menus and dialogs as reusable components: click this, and that window opens.",
      "Made the interface scriptable, so an AI agent can write a lesson as a step-by-step workflow.",
      "Rendered each workflow as video with Remotion, without opening PowerPoint at all.",
    ],
    outcome: todo("What it changed: time per video, number of lessons it covers, quality"),
    tools: ["React", "Remotion", "UI engineering", "AI agents"],
    link: todo("Link to a demo video, or remove this line"),
    accent: ["#C2410C", "#2563EB"],
  },
  {
    id: "slide-mash",
    suggested: true,
    title: "Slide Mash",
    kicker: "Education channel · Malayalam",
    summary:
      "A Malayalam PowerPoint tutorial channel with one goal: to be the best Malayalam PowerPoint resource online.",
    role: "Presenter, writer and designer",
    problem:
      "Most PowerPoint teaching is in English, so many Malayalam speakers never learn the features that would save them hours.",
    approach: [
      "Planned a library of short, lasting lessons, from first steps to advanced tricks.",
      "Wrote each lesson in natural, friendly spoken Malayalam.",
      "Runs Shorts alongside a structured masterclass that starts with a beginner series.",
    ],
    outcome: todo("Results so far: videos, views, subscribers, feedback from learners"),
    tools: ["PowerPoint", "Presentation design", "Teaching", "Video"],
    link: todo("Link to the Slide Mash channel"),
    accent: ["#0F766E", "#A855F7"],
  },
  {
    id: "client-case-study",
    suggested: false,
    title: todo("Your strongest client project, e.g. a campaign, brand or app for one of the brands above"),
    kicker: todo("Type of work · Client or brand"),
    summary: todo("One sentence: what you made and for whom"),
    role: todo("Your role and the team you worked with"),
    problem: todo("The problem or brief in one or two sentences"),
    approach: [todo("Two or three steps you took and the decisions you made")],
    outcome: todo("The result, ideally with a number"),
    tools: ["Figma"],
    link: null,
    accent: ["#1D4ED8", "#DB2777"],
  },
];

/**
 * Experience, most recent first. Only the company names are known from the
 * old site; titles, dates and highlights are for Arun to fill.
 */
export const experience = brands.map((brand) => ({
  company: brand.name,
  logo: brand.logo,
  role: todo(`Your job title at ${brand.name}`),
  period: todo("Start and end, e.g. 2021 to 2023"),
  highlights: [
    todo(`Your biggest win at ${brand.name}, with a number if you can`),
    todo("What you owned or led, and who used it"),
  ],
}));

export const capabilities = [
  {
    title: "Visual and brand design",
    text: "Identities, app and web screens, presentations and print, designed as systems that hold together.",
    tools: ["Figma", "Photoshop", "Illustrator", "InDesign", "Adobe XD", "PowerPoint"],
  },
  {
    title: "Motion and video",
    text: "Explainers, motion graphics and edited video, from script and storyboard to the final render.",
    tools: ["After Effects", "Premiere Pro", "Remotion"],
  },
  {
    title: "Development",
    text: "Responsive websites, React apps and code-driven video pipelines, built to ship and to maintain.",
    tools: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Tailwind CSS"],
  },
];

export const about = {
  paragraphs: [
    todo(
      "Who you are and how you got here, in your own voice",
      "I'm a visual designer who never stopped at the design file. I've worked with teams at KPMG, Accenture, EY and Fidelity, and I care as much about how a thing is built as how it looks."
    ),
    todo(
      "What you do outside client work, and why it matters to an employer",
      "Outside client work I run Malayalam YouTube channels that teach ideas from books and PowerPoint skills. I build the tooling for them myself, which keeps me sharp on design, motion, writing and code at once."
    ),
  ],
};
