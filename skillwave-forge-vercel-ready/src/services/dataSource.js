import { supabase, hasSupabase } from "../lib/supabaseClient";

function keyFor(table){ return `sw_${table}`; }
function readLocal(table){ const raw = localStorage.getItem(keyFor(table)); return raw ? JSON.parse(raw) : []; }
function writeLocal(table, rows){ localStorage.setItem(keyFor(table), JSON.stringify(rows)); }

export async function listRecords(table){
  if (hasSupabase){
    const { data, error } = await supabase.from(table).select("*").order("created_at",{ascending:false}).limit(200);
    if (error) throw error; return data||[];
  } else {
    return readLocal(table);
  }
}

export async function createRecord(table, payload){
  if (hasSupabase){
    const { error } = await supabase.from(table).insert([payload]);
    if (error) throw error;
  } else {
    const rows = readLocal(table);
    rows.unshift({ id: crypto.randomUUID(), ...payload });
    writeLocal(table, rows);
  }
}
