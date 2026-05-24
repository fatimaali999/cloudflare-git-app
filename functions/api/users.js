// Handles GET requests to /api/users
export async function onRequestGet(context) {
  try {
    // context.env.DB is how we talk to the database linked via dashboard
    const { results } = await context.env.DB.prepare("SELECT * FROM users").all();
    return new Response(JSON.stringify(results), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

// Handles POST requests to /api/users
export async function onRequestPost(context) {
  try {
    const { name, email } = await context.request.json();
    
    if (!name || !email) {
      return new Response("Missing name or email", { status: 400 });
    }

    await context.env.DB.prepare("INSERT INTO users (name, email) VALUES (?, ?)")
      .bind(name, email)
      .run();

    return new Response(JSON.stringify({ success: true }), { status: 201 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}