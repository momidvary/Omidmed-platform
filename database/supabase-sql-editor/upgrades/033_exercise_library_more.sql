-- GENERATED FILE — do not edit. Rebuild with:
--   node database/scripts/build-sql-editor-bundle.mjs
--
-- Upgrade for projects installed from the SQL Editor bundle: applies
-- 033_exercise_library_more.sql once and records it in public.schema_migrations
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
  execute $q$select status from public.schema_migrations where version = '033'$q$ into v_this;
  if v_this = 'applied' then
    raise exception using errcode = '55000',
      message = 'Already applied: 033_exercise_library_more.sql. Nothing to do.';
  end if;
  if v_this is not null then
    raise exception using errcode = '55000',
      message = 'A previous run of 033_exercise_library_more.sql stopped part-way. Ask for help before retrying.';
  end if;
  if v_previous is distinct from 'applied' then
    raise exception using errcode = '55000',
      message = 'Apply 032_safety_risk_factors.sql first.';
  end if;
end
$preflight$;

insert into public.schema_migrations (version, filename, checksum, status)
values ('033', '033_exercise_library_more.sql', '14a670b6aace5b48710f006895df447395ad13f3adeceae1b594cea6f3def4c3', 'applying');

-- Exercise library: 15 more exercises (thoracic spine, elbow, wrist and
-- hand, and gaps in existing regions), stored as catalog version 1 with
-- active = false.
--
-- Inactive rows are reference content only. The prescription snapshot
-- trigger (migration 016) accepts active rows exclusively, so none of these
-- exercises can enter a prescription until a physiotherapist reviews the
-- content and a later migration activates the reviewed ids.
--
-- The JSON below is generated from apps/web/lib/data/exerciseLibrary.json
-- and is checked byte-for-byte by apps/web/__tests__/exercise-catalog.test.ts.
-- Changing published content requires a new catalog version in a new
-- migration, never an edit here.
-- Run after 032_safety_risk_factors.sql.

begin;

create temporary table exercise_library_033 (
  exercise_id text primary key,
  patient_content jsonb not null
) on commit drop;

