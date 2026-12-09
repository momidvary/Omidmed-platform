-- GENERATED FILE — do not edit. Rebuild with:
--   node database/scripts/build-sql-editor-bundle.mjs
--
-- Upgrade for projects installed from the SQL Editor bundle: applies
-- 034_elbow_wrist_regions.sql once and records it in public.schema_migrations
-- (same checksum as migrate.mjs). Paste the whole file and press Run.

do $preflight$
declare
  v_previous text;
  v_this text;
begin
  if to_regclass('public.schema_migrations') is null then
    raise exception using errcode = '55000',
      message = 'No migration ledger. Install with 02_all_migrations.sql instead.';
  end if;
  execute $q$select status from public.schema_migrations where version = '032'$q$ into v_previous;
  execute $q$select status from public.schema_migrations where version = '034'$q$ into v_this;
  if v_this = 'applied' then
    raise exception using errcode = '55000',
      message = 'Already applied: 034_elbow_wrist_regions.sql. Nothing to do.';
  end if;
  if v_this is not null then
    raise exception using errcode = '55000',
      message = 'A previous run of 034_elbow_wrist_regions.sql stopped part-way. Ask for help before retrying.';
  end if;
  if v_previous is distinct from 'applied' then
    raise exception using errcode = '55000',
      message = 'Apply 032_safety_risk_factors.sql first.';
  end if;
end
$preflight$;

insert into public.schema_migrations (version, filename, checksum, status)
values ('034', '034_elbow_wrist_regions.sql', '03e8cda4db0aba5d2c497318c62ca2b4053165e45a4b44ffedbe30817b20fde1', 'applying');

-- Elbow and wrist/hand body regions, plus their first pending exercises.
--
-- 1. Case intake and structured findings accept two new region ids:
--    'elbow' and 'wrist-hand'. The payload validator from migration 020 is
--    replaced with the same body and a longer region list, and the two table
--    checks (case_assessment_versions from 020, case_clinical_findings from
--    029) are replaced by named checks with the same rule plus the new ids.
--    Every existing row already satisfies the old, narrower list, so the new
--    checks validate immediately. Nothing about access control changes.
--
-- 2. Six new exercises are stored as catalog version 1 with active = false,
--    exactly like migration 031. Inactive rows are reference content only;
--    the prescription snapshot trigger (migration 016) accepts active rows
--    exclusively, so none of these can enter a prescription until a
--    physiotherapist reviews the content and a later migration activates it.
--    The JSON is generated from apps/web/lib/data/exerciseLibrary.json and is
--    checked byte-for-byte by apps/web/__tests__/exercise-catalog.test.ts.
--
-- Safe to run more than once. Run after 032_safety_risk_factors.sql.

begin;

create or replace function private.is_valid_case_assessment_payload(
  p_value jsonb
)
returns boolean
language plpgsql
immutable
set search_path = ''
as $$
declare
  v_age numeric;
  v_pain numeric;
begin
  if p_value is null
     or jsonb_typeof(p_value) <> 'object'
     or pg_column_size(p_value) > 100000
     or not p_value ?& array[
       'name', 'age', 'gender', 'region', 'main_complaint',
       'pain_location', 'pain_intensity', 'duration', 'mechanism',
       'aggravating', 'easing', 'medical_history', 'surgical_history',
       'imaging', 'medications', 'functional_limitations', 'patient_goal'
     ]
     or (select count(*) from jsonb_object_keys(p_value)) <> 17
     or jsonb_typeof(p_value -> 'name') <> 'string'
     or jsonb_typeof(p_value -> 'age') not in ('number', 'null')
     or jsonb_typeof(p_value -> 'gender') not in ('string', 'null')
     or jsonb_typeof(p_value -> 'region') <> 'string'
     or jsonb_typeof(p_value -> 'main_complaint') <> 'string'
     or jsonb_typeof(p_value -> 'pain_location') <> 'string'
     or jsonb_typeof(p_value -> 'pain_intensity') <> 'number'
     or jsonb_typeof(p_value -> 'duration') <> 'string'
     or jsonb_typeof(p_value -> 'mechanism') <> 'string'
     or jsonb_typeof(p_value -> 'aggravating') <> 'string'
     or jsonb_typeof(p_value -> 'easing') <> 'string'
     or jsonb_typeof(p_value -> 'medical_history') <> 'string'
     or jsonb_typeof(p_value -> 'surgical_history') <> 'string'
     or jsonb_typeof(p_value -> 'imaging') <> 'string'
     or jsonb_typeof(p_value -> 'medications') <> 'string'
     or jsonb_typeof(p_value -> 'functional_limitations') <> 'string'
     or jsonb_typeof(p_value -> 'patient_goal') <> 'string' then
    return false;
  end if;

  begin
    v_age := (p_value ->> 'age')::numeric;
    v_pain := (p_value ->> 'pain_intensity')::numeric;
  exception when others then
    return false;
  end;

  return
    char_length(btrim(p_value ->> 'name')) between 1 and 200
    and (
      v_age is null
      or (v_age between 0 and 120 and v_age = trunc(v_age))
    )
    and (
      p_value ->> 'gender' is null
      or p_value ->> 'gender' in ('male', 'female', 'other')
    )
    and p_value ->> 'region' in (
      'neck', 'shoulder', 'elbow', 'wrist-hand', 'low-back', 'hip', 'knee',
      'ankle-foot', 'post-op', 'neuro', 'sports'
    )
    and char_length(btrim(p_value ->> 'main_complaint')) between 1 and 10000
    and v_pain between 0 and 10
    and v_pain = trunc(v_pain)
    and char_length(p_value ->> 'pain_location') <= 2000
    and char_length(p_value ->> 'duration') <= 500
    and char_length(p_value ->> 'mechanism') <= 5000
    and char_length(p_value ->> 'aggravating') <= 5000
    and char_length(p_value ->> 'easing') <= 5000
    and char_length(p_value ->> 'medical_history') <= 20000
    and char_length(p_value ->> 'surgical_history') <= 20000
    and char_length(p_value ->> 'imaging') <= 20000
    and char_length(p_value ->> 'medications') <= 10000
    and char_length(p_value ->> 'functional_limitations') <= 10000
    and char_length(p_value ->> 'patient_goal') <= 5000;
