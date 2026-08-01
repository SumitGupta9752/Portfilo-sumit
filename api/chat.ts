export const config = { runtime: "edge" };

type Msg = { role: "user" | "assistant"; content: string };

function getLocalReply(question: string) {
  const q = question.toLowerCase();
  if (q.includes("flutter") || q.includes("dart")) {
    return "Sumit has built Flutter and Dart apps for education, wellness, and event-service marketplaces, including role-based flows and Firebase-backed features.";
  }
  if (q.includes("python") || q.includes("django") || q.includes("react") || q.includes("node")) {
    return "His stack includes Python, Django, React, Node.js, FastAPI, and modern database tools like MySQL, MongoDB, and Firebase.";
  }
  if (q.includes("project") || q.includes("tevent")) {
    return "One of his standout projects is Tevent, a multi-role Flutter marketplace for event services connecting event hosts, vendors, and planners with request workflows, notifications, and subscription gating.";
  }
  if (q.includes("education") || q.includes("study") || q.includes("college")) {
    return "He is pursuing a B.Tech in Computer Science at Sanjeev Agarwal Global Educational University, with a GPA of 8.74.";
  }
  if (q.includes("intern") || q.includes("experience") || q.includes("work")) {
    return "He is currently a Software Developer Intern at Naman Digital Pvt. Ltd., where he built a full-stack desktop task management app with CRUD, reminders, testing, and productivity features.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone")) {
    return "You can reach him at sumitgupta187@gmail.com or call +91-9752108490. His GitHub is github.com/SumitGupta9752 and LinkedIn is linkedin.com/in/developwithsumit.";
  }
  if (q.includes("available") || q.includes("opportunity") || q.includes("hire")) {
    return "Yes, he is open to software developer, full-stack, and mobile app opportunities and would be happy to connect through email or LinkedIn.";
  }
  return "He is a Computer Science student and developer focused on full-stack and mobile products, with experience in Python, Django, React, Flutter, Firebase, and databases such as MySQL and MongoDB.";
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  let messages: Msg[];
  try {
    const body = (await req.json()) as { messages?: Msg[] };
    messages = Array.isArray(body.messages) ? body.messages : [];
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  const reply = getLocalReply(lastUser);

  return new Response(reply, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
