// RACK-AI chat edge function: rule-based assistant with a fixed knowledge base.
// Stores conversation messages in the chat_messages table via service role.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface KbTopic {
  keywords: string[];
  reply: string;
}

const TOPICS: KbTopic[] = [
  {
    keywords: ["who", "rack", "about", "yourself", "you"],
    reply:
      "RACK is a student and future developer into web development and cybersecurity. This whole site was built as part of that journey — check the About section for the full story.",
  },
  {
    keywords: ["skill", "html", "css", "javascript", "python", "c++", "java", "react", "language"],
    reply:
      "Current loadout: HTML 80%, CSS 75%, JavaScript 65%, Python 60%, React 55%, C++ 45%, Java 40%. Growing every week — see the Skills section for details.",
  },
  {
    keywords: ["project", "built", "darmasetu", "phishing", "chatbot", "weather", "toolkit", "portfolio"],
    reply:
      "Projects on deck: Darmasetu AI (still in progress), the Instagram Phishing Awareness Demo (educational cybersecurity), an AI Chatbot Concept, a Weather Dashboard, a Python Utility Toolkit, and this portfolio itself. Details in the Projects section.",
  },
  {
    keywords: ["contact", "discord", "youtube", "instagram", "reach", "social", "message"],
    reply:
      "Open a channel: Discord — https://discord.gg/dr2SZ8Y22 · YouTube — https://www.youtube.com/channel/UC8pDbHBxQTz95vtED3VBhxw · Instagram — @hitro.fx_23. All links are in the Contact section too.",
  },
  {
    keywords: ["hello", "hi", "hey", "yo", "greetings"],
    reply:
      "Hello, human. I'm RACK-AI, the assistant on this site. Ask me about RACK's skills, projects, or how to make contact.",
  },
  {
    keywords: ["are you real", "real ai", "gpt", "chatgpt", "ai model", " sentient"],
    reply:
      "Straight answer: I'm a rule-based assistant running on a fixed knowledge base about RACK — not a live AI model. Everything I say comes from pre-written answers, and nothing you type here leaves this site's database.",
  },
  {
    keywords: ["thank", "thanks", "cool", "awesome", "nice"],
    reply: "Appreciated. Keep exploring — the terminal section responds to 'help' too.",
  },
  {
    keywords: ["security", "phishing", "safe", "cyber"],
    reply:
      "Cybersecurity is one of RACK's focus areas. The Instagram Phishing Awareness Demo teaches how to spot fake login pages: check the URL, look for HTTPS, and never trust urgent-sounding messages.",
  },
];

function answerFor(message: string): string {
  const m = message.toLowerCase();
  const scored = TOPICS.map((t) => ({
    topic: t,
    score: t.keywords.reduce((acc, k) => (m.includes(k) ? acc + k.length : acc), 0),
  })).sort((a, b) => b.score - a.score);

  if (scored[0] && scored[0].score > 0) return scored[0].topic.reply;
  return "I only know topics about RACK: skills, projects, contact links, and what RACK-AI is. Try one of those — or use the terminal and type 'help'.";
}

async function logMessages(
  supabaseUrl: string,
  serviceKey: string,
  sessionId: string,
  turns: { role: "user" | "bot"; content: string }[]
) {
  if (!sessionId || typeof sessionId !== "string" || sessionId.length > 64) return;
  await fetch(`${supabaseUrl}/rest/v1/chat_messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      apikey: serviceKey,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(
      turns.map((t) => ({ session_id: sessionId.slice(0, 64), role: t.role, content: t.content.slice(0, 2000) }))
    ),
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json().catch(() => null);
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const sessionId = typeof body?.sessionId === "string" ? body.sessionId : "";

    if (!message || message.length > 1000) {
      return new Response(
        JSON.stringify({ error: "Please send a message of 1-1000 characters." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const reply = answerFor(message);

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    if (supabaseUrl && serviceKey) {
      const turns: { role: "user" | "bot"; content: string }[] = [
        { role: "user", content: message },
        { role: "bot", content: reply },
      ];
      // Fire and forget — logging must never block or break the reply.
      EdgeRuntime.waitUntil?.(logMessages(supabaseUrl, serviceKey, sessionId, turns));
    }

    return new Response(JSON.stringify({ reply }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (_err) {
    return new Response(
      JSON.stringify({ error: "Assistant temporarily unavailable. Please try again." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
