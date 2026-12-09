import {
  ADDUCTOR_SQUEEZE,
  FAAM,
  HAGOS,
  HAMSTRING_LSI,
  HEEL_RAISE,
  LEFS,
  NPRS,
  PSFS,
  SHOULDER_ROM,
  SPADI,
  VISA_A,
  WOSI,
} from "@/lib/clinical/protocols/outcomes";
import { L, R, type Protocol } from "@/lib/clinical/protocols/types";

/*
 * Protocols added in the 2026 expansion (physio-protocols-5) for common
 * outpatient conditions that already had, or now have, a knowledge-base
 * hypothesis. Every reference was checked against PubMed (PMID and DOI).
 * Where the evidence is mainly expert consensus or cohort data, the summary
 * says so. Like every protocol, these are drafts awaiting clinical review.
 */

export const additionalShoulderProtocols: Protocol[] = [
  {
    id: "rc_tear_nonop",
    region: "shoulder",
    hypotheses: ["s_cuff_tear"],
    title: L("Atraumatic full-thickness rotator cuff tear (non-operative)", "پارگی تمام‌ضخامت آتروماتیک روتاتور کاف (درمان غیرجراحی)"),
    summary: L(
      "For an atraumatic (degenerative) full-thickness tear, a structured exercise program is a reasonable first treatment: in the MOON cohort about three in four patients avoided surgery at 2 years, and those who chose surgery mostly did so between weeks 6 and 12. An acute traumatic tear with sudden loss of function needs prompt orthopaedic review instead.",
      "برای پارگی تمام‌ضخامت آتروماتیک (دژنراتیو)، برنامه تمرینی ساختارمند درمان اول منطقی است: در کوهورت MOON حدود سه نفر از هر چهار بیمار تا ۲ سال به جراحی نیاز پیدا نکردند و بیشتر کسانی که جراحی را انتخاب کردند بین هفته ۶ تا ۱۲ تصمیم گرفتند. پارگی حاد تروماتیک با از دست رفتن ناگهانی عملکرد، به‌جای آن نیازمند ارجاع سریع ارتوپدی است."
    ),
    principles: [
      L("Confirm the tear is atraumatic; acute traumatic tears go to early orthopaedic review.", "آتروماتیک بودن پارگی را تأیید کنید؛ پارگی حاد تروماتیک برای بررسی زودهنگام ارتوپدی ارجاع شود."),
      L("Re-assess at 6 and 12 weeks: improving, continue; not improving, discuss surgical opinion.", "در هفته ۶ و ۱۲ ارزیابی مجدد شود: در صورت بهبود، ادامه؛ در صورت عدم بهبود، مشورت جراحی مطرح شود."),
      L("Train the remaining cuff, deltoid and scapular muscles; progress range before load.", "عضلات باقی‌مانده روتاتور کاف، دلتوئید و کتف تقویت شوند؛ ابتدا دامنه و سپس بار پیشرفت کند."),
    ],
    phases: [
      {
        id: "range",
        name: L("Range and pain control", "دامنه حرکتی و کنترل درد"),
        typical: L("Usually 0–6 weeks", "معمولاً ۰ تا ۶ هفته"),
        goals: [L("Restore passive and active-assisted range", "بازگرداندن دامنه پاسیو و فعال-کمکی"), L("Reduce night pain", "کاهش درد شبانه")],
        exercises: ["ex_pendulum", "ex_shoulder_flexion_aaro", "ex_scap_retraction", "ex_ext_rotation"],
        other: [
          L("Education about the natural history and the 6- and 12-week review points", "آموزش درباره سیر طبیعی و نقاط ارزیابی هفته ۶ و ۱۲"),
          L("Posterior capsule and soft-tissue mobilisation if range is limited", "موبیلیزاسیون کپسول خلفی و بافت نرم در صورت محدودیت دامنه"),
        ],
        progressWhen: [L("Near-full passive range with little pain", "دامنه پاسیو تقریباً کامل با درد کم")],
      },
      {
        id: "strength",
        name: L("Cuff, deltoid and scapular strength", "تقویت روتاتور کاف، دلتوئید و کتف"),
        typical: L("Usually 6–12 weeks", "معمولاً ۶ تا ۱۲ هفته"),
        goals: [L("Strength below and then at shoulder height", "قدرت زیر سطح شانه و سپس در سطح شانه")],
        exercises: ["ex_er_band", "ex_ir_band", "ex_row_band", "ex_sidelying_er", "ex_scap_control", "ex_wall_pushup_plus"],
        other: [],
        progressWhen: [L("Improving SPADI and active elevation at the 12-week review", "بهبود SPADI و بالا بردن فعال در ارزیابی هفته ۱۲")],
      },
      {
        id: "function",
        name: L("Function and maintenance", "عملکرد و نگهداری"),
        typical: L("From about week 12", "از حدود هفته ۱۲"),
        goals: [L("Daily and overhead tasks the patient needs", "فعالیت‌های روزمره و بالای سری که بیمار نیاز دارد")],
        exercises: ["ex_prone_t", "ex_er_band", "ex_wall_pushup_plus"],
        other: [L("Continue a home program at least twice weekly", "ادامه برنامه خانگی دست‌کم دو بار در هفته")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, SPADI, SHOULDER_ROM],
    watchFor: [
      L("Acute traumatic loss of elevation or external rotation: prompt orthopaedic referral", "از دست رفتن حاد بالا بردن یا چرخش خارجی پس از ضربه: ارجاع سریع ارتوپدی"),
      L("No meaningful improvement by 12 weeks: discuss a surgical opinion", "عدم بهبود معنادار تا هفته ۱۲: مشورت جراحی مطرح شود"),
      L("Progressive weakness or a new lag sign", "ضعف پیشرونده یا علامت تأخیر (lag) جدید"),
    ],
    references: [
      R("Kuhn JE, et al. Effectiveness of physical therapy in treating atraumatic full-thickness rotator cuff tears: a multicenter prospective cohort study. J Shoulder Elbow Surg. 2013;22(10):1371–1379.", { pmid: "23540577", doi: "10.1016/j.jse.2013.01.026" }),
      R("Desmeules F, et al. Rotator Cuff Tendinopathy Diagnosis, Nonsurgical Medical Care, and Rehabilitation: A Clinical Practice Guideline. J Orthop Sports Phys Ther. 2025;55(4):235–274.", { pmid: "40165544", doi: "10.2519/jospt.2025.13182" }),
      R("Lowry V, et al. A Systematic Review of Clinical Practice Guidelines on the Diagnosis and Management of Various Shoulder Disorders. Arch Phys Med Rehabil. 2024;105(2):411–426.", { pmid: "37832814", doi: "10.1016/j.apmr.2023.09.022" }),
    ],
  },
  {
    id: "shoulder_instability",
    region: "shoulder",
    hypotheses: ["s_instability"],
    title: L("Anterior shoulder instability (non-operative)", "بی‌ثباتی قدامی شانه (درمان غیرجراحی)"),
    summary: L(
      "After a first anterior dislocation, rehabilitation restores range, rotator cuff and scapular strength and confidence. Recurrence risk depends on age, sport (collision and overhead), bone loss, hyperlaxity and the number of events, so young athletes in high-demand sport should also get a surgical opinion. The evidence is mainly consensus and small trials.",
      "پس از اولین دررفتگی قدامی، توان‌بخشی دامنه، قدرت روتاتور کاف و کتف و اعتماد به شانه را بازمی‌گرداند. خطر عود به سن، نوع ورزش (برخوردی و بالای سر)، از دست رفتن استخوان، شلی مفصلی و تعداد دفعات بستگی دارد؛ بنابراین ورزشکاران جوان در ورزش‌های پرتقاضا باید نظر جراح را هم بگیرند. شواهد عمدتاً اجماع متخصصان و کارآزمایی‌های کوچک است."
    ),
    principles: [
      L("Screen for nerve injury (axillary), fracture and cuff tear after a dislocation.", "پس از دررفتگی، آسیب عصب (آگزیلاری)، شکستگی و پارگی روتاتور کاف بررسی شود."),
      L("Discuss recurrence risk factors and surgical opinion with young, high-demand athletes.", "عوامل خطر عود و مشورت جراحی با ورزشکاران جوان و پرتقاضا مطرح شود."),
      L("Return to sport by criteria: full range, strength, no apprehension and confidence.", "بازگشت به ورزش بر اساس معیار: دامنه کامل، قدرت، نبود ترس و اعتماد به شانه."),
    ],
    phases: [
      {
        id: "protect",
        name: L("Protection and early control", "محافظت و کنترل اولیه"),
        typical: L("Usually 0–3 weeks", "معمولاً ۰ تا ۳ هفته"),
        goals: [L("Settle pain", "آرام کردن درد"), L("Range short of the apprehension position", "دامنه حرکتی پیش از وضعیت ترس (ابداکشن و چرخش خارجی)")],
        exercises: ["ex_pendulum", "ex_scap_retraction", "ex_ext_rotation", "ex_scap_control"],
        other: [
          L("Short sling use for comfort only, as advised by the treating doctor", "استفاده کوتاه از آویز فقط برای راحتی، طبق نظر پزشک معالج"),
          L("Avoid combined abduction and external rotation early", "پرهیز از ترکیب ابداکشن و چرخش خارجی در مراحل اول"),
        ],
        progressWhen: [L("Pain-free isometrics and comfortable range below shoulder height", "ایزومتریک بدون درد و دامنه راحت زیر سطح شانه")],
      },
      {
        id: "strength",
        name: L("Dynamic stability and strength", "ثبات پویا و تقویت"),
        typical: L("Usually 3–10 weeks", "معمولاً ۳ تا ۱۰ هفته"),
        goals: [L("Rotator cuff and scapular strength", "قدرت روتاتور کاف و کتف"), L("Control toward end range", "کنترل به سمت انتهای دامنه")],
        exercises: ["ex_er_band", "ex_ir_band", "ex_row_band", "ex_sidelying_er", "ex_wall_pushup_plus"],
        other: [L("Proprioceptive and closed-chain training", "تمرین حس عمقی و زنجیره بسته")],
        progressWhen: [L("Strength close to the other side; little or no apprehension", "قدرت نزدیک به سمت مقابل؛ ترس کم یا بدون ترس")],
      },
      {
        id: "return",
        name: L("Sport-specific and return to play", "تمرین اختصاصی ورزش و بازگشت"),
        typical: L("Often from 10–12 weeks", "اغلب از هفته ۱۰ تا ۱۲"),
        goals: [L("Overhead, contact and throwing demands", "نیازهای بالای سر، برخوردی و پرتابی")],
        exercises: ["ex_prone_t", "ex_er_band", "ex_scap_control"],
        other: [L("Address fear and confidence before return", "پرداختن به ترس و اعتماد به شانه پیش از بازگشت")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, WOSI, SHOULDER_ROM],
    watchFor: [
      L("Numbness over the lateral shoulder or deltoid weakness (axillary nerve)", "بی‌حسی روی شانه یا ضعف دلتوئید (عصب آگزیلاری)"),
      L("Recurrent dislocation or subluxation: orthopaedic review", "دررفتگی یا نیمه‌دررفتگی مجدد: بررسی ارتوپدی"),
      L("Age over 40 with weakness after dislocation: exclude rotator cuff tear", "سن بالای ۴۰ با ضعف پس از دررفتگی: رد پارگی روتاتور کاف"),
    ],
    references: [
      R("Hurley ET, et al. Anterior Shoulder Instability Part I—Diagnosis, Nonoperative Management, and Bankart Repair—An International Consensus Statement. Arthroscopy. 2022;38(2):214–223.", { pmid: "34332055", doi: "10.1016/j.arthro.2021.07.022" }),
      R("Matache BA, et al. Anterior Shoulder Instability Part III—Revision Surgery, Rehabilitation and Return to Play, and Clinical Follow-Up—An International Consensus Statement. Arthroscopy. 2022;38(2):234–242.", { pmid: "34332051", doi: "10.1016/j.arthro.2021.07.019" }),
      R("Godin J, Sekiya JK. Systematic review of rehabilitation versus operative stabilization for the treatment of first-time anterior shoulder dislocations. Sports Health. 2010;2(2):156–165.", { pmid: "23015933", doi: "10.1177/1941738109359507" }),
    ],
  },
  {
    id: "acj_injury",
    region: "shoulder",
    hypotheses: ["s_acj"],
    title: L("Acromioclavicular joint sprain / pain", "پیچ‌خوردگی و درد مفصل آکرومیوکلاویکولار"),
    summary: L(
      "Type I–II acromioclavicular injuries are treated non-operatively; type III is usually tried non-operatively first, while types IV–VI need orthopaedic review. Rehabilitation addresses pain, apprehension, stiffness and scapular control. Published protocols are based on expert opinion rather than trials.",
      "آسیب‌های آکرومیوکلاویکولار نوع I و II غیرجراحی درمان می‌شوند؛ نوع III معمولاً ابتدا غیرجراحی امتحان می‌شود و انواع IV تا VI نیازمند بررسی ارتوپدی‌اند. توان‌بخشی بر درد، ترس، خشکی و کنترل کتف تمرکز دارد. پروتکل‌های منتشرشده بر نظر متخصصان استوارند نه کارآزمایی."
    ),
    principles: [
      L("Grade the injury (Rockwood) with the treating doctor and imaging when deformity is visible.", "درجه آسیب (راکوود) با پزشک معالج و در صورت دفورمیتی آشکار با تصویربرداری تعیین شود."),
      L("Progress by symptoms and scapular control, not fixed dates.", "پیشرفت بر اساس علائم و کنترل کتف باشد، نه تاریخ‌های ثابت."),
    ],
    phases: [
      {
        id: "settle",
        name: L("Settle pain and protect", "آرام کردن درد و محافظت"),
        typical: L("Usually 0–2 weeks (longer for type III)", "معمولاً ۰ تا ۲ هفته (برای نوع III طولانی‌تر)"),
        goals: [L("Pain control", "کنترل درد"), L("Comfortable range below shoulder height", "دامنه راحت زیر سطح شانه")],
        exercises: ["ex_pendulum", "ex_shoulder_flexion_aaro", "ex_scap_retraction"],
        other: [
          L("Short sling use for comfort", "استفاده کوتاه از آویز برای راحتی"),
          L("Avoid heavy lifting and cross-body loading early", "پرهیز از بلند کردن بار سنگین و بارگذاری از روی بدن در مراحل اول"),
        ],
        progressWhen: [L("Pain-free active elevation to shoulder height", "بالا بردن فعال بدون درد تا سطح شانه")],
      },
      {
        id: "strength",
        name: L("Scapular control and strength", "کنترل و تقویت کتف"),
        typical: L("Usually 2–6 weeks", "معمولاً ۲ تا ۶ هفته"),
        goals: [L("Scapular and rotator cuff strength", "قدرت کتف و روتاتور کاف")],
        exercises: ["ex_row_band", "ex_scap_control", "ex_ext_rotation", "ex_er_band"],
        other: [L("Soft-tissue work for anterior chest wall stiffness", "کار روی بافت نرم برای خشکی جلوی قفسه سینه")],
        progressWhen: [L("Full range and near-symmetric strength", "دامنه کامل و قدرت تقریباً قرینه")],
      },
      {
        id: "return",
        name: L("Return to work and sport", "بازگشت به کار و ورزش"),
        typical: L("Often 2–12 weeks depending on grade", "اغلب ۲ تا ۱۲ هفته بسته به درجه"),
        goals: [L("Pushing, overhead and contact demands", "نیازهای هل دادن، بالای سر و برخوردی")],
        exercises: ["ex_wall_pushup_plus", "ex_prone_t", "ex_row_band"],
        other: [L("Padding for contact sport if symptomatic", "محافظ برای ورزش برخوردی در صورت علامت‌دار بودن")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, SPADI, PSFS],
    watchFor: [
      L("Marked deformity, skin tenting or posterior displacement (types IV–VI): orthopaedic referral", "دفورمیتی واضح، کشیدگی پوست یا جابه‌جایی خلفی (انواع IV تا VI): ارجاع ارتوپدی"),
      L("Persistent pain or scapular dyskinesis after 3 months of type III rehab: surgical opinion", "درد ماندگار یا دیسکینزی کتف پس از ۳ ماه توان‌بخشی نوع III: مشورت جراحی"),
      L("Clavicle tenderness after trauma: exclude fracture", "حساسیت ترقوه پس از ضربه: رد شکستگی"),
    ],
    references: [
      R("Frank RM, et al. Acromioclavicular Joint Injuries: Evidence-based Treatment. J Am Acad Orthop Surg. 2019;27(17):e775–e788.", { pmid: "31008872", doi: "10.5435/JAAOS-D-17-00105" }),
      R("LeVasseur MR, et al. Acromioclavicular Joint Injuries: Effective Rehabilitation. Open Access J Sports Med. 2021;12:73–85.", { pmid: "34093044", doi: "10.2147/OAJSM.S244283" }),
    ],
  },
];

export const additionalHipProtocols: Protocol[] = [
  {
    id: "adductor_groin",
    region: "hip",
    hypotheses: ["h_adductor"],
    title: L("Adductor-related groin pain", "درد کشاله مرتبط با ادداکتورها"),
    summary: L(
      "Classified by the Doha agreement (adductor tenderness and pain on resisted adduction). Active training of the adductors, hip and trunk muscles (the Hölmich program) returned far more athletes to sport than passive physiotherapy in a randomised trial; the Copenhagen adduction exercise also lowers the risk of groin problems.",
      "طبقه‌بندی بر اساس توافق دوحه (حساسیت ادداکتور و درد در ادداکشن مقاومتی). تمرین فعال ادداکتورها، عضلات لگن و تنه (برنامه هولمیچ) در یک کارآزمایی تصادفی، ورزشکاران بسیار بیشتری را نسبت به فیزیوتراپی غیرفعال به ورزش بازگرداند؛ تمرین ادداکشن کپنهاگ هم خطر مشکلات کشاله را کاهش می‌دهد."
    ),
    principles: [
      L("Classify with the Doha terms and exclude hip joint, inguinal and referred causes.", "با اصطلاحات توافق دوحه طبقه‌بندی و علل مفصل ران، اینگوینال و ارجاعی رد شوند."),
      L("Load the adductors progressively; pain during exercise should settle by the next day.", "ادداکتورها به تدریج بارگذاری شوند؛ درد حین تمرین باید تا روز بعد برطرف شود."),
      L("Keep a maintenance adductor program after return to sport.", "پس از بازگشت به ورزش، برنامه نگهداری ادداکتور ادامه یابد."),
    ],
    phases: [
      {
        id: "activate",
        name: L("Static adduction and trunk control", "ادداکشن ایستا و کنترل تنه"),
        typical: L("Usually 0–2 weeks", "معمولاً ۰ تا ۲ هفته"),
        goals: [L("Pain-free isometric adduction", "ادداکشن ایزومتریک بدون درد"), L("Trunk and pelvic control", "کنترل تنه و لگن")],
        exercises: ["ex_glute_bridge", "ex_side_plank_knees", "ex_dead_bug", "ex_hip_mobility"],
        other: [L("Isometric ball squeeze between the knees or feet", "فشردن ایزومتریک توپ بین زانوها یا پاها"), L("Reduce kicking and sprinting volume", "کاهش حجم ضربه زدن و دویدن سریع")],
        progressWhen: [L("Squeeze test pain 2/10 or less", "درد تست فشردن ۲ از ۱۰ یا کمتر")],
      },
      {
        id: "strength",
        name: L("Progressive adductor and hip strength", "تقویت پیشرونده ادداکتور و لگن"),
        typical: L("Usually 2–8 weeks", "معمولاً ۲ تا ۸ هفته"),
        goals: [L("Adductor strength close to the other side", "قدرت ادداکتور نزدیک به سمت مقابل")],
        exercises: ["ex_copenhagen_short", "ex_side_plank", "ex_split_squat", "ex_monster_walk"],
        other: [L("Gradual return to running, then change of direction", "بازگشت تدریجی به دویدن و سپس تغییر جهت")],
        progressWhen: [L("Pain-free squeeze test and HAGOS improving", "تست فشردن بدون درد و بهبود HAGOS")],
      },
      {
        id: "return",
        name: L("Sport-specific loading and return", "بارگذاری اختصاصی ورزش و بازگشت"),
        typical: L("Often 8–12 weeks for long-standing pain", "اغلب ۸ تا ۱۲ هفته برای دردهای طولانی‌مدت"),
        goals: [L("Kicking, cutting and sprinting at full intensity", "ضربه زدن، تغییر جهت و دویدن سریع با شدت کامل")],
        exercises: ["ex_copenhagen_short", "ex_hop_progression", "ex_single_leg_squat"],
        other: [L("Maintenance Copenhagen adduction once or twice a week", "نگهداری تمرین ادداکشن کپنهاگ یک یا دو بار در هفته")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, HAGOS, ADDUCTOR_SQUEEZE],
    watchFor: [
      L("Groin pain on weight bearing after a load increase: exclude femoral neck stress fracture", "درد کشاله هنگام تحمل وزن پس از افزایش بار: رد شکستگی استرسی گردن فمور"),
      L("Hip joint signs (restricted rotation, positive FADIR): re-assess for hip-related pain", "علائم مفصل ران (محدودیت چرخش، FADIR مثبت): ارزیابی مجدد برای درد مرتبط با مفصل ران"),
      L("Inguinal swelling, fever, or urinary or testicular symptoms: medical review", "تورم اینگوینال، تب، یا علائم ادراری یا بیضه: ارجاع پزشکی"),
    ],
    references: [
      R("Weir A, et al. Doha agreement meeting on terminology and definitions in groin pain in athletes. Br J Sports Med. 2015;49(12):768–774.", { pmid: "26031643", doi: "10.1136/bjsports-2015-094869" }),
      R("Hölmich P, et al. Effectiveness of active physical training as treatment for long-standing adductor-related groin pain in athletes: randomised trial. Lancet. 1999;353(9151):439–443.", { pmid: "9989713", doi: "10.1016/S0140-6736(98)03340-6" }),
      R("Harøy J, et al. The Adductor Strengthening Programme prevents groin problems among male football players: a cluster-randomised controlled trial. Br J Sports Med. 2019;53(3):150–157.", { pmid: "29891614", doi: "10.1136/bjsports-2017-098937" }),
    ],
  },
  {
    id: "hamstring_strain",
    region: "hip",
    hypotheses: ["h_hamstring"],
    title: L("Hamstring strain injury", "آسیب کشیدگی همسترینگ"),
    summary: L(
      "The APTA hamstring strain guideline recommends progressive agility and trunk stabilisation, and eccentric strengthening. Lengthening exercises (the Askling L-protocol) returned elite footballers to play sooner than conventional exercises. Return to sport is decided by criteria: pain-free strength, length and sprinting.",
      "راهنمای APTA برای کشیدگی همسترینگ، تمرین چابکی و ثبات تنه به صورت پیشرونده و تقویت اکسنتریک را توصیه می‌کند. تمرین‌های در حالت طویل (پروتکل L آسکلینگ) فوتبالیست‌های حرفه‌ای را زودتر از تمرین‌های معمول به بازی بازگرداند. بازگشت به ورزش بر اساس معیار است: قدرت، طول و دویدن سریع بدون درد."
    ),
    principles: [
      L("Stretch-type injuries (e.g. high kicks, splits) usually take longer than sprint-type injuries.", "آسیب‌های نوع کششی (مثلاً ضربه بلند یا اسپلیت) معمولاً از آسیب‌های نوع دویدن سریع طولانی‌ترند."),
      L("Start loading early within pain limits; avoid prolonged rest.", "بارگذاری زود و در محدوده درد شروع شود؛ از استراحت طولانی پرهیز شود."),
      L("Include eccentric and lengthened-position exercises before return; continue them to reduce re-injury.", "تمرین‌های اکسنتریک و در حالت طویل پیش از بازگشت گنجانده و برای کاهش آسیب مجدد ادامه داده شوند."),
    ],
    phases: [
      {
        id: "protect",
        name: L("Protection and early loading", "محافظت و بارگذاری اولیه"),
        typical: L("Usually 0–1 week", "معمولاً ۰ تا ۱ هفته"),
        goals: [L("Normal walking", "راه رفتن عادی"), L("Pain-free isometric contraction", "انقباض ایزومتریک بدون درد")],
        exercises: ["ex_glute_bridge", "ex_walking_program", "ex_dead_bug"],
        other: [L("Submaximal isometric hamstring contractions at several knee angles", "انقباض ایزومتریک زیربیشینه همسترینگ در چند زاویه زانو"), L("Trunk and pelvic stabilisation", "ثبات‌دهی تنه و لگن")],
        progressWhen: [L("Normal gait and pain-free isometrics", "راه رفتن عادی و ایزومتریک بدون درد")],
      },
      {
        id: "strength",
        name: L("Strength in lengthened positions", "تقویت در حالت طویل"),
        typical: L("Usually 1–4 weeks", "معمولاً ۱ تا ۴ هفته"),
        goals: [L("Eccentric and lengthened-position strength", "قدرت اکسنتریک و در حالت طویل"), L("Progressive running", "دویدن پیشرونده")],
        exercises: ["ex_single_leg_bridge", "ex_hip_hinge", "ex_split_squat"],
        other: [L("Lengthening exercises such as the extender, diver and glider (Askling L-protocol)", "تمرین‌های در حالت طویل مانند extender، diver و glider (پروتکل L آسکلینگ)"), L("Graded running from jogging toward faster running", "دویدن درجه‌بندی‌شده از آهسته به سمت سریع‌تر")],
        progressWhen: [L("Pain-free strength and length near the other side", "قدرت و طول بدون درد نزدیک به سمت مقابل")],
      },
      {
        id: "return",
        name: L("Sprinting and return to sport", "دویدن سریع و بازگشت به ورزش"),
        typical: L("Often 2–8 weeks after injury; longer for stretch-type", "اغلب ۲ تا ۸ هفته پس از آسیب؛ برای نوع کششی طولانی‌تر"),
        goals: [L("Full-speed sprinting and sport drills without symptoms", "دویدن با حداکثر سرعت و تمرین‌های ورزشی بدون علامت")],
        exercises: ["ex_single_leg_bridge", "ex_hop_progression", "ex_hip_hinge"],
        other: [L("Continue eccentric hamstring training (e.g. Nordic curls) after return", "ادامه تمرین اکسنتریک همسترینگ (مثلاً نوردیک) پس از بازگشت")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, HAMSTRING_LSI, LEFS],
    watchFor: [
      L("Large bruise, palpable gap or inability to walk: exclude proximal tendon avulsion (urgent orthopaedic review)", "کبودی وسیع، فرورفتگی قابل لمس یا ناتوانی در راه رفتن: رد کنده شدن تاندون پروگزیمال (ارجاع فوری ارتوپدی)"),
      L("Posterior thigh pain with back pain or neural signs: consider referred or neural pain", "درد پشت ران همراه کمردرد یا علائم عصبی: درد ارجاعی یا عصبی در نظر گرفته شود"),
      L("Calf swelling or tenderness: exclude deep vein thrombosis", "تورم یا حساسیت ساق: رد ترومبوز ورید عمقی"),
    ],
    references: [
      R("Martin RL, et al. Hamstring Strain Injury in Athletes. J Orthop Sports Phys Ther. 2022;52(3):CPG1–CPG44.", { pmid: "35164536", doi: "10.2519/jospt.2022.0301" }),
      R("Askling CM, et al. Acute hamstring injuries in Swedish elite football: a prospective randomised controlled clinical trial comparing two rehabilitation protocols. Br J Sports Med. 2013;47(15):953–959.", { pmid: "23536466", doi: "10.1136/bjsports-2013-092165" }),
      R("Heiderscheit BC, et al. Hamstring strain injuries: recommendations for diagnosis, rehabilitation, and injury prevention. J Orthop Sports Phys Ther. 2010;40(2):67–81.", { pmid: "20118524", doi: "10.2519/jospt.2010.3047" }),
    ],
  },
];

export const additionalAnkleProtocols: Protocol[] = [
  {
    id: "syndesmosis_sprain",
    region: "ankle-foot",
    hypotheses: ["a_syndesmosis"],
    title: L("Stable syndesmosis (high ankle) sprain", "پیچ‌خوردگی پایدار سیندسموز (بالای مچ)"),
    summary: L(
      "Stable syndesmosis injuries are managed non-operatively with a period of protected weight bearing and progressive rehabilitation; unstable injuries need surgery. Return to play takes longer than after a lateral sprain (in one meta-analysis of athletes, about 5–6 weeks with non-operative care). Evidence is mainly cohort data and expert review.",
      "آسیب‌های پایدار سیندسموز با دوره‌ای از تحمل وزن محافظت‌شده و توان‌بخشی پیشرونده به صورت غیرجراحی درمان می‌شوند؛ آسیب‌های ناپایدار نیازمند جراحی‌اند. بازگشت به بازی از پیچ‌خوردگی خارجی طولانی‌تر است (در یک متاآنالیز روی ورزشکاران، حدود ۵ تا ۶ هفته با درمان غیرجراحی). شواهد عمدتاً داده‌های کوهورت و مرور متخصصان است."
    ),
    principles: [
      L("Stability must be established by the treating doctor and imaging before non-operative rehab.", "پایداری باید پیش از توان‌بخشی غیرجراحی توسط پزشک معالج و تصویربرداری مشخص شود."),
      L("Progress weight bearing and dorsiflexion load gradually; pain with external rotation guides the pace.", "تحمل وزن و بار دورسی‌فلکشن به تدریج افزایش یابد؛ درد در چرخش خارجی سرعت پیشرفت را تعیین می‌کند."),
    ],
    phases: [
      {
        id: "protect",
        name: L("Protected weight bearing", "تحمل وزن محافظت‌شده"),
        typical: L("Usually 1–3 weeks", "معمولاً ۱ تا ۳ هفته"),
        goals: [L("Control swelling", "کنترل ورم"), L("Pain-free walking in a boot or brace", "راه رفتن بدون درد با بوت یا بریس")],
        exercises: ["ex_ankle_pumps", "ex_ankle_alphabet", "ex_ankle_band_4way"],
        other: [L("Boot or brace and crutches as advised", "بوت یا بریس و عصا طبق توصیه"), L("Avoid forced dorsiflexion and external rotation", "پرهیز از دورسی‌فلکشن و چرخش خارجی اجباری")],
        progressWhen: [L("Full weight bearing without pain", "تحمل کامل وزن بدون درد")],
      },
      {
        id: "strength",
        name: L("Strength, range and balance", "تقویت، دامنه و تعادل"),
        typical: L("Usually 2–6 weeks", "معمولاً ۲ تا ۶ هفته"),
        goals: [L("Dorsiflexion range", "دامنه دورسی‌فلکشن"), L("Calf strength and single-leg balance", "قدرت ساق و تعادل تک‌پا")],
        exercises: ["ex_calf_raise", "ex_soleus_raise", "ex_ankle_balance", "ex_balance_reach"],
        other: [],
        progressWhen: [L("Pain-free single-leg heel raises and hopping in place", "بالا رفتن روی پنجه تک‌پا و پرش درجا بدون درد")],
      },
      {
        id: "return",
        name: L("Agility and return to sport", "چابکی و بازگشت به ورزش"),
        typical: L("Often 4–8 weeks after injury", "اغلب ۴ تا ۸ هفته پس از آسیب"),
        goals: [L("Cutting, jumping and landing", "تغییر جهت، پرش و فرود")],
        exercises: ["ex_hop_progression", "ex_balance_reach", "ex_single_leg_squat"],
        other: [L("Tape or brace for early return to sport", "تیپ یا بریس در اوایل بازگشت به ورزش")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, FAAM, LEFS],
    watchFor: [
      L("Widening on imaging or persisting instability: orthopaedic review (may need fixation)", "فاصله افتادن در تصویربرداری یا بی‌ثباتی ماندگار: بررسی ارتوپدی (ممکن است نیاز به فیکساسیون باشد)"),
      L("Positive Ottawa rules or proximal fibular tenderness: exclude fracture", "مثبت بودن قوانین اتاوا یا حساسیت پروگزیمال فیبولا: رد شکستگی"),
      L("Medial ankle pain or deltoid tenderness: possible combined injury", "درد داخل مچ یا حساسیت رباط دلتوئید: احتمال آسیب ترکیبی"),
      L("Calf swelling or tenderness during immobilisation: exclude deep vein thrombosis", "تورم یا حساسیت ساق در دوره بی‌حرکتی: رد ترومبوز ورید عمقی"),
    ],
    references: [
      R("Corte-Real N, Caetano J. Ankle and syndesmosis instability: consensus and controversies. EFORT Open Rev. 2021;6(6):420–431.", { pmid: "34267932", doi: "10.1302/2058-5241.6.210017" }),
      R("Salameh M, et al. Return to Play After Isolated Syndesmotic Ligamentous Injury in Athletes: A Systematic Review and Meta-analysis. Foot Ankle Orthop. 2022;7(2):24730114221096482.", { pmid: "35601091", doi: "10.1177/24730114221096482" }),
      R("Andersen MR, Cordier G. An Update on the Management of Acute Isolated Syndesmosis Injuries. Foot Ankle Clin. 2025;30(4):877–892.", { pmid: "41109734", doi: "10.1016/j.fcl.2025.07.012" }),
    ],
  },
  {
    id: "achilles_insertional",
    region: "ankle-foot",
    hypotheses: ["a_achilles_insertional"],
    title: L("Insertional Achilles tendinopathy", "تاندینوپاتی محل اتصال آشیل (اینسرشنال)"),
    summary: L(
      "Progressive tendon loading in four stages (isometric, isotonic, energy storage, sport-specific) while limiting tendon compression: avoid loading into dorsiflexion (no heel drops off a step), stop calf stretching and use heel lifts. In a 2025 randomised trial this low-compression approach improved VISA-A more than the same program with high compression.",
      "بارگذاری پیشرونده تاندون در چهار مرحله (ایزومتریک، ایزوتونیک، ذخیره و آزادسازی انرژی، اختصاصی ورزش) همراه با محدود کردن فشار بر تاندون: پرهیز از بارگذاری در دورسی‌فلکشن (بدون پایین آوردن پاشنه از لبه پله)، قطع کشش ساق و استفاده از پاشنه‌بلندکن. در یک کارآزمایی تصادفی ۲۰۲۵، این روش کم‌فشار VISA-A را بیشتر از همان برنامه با فشار زیاد بهبود داد."
    ),
    principles: [
      L("Do heel raises on flat ground, not off a step; avoid calf stretching.", "بالا رفتن روی پنجه روی زمین صاف انجام شود نه از لبه پله؛ از کشش ساق پرهیز شود."),
      L("Use heel lifts and shoes that do not press on the insertion.", "از پاشنه‌بلندکن و کفشی که روی محل اتصال فشار نمی‌آورد استفاده شود."),
      L("Pain up to about 3/10 during loading is acceptable if it settles within 24 hours.", "درد تا حدود ۳ از ۱۰ حین بارگذاری قابل قبول است اگر ظرف ۲۴ ساعت برطرف شود."),
    ],
    phases: [
      {
        id: "isometric",
        name: L("Isometric loading and load management", "بارگذاری ایزومتریک و مدیریت بار"),
        typical: L("Usually 0–4 weeks", "معمولاً ۰ تا ۴ هفته"),
        goals: [L("Reduce pain", "کاهش درد"), L("Tolerate loading without compression", "تحمل بارگذاری بدون فشار بر تاندون")],
        exercises: ["ex_soleus_raise", "ex_calf_raise"],
        other: [L("Heel lifts; avoid uphill running and barefoot walking on soft ground", "پاشنه‌بلندکن؛ پرهیز از دویدن در سربالایی و راه رفتن پابرهنه روی زمین نرم"), L("Isometric calf holds in neutral or plantarflexion", "نگه داشتن ایزومتریک ساق در وضعیت خنثی یا پلانتارفلکشن")],
        progressWhen: [L("Morning pain and stiffness settling; pain-free isometric holds", "کاهش درد و خشکی صبحگاهی؛ نگه داشتن ایزومتریک بدون درد")],
      },
      {
        id: "isotonic",
        name: L("Heavy isotonic loading on flat ground", "بارگذاری ایزوتونیک سنگین روی زمین صاف"),
        typical: L("Usually 4–12 weeks", "معمولاً ۴ تا ۱۲ هفته"),
        goals: [L("Calf strength and endurance", "قدرت و استقامت ساق")],
        exercises: ["ex_calf_raise", "ex_soleus_raise", "ex_ankle_balance"],
        other: [L("Add load (backpack or machine) as tolerated", "افزودن بار (کوله یا دستگاه) در حد تحمل")],
        progressWhen: [L("Single-leg heel raises close to the other side with acceptable pain", "بالا رفتن روی پنجه تک‌پا نزدیک به سمت مقابل با درد قابل قبول")],
      },
      {
        id: "energy",
        name: L("Energy storage and return to sport", "ذخیره انرژی و بازگشت به ورزش"),
        typical: L("Often from week 8–12", "اغلب از هفته ۸ تا ۱۲"),
        goals: [L("Hopping, running and sport demands", "پرش، دویدن و نیازهای ورزشی")],
        exercises: ["ex_hop_progression", "ex_calf_raise"],
        other: [L("Graded return to running; introduce hills and dorsiflexion load last", "بازگشت تدریجی به دویدن؛ سربالایی و بار در دورسی‌فلکشن در آخر اضافه شود")],
        progressWhen: [],
      },
    ],
    outcomes: [NPRS, VISA_A, HEEL_RAISE],
    watchFor: [
      L("Sudden pain with a snap and loss of push-off (possible rupture): urgent review", "درد ناگهانی همراه صدا و از دست رفتن قدرت هل دادن (احتمال پارگی): ارجاع فوری"),
      L("Bilateral heel pain, other joint swelling or morning stiffness over an hour: consider inflammatory disease", "درد دوطرفه پاشنه، تورم مفاصل دیگر یا خشکی صبحگاهی بیش از یک ساعت: بیماری التهابی در نظر گرفته شود"),
      L("Recent fluoroquinolone use or corticosteroid injection near the tendon", "مصرف اخیر فلوروکینولون یا تزریق کورتیکواستروئید نزدیک تاندون"),
    ],
    references: [
      R("Pringels L, et al. Effectiveness of reducing tendon compression in the rehabilitation of insertional Achilles tendinopathy: a randomised clinical trial. Br J Sports Med. 2025;59(9):640–650.", { pmid: "40011018", doi: "10.1136/bjsports-2024-109138" }),
      R("Ko VM, et al. Comparative short-term effectiveness of non-surgical treatments for insertional Achilles tendinopathy: a systematic review and network meta-analysis. BMC Musculoskelet Disord. 2023;24(1):102.", { pmid: "36750789", doi: "10.1186/s12891-023-06170-x" }),
      R("Chimenti RL, et al. Achilles Pain, Stiffness, and Muscle Power Deficits: Midportion Achilles Tendinopathy Revision — 2024. J Orthop Sports Phys Ther. 2024;54(12):CPG1–CPG32.", { pmid: "39611662", doi: "10.2519/jospt.2024.0302" }),
    ],
  },
];