end;
$$;
revoke all on function private.is_valid_case_assessment_payload(jsonb)
  from public, anon, authenticated, service_role;

-- Drop the region-bearing table checks, whatever name PostgreSQL gave them,
-- then add named replacements.
do $$
declare
  item record;
begin
  for item in
    select relation.relname, constraint_row.conname
    from pg_catalog.pg_constraint constraint_row
    join pg_catalog.pg_class relation on relation.oid = constraint_row.conrelid
    join pg_catalog.pg_namespace namespace on namespace.oid = relation.relnamespace
    where namespace.nspname = 'public'
      and relation.relname in ('case_assessment_versions', 'case_clinical_findings')
      and constraint_row.contype = 'c'
      and pg_catalog.pg_get_constraintdef(constraint_row.oid) like '%ankle-foot%'
  loop
    execute format(
      'alter table public.%I drop constraint %I', item.relname, item.conname
    );
  end loop;
end $$;

alter table public.case_assessment_versions
  add constraint case_assessment_versions_clinician_shape_check
  check (
    source = 'legacy-import'
    or (
      patient_id is not null
      and episode_id is not null
      and authored_by is not null
      and assessed_at >= '2000-01-01'::timestamptz
      and assessed_at <= created_at + interval '1 day'
      and char_length(btrim(name)) between 1 and 200
      and (age is null or age between 0 and 120)
      and (gender is null or gender in ('male', 'female', 'other'))
      and region is not null
      and region in (
        'neck', 'shoulder', 'elbow', 'wrist-hand', 'low-back', 'hip',
        'knee', 'ankle-foot', 'post-op', 'neuro', 'sports'
      )
      and char_length(btrim(main_complaint)) between 1 and 10000
      and pain_intensity between 0 and 10
      and char_length(coalesce(pain_location, '')) <= 2000
      and char_length(coalesce(duration, '')) <= 500
      and char_length(coalesce(mechanism, '')) <= 5000
      and char_length(coalesce(aggravating, '')) <= 5000
      and char_length(coalesce(easing, '')) <= 5000
      and char_length(coalesce(medical_history, '')) <= 20000
      and char_length(coalesce(surgical_history, '')) <= 20000
      and char_length(coalesce(imaging, '')) <= 20000
      and char_length(coalesce(medications, '')) <= 10000
      and char_length(coalesce(functional_limitations, '')) <= 10000
      and char_length(coalesce(patient_goal, '')) <= 5000
    )
  );

alter table public.case_clinical_findings
  add constraint case_clinical_findings_region_check check (
    region in (
      'neck', 'shoulder', 'elbow', 'wrist-hand', 'low-back', 'hip', 'knee',
      'ankle-foot', 'post-op', 'neuro', 'sports'
    )
  );

create temporary table exercise_library_034 (
  exercise_id text primary key,
  patient_content jsonb not null
) on commit drop;

