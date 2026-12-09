import {
  BCTQ,
  GRIP_PINCH,
  NPRS,
  PAIN_FREE_GRIP,
  PRTEE,
  PSFS,
  QUICKDASH,
} from "@/lib/clinical/protocols/outcomes";
import { L, R, type Protocol } from "@/lib/clinical/protocols/types";

/*
 * Elbow and wrist/hand protocols (physio-protocols-5). Every reference was
 * checked against PubMed (PMID and DOI). Where the evidence for a component
 * is limited, the text says so. Like every protocol, these are drafts
 * awaiting clinical review, and the elbow and hand exercises they use are
 * still pending review in the library.
 */

export const elbowProtocols: Protocol[] = [
  {
    id: "lateral_elbow_tendinopathy",
    region: "elbow",
    hypotheses: ["e_lateral"],
    title: L("Lateral elbow tendinopathy", "تاندینوپاتی خارج آرنج (آرنج تنیس‌بازان)"),
    summary: L(
      "Education, load management and progressive wrist-extensor loading, with manual therapy such as elbow mobilisation with movement, are the core of care in the JOSPT guideline. In a randomised trial, physiotherapy beat wait-and-see at 6 weeks and most people in both groups had recovered by one year. Corticosteroid injection eased pain in the short term but led to more recurrence and worse one-year outcomes, so it should be used with caution.",
      "طبق گایدلاین JOSPT، آموزش، مدیریت بار و بارگذاری تدریجی اکستانسورهای مچ، همراه با درمان دستی مانند موبیلیزاسیون آرنج با حرکت، هسته درمان است. در یک کارآزمایی تصادفی، فیزیوتراپی در ۶ هفته از «صبر و انتظار» بهتر بود و بیشتر افراد هر دو گروه تا یک سال بهبود یافتند. تزریق کورتون درد را کوتاه‌مدت کم کرد ولی عود بیشتر و نتیجه یک‌ساله بدتری داشت؛ بنابراین باید با احتیاط استفاده شود."
    ),
    principles: [
      L("Explain that the tendon tolerates graded load and that recovery often takes months.", "توضیح دهید که تاندون بار تدریجی را تحمل می‌کند و بهبود اغلب چند ماه طول می‌کشد."),
      L("Keep exercise pain within an agreed limit that settles by the next morning.", "درد حین تمرین در حد توافق‌شده بماند و تا صبح روز بعد آرام شود."),
      L("Screen the neck, the radial nerve and the shoulder; treat shoulder and scapular weakness when found.", "گردن، عصب رادیال و شانه بررسی شوند؛ در صورت ضعف شانه و کتف، درمان شود."),
      L("A counterforce brace or wrist orthosis may help comfort during activity but is not a stand-alone treatment.", "بریس فشاری یا اسپلینت مچ ممکن است حین فعالیت راحتی بدهد، ولی درمان مستقل نیست."),
    ],
    phases: [
      {
        id: "settle",
        name: L("Settle and start loading", "آرام کردن و شروع بارگذاری"),
        typical: L("Often 0–2 weeks", "اغلب ۰ تا ۲ هفته"),
        goals: [L("Reduce pain with daily tasks", "کاهش درد در کارهای روزمره"), L("Begin tolerable tendon loading", "شروع بارگذاری قابل‌تحمل تاندون")],
        exercises: ["ex_wrist_ext_isometric", "ex_scap_retraction"],
        other: [
          L("Modify provoking tasks: lift with the palm up, use thicker handles, take breaks from sustained gripping", "اصلاح فعالیت‌های تحریک‌کننده: بلند کردن با کف دست رو به بالا، دسته‌های ضخیم‌تر، استراحت در گرفتن‌های طولانی"),
          L("Elbow mobilisation with movement or other manual therapy if it gives immediate pain-free grip gains", "موبیلیزاسیون آرنج با حرکت یا سایر درمان‌های دستی اگر فوراً قدرت گرفتن بدون درد را بیشتر کند"),
          L("Rigid taping can be tried for short-term relief", "تیپ غیرکشی را می‌توان برای تسکین کوتاه‌مدت امتحان کرد"),
        ],
        progressWhen: [L("Isometric holds with pain at or below the agreed limit, settled by the next morning", "نگه داشتن ایزومتریک با درد در حد توافق‌شده یا کمتر که تا صبح روز بعد آرام شود")],
      },
      {
        id: "load",
        name: L("Progressive tendon loading", "بارگذاری تدریجی تاندون"),
        typical: L("Usually 2–8 weeks", "معمولاً ۲ تا ۸ هفته"),
        goals: [L("Increase wrist-extensor and grip strength", "افزایش قدرت اکستانسورهای مچ و گرفتن"), L("Improve shoulder and scapular control when impaired", "بهبود کنترل شانه و کتف در صورت اختلال")],
        exercises: ["ex_grip_strength", "ex_wrist_ext_eccentric", "ex_forearm_rotation", "ex_row_band", "ex_er_band"],
        other: [L("Increase load before speed; progress one variable at a time", "ابتدا بار و سپس سرعت افزایش یابد؛ هر بار فقط یک متغیر")],
        progressWhen: [
          L("Pain-free grip clearly improving toward the other side", "قدرت گرفتن بدون درد به‌وضوح در حال نزدیک شدن به سمت دیگر"),
          L("PRTEE improving", "بهبود PRTEE"),
        ],
      },
      {
        id: "function",
        name: L("Work and sport loading", "بارگذاری کاری و ورزشی"),
        typical: L("From about week 8", "از حدود هفته ۸"),
        goals: [L("Return to the provoking work, tool or racquet tasks", "بازگشت به کار، ابزار یا ورزش راکتی تحریک‌کننده"), L("Reduce recurrence", "کاهش عود")],
        exercises: ["ex_wrist_ext_eccentric", "ex_forearm_rotation", "ex_grip_strength", "ex_prone_t"],
        other: [L("Graded exposure to the real task, then a maintenance program", "مواجهه تدریجی با فعالیت واقعی و سپس برنامه نگهداری")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, PRTEE, PAIN_FREE_GRIP, PSFS],
    watchFor: [
      L("Neck pain or arm tingling: screen for cervical radiculopathy", "درد گردن یا گزگز دست: بررسی رادیکولوپاتی گردنی"),
      L("Recent corticosteroid injection: short-term relief is common, but so is relapse; keep loading gradual", "تزریق کورتون اخیر: تسکین کوتاه‌مدت شایع است ولی عود هم شایع است؛ بارگذاری تدریجی بماند"),
      L("Little change after about 3 months of good adherence: review the diagnosis and consider referral", "تغییر کم پس از حدود ۳ ماه پایبندی خوب: بازنگری تشخیص و بررسی ارجاع"),
    ],
    references: [
      R("Lucado AM, et al. Lateral Elbow Pain and Muscle Function Impairments: Clinical Practice Guidelines. J Orthop Sports Phys Ther. 2022;52(12):CPG1–CPG111.", { pmid: "36453071", doi: "10.2519/jospt.2022.0302" }),
      R("Bisset L, et al. Mobilisation with movement and exercise, corticosteroid injection, or wait and see for tennis elbow: randomised trial. BMJ. 2006;333(7575):939.", { pmid: "17012266", doi: "10.1136/bmj.38961.584653.AE" }),
      R("Coombes BK, et al. Effect of corticosteroid injection, physiotherapy, or both on clinical outcomes in patients with unilateral lateral epicondylalgia: a randomized controlled trial. JAMA. 2013;309(5):461–469.", { pmid: "23385272", doi: "10.1001/jama.2013.129" }),
    ],
  },
];

export const wristHandProtocols: Protocol[] = [
  {
    id: "carpal_tunnel",
    region: "wrist-hand",
    hypotheses: ["w_cts"],
    title: L("Carpal tunnel syndrome (mild to moderate)", "سندرم تونل کارپ (خفیف تا متوسط)"),
    summary: L(
      "For mild to moderate carpal tunnel syndrome, a neutral night wrist orthosis with education is the usual first step; manual therapy to the neck and upper limb may give short-term benefit. Evidence for exercise and nerve-gliding programs is limited and of very low quality, so they are optional comfort measures. Constant numbness, weakness or thenar wasting fall outside this protocol and need medical and nerve-conduction assessment.",
      "در سندرم تونل کارپ خفیف تا متوسط، اسپلینت شبانه مچ در وضعیت خنثی همراه با آموزش، معمولاً قدم اول است؛ درمان دستی گردن و اندام فوقانی ممکن است فایده کوتاه‌مدت داشته باشد. شواهد برنامه‌های تمرینی و لغزاندن عصب محدود و با کیفیت بسیار پایین است، بنابراین فقط اقدام اختیاری برای راحتی هستند. بی‌حسی دائم، ضعف یا تحلیل عضلات زیر شست خارج از این پروتکل است و ارزیابی پزشکی و نوار عصب لازم دارد."
    ),
    principles: [
      L("Confirm the picture is mild to moderate: intermittent symptoms, no constant numbness or thenar weakness.", "تأیید شود که تصویر خفیف تا متوسط است: علائم متناوب، بدون بی‌حسی دائم یا ضعف عضلات زیر شست."),
      L("Rule out a neck source and, with bilateral hand clumsiness, cervical myelopathy.", "منشأ گردنی رد شود و در صورت بی‌مهارتی هر دو دست، میلوپاتی گردنی بررسی شود."),
      L("Ask about diabetes, thyroid disease, pregnancy and inflammatory arthritis, which can contribute.", "درباره دیابت، بیماری تیروئید، بارداری و آرتریت التهابی که می‌توانند نقش داشته باشند، سؤال شود."),
    ],
    phases: [
      {
        id: "orthosis",
        name: L("Night orthosis and education", "اسپلینت شبانه و آموزش"),
        typical: L("Usually 0–4 weeks", "معمولاً ۰ تا ۴ هفته"),
        goals: [L("Fewer night symptoms", "کاهش علائم شبانه"), L("Understand provoking postures and tasks", "شناخت وضعیت‌ها و فعالیت‌های تحریک‌کننده")],
        exercises: ["ex_tendon_gliding"],
        other: [
          L("Prefabricated wrist orthosis in a neutral position, worn at night", "اسپلینت آماده مچ در وضعیت خنثی، در طول شب"),
          L("Avoid sustained end-range wrist flexion or extension and prolonged forceful gripping", "پرهیز از خم یا باز نگه داشتن طولانی مچ در انتهای دامنه و گرفتن پرفشار طولانی"),
          L("Manual therapy to the neck and upper limb may be added for short-term relief", "درمان دستی گردن و اندام فوقانی برای تسکین کوتاه‌مدت قابل افزودن است"),
        ],
        progressWhen: [L("Night symptoms reducing and no new sensory or motor loss", "کاهش علائم شبانه و نبود کاهش حس یا قدرت جدید")],
      },
      {
        id: "mobility",
        name: L("Mobility and graded hand use", "تحرک و استفاده تدریجی از دست"),
        typical: L("Usually 4–8 weeks", "معمولاً ۴ تا ۸ هفته"),
        goals: [L("Comfortable hand use at work and home", "استفاده راحت از دست در کار و خانه")],
        exercises: ["ex_tendon_gliding", "ex_grip_strength"],
        other: [
          L("Nerve gliding only if it clearly eases symptoms; evidence is conflicting", "لغزاندن عصب فقط اگر به‌وضوح علائم را کم کند؛ شواهد متناقض است"),
          L("Work-station and tool review", "بررسی ایستگاه کاری و ابزار"),
        ],
        progressWhen: [L("Boston questionnaire symptom score improving", "بهبود نمره علائم پرسشنامه بوستون")],
      },
      {
        id: "review",
        name: L("Self-management and review", "خودمدیریتی و ارزیابی مجدد"),
        typical: L("From about week 8", "از حدود هفته ۸"),
        goals: [L("Keep symptoms controlled with self-management", "کنترل علائم با خودمدیریتی")],
        exercises: ["ex_grip_strength", "ex_thumb_opposition"],
        other: [L("No clear improvement after a trial of conservative care: refer for medical review and nerve-conduction testing", "نبود بهبود روشن پس از دوره درمان محافظه‌کارانه: ارجاع برای ارزیابی پزشکی و نوار عصب")],
        progressWhen: [],
      },
    ],
    outcomes: [BCTQ, NPRS, QUICKDASH],
    watchFor: [
      L("Constant numbness, thenar wasting or weakness, or rapid worsening: medical referral", "بی‌حسی دائم، تحلیل یا ضعف عضلات زیر شست، یا بدتر شدن سریع: ارجاع پزشکی"),
      L("Symptoms in both hands with clumsiness or gait change: screen for cervical myelopathy", "علائم هر دو دست همراه با بی‌مهارتی یا تغییر راه رفتن: بررسی میلوپاتی گردنی"),
      L("Symptoms beyond the median nerve area: reconsider the neck, ulnar nerve or polyneuropathy", "علائم خارج از ناحیه عصب مدین: بازنگری گردن، عصب اولنار یا پلی‌نوروپاتی"),
    ],
    references: [
      R("Erickson M, et al. Hand Pain and Sensory Deficits: Carpal Tunnel Syndrome: Revision 2026. J Orthop Sports Phys Ther. 2026;56(4):CPG1–CPG79.", { pmid: "41919928", doi: "10.2519/jospt.2026.0301" }),
      R("Erickson M, et al. Hand Pain and Sensory Deficits: Carpal Tunnel Syndrome. J Orthop Sports Phys Ther. 2019;49(5):CPG1–CPG85.", { pmid: "31039690", doi: "10.2519/jospt.2019.0301" }),
      R("Page MJ, et al. Splinting for carpal tunnel syndrome. Cochrane Database Syst Rev. 2012;(7):CD010003.", { pmid: "22786532", doi: "10.1002/14651858.CD010003" }),
      R("Page MJ, et al. Exercise and mobilisation interventions for carpal tunnel syndrome. Cochrane Database Syst Rev. 2012;(6):CD009899.", { pmid: "22696387", doi: "10.1002/14651858.CD009899" }),
    ],
  },
  {
    id: "de_quervain",
    region: "wrist-hand",
    hypotheses: ["w_dequervain"],
    title: L("De Quervain tenosynovitis", "تنوسینوویت دکروون"),
    summary: L(
      "A forearm-based thumb orthosis and activity modification are the usual physiotherapy measures. Corticosteroid injection by a doctor is the most effective conservative option, and a thumb splint added to injection works better than either alone (moderate evidence). Evidence for exercise is limited, so later loading is based on clinical reasoning.",
      "اسپلینت شست بر پایه ساعد و اصلاح فعالیت، اقدامات معمول فیزیوتراپی هستند. تزریق کورتون توسط پزشک مؤثرترین گزینه محافظه‌کارانه است و افزودن اسپلینت شست به تزریق بهتر از هر کدام به‌تنهایی است (شواهد متوسط). شواهد تمرین درمانی محدود است، بنابراین بارگذاری مراحل بعد بر استدلال بالینی تکیه دارد."
    ),
    principles: [
      L("Discuss injection with the doctor when pain is severe or not settling with an orthosis.", "وقتی درد شدید است یا با اسپلینت آرام نمی‌شود، تزریق با پزشک مطرح شود."),
      L("Reduce repeated thumb movement with the wrist turned toward the little finger, for example when lifting a baby.", "حرکت تکراری شست همراه با کج کردن مچ به سمت انگشت کوچک کم شود، مثلاً هنگام بغل کردن نوزاد."),
      L("Distinguish from thumb-base osteoarthritis and superficial radial nerve irritation.", "از آرتروز قاعده شست و تحریک شاخه سطحی عصب رادیال افتراق داده شود."),
    ],
    phases: [
      {
        id: "protect",
        name: L("Protect and settle", "محافظت و آرام کردن"),
        typical: L("Usually 0–3 weeks", "معمولاً ۰ تا ۳ هفته"),
        goals: [L("Reduce pain at the radial wrist", "کاهش درد سمت شست مچ")],
        exercises: ["ex_tendon_gliding"],
        other: [
          L("Forearm-based thumb spica orthosis for provoking activities and, if needed, at night", "اسپلینت شست بر پایه ساعد هنگام فعالیت‌های تحریک‌کننده و در صورت نیاز شب‌ها"),
          L("Advice on lifting and holding techniques", "آموزش روش‌های بلند کردن و نگه داشتن"),
        ],
        progressWhen: [L("Pain at rest settled and Finkelstein test less provocative", "آرام شدن درد در استراحت و تحریک کمتر با تست فینکلشتاین")],
      },
      {
        id: "restore",
        name: L("Restore range and gentle strength", "بازگرداندن دامنه و قدرت ملایم"),
        typical: L("Usually 3–6 weeks", "معمولاً ۳ تا ۶ هفته"),
        goals: [L("Pain-limited thumb and wrist range", "دامنه شست و مچ در حد درد"), L("Begin pain-free strengthening", "شروع تقویت بدون درد")],
        exercises: ["ex_thumb_opposition", "ex_wrist_ext_isometric", "ex_grip_strength"],
        other: [L("Wean the orthosis gradually during daily tasks", "کنار گذاشتن تدریجی اسپلینت در کارهای روزمره")],
        progressWhen: [L("Daily tasks with little pain without the orthosis", "انجام کارهای روزمره با درد کم بدون اسپلینت")],
      },
      {
        id: "load",
        name: L("Functional loading", "بارگذاری عملکردی"),
        typical: L("From about week 6", "از حدود هفته ۶"),
        goals: [L("Return to lifting, carrying and work tasks", "بازگشت به بلند کردن، حمل و کارهای شغلی")],
        exercises: ["ex_grip_strength", "ex_forearm_rotation", "ex_wrist_ext_eccentric"],
        other: [L("Gradual return to the provoking task", "بازگشت تدریجی به فعالیت تحریک‌کننده")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, QUICKDASH, PSFS],
    watchFor: [
      L("No improvement with orthosis and injection: discuss a surgical opinion", "عدم بهبود با اسپلینت و تزریق: مشورت جراحی مطرح شود"),
      L("Numbness or burning over the back of the thumb: consider superficial radial nerve irritation", "بی‌حسی یا سوزش پشت شست: تحریک شاخه سطحی عصب رادیال مطرح شود"),
      L("Swelling of several joints or long morning stiffness: screen for inflammatory arthritis", "تورم چند مفصل یا خشکی صبحگاهی طولانی: بررسی آرتریت التهابی"),
    ],
    references: [
      R("Huisstede BM, et al. Effectiveness of Conservative, Surgical, and Postsurgical Interventions for Trigger Finger, Dupuytren Disease, and De Quervain Disease: A Systematic Review. Arch Phys Med Rehabil. 2018;99(8):1635–1649.e21.", { pmid: "28860097", doi: "10.1016/j.apmr.2017.07.014" }),
      R("Abi-Rafeh J, et al. Conservative Management of de Quervain Stenosing Tenosynovitis: Review and Presentation of Treatment Algorithm. Plast Reconstr Surg. 2020;146(1):105–126.", { pmid: "32590652", doi: "10.1097/PRS.0000000000006901" }),
    ],
  },
  {
    id: "thumb_base_oa",
    region: "wrist-hand",
    hypotheses: ["w_thumb_oa"],
    title: L("Thumb-base (CMC) osteoarthritis", "آرتروز قاعده شست (مفصل CMC)"),
    summary: L(
      "EULAR and ACR guidelines recommend education, joint protection and assistive devices, hand exercise and orthoses for thumb-base osteoarthritis; the ACR strongly recommends a first CMC orthosis. In a large UK trial, adding a thumb splint gave no extra benefit over high-quality therapist-supported self-management, so an orthosis is an option to discuss rather than a requirement.",
      "گایدلاین‌های EULAR و ACR برای آرتروز قاعده شست، آموزش، محافظت از مفصل و وسایل کمکی، تمرین دست و اسپلینت را توصیه می‌کنند؛ ACR اسپلینت مفصل CMC اول را قویاً توصیه کرده است. در یک کارآزمایی بزرگ در بریتانیا، افزودن اسپلینت شست به خودمدیریتی باکیفیت با حمایت درمانگر فایده اضافه‌ای نداشت؛ بنابراین اسپلینت گزینه‌ای برای گفت‌وگو است نه الزام."
    ),
    principles: [
      L("Agree goals with the patient and share decisions about orthoses and devices.", "اهداف با بیمار توافق شود و درباره اسپلینت و وسایل کمکی تصمیم مشترک گرفته شود."),
      L("Exercise regularly within a comfortable range; pain should settle within a day.", "تمرین منظم در دامنه راحت؛ درد باید ظرف یک روز آرام شود."),
      L("Follow up over time; consider a surgical opinion only when conservative care has not helped enough.", "پیگیری در طول زمان؛ مشورت جراحی فقط وقتی که درمان محافظه‌کارانه کافی نبوده است."),
    ],
    phases: [
      {
        id: "educate",
        name: L("Education and joint protection", "آموزش و محافظت از مفصل"),
        typical: L("Usually 0–4 weeks", "معمولاً ۰ تا ۴ هفته"),
        goals: [L("Understand the condition and pacing", "شناخت بیماری و تنظیم فعالیت"), L("Reduce pain in key tasks", "کاهش درد در فعالیت‌های کلیدی")],
        exercises: ["ex_thumb_opposition", "ex_tendon_gliding"],
        other: [
          L("Assistive devices: jar openers, thick-handled tools, key turners", "وسایل کمکی: درباز‌کن، ابزار دسته‌ضخیم، کلیدگردان"),
          L("Thumb orthosis for painful activities if the patient wants to try it", "اسپلینت شست برای فعالیت‌های دردناک اگر بیمار مایل به امتحان باشد"),
          L("Heat before exercise if it helps", "گرما پیش از تمرین در صورت کمک"),
        ],
        progressWhen: [L("Exercises done regularly with pain settling within a day", "انجام منظم تمرین‌ها با دردی که ظرف یک روز آرام می‌شود")],
      },
      {
        id: "strengthen",
        name: L("Hand strength and control", "قدرت و کنترل دست"),
        typical: L("Usually 4–12 weeks", "معمولاً ۴ تا ۱۲ هفته"),
        goals: [L("Grip and pinch strength", "قدرت گرفتن و گرفتن نوک‌انگشتی"), L("Thumb stability in a rounded position", "ثبات شست در وضعیت حلقه‌ای")],
        exercises: ["ex_thumb_opposition", "ex_grip_strength", "ex_wrist_ext_isometric"],
        other: [L("Avoid hard key pinch; use an open-hand grip where possible", "پرهیز از فشار محکم بین شست و کنار انگشت اشاره؛ تا حد امکان گرفتن با دست باز")],
        progressWhen: [L("Grip and pinch improving with acceptable pain", "بهبود قدرت گرفتن و گرفتن نوک‌انگشتی با درد قابل‌قبول")],
      },
      {
        id: "maintain",
        name: L("Long-term self-management", "خودمدیریتی بلندمدت"),
        typical: L("From about week 12", "از حدود هفته ۱۲"),
        goals: [L("Keep function with a home program", "حفظ عملکرد با برنامه خانگی")],
        exercises: ["ex_grip_strength", "ex_thumb_opposition"],
        other: [L("Periodic review of pain, function and devices", "ارزیابی دوره‌ای درد، عملکرد و وسایل کمکی")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, QUICKDASH, GRIP_PINCH],
    watchFor: [
      L("Swelling of several joints or morning stiffness longer than 30 minutes: screen for inflammatory arthritis", "تورم چند مفصل یا خشکی صبحگاهی بیش از ۳۰ دقیقه: بررسی آرتریت التهابی"),
      L("Persistent severe pain and loss of function despite conservative care: surgical opinion", "درد شدید پایدار و افت عملکرد با وجود درمان محافظه‌کارانه: مشورت جراحی"),
      L("Pain with snuffbox tenderness after a fall: exclude scaphoid fracture", "درد همراه با حساسیت انفیه‌دان پس از زمین خوردن: رد شکستگی اسکافوئید"),
    ],
    references: [
      R("Kloppenburg M, et al. 2018 update of the EULAR recommendations for the management of hand osteoarthritis. Ann Rheum Dis. 2019;78(1):16–24.", { pmid: "30154087", doi: "10.1136/annrheumdis-2018-213826" }),
      R("Kolasinski SL, et al. 2019 American College of Rheumatology/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee. Arthritis Care Res (Hoboken). 2020;72(2):149–162.", { pmid: "31908149", doi: "10.1002/acr.24131" }),
      R("Adams J, et al. The clinical and cost effectiveness of splints for thumb base osteoarthritis: a randomized controlled clinical trial. Rheumatology (Oxford). 2021;60(6):2862–2877.", { pmid: "33254239", doi: "10.1093/rheumatology/keaa726" }),
      R("Hamasaki T, et al. Efficacy of Nonsurgical Interventions for Trapeziometacarpal (Thumb Base) Osteoarthritis: A Systematic Review. Arthritis Care Res (Hoboken). 2020;72(12):1719–1735.", { pmid: "31600038", doi: "10.1002/acr.24084" }),
    ],
  },
];
