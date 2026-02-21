import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://hqmmjrufzutglipqwqor.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxbW1qcnVmenV0Z2xpcHF3cW9yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE0MDM5NDEsImV4cCI6MjA4Njk3OTk0MX0.R2i8d_88F3ZoYDdmaPrj_1Pjk2IcpmhXzwUqndRJuQw"; 

export const supabase = createClient(supabaseUrl, supabaseAnonKey);


export async function listFiles(bucket: string, folder: string) {
  const { data, error } = await supabase.storage.from(bucket).list(folder, { limit: 100 });
  if (error) throw new Error(error.message);

  return data.map(f => ({
    ...f,
    fullPath: `${folder}/${f.name}`
  }));
}

export function getPublicUrl(bucket: string, path: string) {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data?.publicUrl ?? null;
}
