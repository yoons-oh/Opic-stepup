-- OPIc Stepup Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Study Records table
create table if not exists study_records (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  question_id text not null,
  audio_url text,
  duration integer default 0,  -- in seconds
  self_score integer check (self_score between 1 and 5) default 3,
  note text,
  created_at timestamptz default now()
);

-- RLS Policies
alter table study_records enable row level security;

create policy "Users can view their own records"
  on study_records for select
  using (auth.uid() = user_id);

create policy "Users can insert their own records"
  on study_records for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own records"
  on study_records for update
  using (auth.uid() = user_id);

create policy "Users can delete their own records"
  on study_records for delete
  using (auth.uid() = user_id);

-- Index for faster queries
create index if not exists study_records_user_id_idx on study_records(user_id);
create index if not exists study_records_created_at_idx on study_records(created_at desc);

-- Storage bucket for recordings
insert into storage.buckets (id, name, public)
values ('recordings', 'recordings', true)
on conflict (id) do nothing;

-- Storage policies
create policy "Users can upload their own recordings"
  on storage.objects for insert
  with check (bucket_id = 'recordings' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Anyone can view recordings"
  on storage.objects for select
  using (bucket_id = 'recordings');

create policy "Users can delete their own recordings"
  on storage.objects for delete
  using (bucket_id = 'recordings' and auth.uid()::text = (storage.foldername(name))[1]);
