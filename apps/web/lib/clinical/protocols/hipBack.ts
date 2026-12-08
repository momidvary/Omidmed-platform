import { HOOS, IHOT_HAGOS, NPRS, OARSI_TESTS, ODI, PSFS, STARTBACK } from "@/lib/clinical/protocols/outcomes";
import { L, R, type Protocol } from "@/lib/clinical/protocols/types";

export const hipProtocols: Protocol[] = [
  {
    id: "hip_oa",
    region: "hip",
    hypotheses: ["h_oa"],
    title: L("Hip osteoarthritis", "آرتروز لگن (هیپ)"),
    summary: L(
      "Exercise therapy and manual therapy form the core of care (2025 hip OA guideline, strongest grade), with education, gait and balance training and weight management where relevant. Typical exercise dose: 1–5 sessions a week for 5–16 weeks.",
      "تمرین‌درمانی و درمان دستی هسته اصلی درمان است (راهنمای آرتروز لگن ۲۰۲۵، قوی‌ترین درجه توصیه)، همراه با آموزش، تمرین راه رفتن و تعادل و در صورت لزوم مدیریت وزن. دوز معمول تمرین: ۱ تا ۵ جلسه در هفته به مدت ۵ تا ۱۶ هفته."
    ),
    principles: [
      L("Exercise is recommended for everyone with hip OA, regardless of imaging.", "تمرین برای همه بیماران آرتروز لگن توصیه می‌شود، صرف‌نظر از تصویربرداری."),
      L("Combine strength, range of motion and walking or cycling.", "ترکیب تقویت، دامنه حرکتی و پیاده‌روی یا دوچرخه."),
      L("Therapeutic ultrasound is not recommended.", "اولتراسوند درمانی توصیه نمی‌شود."),
    ],
    phases: [
      {
        id: "start",
        name: L("Education and mobility", "آموزش و تحرک"),
        typical: L("Usually 2–3 weeks", "معمولاً ۲ تا ۳ هفته"),
        goals: [L("Understand the condition and pacing", "شناخت عارضه و تنظیم فعالیت"), L("Improve hip range of motion", "بهبود دامنه حرکتی لگن")],
        exercises: ["ex_hip_mobility", "ex_hip_90_90", "ex_glute_bridge", "ex_glute_med_sidelying", "ex_walking_program"],
        other: [
          L("Manual therapy with exercise: hip mobilisation, long-axis distraction or mobilisation with movement, dosed to tolerance", "درمان دستی همراه تمرین: موبیلیزاسیون هیپ، دیستراکشن در محور طولی یا موبیلیزاسیون همراه حرکت، در حد تحمل"),
          L("Walking aid and gait training if needed", "وسیله کمکی و آموزش راه رفتن در صورت نیاز"),
        ],
        progressWhen: [L("Exercise pain settles within 24 hours", "درد تمرین ظرف ۲۴ ساعت فروکش می‌کند")],
      },
      {
        id: "strength",
        name: L("Strength and function", "تقویت و عملکرد"),
        typical: L("Usually 6–12 weeks", "معمولاً ۶ تا ۱۲ هفته"),
        goals: [L("Hip abductor and extensor strength", "قدرت دورکننده‌ها و بازکننده‌های لگن"), L("Sit-to-stand and stairs", "برخاستن از صندلی و پله")],
        exercises: ["ex_sit_to_stand", "ex_step_up", "ex_glute_med_bridge", "ex_side_plank_knees", "ex_ankle_balance"],
        other: [],
        progressWhen: [L("Improved chair stand and walking tests", "بهبود آزمون‌های برخاستن از صندلی و راه رفتن")],
      },
      {
        id: "maintain",
        name: L("Self-management", "خودمدیریتی"),
        typical: L("Ongoing", "ادامه‌دار"),
        goals: [L("Independent exercise and activity", "تمرین و فعالیت مستقل")],
        exercises: ["ex_single_leg_bridge", "ex_monster_walk", "ex_walking_program"],
        other: [L("Cycling, swimming or community exercise", "دوچرخه، شنا یا ورزش گروهی")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, HOOS, OARSI_TESTS],
    watchFor: [L("Night pain, fever or rapid loss of function", "درد شبانه، تب یا افت سریع عملکرد"), L("Groin pain on loading in a runner (exclude stress fracture)", "درد کشاله با بارگذاری در دونده (رد شکستگی استرسی)")],
    references: [
      R("Koc TA Jr, et al. Hip Pain and Mobility Deficits—Hip Osteoarthritis: Revision 2025. J Orthop Sports Phys Ther. 2025;55(11):CPG1–CPG31.", { pmid: "41165671", doi: "10.2519/jospt.2025.0301" }),
      R("NICE. Osteoarthritis in over 16s: diagnosis and management (NG226). National Institute for Health and Care Excellence; 2022.", { url: "https://www.nice.org.uk/guidance/ng226" }),
      R("Bannuru RR, et al. OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis. Osteoarthritis Cartilage. 2019;27(11):1578–1589.", { pmid: "31278997", doi: "10.1016/j.joca.2019.06.011" }),
    ],
  },
  {
    id: "gluteal_tendinopathy",
    region: "hip",
    hypotheses: ["h_gtps"],
    title: L("Gluteal tendinopathy", "تاندینوپاتی گلوتئال"),
    summary: L(
      "Education on avoiding tendon compression plus progressive abductor loading outperformed a corticosteroid injection and wait-and-see at one year.",
      "آموزش پرهیز از فشرده شدن تاندون همراه با بارگذاری پیشرونده دورکننده‌ها، در یک سال نتیجه بهتری از تزریق کورتون و انتظار داشت."
    ),
    principles: [
      L("Avoid compressive positions: crossing legs, hanging on one hip, lying on the painful side.", "پرهیز از وضعیت‌های فشاری: پا روی پا انداختن، ایستادن روی یک لگن، خوابیدن روی سمت دردناک."),
      L("Avoid stretching the iliotibial band and gluteals in hip adduction early on.", "در ابتدا از کشش نوار ایلیوتیبیال و گلوتئال‌ها در وضعیت نزدیک کردن ران خودداری شود."),
      L("Load progressively: isometric, then isotonic, then functional.", "بارگذاری پیشرونده: ایزومتریک، سپس ایزوتونیک و بعد عملکردی."),
    ],
    phases: [
      {
        id: "settle",
        name: L("Education and isometric loading", "آموزش و بارگذاری ایزومتریک"),
        typical: L("Usually 2–4 weeks", "معمولاً ۲ تا ۴ هفته"),
        goals: [L("Reduce compressive load", "کاهش بار فشاری"), L("Pain relief with isometric abduction", "کاهش درد با ابداکشن ایزومتریک")],
        exercises: ["ex_glute_bridge", "ex_glute_med_bridge", "ex_walking_program"],
        other: [L("Pillow between the knees when lying on the other side", "بالش بین زانوها هنگام خوابیدن روی سمت مقابل")],
        progressWhen: [L("Pain of 3/10 or less with daily tasks", "درد ۳ از ۱۰ یا کمتر در فعالیت‌های روزانه")],
      },
      {
        id: "strength",
        name: L("Progressive abductor strengthening", "تقویت پیشرونده دورکننده‌ها"),
        typical: L("Usually 6–8 weeks", "معمولاً ۶ تا ۸ هفته"),
        goals: [L("Abductor strength in standing and side-lying", "قدرت دورکننده‌ها در ایستاده و به پهلو")],
        exercises: ["ex_glute_med_sidelying", "ex_side_plank_knees", "ex_sit_to_stand", "ex_step_up", "ex_monster_walk"],
        other: [],
        progressWhen: [L("Single-leg stance 30 s without lateral hip pain", "ایستادن تک‌پا ۳۰ ثانیه بدون درد کنار لگن")],
      },
      {
        id: "function",
        name: L("Functional and sport loading", "بارگذاری عملکردی و ورزشی"),
        typical: L("Usually from week 8", "معمولاً از هفته ۸"),
        goals: [L("Stairs, hills and running as needed", "پله، سربالایی و دویدن به میزان لازم")],
        exercises: ["ex_single_leg_bridge", "ex_side_plank", "ex_single_leg_squat", "ex_balance_reach"],
        other: [],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, PSFS],
    watchFor: [L("Severe night pain or swelling over the trochanter", "درد شدید شبانه یا ورم روی تروکانتر")],
    references: [
      R("Mellor R, et al. Education plus exercise versus corticosteroid injection use versus a wait and see approach on global outcome and pain from gluteal tendinopathy: prospective, single blinded, randomised clinical trial. BMJ. 2018;361:k1662.", { pmid: "29720374", doi: "10.1136/bmj.k1662" }),
      R("Grimaldi A, et al. Gluteal Tendinopathy: A Review of Mechanisms, Assessment and Management. Sports Med. 2015;45(8):1107–1119.", { pmid: "25969366", doi: "10.1007/s40279-015-0336-5" }),
    ],
  },
  {
    id: "fai",
    region: "hip",
    hypotheses: ["h_fai"],
    title: L("FAI syndrome / hip-related pain", "سندرم گیرافتادگی فموروستابولار / درد مرتبط با لگن"),
    summary: L(
      "Physiotherapist-led treatment focusing on hip and trunk strength, movement control and activity modification for at least 3 months.",
      "درمان به رهبری فیزیوتراپیست با تمرکز بر قدرت لگن و تنه، کنترل حرکت و تعدیل فعالیت، دست‌کم به مدت ۳ ماه."
    ),
    principles: [
      L("Reduce provocative deep flexion with rotation while building strength.", "کاهش فلکشن عمیق همراه با چرخش که درد ایجاد می‌کند، هم‌زمان با افزایش قدرت."),
      L("Exercise therapy for at least 3 months before considering surgery.", "تمرین‌درمانی دست‌کم ۳ ماه پیش از بررسی جراحی."),
    ],
    phases: [
      {
        id: "control",
        name: L("Settle and control", "آرام کردن و کنترل"),
        typical: L("Usually 2–4 weeks", "معمولاً ۲ تا ۴ هفته"),
        goals: [L("Reduce provocation", "کاهش تحریک"), L("Trunk and gluteal activation", "فعال‌سازی تنه و گلوتئال")],
        exercises: ["ex_glute_bridge", "ex_glute_med_bridge", "ex_dead_bug", "ex_bird_dog"],
        other: [L("Modify deep sitting, squatting and pivoting", "تعدیل نشستن عمیق، اسکوات و چرخش")],
        progressWhen: [L("Daily tasks with little pain", "فعالیت‌های روزانه با درد کم")],
      },
      {
        id: "strength",
        name: L("Strength", "تقویت"),
        typical: L("Usually 6–12 weeks", "معمولاً ۶ تا ۱۲ هفته"),
        goals: [L("Hip abductor, extensor and adductor strength", "قدرت دورکننده، بازکننده و نزدیک‌کننده لگن")],
        exercises: ["ex_side_plank_knees", "ex_single_leg_bridge", "ex_monster_walk", "ex_split_squat", "ex_copenhagen_short"],
        other: [],
        progressWhen: [L("Single-leg tasks with good control", "فعالیت‌های تک‌پا با کنترل خوب")],
      },
      {
        id: "return",
        name: L("Return to sport", "بازگشت به ورزش"),
        typical: L("Usually from month 3", "معمولاً از ماه ۳"),
        goals: [L("Sport-specific movement within symptom limits", "حرکات ویژه ورزش در محدوده علائم")],
        exercises: ["ex_single_leg_squat", "ex_balance_reach", "ex_hop_progression"],
        other: [],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, IHOT_HAGOS, PSFS],
    watchFor: [L("Mechanical locking or no improvement after 3 months: orthopaedic opinion", "قفل مکانیکی یا عدم بهبود پس از ۳ ماه: نظر ارتوپد")],
    references: [
      R("Enseki KR, et al. Hip Pain and Movement Dysfunction Associated With Nonarthritic Hip Joint Pain: A Revision. J Orthop Sports Phys Ther. 2023;53(7):CPG1–CPG70.", { pmid: "37383013", doi: "10.2519/jospt.2023.0302" }),
      R("Griffin DR, et al. The 2016 Warwick Agreement on femoroacetabular impingement syndrome (FAI syndrome): an international consensus statement. Br J Sports Med. 2016;50(19):1169–1176.", { pmid: "27629403", doi: "10.1136/bjsports-2016-096743" }),
      R("Kemp JL, et al. Physiotherapist-led treatment for young to middle-aged active adults with hip-related pain: consensus recommendations from the International Hip-related Pain Research Network, Zurich 2018. Br J Sports Med. 2020;54(9):504–511.", { pmid: "31732651", doi: "10.1136/bjsports-2019-101458" }),
    ],
  },
];

export const lowBackProtocols: Protocol[] = [
  {
    id: "lbp_nonspecific",
    region: "low-back",
    hypotheses: ["lb_nonspecific", "lb_sij"],
    title: L("Non-specific low back pain", "کمردرد غیراختصاصی"),
    summary: L(
      "Reassurance and advice to stay active, exercise therapy matched to preference, and a stratified approach (for example STarT Back); manual therapy only alongside exercise.",
      "اطمینان‌بخشی و توصیه به فعال ماندن، تمرین‌درمانی متناسب با ترجیح بیمار و رویکرد طبقه‌بندی‌شده (مثلاً STarT Back)؛ درمان دستی فقط همراه تمرین."
    ),
    principles: [
      L("No single exercise type is clearly superior; choose what the patient will do.", "هیچ نوع تمرینی به‌وضوح برتر نیست؛ تمرینی را انتخاب کنید که بیمار انجام می‌دهد."),
      L("Avoid bed rest; encourage normal activity and work.", "پرهیز از استراحت در بستر؛ تشویق به فعالیت و کار عادی."),
      L("Address fear, beliefs and sleep where relevant (higher-risk patients).", "در بیماران پرخطر، به ترس، باورها و خواب پرداخته شود."),
      L("Do not use TENS, traction, therapeutic ultrasound or lumbar braces as routine care (WHO 2023).", "TENS، کشش (تراکشن)، اولتراسوند درمانی و کمربند طبی به‌عنوان درمان روتین استفاده نشود (سازمان جهانی بهداشت، ۲۰۲۳)."),
    ],
    phases: [
      {
        id: "settle",
        name: L("Reassure and keep moving", "اطمینان‌بخشی و حفظ حرکت"),
        typical: L("Usually 1–2 weeks", "معمولاً ۱ تا ۲ هفته"),
        goals: [L("Reduce fear and pain", "کاهش ترس و درد"), L("Maintain daily activity", "حفظ فعالیت روزانه")],
        exercises: ["ex_pelvic_tilt", "ex_cat_camel", "ex_knee_to_chest", "ex_prone_press_up", "ex_walking_program"],
        other: [
          L("Choose movement direction by symptom response (flexion or extension)", "انتخاب جهت حرکت بر اساس پاسخ علائم (فلکشن یا اکستنشن)"),
          L("Manual therapy only as an adjunct to exercise", "درمان دستی فقط به‌عنوان مکمل تمرین"),
        ],
        progressWhen: [L("Can walk and sit for normal periods", "توانایی راه رفتن و نشستن به مدت معمول")],
      },
      {
        id: "strength",
        name: L("Graded exercise and conditioning", "تمرین تدریجی و آمادگی جسمانی"),
        typical: L("Usually 4–8 weeks", "معمولاً ۴ تا ۸ هفته"),
        goals: [L("Trunk endurance and confidence in movement", "استقامت تنه و اعتماد به حرکت")],
        exercises: ["ex_curl_up", "ex_bird_dog", "ex_side_plank_knees", "ex_dead_bug", "ex_glute_bridge", "ex_hip_hinge"],
        other: [L("Graded activity toward patient-chosen goals", "فعالیت تدریجی به سمت اهدافی که بیمار انتخاب کرده")],
        progressWhen: [L("Improved ODI or PSFS", "بهبود ODI یا PSFS")],
      },
      {
        id: "return",
        name: L("Return to full activity and self-management", "بازگشت به فعالیت کامل و خودمدیریتی"),
        typical: L("Usually from week 6", "معمولاً از هفته ۶"),
        goals: [L("Work, lifting and sport demands", "نیازهای کار، بلند کردن بار و ورزش"), L("Flare-up plan", "برنامه مدیریت عود")],
        exercises: ["ex_side_plank", "ex_split_squat", "ex_single_leg_bridge", "ex_walking_program"],
        other: [L("Regular physical activity of the patient's choice", "فعالیت بدنی منظم به انتخاب بیمار")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, ODI, STARTBACK],
    watchFor: [
      L("Saddle anaesthesia, bladder or bowel change: emergency referral", "بی‌حسی ناحیه زین، تغییر کنترل ادرار یا مدفوع: ارجاع اورژانسی"),
      L("Progressive neurological deficit, unexplained weight loss, fever or history of cancer", "نقص عصبی پیشرونده، کاهش وزن بی‌دلیل، تب یا سابقه سرطان"),
    ],
    references: [
      R("NICE. Low back pain and sciatica in over 16s: assessment and management (NG59). National Institute for Health and Care Excellence; 2016 (updated 2020).", { url: "https://www.nice.org.uk/guidance/ng59" }),
      R("George SZ, et al. Interventions for the Management of Acute and Chronic Low Back Pain: Revision 2021. J Orthop Sports Phys Ther. 2021;51(11):CPG1–CPG60.", { pmid: "34719942", doi: "10.2519/jospt.2021.0304" }),
      R("World Health Organization. WHO guideline for non-surgical management of chronic primary low back pain in adults in primary and community care settings. Geneva: WHO; 2023.", { url: "https://www.who.int/publications/i/item/9789240081789" }),
      R("Hill JC, et al. Comparison of stratified primary care management for low back pain with current best practice (STarT Back): a randomised controlled trial. Lancet. 2011;378(9802):1560–1571.", { pmid: "21963002", doi: "10.1016/S0140-6736(11)60937-9" }),
    ],
  },
  {
    id: "lumbar_radiculopathy",
    region: "low-back",
    hypotheses: ["lb_radiculopathy"],
    title: L("Lumbar radiculopathy (sciatica)", "رادیکولوپاتی کمری (سیاتیک)"),
    summary: L(
      "Most improve without surgery over weeks to months. Advice to stay active, exercise guided by symptom response and neural mobility, with close neurological monitoring.",
      "بیشتر بیماران طی چند هفته تا چند ماه بدون جراحی بهتر می‌شوند. توصیه به فعال ماندن، تمرین بر اساس پاسخ علائم و تحرک عصبی، همراه با پایش دقیق عصبی."
    ),
    principles: [
      L("Prefer movements that centralise or ease leg symptoms.", "حرکاتی ترجیح داده شوند که علائم پا را متمرکز یا کم می‌کنند."),
      L("Re-check strength, sensation and reflexes at each visit.", "قدرت، حس و رفلکس‌ها در هر جلسه دوباره بررسی شوند."),
      L("Do not offer traction or lumbar supports (NICE NG59).", "کشش (تراکشن) یا کمربند کمری پیشنهاد نشود (NICE NG59)."),
    ],
    phases: [
      {
        id: "settle",
        name: L("Settle leg symptoms", "آرام کردن علائم پا"),
        typical: L("Usually 2–6 weeks", "معمولاً ۲ تا ۶ هفته"),
        goals: [L("Centralise or reduce leg pain", "متمرکز یا کم کردن درد پا"), L("Stay active", "فعال ماندن")],
        exercises: ["ex_prone_press_up", "ex_knee_to_chest", "ex_sciatic_slider", "ex_walking_program"],
        other: [L("Positions of relief; short frequent walks", "وضعیت‌های تسکین‌دهنده؛ پیاده‌روی‌های کوتاه و مکرر")],
        progressWhen: [L("Leg pain less than back pain, or clearly reducing", "درد پا کمتر از درد کمر یا رو به کاهش واضح"), L("Stable neurological examination", "معاینه عصبی پایدار")],
      },
      {
        id: "strength",
        name: L("Graded strengthening", "تقویت تدریجی"),
        typical: L("Usually 4–8 weeks", "معمولاً ۴ تا ۸ هفته"),
        goals: [L("Trunk and lower-limb strength", "قدرت تنه و اندام تحتانی")],
        exercises: ["ex_bird_dog", "ex_dead_bug", "ex_glute_bridge", "ex_side_plank_knees", "ex_hip_hinge"],
        other: [],
        progressWhen: [L("Leg symptoms minimal with daily activity", "علائم پا در فعالیت روزانه ناچیز")],
      },
      {
        id: "return",
        name: L("Return to full activity", "بازگشت به فعالیت کامل"),
        typical: L("Usually from week 8", "معمولاً از هفته ۸"),
        goals: [L("Work and sport demands", "نیازهای کار و ورزش")],
        exercises: ["ex_side_plank", "ex_split_squat", "ex_single_leg_bridge"],
        other: [],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, ODI, PSFS],
    watchFor: [
      L("Progressive weakness (for example foot drop): urgent medical review", "ضعف پیشرونده (مثلاً افتادگی پا): ارجاع فوری پزشکی"),
      L("Saddle anaesthesia, bladder or bowel change: emergency referral", "بی‌حسی ناحیه زین، تغییر کنترل ادرار یا مدفوع: ارجاع اورژانسی"),
      L("Severe pain not settling after 6–12 weeks: specialist opinion", "درد شدید که پس از ۶ تا ۱۲ هفته آرام نشود: نظر متخصص"),
    ],
    references: [
      R("NICE. Low back pain and sciatica in over 16s: assessment and management (NG59). National Institute for Health and Care Excellence; 2016 (updated 2020).", { url: "https://www.nice.org.uk/guidance/ng59" }),
      R("George SZ, et al. Interventions for the Management of Acute and Chronic Low Back Pain: Revision 2021. J Orthop Sports Phys Ther. 2021;51(11):CPG1–CPG60.", { pmid: "34719942", doi: "10.2519/jospt.2021.0304" }),
    ],
  },
  {
    id: "lumbar_stenosis",
    region: "low-back",
    hypotheses: ["lb_stenosis"],
    title: L("Lumbar spinal stenosis", "تنگی کانال نخاعی کمری"),
    summary: L(
      "Education, flexion-biased exercise, walking or cycling conditioning and manual therapy; non-operative care can give outcomes similar to surgery for many patients.",
      "آموزش، تمرین با گرایش فلکشن، آمادگی با پیاده‌روی یا دوچرخه و درمان دستی؛ درمان غیرجراحی برای بسیاری از بیماران نتایجی نزدیک به جراحی دارد."
    ),
    principles: [
      L("Flexion usually eases symptoms; use it to build walking tolerance.", "فلکشن معمولاً علائم را کم می‌کند؛ از آن برای افزایش تحمل راه رفتن استفاده کنید."),
      L("Interval walking with rests, progressing distance.", "پیاده‌روی تناوبی با استراحت و افزایش تدریجی مسافت."),
    ],
    phases: [
      {
        id: "start",
        name: L("Education and flexion-based mobility", "آموزش و تحرک مبتنی بر فلکشن"),
        typical: L("Usually 2–4 weeks", "معمولاً ۲ تا ۴ هفته"),
        goals: [L("Understand symptom triggers and relief", "شناخت عوامل تشدید و تسکین علائم")],
        exercises: ["ex_knee_to_chest", "ex_pelvic_tilt", "ex_cat_camel", "ex_walking_program"],
        other: [L("Stationary cycling or walking with a trolley for conditioning", "دوچرخه ثابت یا پیاده‌روی با چرخ خرید برای آمادگی"), L("Manual therapy as an adjunct", "درمان دستی به‌عنوان مکمل")],
        progressWhen: [L("Walking time improving", "افزایش زمان راه رفتن")],
      },
      {
        id: "strength",
        name: L("Strength and walking tolerance", "تقویت و تحمل راه رفتن"),
        typical: L("Usually 6–8 weeks", "معمولاً ۶ تا ۸ هفته"),
        goals: [L("Hip and trunk strength", "قدرت لگن و تنه"), L("Longer walking distance", "مسافت راه رفتن بیشتر")],
        exercises: ["ex_curl_up", "ex_glute_bridge", "ex_sit_to_stand", "ex_ankle_balance"],
        other: [],
        progressWhen: [L("Walking distance meets daily needs", "مسافت راه رفتن پاسخگوی نیاز روزانه")],
      },
      {
        id: "maintain",
        name: L("Self-management", "خودمدیریتی"),
        typical: L("Ongoing", "ادامه‌دار"),
        goals: [L("Maintain activity and strength", "حفظ فعالیت و قدرت")],
        exercises: ["ex_walking_program", "ex_bird_dog", "ex_step_up"],
        other: [],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, ODI, PSFS],
    watchFor: [
      L("Progressive neurological deficit or cauda equina signs", "نقص عصبی پیشرونده یا علائم سندرم دم اسب"),
      L("Calf pain on walking relieved by standing still (exclude vascular claudication)", "درد ساق با راه رفتن که با ایستادن آرام می‌شود (رد لنگش عروقی)"),
    ],
    references: [
      R("Bussières A, et al. Non-surgical interventions for lumbar spinal stenosis leading to neurogenic claudication: a clinical practice guideline. J Pain. 2021;22(9):1015–1039.", { pmid: "33857615", doi: "10.1016/j.jpain.2021.03.147" }),
      R("Delitto A, et al. Surgery Versus Nonsurgical Treatment of Lumbar Spinal Stenosis: A Randomized Trial. Ann Intern Med. 2015;162(7):465–473.", { pmid: "25844995", doi: "10.7326/M14-1420" }),
      R("Schneider MJ, et al. Comparative Clinical Effectiveness of Nonsurgical Treatment Methods in Patients With Lumbar Spinal Stenosis: A Randomized Clinical Trial. JAMA Netw Open. 2019;2(1):e186828.", { pmid: "30646197", doi: "10.1001/jamanetworkopen.2018.6828" }),
    ],
  },
];
