import { supabase } from "../../lib/supabase.js";

export default async (req, context) => {
  const { data, error } = await supabase.from("items").select("*").limit(10);

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ data }), {
    headers: { "Content-Type": "application/json" },
  });
};