insert into pg_temp.exercise_library_034 (exercise_id, patient_content) values
  ('ex_wrist_ext_isometric', '{"name":"انقباض ایستای بازکننده‌های مچ","purpose":"بارگذاری تاندون‌های بازکننده مچ بدون حرکت، وقتی آرنج هنوز حساس است.","howTo":["بنشینید و ساعد را کف‌دست رو به پایین روی میز بگذارید؛ دست بیرون از لبه میز باشد.","دست دیگر را روی پشت این دست بگذارید.","دست را به سمت بالا به دست دیگر فشار دهید، بدون اینکه مچ حرکت کند.","یکنواخت نگه دارید و بعد آرام شل کنید."],"commonMistakes":["فشار زیاد در شروع","بلند شدن ساعد از روی میز","حبس نفس"],"whenToStop":"اگر درد آرنج از حد توافق‌شده بیشتر شد یا صبح روز بعد بدتر بود، توقف کنید."}'::jsonb),
  ('ex_wrist_ext_eccentric', '{"name":"پایین آوردن آهسته مچ با وزنه","purpose":"افزایش قدرت بازکننده‌های مچ در درد خارج آرنج، با پایین آوردن آهسته و کنترل‌شده.","howTo":["بنشینید و ساعد را کف‌دست رو به پایین روی میز بگذارید؛ دست با یک وزنه سبک بیرون از لبه میز باشد.","با کمک دست دیگر مچ را تا بالا ببرید.","دست کمکی را بردارید و وزنه را در حدود سه ثانیه آهسته پایین بیاورید.","دوباره با کمک بالا ببرید و تکرار کنید."],"commonMistakes":["پایین انداختن سریع وزنه","بلند شدن آرنج از روی میز","فشار بیش از حد لازم در گرفتن"],"whenToStop":"اگر درد آرنج از حد توافق‌شده بیشتر شد یا روز بعد بدتر بود، توقف کنید."}'::jsonb),
  ('ex_forearm_rotation', '{"name":"چرخاندن ساعد با چکش","purpose":"تقویت چرخاندن کف دست به بالا و پایین برای کارهای روزمره مثل پیچ‌گوشتی یا دستگیره در.","howTo":["بنشینید؛ آرنج حدود ۹۰ درجه خم و ساعد روی ران یا میز باشد.","چکش را عمودی و نزدیک به سر آن بگیرید.","آهسته کف دست را رو به پایین بچرخانید و به وسط برگردید.","آهسته کف دست را رو به بالا بچرخانید و به وسط برگردید."],"commonMistakes":["دور شدن آرنج از بدن","چرخاندن سریع","گرفتن خیلی زود از انتهای دسته"],"whenToStop":"با درد تیز آرنج یا دردی که بعد از تمرین بدتر می‌ماند، توقف کنید."}'::jsonb),
  ('ex_grip_strength', '{"name":"فشردن توپ برای قدرت گرفتن","purpose":"افزایش قدرت گرفتن برای حمل، باز کردن و نگه داشتن وسایل.","howTo":["بنشینید، ساعد را تکیه دهید و یک توپ نرم یا خمیر تمرینی در دست بگیرید.","با کل دست آرام و یکنواخت فشار دهید.","چند ثانیه نگه دارید.","آهسته رها کنید و انگشتان را کامل باز کنید."],"commonMistakes":["فشار دادن با حداکثر قدرت","خم شدن مچ به پایین","حبس نفس"],"whenToStop":"با درد تیز آرنج، مچ یا شست، یا بی‌حسی تازه توقف کنید."}'::jsonb),
  ('ex_tendon_gliding', '{"name":"لغزاندن تاندون‌های انگشتان","purpose":"حرکت دادن تاندون‌های انگشتان در کل مسیرشان برای کاهش خشکی.","howTo":["با انگشتان صاف و مچ در حالت طبیعی شروع کنید.","فقط نوک انگشتان را به شکل قلاب خم کنید و دوباره صاف کنید.","مشت کامل کنید و دوباره صاف کنید.","انگشتان را صاف نگه دارید و فقط از بند پایه خم کنید (مثل رومیزی)، بعد صاف کنید."],"commonMistakes":["خم شدن مچ","عجله در رفتن از یک حالت به حالت بعد","فشار تا حد درد یا گزگز"],"whenToStop":"اگر گزگز یا بی‌حسی بیشتر شد و بعد از تمرین باقی ماند، توقف کنید."}'::jsonb),
  ('ex_thumb_opposition', '{"name":"رساندن شست به انگشتان","purpose":"حفظ حرکت و کنترل شست برای گرفتن و نگه داشتن.","howTo":["ساعد را روی میز بگذارید؛ دست باز و شل باشد.","نوک شست را به نوبت به نوک هر انگشت برسانید و یک حلقه گرد بسازید.","سپس شست را کاملاً از کف دست دور کنید و باز کنید.","آهسته و در دامنه راحت حرکت کنید."],"commonMistakes":["صاف فشار دادن شست به انگشت به جای حلقه گرد","حرکت دادن مچ","ادامه با درد تیز"],"whenToStop":"با درد تیز در قاعده شست یا مچ توقف کنید."}'::jsonb);

insert into public.exercise_catalog_versions (
  exercise_id, version, patient_content, content_hash, active
)
select source.exercise_id, 1, source.patient_content,
       encode(extensions.digest(source.patient_content::text, 'sha256'), 'hex'),
       false
from pg_temp.exercise_library_034 source
on conflict (exercise_id, version) do nothing;

-- Fail closed if a database already holds different content under the same
-- id and version, rather than silently keeping it.
do $$
begin
  if exists (
    select 1
    from pg_temp.exercise_library_034 source
    join public.exercise_catalog_versions catalog
      on catalog.exercise_id = source.exercise_id and catalog.version = 1
    where catalog.patient_content is distinct from source.patient_content
  ) then
    raise exception using
      errcode = '23505',
      message = 'Exercise catalog version 1 already exists with different content';
  end if;
end $$;

commit;

update public.schema_migrations
set status = 'applied', applied_at = clock_timestamp()
where version = '034' and status = 'applying';

select '034_elbow_wrist_regions.sql applied' as result;