insert into pg_temp.exercise_library_033 (exercise_id, patient_content) values
  ('ex_thread_needle', '{"name":"چرخش ستون پشتی در چهاردست‌وپا (نخ کردن سوزن)","purpose":"بهبود چرخش بالای پشت در حالی که کمر ثابت می‌ماند.","howTo":["روی دست‌ها و زانوها قرار بگیرید؛ دست‌ها زیر شانه‌ها و زانوها زیر لگن.","یک دست را از زیر بدن به سمت طرف دیگر بلغزانید و بگذارید شانه و سر همراهش بروند.","سپس همان دست را به سمت سقف باز کنید، قفسه سینه را بچرخانید و با چشم دست را دنبال کنید.","آرام و در دامنه راحت حرکت کنید؛ لگن بالای زانوها بماند."],"commonMistakes":["جابه‌جا شدن لگن به پهلو","چرخاندن کمر به جای بالای پشت","حرکت با عجله"],"whenToStop":"با درد تیز، یا درد یا گزگزی که به دست پخش شود، توقف کنید."}'::jsonb),
  ('ex_thoracic_ext_chair', '{"name":"باز کردن ستون پشتی روی پشتی صندلی","purpose":"کاهش خشکی و بهبود باز شدن بالای پشت، مثلاً پس از نشستن طولانی.","howTo":["صاف روی صندلی‌ای بنشینید که پشتی آن تا وسط پشتتان می‌رسد.","دست‌ها را پشت سر بگذارید و آرنج‌ها رو به جلو باشند.","روی لبه بالای پشتی به عقب خم شوید؛ قفسه سینه بالا برود و کمر ثابت بماند.","صاف برگردید و نفس را بیرون دهید."],"commonMistakes":["قوس دادن کمر به جای بالای پشت","کشیدن سر به جلو با دست‌ها","خم شدن بیش از حد و سریع به عقب"],"whenToStop":"با درد تیز، سرگیجه یا درد پخش‌شونده به دست‌ها توقف کنید."}'::jsonb),
  ('ex_foam_roller_ext', '{"name":"باز کردن ستون پشتی روی فوم‌رولر","purpose":"باز کردن تدریجی بالای پشت، بخش به بخش.","howTo":["به پشت دراز بکشید، زانوها خم و فوم‌رولر به‌صورت عرضی زیر بالای پشت، پایین‌تر از کتف‌ها.","با دست‌ها از سر حمایت کنید؛ آرنج‌ها رو به بالا.","باسن روی زمین بماند و بگذارید بالای پشت به آرامی روی رولر باز شود.","برگردید، رولر را کمی جابه‌جا کنید و تکرار کنید؛ رولر را زیر کمر نبرید."],"commonMistakes":["بلند کردن باسن و قوس دادن کمر","گذاشتن رولر زیر کمر یا گردن","کشیدن سر با دست‌ها"],"whenToStop":"با درد تیز، درد دنده یا گزگز دست‌ها توقف کنید."}'::jsonb),
  ('ex_prone_y', '{"name":"بالا آوردن دست‌ها به شکل Y (دمر)","purpose":"تقویت بخش پایینی ذوزنقه برای کنترل کتف هنگام بالا بردن دست.","howTo":["دمر دراز بکشید و یک حوله کوچک زیر پیشانی بگذارید.","دست‌ها را به شکل Y بالای سر قرار دهید؛ شست‌ها رو به بالا.","کتف‌ها را آرام به پایین و عقب بکشید و دست‌ها را چند سانتی‌متر بالا بیاورید.","کوتاه نگه دارید و آرام پایین بیاورید."],"commonMistakes":["بالا انداختن شانه‌ها به سمت گوش","قوس دادن کمر یا بلند کردن سر","بالا بردن زیاد و با تکان"],"whenToStop":"با درد تیز شانه یا گردن توقف کنید."}'::jsonb),
  ('ex_wrist_ext_eccentric', '{"name":"پایین آوردن اکسنتریک مچ (بازکننده‌ها)","purpose":"بارگذاری تدریجی تاندون‌های بازکننده مچ در درد بیرونی آرنج (آرنج تنیس‌بازان).","howTo":["بنشینید و ساعد را روی ران یا میز بگذارید؛ کف دست رو به پایین و دست بیرون از لبه.","با کمک دست دیگر وزنه را بالا بیاورید تا مچ رو به بالا خم شود.","دست کمکی را بردارید و وزنه را در حدود چهار ثانیه آرام پایین بیاورید.","با کمک دست دیگر دوباره بالا بیاورید و تکرار کنید."],"commonMistakes":["پایین افتادن سریع وزنه","بلند شدن ساعد از روی تکیه‌گاه","استفاده از وزنه خیلی سنگین"],"whenToStop":"با درد تیز آرنج، یا اگر درد صبح روز بعد به‌وضوح بیشتر شد، توقف کنید."}'::jsonb),
  ('ex_wrist_flex_eccentric', '{"name":"پایین آوردن اکسنتریک مچ (خم‌کننده‌ها)","purpose":"بارگذاری تدریجی تاندون‌های خم‌کننده مچ در درد داخلی آرنج (آرنج گلف‌بازان).","howTo":["بنشینید و ساعد را روی ران یا میز بگذارید؛ کف دست رو به بالا و دست بیرون از لبه.","با کمک دست دیگر وزنه را بالا بیاورید.","دست کمکی را بردارید و وزنه را در حدود چهار ثانیه آرام پایین بیاورید.","با کمک دست دیگر دوباره بالا بیاورید و تکرار کنید."],"commonMistakes":["پایین افتادن سریع وزنه","بلند شدن ساعد از روی تکیه‌گاه","استفاده از وزنه خیلی سنگین"],"whenToStop":"با درد تیز آرنج، یا اگر درد صبح روز بعد به‌وضوح بیشتر شد، توقف کنید."}'::jsonb),
  ('ex_elbow_flex_ext', '{"name":"خم و صاف کردن فعال آرنج","purpose":"بازگرداندن خم و صاف شدن آرنج، مثلاً بعد از دوره بی‌حرکتی.","howTo":["بایستید یا بنشینید؛ بازو شل کنار بدن.","آرنج را آرام تا جایی که راحت است خم کنید و دست را به سمت شانه بیاورید.","کوتاه نگه دارید، سپس آرنج را کامل صاف کنید.","در تمام مدت شانه شل بماند."],"commonMistakes":["بالا آوردن شانه یا جلو بردن بازو","تکان دادن در انتهای دامنه","ادامه به زور با وجود درد"],"whenToStop":"با درد تیز، سد حرکتی یا افزایش تورم توقف کنید."}'::jsonb),
  ('ex_forearm_rotation', '{"name":"چرخش ساعد با چکش","purpose":"بازگرداندن چرخش کف دست به بالا و پایین (سوپینیشن و پرونیشن) با یک اهرم سبک.","howTo":["بنشینید یا بایستید؛ آرنج ۹۰ درجه خم و چسبیده به پهلو.","دسته چکش را بگیرید؛ سر چکش رو به بالا.","آرام کف دست را رو به پایین بچرخانید تا چکش به یک طرف کج شود، سپس به حالت عمودی برگردید.","کف دست را رو به بالا بچرخانید تا چکش به طرف دیگر کج شود و برگردید."],"commonMistakes":["دور شدن آرنج از پهلو","رها شدن سریع چکش","گرفتن انتهای دسته پیش از آمادگی"],"whenToStop":"با درد تیز آرنج یا مچ توقف کنید."}'::jsonb),
  ('ex_wrist_flex_ext_arom', '{"name":"خم و باز کردن فعال مچ","purpose":"بازگرداندن خم شدن مچ به بالا و پایین، مثلاً پس از شکستگی مچ و برداشتن گچ.","howTo":["ساعد را روی میز یا ران بگذارید؛ دست بیرون از لبه و کف دست رو به پایین.","دست را آرام تا جایی که راحت است بالا بیاورید؛ انگشتان شل باشند.","سپس بگذارید دست تا جایی که راحت است پایین خم شود.","نرم حرکت کنید؛ در صورت توصیه، با کف دست رو به بالا هم تکرار کنید."],"commonMistakes":["مشت کردن محکم دست","بلند شدن ساعد از روی تکیه‌گاه","فشار تا حد درد تیز"],"whenToStop":"با درد تیز، افزایش تورم یا بی‌حسی انگشتان توقف کنید."}'::jsonb),
  ('ex_tendon_glides', '{"name":"تمرین لغزش تاندون انگشتان","purpose":"حفظ لغزش تاندون‌ها و حرکت انگشتان پس از آسیب دست یا مچ.","howTo":["با انگشتان صاف شروع کنید.","حالت قلاب: نوک انگشتان را خم کنید و بند بزرگ انگشتان صاف بماند.","مشت کامل، سپس حالت میز (بند بزرگ خم و انگشتان صاف).","بین هر حالت به انگشتان صاف برگردید؛ آرام حرکت کنید و هر حالت را کوتاه نگه دارید."],"commonMistakes":["جابه‌جایی سریع بین حالت‌ها","خم کردن مچ به جای انگشتان","برنگشتن به حالت صاف بین مراحل"],"whenToStop":"با درد تیز، بی‌حسی یا افزایش تورم توقف کنید."}'::jsonb),
  ('ex_grip_squeeze', '{"name":"فشردن توپ نرم","purpose":"بازسازی قدرت گرفتن برای کارهای روزمره.","howTo":["ساعد را روی میز یا ران بگذارید و توپ نرم را در دست بگیرید.","توپ را با همه انگشتان آرام فشار دهید.","نگه دارید و آرام رها کنید.","مچ صاف و شانه شل بماند."],"commonMistakes":["فشار حداکثری از همان ابتدا","خم کردن مچ","حبس نفس"],"whenToStop":"با درد تیز در مچ، قاعده شست یا انگشتان توقف کنید."}'::jsonb),
  ('ex_wrist_flexor_stretch', '{"name":"کشش خم‌کننده‌های مچ","purpose":"کشش ملایم عضلات سمت کف دست در ساعد.","howTo":["دست را با آرنج صاف جلوی بدن بگیرید؛ کف دست رو به جلو.","با دست دیگر انگشتان را آرام به سمت خودتان بکشید.","کشش ملایمی در سمت داخل ساعد حس کنید.","نگه دارید و آرام رها کنید."],"commonMistakes":["کشیدن محکم تا حد درد","خم کردن آرنج","تکان دادن"],"whenToStop":"با گزگز یا بی‌حسی دست، یا درد تیز توقف کنید."}'::jsonb),
  ('ex_calf_stretch_wall', '{"name":"کشش ساق کنار دیوار","purpose":"کشش عضله ساق (دوقلو، با زانوی صاف) و بهبود خم شدن مچ پا به بالا.","howTo":["رو به دیوار بایستید و دست‌ها را روی آن بگذارید؛ یک پا جلو و پای دیگر عقب.","زانوی پای عقب صاف و پاشنه آن روی زمین بماند؛ انگشتان رو به جلو.","زانوی جلو را خم کنید و لگن را به سمت دیوار ببرید تا کشش را در ساق پای عقب حس کنید.","نگه دارید و پا را عوض کنید؛ برای کشش بخش پایینی ساق (سولئوس) زانوی عقب را کمی خم کنید."],"commonMistakes":["بلند شدن پاشنه پای عقب","چرخیدن پای عقب به بیرون","قوس دادن کمر"],"whenToStop":"با درد تیز آشیل یا پاشنه، یا درد ساق که آرام نمی‌شود، توقف کنید."}'::jsonb),
  ('ex_hamstring_stretch_strap', '{"name":"کشش همسترینگ به پشت با بند","purpose":"کشش پشت ران در حالی که کمر روی زمین حمایت می‌شود.","howTo":["به پشت دراز بکشید و بند یا حوله را دور کف یک پا بیندازید.","پای دیگر صاف روی زمین بماند، یا اگر راحت‌تر است خم باشد.","پای بند‌دار را با زانوی صاف بالا بیاورید تا کشش را پشت ران حس کنید.","نگه دارید، آرام پایین بیاورید و پا را عوض کنید."],"commonMistakes":["کشیدن محکم تا حد درد","بلند شدن باسن یا سر از زمین","خم شدن زانوی پای در حال کشش"],"whenToStop":"اگر گزگز، سوزش یا دردی که به پایین پا می‌رود حس کردید، توقف کنید."}'::jsonb),
  ('ex_supine_hip_abduction_slide', '{"name":"باز کردن پا به پهلو در حالت خوابیده","purpose":"فعال‌سازی زودهنگام دورکننده‌های لگن و حفظ دامنه، مثلاً پس از تعویض مفصل لگن یا جراحی شکستگی لگن.","howTo":["به پشت دراز بکشید؛ پاها صاف و انگشتان رو به بالا.","ران را سفت کنید و یک پا را روی تخت به پهلو بلغزانید.","کشکک و انگشتان پا رو به سقف بمانند.","به سمت وسط برگردید بدون اینکه از خط وسط بدن عبور کنید."],"commonMistakes":["چرخیدن پا به بیرون","عبور از خط وسط هنگام برگشت","بلند کردن پا به جای لغزاندن"],"whenToStop":"با درد تیز کشاله یا لگن، حس در رفتن لگن، یا درد یا تورم تازه ساق توقف کنید."}'::jsonb);

insert into public.exercise_catalog_versions (
  exercise_id, version, patient_content, content_hash, active
)
select source.exercise_id, 1, source.patient_content,
       encode(extensions.digest(source.patient_content::text, 'sha256'), 'hex'),
       false
from pg_temp.exercise_library_033 source
on conflict (exercise_id, version) do nothing;

-- Fail closed if a database already holds different content under the same
-- id and version, rather than silently keeping it.
do $$
begin
  if exists (
    select 1
    from pg_temp.exercise_library_033 source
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
where version = '033' and status = 'applying';

select '033_exercise_library_more.sql applied' as result;
