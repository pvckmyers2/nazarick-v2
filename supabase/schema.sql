-- Skema Supabase Nazarick v2 — sejak hari pertama.
-- RLS aktif tanpa policy publik; hanya service_role (server) yang mengakses.
-- Cookie anggota disimpan terenkripsi AES-256-GCM oleh server, tidak plaintext.

create table if not exists public.nazarick_v2_state (
  id text primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.nazarick_v2_tugas (
  id uuid primary key default gen_random_uuid(),
  owner text not null,
  isi text not null,
  tenggat text not null,
  status text not null default 'Belum mulai',
  bukti text,
  dibuat_oleh text not null check (dibuat_oleh in ('Salim', 'Albedo')),
  dibuat_pada timestamptz not null default now(),
  sumber_keputusan text not null
);

create table if not exists public.nazarick_v2_arsip (
  id uuid primary key default gen_random_uuid(),
  keputusan text not null,
  diputuskan_oleh text not null,
  waktu text not null,
  tindak_lanjut text not null,
  disahkan boolean not null default false check (disahkan = true),
  dicatat_pada timestamptz not null default now()
);

-- Audit trail: hanya tambah. Tanpa policy update/delete, dan trigger menolak.
create table if not exists public.nazarick_v2_audit (
  id bigint generated always as identity primary key,
  aktor text not null,
  aksi text not null,
  objek text not null,
  sebelum jsonb,
  sesudah jsonb,
  waktu timestamptz not null default now()
);

create or replace function public.nazarick_v2_tolak_ubah()
returns trigger language plpgsql as $$
begin
  raise exception 'catatan resmi Nazarick tidak bisa diubah atau dihapus';
end $$;

drop trigger if exists arsip_tak_terhapus on public.nazarick_v2_arsip;
create trigger arsip_tak_terhapus
  before update or delete on public.nazarick_v2_arsip
  for each row execute function public.nazarick_v2_tolak_ubah();

drop trigger if exists audit_tak_terhapus on public.nazarick_v2_audit;
create trigger audit_tak_terhapus
  before update or delete on public.nazarick_v2_audit
  for each row execute function public.nazarick_v2_tolak_ubah();

alter table public.nazarick_v2_state enable row level security;
alter table public.nazarick_v2_tugas enable row level security;
alter table public.nazarick_v2_arsip enable row level security;
alter table public.nazarick_v2_audit enable row level security;

revoke all on public.nazarick_v2_state, public.nazarick_v2_tugas,
  public.nazarick_v2_arsip, public.nazarick_v2_audit from anon, authenticated;
grant select, insert, update, delete on public.nazarick_v2_state,
  public.nazarick_v2_tugas to service_role;
grant select, insert on public.nazarick_v2_arsip,
  public.nazarick_v2_audit to service_role;
