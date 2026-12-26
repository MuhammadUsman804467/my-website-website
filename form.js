const f = document.getElementById("f"), s = document.getElementById("s");
f.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = f.querySelector("button");
  btn.disabled = true; s.textContent = "Sending…";
  try {
    const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    const { error } = await db.from("leads").insert(Object.fromEntries(new FormData(f)));
    if (error) throw error;
    f.reset(); s.textContent = "Message sent. I’ll get back to you soon.";
  } catch {
    s.textContent = "Message not sent. Please use the WhatsApp button instead.";
  }
  btn.disabled = false;
});
