/**
 * Governance policies for Khittat Al Ihsan Charitable Organization.
 *
 * Adapted for the Lebanese operating context: Lebanese legal references,
 * Lebanese emergency and complaints channels, and international humanitarian
 * standards (Core Humanitarian Standard, Sphere, UN CRC, IASC PSEA) in place
 * of country-specific regulatory codes.
 */

export type L = { en: string; ar: string }

export type PolicyBlock =
  | { type: 'p'; en: string; ar: string }
  | { type: 'h3'; en: string; ar: string }
  | { type: 'list'; en: string[]; ar: string[] }
  | { type: 'steps'; en: string[]; ar: string[] }

export type PolicySection = {
  heading: L
  blocks: PolicyBlock[]
}

export type Policy = {
  slug: string
  eyebrow: L
  title: L
  /** One-line description used on the hub cards and in page metadata. */
  summary: L
  /** Overrides the shared "last reviewed" line when a policy changes on its own. */
  reviewed?: L
  /** Lead paragraphs shown above the first section. */
  intro: PolicyBlock[]
  sections: PolicySection[]
}

export const policyHubCopy = {
  en: {
    eyebrow: 'GOVERNANCE & ACCOUNTABILITY',
    title: 'Our Policies',
    accent: 'Accountable, by design.',
    description:
      'Khittat Al Ihsan Charitable Organization’s policies set out how we protect the people we serve, handle the funds entrusted to us, and answer for our decisions. They apply to our staff, volunteers, contractors and implementing partners across every programme in Lebanon.',
    standardsNote:
      'We are a Lebanese charitable organization registered in Tripoli, and our work is guided by the Core Humanitarian Standard on Quality and Accountability, the Sphere Standards, the UN Convention on the Rights of the Child and the IASC Six Core Principles on protection from sexual exploitation and abuse. Our policies are reviewed regularly and after any reportable incident.',
    read: 'Read policy',
    contactHeading: 'Raise a concern',
    contactBody:
      'If something in our work is not right, tell us. Concerns can be raised in confidence, and anonymously if you prefer.',
    backToPolicies: 'Back to policies',
    lastReviewed: 'Reviewed November 2026',
    relatedHeading: 'Other policies'
  },
  ar: {
    eyebrow: 'الحكامة والمساءلة',
    title: 'سياساتنا',
    accent: 'المساءلة في صميم عملنا.',
    description:
      'تحدّد سياسات جمعية خطط الإحسان الخيرية كيف نحمي الأشخاص الذين نخدمهم، وكيف ندير الأموال المؤتمنين عليها، وكيف نُحاسب على قراراتنا. وتنطبق هذه السياسات على موظفينا ومتطوعينا والمتعاقدين معنا وشركائنا المنفّذين في جميع برامجنا في لبنان.',
    standardsNote:
      'نحن جمعية خيرية لبنانية مسجّلة في طرابلس، ويسترشد عملنا بالمعيار الإنساني الأساسي للجودة والمساءلة، ومعايير إسفير، واتفاقية الأمم المتحدة لحقوق الطفل، والمبادئ الأساسية الستة للجنة الدائمة المشتركة بين الوكالات للحماية من الاستغلال والانتهاك الجنسيين. وتُراجع سياساتنا بشكل منتظم وبعد أي حادثة واجبة الإبلاغ.',
    read: 'اقرأ السياسة',
    contactHeading: 'أبلغ عن مخاوفك',
    contactBody:
      'إذا كان هناك أمر غير سليم في عملنا، أخبرنا به. يمكن الإبلاغ بسرّية تامة، وبشكل مجهول إذا كنت تفضّل ذلك.',
    backToPolicies: 'العودة إلى السياسات',
    lastReviewed: 'مراجعة تشرين الثاني ٢٠٢٦',
    relatedHeading: 'سياسات أخرى'
  }
} as const

/** Shared reporting-channel paragraph used across the safeguarding policies. */
const emergencyNote: PolicyBlock = {
  type: 'p',
  en: 'If someone is in immediate danger in Lebanon, contact the Internal Security Forces on 112, the Civil Defence on 125, or the Lebanese Red Cross on 140 before or alongside reporting to us.',
  ar: 'إذا كان أي شخص في خطر مباشر في لبنان، فاتصل بقوى الأمن الداخلي على الرقم ١١٢، أو بالدفاع المدني على الرقم ١٢٥، أو بالصليب الأحمر اللبناني على الرقم ١٤٠، قبل الإبلاغ إلينا أو بالتوازي معه.'
}

/** Terms, privacy, delivery and refund policies are issued together as one set. */
const websitePoliciesUpdated: L = {
  en: 'Updated December 2026',
  ar: 'تحديث كانون الأول ٢٠٢٦'
}

export const policies: Policy[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'terms-and-conditions',
    eyebrow: { en: 'LEGAL INFORMATION', ar: 'معلومات قانونية' },
    title: { en: 'Terms and Conditions', ar: 'الشروط والأحكام' },
    summary: {
      en: 'The terms that govern use of this website and the donations and sponsorships made through it.',
      ar: 'الشروط التي تحكم استخدام هذا الموقع والتبرعات والكفالات المقدّمة عبره.'
    },
    reviewed: websitePoliciesUpdated,
    intro: [],
    sections: [
      {
        heading: { en: 'Overview', ar: 'نظرة عامة' },
        blocks: [
          {
            type: 'p',
            en: 'Khittat Al Ihsan (“we”, “us”, “our”) operates this website to facilitate charitable donations and sponsorship payments and provide information about humanitarian activities. No physical goods are sold through this website. These Terms and the accompanying policies govern website use and donations. By using the website or making a donation, you agree to the applicable Terms.',
            ar: 'تدير جمعية خطط الإحسان («نحن» وما يتصل بها من ضمائر المتكلم) هذا الموقع الإلكتروني لتيسير التبرعات الخيرية ودفعات الكفالة وتقديم المعلومات عن الأنشطة الإنسانية. ولا تُباع أي سلع مادية عبر هذا الموقع. وتحكم هذه الشروط والسياسات المرافقة لها استخدام الموقع والتبرعات. وباستخدامك الموقع أو تقديمك تبرعاً، فإنك توافق على الشروط المطبّقة.'
          },
          {
            type: 'p',
            en: 'Before submitting a payment, donors should read the applicable programme description and all four policies. These policies apply to both one-time and recurring online donations. They do not create a contract for the purchase of goods or confer ownership of charitable assets on a donor.',
            ar: 'قبل إرسال أي دفعة، ينبغي للمتبرعين قراءة وصف البرنامج المعني والسياسات الأربع جميعها. وتنطبق هذه السياسات على التبرعات الإلكترونية لمرة واحدة والمتكررة على حد سواء. وهي لا تُنشئ عقداً لشراء سلع ولا تمنح المتبرع ملكية في الأصول الخيرية.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 1 – Access and account',
          ar: 'القسم ١ – الدخول والحساب'
        },
        blocks: [
          {
            type: 'p',
            en: 'Users making payments must have legal capacity and authority to use their chosen payment method. Information supplied must be accurate and current. Where accounts are available, users must safeguard credentials, notify us of suspected unauthorized access and not transfer their accounts to others.',
            ar: 'يجب أن يتمتع المستخدمون الذين يجرون دفعات بالأهلية القانونية وبصلاحية استخدام وسيلة الدفع التي يختارونها. ويجب أن تكون المعلومات المقدّمة دقيقة ومحدّثة. وحيثما تتوفر حسابات، يجب على المستخدمين الحفاظ على سرّية بيانات الدخول، وإبلاغنا بأي اشتباه في دخول غير مصرّح به، وعدم نقل حساباتهم إلى آخرين.'
          },
          {
            type: 'p',
            en: 'Users must not impersonate another person or submit payment information without permission. If an account or payment confirmation appears to have been compromised, contact the organisation and, where relevant, the card issuer promptly. Access to an account does not itself establish that a payment has been successfully completed.',
            ar: 'يجب ألا ينتحل المستخدمون شخصية أي شخص آخر أو يقدّموا معلومات دفع من دون إذن. وإذا بدا أن حساباً أو تأكيد دفع قد تعرّض للاختراق، فيُرجى التواصل فوراً مع الجمعية، ومع الجهة المصدرة للبطاقة عند الاقتضاء. ولا يُثبت الدخول إلى الحساب بحد ذاته أن الدفعة قد اكتملت بنجاح.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 2 – Charitable services',
          ar: 'القسم ٢ – الخدمات الخيرية'
        },
        blocks: [
          {
            type: 'p',
            en: 'Donations support charitable programmes and sponsorships. Descriptions, images and estimated project outcomes are illustrative and may change due to beneficiary needs, availability or operational conditions. We aim to implement donations for their stated purpose; any necessary alternative allocation will be handled consistently with donor restrictions and applicable law.',
            ar: 'تدعم التبرعات البرامج الخيرية والكفالات. والأوصاف والصور والنتائج المقدّرة للمشاريع هي لأغراض توضيحية وقد تتغير تبعاً لاحتياجات المستفيدين أو التوافر أو الظروف التشغيلية. ونسعى إلى تنفيذ التبرعات وفق الغرض المعلن لها؛ وأي تخصيص بديل تقتضيه الضرورة سيُعالج بما يتوافق مع قيود المتبرع والقانون المعمول به.'
          },
          {
            type: 'p',
            en: 'Programme descriptions explain the intended charitable purpose rather than promising assistance to a particular individual unless expressly agreed. If a restricted project cannot proceed, the organisation will consider available alternatives consistent with the restriction and seek donor consent where required. Photographs and reports may be illustrative and are subject to safeguarding considerations.',
            ar: 'توضّح أوصاف البرامج الغرض الخيري المقصود، ولا تشكّل وعداً بتقديم المساعدة إلى شخص بعينه ما لم يُتفق على ذلك صراحةً. وإذا تعذّر تنفيذ مشروع مقيّد، فستنظر الجمعية في البدائل المتاحة المتوافقة مع القيد وستطلب موافقة المتبرع حيث يلزم. وقد تكون الصور والتقارير توضيحية، وهي تخضع لاعتبارات الحماية والصون.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 3 – Donations and sponsorships',
          ar: 'القسم ٣ – التبرعات والكفالات'
        },
        blocks: [
          {
            type: 'p',
            en: 'Review the amount, currency, programme and payment frequency before submitting a donation. Transactions are subject to successful payment authorization and confirmation. We may decline or reverse transactions where legally required or where fraud or error is suspected. Recurring monthly orphan sponsorship payments continue under the authorization given at checkout until cancelled. See the Refund, Cancellation and Exchange Policy.',
            ar: 'راجع المبلغ والعملة والبرنامج ووتيرة الدفع قبل إرسال التبرع. وتخضع المعاملات لنجاح التفويض بالدفع وتأكيده. ويجوز لنا رفض المعاملات أو عكسها حيث يقتضي القانون ذلك أو عند الاشتباه في احتيال أو خطأ. وتستمر الدفعات الشهرية المتكررة لكفالة الأيتام بموجب التفويض الممنوح عند إتمام الدفع إلى حين إلغائها. راجع سياسة ردّ الأموال والإلغاء والاستبدال.'
          },
          {
            type: 'p',
            en: 'For a recurring sponsorship, the donor authorizes future monthly charges according to the amount, currency and frequency disclosed at checkout. A failed or declined charge does not constitute a completed donation. Donors should contact us to update payment arrangements or cancel future charges; card information must not be sent by email. A payment confirmation is evidence of the transaction, not proof that a particular project has already been completed.',
            ar: 'في الكفالة المتكررة، يأذن المتبرع بخصم دفعات شهرية مستقبلية وفقاً للمبلغ والعملة والوتيرة المبيّنة عند إتمام الدفع. ولا يُعد الخصم الفاشل أو المرفوض تبرعاً مكتملاً. وينبغي للمتبرعين التواصل معنا لتحديث ترتيبات الدفع أو إلغاء الخصومات المستقبلية؛ ويجب عدم إرسال معلومات البطاقة عبر البريد الإلكتروني. ويُعد تأكيد الدفع دليلاً على المعاملة، لا إثباتاً على أن مشروعاً معيّناً قد أُنجز بالفعل.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 4 – Amounts and billing',
          ar: 'القسم ٤ – المبالغ والفوترة'
        },
        blocks: [
          {
            type: 'p',
            en: 'Payments are accepted in USD and LBP using Visa and Mastercard. The amount and currency shown at checkout apply to the transaction. Donors must provide accurate billing information and be authorized to use the card. Issuing banks may apply their own currency conversion or fees. Cardholders should retain transaction records, confirmations and these Terms.',
            ar: 'تُقبل الدفعات بالدولار الأمريكي (USD) والليرة اللبنانية (LBP) باستخدام بطاقات Visa وMastercard. ويسري على المعاملة المبلغ والعملة الظاهران عند إتمام الدفع. ويجب على المتبرعين تقديم معلومات فوترة دقيقة وأن يكونوا مخوّلين باستخدام البطاقة. وقد تطبّق المصارف المُصدرة أسعار تحويل العملات أو الرسوم الخاصة بها. وينبغي لحاملي البطاقات الاحتفاظ بسجلات المعاملات والتأكيدات وبهذه الشروط.'
          },
          {
            type: 'p',
            en: 'The donor should check the final amount and currency before authorizing payment. Where the card account is denominated in a different currency, the issuer determines any applicable conversion and charges. If a transaction appears pending or unsuccessful, check the confirmation and contact us before attempting another payment to reduce the risk of duplicate charges.',
            ar: 'ينبغي للمتبرع التحقق من المبلغ النهائي والعملة قبل التفويض بالدفع. وإذا كان حساب البطاقة بعملة مختلفة، فإن الجهة المصدرة هي التي تحدد أي تحويل للعملة وأي رسوم مطبّقة. وإذا ظهرت المعاملة معلّقة أو غير ناجحة، فتحقّق من التأكيد وتواصل معنا قبل محاولة الدفع مجدداً، للحد من خطر تكرار الخصم.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 5 – Shipping and delivery',
          ar: 'القسم ٥ – الشحن والتسليم'
        },
        blocks: [
          {
            type: 'p',
            en: 'Physical shipping is not applicable. Donation confirmations and charitable project implementation are described in the Donation and Project Delivery Policy.',
            ar: 'لا ينطبق الشحن المادي. ويرد وصف تأكيدات التبرع وتنفيذ المشاريع الخيرية في سياسة تنفيذ التبرعات والمشاريع.'
          },
          {
            type: 'p',
            en: 'The delivery of charitable assistance to beneficiaries is distinct from the processing of a donor payment. No delivery address, courier service or shipment tracking is required for a donation. Project enquiries may be submitted using the contact details in these Terms.',
            ar: 'يختلف إيصال المساعدات الخيرية إلى المستفيدين عن معالجة دفعة المتبرع. ولا يتطلب التبرع عنوان تسليم أو خدمة توصيل أو تتبّع شحنة. ويمكن تقديم الاستفسارات المتعلقة بالمشاريع باستخدام بيانات الاتصال الواردة في هذه الشروط.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 6 – Intellectual property',
          ar: 'القسم ٦ – الملكية الفكرية'
        },
        blocks: [
          {
            type: 'p',
            en: 'Website text, logos, photographs, videos and other content belong to Khittat Al Ihsan or their respective rights holders. Users may access content for personal lawful purposes. Reproduction, distribution or commercial use requires permission unless permitted by law.',
            ar: 'تعود ملكية نصوص الموقع وشعاراته وصوره ومقاطع الفيديو وسائر محتوياته إلى جمعية خطط الإحسان أو إلى أصحاب الحقوق المعنيين. ويجوز للمستخدمين الاطلاع على المحتوى لأغراض شخصية مشروعة. ويتطلب النسخ أو التوزيع أو الاستخدام التجاري الحصول على إذن ما لم يسمح القانون بذلك.'
          },
          {
            type: 'p',
            en: 'Permission to view content does not permit users to imply endorsement by the organisation, alter its logo or republish identifiable beneficiary material without appropriate authorization. Requests to reuse materials should be submitted to the organisation.',
            ar: 'لا يتيح الإذن بالاطلاع على المحتوى للمستخدمين الإيحاء بتأييد الجمعية لهم، أو تعديل شعارها، أو إعادة نشر مواد تتيح التعرّف على المستفيدين من دون تفويض مناسب. وينبغي تقديم طلبات إعادة استخدام المواد إلى الجمعية.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 7 – Optional tools',
          ar: 'القسم ٧ – الأدوات الاختيارية'
        },
        blocks: [
          {
            type: 'p',
            en: 'Third-party tools may be provided for convenience, subject to their own terms. We do not control their availability or performance and disclaim responsibility to the extent permitted by law.',
            ar: 'قد تُتاح أدوات تابعة لأطراف ثالثة من باب التيسير، وهي تخضع لشروطها الخاصة. ونحن لا نتحكم في توافرها أو أدائها، ونُخلي مسؤوليتنا عنها في الحدود التي يسمح بها القانون.'
          },
          {
            type: 'p',
            en: 'Any external payment or technical interface may have separate operating conditions. Users should review those conditions before providing information. Problems affecting a donation may be reported to us for assistance in identifying the appropriate provider.',
            ar: 'قد تكون لأي واجهة دفع أو واجهة تقنية خارجية شروط تشغيل مستقلة. وينبغي للمستخدمين مراجعة تلك الشروط قبل تقديم المعلومات. ويمكن إبلاغنا بالمشكلات التي تؤثر في التبرع للمساعدة في تحديد مزوّد الخدمة المعني.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 8 – Third-party links',
          ar: 'القسم ٨ – روابط الأطراف الثالثة'
        },
        blocks: [
          {
            type: 'p',
            en: 'External websites and services are governed by their own terms and privacy policies. We do not control their content or practices. Users should review those policies before interacting with them.',
            ar: 'تخضع المواقع والخدمات الخارجية لشروطها وسياسات الخصوصية الخاصة بها. ونحن لا نتحكم في محتواها أو ممارساتها. وينبغي للمستخدمين مراجعة تلك السياسات قبل التعامل معها.'
          },
          {
            type: 'p',
            en: 'A link does not necessarily indicate endorsement or partnership. Users should verify the destination before entering personal or payment information and report suspected fraudulent links to the organisation.',
            ar: 'لا يدل وجود رابط بالضرورة على تأييد أو شراكة. وينبغي للمستخدمين التحقق من الوجهة قبل إدخال معلومات شخصية أو معلومات دفع، وإبلاغ الجمعية بالروابط التي يُشتبه في أنها احتيالية.'
          }
        ]
      },
      {
        heading: { en: 'Section 9 – Privacy', ar: 'القسم ٩ – الخصوصية' },
        blocks: [
          {
            type: 'p',
            en: 'Personal information is handled under the Privacy Policy. Authorized service providers may process information as necessary to operate the website and payments, including cross-border processing where applicable.',
            ar: 'تُعالج المعلومات الشخصية بموجب سياسة الخصوصية. ويجوز لمزوّدي الخدمات المخوّلين معالجة المعلومات بالقدر اللازم لتشغيل الموقع والمدفوعات، بما في ذلك المعالجة عبر الحدود عند الاقتضاء.'
          },
          {
            type: 'p',
            en: 'The Privacy Policy explains the purposes for which donor information may be used, the circumstances in which it may be shared and how donors can exercise applicable rights. Information requested for payment verification should be limited to what is necessary.',
            ar: 'توضّح سياسة الخصوصية الأغراض التي يجوز استخدام معلومات المتبرعين من أجلها، والحالات التي يجوز فيها مشاركتها، وكيف يمكن للمتبرعين ممارسة الحقوق المنطبقة. وينبغي أن تقتصر المعلومات المطلوبة للتحقق من الدفع على ما هو ضروري.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 10 – Errors and omissions',
          ar: 'القسم ١٠ – الأخطاء والسهو'
        },
        blocks: [
          {
            type: 'p',
            en: 'We may correct inaccurate programme descriptions, amounts or other website information. Where an error affects a donation, we will address it in accordance with the refund policy and applicable law.',
            ar: 'يجوز لنا تصحيح ما يرد على الموقع من أوصاف برامج أو مبالغ أو معلومات أخرى غير دقيقة. وإذا أثّر خطأ في تبرع ما، فسنعالجه وفقاً لسياسة ردّ الأموال والقانون المعمول به.'
          },
          {
            type: 'p',
            en: 'If a donor notices an incorrect amount, currency or programme designation, they should contact us with the transaction reference. Corrections to website content do not automatically change a previously authorized payment. Any adjustment will be assessed under the applicable payment and refund arrangements.',
            ar: 'إذا لاحظ المتبرع خطأً في المبلغ أو العملة أو البرنامج المخصَّص له التبرع، فينبغي له التواصل معنا مع ذكر مرجع المعاملة. ولا تؤدي التصحيحات على محتوى الموقع تلقائياً إلى تغيير دفعة سبق التفويض بها. وسيُقيَّم أي تعديل بموجب ترتيبات الدفع وردّ الأموال المطبّقة.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 11 – Prohibited uses',
          ar: 'القسم ١١ – الاستخدامات المحظورة'
        },
        blocks: [
          {
            type: 'p',
            en: 'Fraud, unlawful transactions, unauthorized access, malware, phishing, harassment, misleading information and infringement of rights are prohibited. Transactions involving sanctioned persons, entities or jurisdictions may be refused where required by applicable sanctions, including relevant OFAC restrictions and payment-provider requirements.',
            ar: 'يُحظر الاحتيال والمعاملات غير المشروعة والدخول غير المصرّح به والبرمجيات الخبيثة والتصيّد الاحتيالي والمضايقة والمعلومات المضللة والتعدي على الحقوق. ويجوز رفض المعاملات التي تشمل أشخاصاً أو كيانات أو ولايات قضائية خاضعة للعقوبات حيث تقتضي العقوبات المطبّقة ذلك، بما فيها قيود مكتب مراقبة الأصول الأجنبية الأمريكي (OFAC) ذات الصلة ومتطلبات مزوّد خدمة الدفع.'
          },
          {
            type: 'p',
            en: 'Users must not use the website to facilitate money laundering, terrorist financing, sanctions evasion or other unlawful activity. The organisation may request information necessary to verify a transaction or decline it where required by law or payment-provider rules. Any screening or reporting will be handled in accordance with applicable obligations.',
            ar: 'يجب ألا يستخدم المستخدمون الموقع لتسهيل غسل الأموال أو تمويل الإرهاب أو التهرب من العقوبات أو أي نشاط آخر غير مشروع. ويجوز للجمعية طلب المعلومات اللازمة للتحقق من معاملة ما أو رفضها حيث يقتضي ذلك القانون أو قواعد مزوّد خدمة الدفع. ويجري أي تدقيق أو إبلاغ وفقاً للالتزامات المطبّقة.'
          }
        ]
      },
      {
        heading: { en: 'Section 12 – Termination', ar: 'القسم ١٢ – الإنهاء' },
        blocks: [
          {
            type: 'p',
            en: 'We may suspend access for violations or security concerns. Termination does not affect accrued obligations or provisions intended to survive termination, subject to applicable law.',
            ar: 'يجوز لنا تعليق الدخول بسبب المخالفات أو المخاوف الأمنية. ولا يؤثر الإنهاء في الالتزامات المترتبة أو في الأحكام التي يُقصد بها أن تظل سارية بعد الإنهاء، مع مراعاة القانون المعمول به.'
          },
          {
            type: 'p',
            en: 'Access restrictions may be applied where reasonably necessary to protect donors, beneficiaries or the integrity of the website. A restriction on website access does not itself cancel a recurring payment authorization; donors should contact us to arrange cancellation where appropriate.',
            ar: 'يجوز تطبيق قيود على الدخول حيث يكون ذلك ضرورياً بشكل معقول لحماية المتبرعين أو المستفيدين أو سلامة الموقع. ولا يؤدي تقييد الدخول إلى الموقع بحد ذاته إلى إلغاء التفويض بدفعات متكررة؛ وينبغي للمتبرعين التواصل معنا لترتيب الإلغاء عند الاقتضاء.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 13 – Disclaimer of warranties',
          ar: 'القسم ١٣ – إخلاء المسؤولية عن الضمانات'
        },
        blocks: [
          {
            type: 'p',
            en: 'Website information and services are provided as available. We do not guarantee uninterrupted or error-free access or specific humanitarian outcomes. Nothing excludes rights or obligations that cannot lawfully be excluded.',
            ar: 'تُقدَّم معلومات الموقع وخدماته بحسب توافرها. ولا نضمن وصولاً متواصلاً أو خالياً من الأخطاء، ولا نضمن تحقيق نتائج إنسانية محددة. ولا يستبعد أي نص هنا الحقوق أو الالتزامات التي لا يجوز استبعادها قانوناً.'
          },
          {
            type: 'p',
            en: 'Programme outcomes depend on circumstances including access, funding and beneficiary needs. Website availability may be affected by maintenance or third-party interruptions. Donors should contact us if they cannot establish whether a payment was completed.',
            ar: 'تعتمد نتائج البرامج على ظروف تشمل إمكانية الوصول والتمويل واحتياجات المستفيدين. وقد يتأثر توافر الموقع بأعمال الصيانة أو بانقطاعات لدى أطراف ثالثة. وينبغي للمتبرعين التواصل معنا إذا تعذّر عليهم التأكد من اكتمال الدفعة.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 14 – Limitation of liability',
          ar: 'القسم ١٤ – حدود المسؤولية'
        },
        blocks: [
          {
            type: 'p',
            en: 'To the extent permitted by law, Khittat Al Ihsan and its representatives are not liable for indirect or consequential losses arising from website use or circumstances beyond reasonable control. This does not exclude liability that cannot lawfully be limited.',
            ar: 'في الحدود التي يسمح بها القانون، لا تتحمل جمعية خطط الإحسان وممثلوها المسؤولية عن الخسائر غير المباشرة أو التبعية الناشئة عن استخدام الموقع أو عن ظروف خارجة عن السيطرة المعقولة. ولا يستبعد ذلك المسؤولية التي لا يجوز تقييدها قانوناً.'
          },
          {
            type: 'p',
            en: 'This provision does not remove the organisation’s obligations concerning properly authorized donations, refunds required by law or the protection of personal information. Liability will be assessed in accordance with applicable law and the circumstances of the matter.',
            ar: 'لا يُسقط هذا الحكم التزامات الجمعية المتعلقة بالتبرعات المصرّح بها أصولاً، أو بالمبالغ الواجب ردّها بموجب القانون، أو بحماية المعلومات الشخصية. وتُقيَّم المسؤولية وفقاً للقانون المعمول به وظروف كل حالة.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 15 – Indemnification',
          ar: 'القسم ١٥ – التعويض'
        },
        blocks: [
          {
            type: 'p',
            en: 'To the extent permitted by law, users are responsible for losses and reasonable costs arising from their unlawful misuse of the website, breach of these Terms or infringement of third-party rights.',
            ar: 'في الحدود التي يسمح بها القانون، يتحمل المستخدمون المسؤولية عن الخسائر والتكاليف المعقولة الناشئة عن إساءة استخدامهم غير المشروعة للموقع أو مخالفتهم لهذه الشروط أو تعديهم على حقوق أطراف ثالثة.'
          },
          {
            type: 'p',
            en: 'This responsibility applies only to losses attributable to the user’s conduct to the extent permitted by law. It does not require a user to indemnify the organisation for matters for which the organisation is legally responsible.',
            ar: 'لا تسري هذه المسؤولية إلا على الخسائر المنسوبة إلى سلوك المستخدم، وفي الحدود التي يسمح بها القانون. ولا تُلزم المستخدم بتعويض الجمعية عن أمور تكون الجمعية مسؤولة عنها قانوناً.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 16 – Severability',
          ar: 'القسم ١٦ – قابلية الفصل'
        },
        blocks: [
          {
            type: 'p',
            en: 'If a provision is unenforceable, the remaining provisions remain effective to the extent permitted by law.',
            ar: 'إذا كان أي حكم غير قابل للتنفيذ، تظل الأحكام الأخرى سارية في الحدود التي يسمح بها القانون.'
          },
          {
            type: 'p',
            en: 'Where possible, an invalid provision will be interpreted or limited to the extent necessary to make it enforceable without altering the remaining provisions.',
            ar: 'حيثما أمكن، يُفسَّر الحكم غير الصالح أو يُقيَّد بالقدر اللازم لجعله قابلاً للتنفيذ من دون تغيير الأحكام الأخرى.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 17 – Waiver and entire agreement',
          ar: 'القسم ١٧ – التنازل عن الحقوق والاتفاق الكامل'
        },
        blocks: [
          {
            type: 'p',
            en: 'Failure to enforce a provision does not waive it. These Terms and the accompanying policies constitute the agreement governing website use and donations, subject to applicable law and any specific agreed donation conditions.',
            ar: 'لا يُعد عدم إنفاذ أي حكم تنازلاً عنه. وتشكّل هذه الشروط والسياسات المرافقة لها الاتفاق الذي يحكم استخدام الموقع والتبرعات، مع مراعاة القانون المعمول به وأي شروط تبرع محددة متفق عليها.'
          },
          {
            type: 'p',
            en: 'Any specific written restrictions accepted for a donation will continue to apply. A delay in exercising a right does not prevent its later exercise, subject to applicable legal limits.',
            ar: 'تظل أي قيود خطية محددة قُبلت بشأن تبرع ما سارية. ولا يمنع التأخر في ممارسة حق من ممارسته لاحقاً، مع مراعاة الحدود القانونية المطبّقة.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 18 – Assignment',
          ar: 'القسم ١٨ – الإحالة إلى الغير'
        },
        blocks: [
          {
            type: 'p',
            en: 'Users may not transfer their rights or obligations under these Terms without written consent. Any assignment by the organisation is subject to applicable law and donor rights.',
            ar: 'لا يجوز للمستخدمين نقل حقوقهم أو التزاماتهم بموجب هذه الشروط من دون موافقة خطية. وتخضع أي إحالة من جانب الجمعية للقانون المعمول به ولحقوق المتبرعين.'
          },
          {
            type: 'p',
            en: 'Any permitted transfer must respect existing donation restrictions, confidentiality obligations and applicable payment authorizations.',
            ar: 'يجب أن تراعي أي إحالة مسموح بها قيود التبرع القائمة والتزامات السرّية والتفويضات بالدفع المطبّقة.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 19 – Force majeure',
          ar: 'القسم ١٩ – القوة القاهرة'
        },
        blocks: [
          {
            type: 'p',
            en: 'Conflict, disasters, government restrictions, outages and other events beyond reasonable control may delay implementation. We will resume affected activities as reasonably practicable.',
            ar: 'قد تؤدي النزاعات والكوارث والقيود الحكومية والانقطاعات وغيرها من الأحداث الخارجة عن السيطرة المعقولة إلى تأخير التنفيذ. وسنستأنف الأنشطة المتأثرة في أقرب وقت ممكن عملياً وبشكل معقول.'
          },
          {
            type: 'p',
            en: 'Other examples include interruption of banking services, transport disruption and restrictions on humanitarian access. Where practicable, the organisation will assess alternative implementation arrangements and communicate material changes affecting restricted donations.',
            ar: 'تشمل الأمثلة الأخرى انقطاع الخدمات المصرفية وتعطّل النقل والقيود على وصول المساعدات الإنسانية. وحيثما أمكن عملياً، ستقيّم الجمعية ترتيبات تنفيذ بديلة وتُبلغ بالتغييرات الجوهرية التي تؤثر في التبرعات المقيّدة.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 20 – Governing law',
          ar: 'القسم ٢٠ – القانون الحاكم'
        },
        blocks: [
          {
            type: 'p',
            en: 'The Republic of Lebanon is the organisation’s country of domicile. These Terms are governed by Lebanese law and disputes are subject to the competent Lebanese courts, without prejudice to mandatory legal rights.',
            ar: 'الجمهورية اللبنانية هي بلد موطن الجمعية. وتخضع هذه الشروط للقانون اللبناني، وتخضع النزاعات لاختصاص المحاكم اللبنانية المختصة، من دون المساس بالحقوق القانونية الإلزامية.'
          },
          {
            type: 'p',
            en: 'Donors are encouraged to contact the organisation first to seek resolution of a complaint. This does not prevent access to a competent court, regulator or card issuer where applicable.',
            ar: 'نشجّع المتبرعين على التواصل مع الجمعية أولاً سعياً إلى حل أي شكوى. ولا يمنع ذلك من اللجوء إلى محكمة مختصة أو جهة رقابية أو الجهة المصدرة للبطاقة عند الاقتضاء.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 21 – Changes to Terms',
          ar: 'القسم ٢١ – التغييرات على الشروط'
        },
        blocks: [
          {
            type: 'p',
            en: 'Updates will be published on the website. Material changes will be communicated where required by law. Existing payment authorizations remain subject to applicable consent requirements.',
            ar: 'تُنشر التحديثات على الموقع. ويُبلَّغ بالتغييرات الجوهرية حيث يقتضي القانون ذلك. وتظل التفويضات بالدفع القائمة خاضعة لمتطلبات الموافقة المطبّقة.'
          },
          {
            type: 'p',
            en: 'The version published at the time of a transaction applies subject to applicable law. Changes to recurring payment amounts or other material authorization terms require appropriate notice and consent where required.',
            ar: 'تسري النسخة المنشورة وقت إجراء المعاملة، مع مراعاة القانون المعمول به. وتتطلب التغييرات على مبالغ الدفعات المتكررة أو غيرها من شروط التفويض الجوهرية إشعاراً مناسباً وموافقة حيث يلزم ذلك.'
          }
        ]
      },
      {
        heading: {
          en: 'Section 22 – Contact information',
          ar: 'القسم ٢٢ – معلومات الاتصال'
        },
        blocks: [
          {
            type: 'p',
            en: 'Meetien Street, Al-Mohntazah Building, Ground Floor, Tripoli, Lebanon. Telephone: +961 6 210607. Email: info@khittatalihsan.org.lb.',
            ar: 'شارع المئتين، بناية المنتزه، الطابق الأرضي، طرابلس، لبنان. الهاتف: \u2066+961 6 210607\u2069. البريد الإلكتروني: \u2066info@khittatalihsan.org.lb\u2069.'
          },
          {
            type: 'p',
            en: 'For payment enquiries, include the transaction reference, date, amount and currency, together with a description of the issue. Never include a full card number, PIN or security code in correspondence.',
            ar: 'في الاستفسارات المتعلقة بالدفع، يُرجى ذكر مرجع المعاملة وتاريخها ومبلغها وعملتها، مع وصف للمشكلة. ولا تُدرج أبداً رقم البطاقة الكامل أو الرقم السرّي (PIN) أو رمز الأمان في المراسلات.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'privacy-policy',
    eyebrow: {
      en: 'TRANSPARENCY & DATA PROTECTION',
      ar: 'الشفافية وحماية البيانات'
    },
    title: { en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
    summary: {
      en: 'How we collect, use, share and protect your personal information, and the rights you have over it.',
      ar: 'كيف نجمع معلوماتك الشخصية ونستخدمها ونشاركها ونحميها، وما حقوقك المتعلقة بها.'
    },
    reviewed: websitePoliciesUpdated,
    intro: [],
    sections: [
      {
        heading: {
          en: '1. Information we collect',
          ar: '١. المعلومات التي نجمعها'
        },
        blocks: [
          {
            type: 'p',
            en: 'We may collect donor names, contact and billing details, donation and sponsorship records, account information where applicable, and technical information such as IP address, browser, device and website usage. Payment information is processed through authorized payment providers.',
            ar: 'قد نجمع أسماء المتبرعين وبيانات الاتصال والفوترة الخاصة بهم، وسجلات التبرعات والكفالات، ومعلومات الحساب عند الاقتضاء، والمعلومات التقنية مثل عنوان بروتوكول الإنترنت (IP) والمتصفح والجهاز واستخدام الموقع. وتُعالج معلومات الدفع عبر مزوّدي خدمات دفع مخوّلين.'
          },
          {
            type: 'p',
            en: 'Information may be supplied directly through forms, correspondence or sponsorship applications, or generated when a user interacts with the website. Transaction references and payment status may be received from the payment provider. Only information reasonably necessary for the relevant purpose should be requested.',
            ar: 'قد تُقدَّم المعلومات مباشرة عبر النماذج أو المراسلات أو طلبات الكفالة، أو تنشأ عند تفاعل المستخدم مع الموقع. وقد نتلقى مراجع المعاملات وحالة الدفع من مزوّد خدمة الدفع. وينبغي ألا تُطلب إلا المعلومات اللازمة بشكل معقول للغرض المعني.'
          }
        ]
      },
      {
        heading: {
          en: '2. How information is used',
          ar: '٢. كيفية استخدام المعلومات'
        },
        blocks: [
          {
            type: 'p',
            en: 'Information may be used to process donations, administer sponsorships, issue confirmations, respond to enquiries, improve services, prevent fraud and meet legal obligations. Marketing communications may be sent where permitted; recipients may opt out.',
            ar: 'قد تُستخدم المعلومات لمعالجة التبرعات وإدارة الكفالات وإصدار التأكيدات والرد على الاستفسارات وتحسين الخدمات ومنع الاحتيال والوفاء بالالتزامات القانونية. وقد تُرسل رسائل تسويقية حيث يُسمح بذلك؛ ويمكن للمتلقين إلغاء الاشتراك فيها.'
          },
          {
            type: 'p',
            en: 'Donation administration may include reconciliation, responding to payment disputes and maintaining records of donor restrictions. Marketing preferences are separate from essential communications about payments and sponsorships. Donors may request that promotional communications cease without cancelling their sponsorship.',
            ar: 'قد تشمل إدارة التبرعات إجراء المطابقة، والرد على الاعتراضات على الدفعات، وحفظ سجلات قيود المتبرعين. وتُعد التفضيلات التسويقية منفصلة عن الرسائل الأساسية المتعلقة بالدفعات والكفالات. ويمكن للمتبرعين طلب وقف الرسائل الترويجية من دون إلغاء كفالتهم.'
          }
        ]
      },
      {
        heading: { en: '3. Payment security', ar: '٣. أمن الدفع' },
        blocks: [
          {
            type: 'p',
            en: 'Payments are processed through authorized payment service providers. Khittat Al Ihsan does not sell or rent personal information. Full card details and security codes should not be retained by the organisation; payment processing and any recurring-payment tokens must be handled securely through the authorized provider. Donors should not send card details by email.',
            ar: 'تُعالج الدفعات عبر مزوّدي خدمات دفع مخوّلين. ولا تبيع جمعية خطط الإحسان المعلومات الشخصية ولا تؤجّرها. وينبغي ألا تحتفظ الجمعية ببيانات البطاقة الكاملة أو رموز الأمان؛ ويجب التعامل مع معالجة الدفع وأي رموز مميّزة (tokens) للدفع المتكرر بشكل آمن عبر المزوّد المخوّل. وينبغي للمتبرعين عدم إرسال بيانات البطاقة عبر البريد الإلكتروني.'
          },
          {
            type: 'p',
            en: 'Payment credentials must be handled through the authorized payment environment. Where recurring payments use a token, the token represents the payment authorization rather than a request for the donor to send card details to staff. Donors should verify the website address and contact their issuer if they suspect misuse.',
            ar: 'يجب التعامل مع بيانات اعتماد الدفع ضمن بيئة الدفع المخوّلة. وعندما تستخدم الدفعات المتكررة رمزاً مميّزاً، فإن هذا الرمز يمثّل التفويض بالدفع، وليس طلباً من المتبرع لإرسال بيانات بطاقته إلى الموظفين. وينبغي للمتبرعين التحقق من عنوان الموقع والتواصل مع الجهة المصدرة للبطاقة إذا اشتبهوا في إساءة استخدام.'
          }
        ]
      },
      {
        heading: { en: '4. Sharing information', ar: '٤. مشاركة المعلومات' },
        blocks: [
          {
            type: 'p',
            en: 'Information may be disclosed only as necessary to authorized payment processors, hosting and IT providers, and competent authorities where required by law. Cross-border processing may occur where necessary and lawful.',
            ar: 'لا يجوز الإفصاح عن المعلومات إلا بالقدر اللازم لجهات معالجة الدفع المخوّلة، ومزوّدي خدمات الاستضافة وتقنية المعلومات، والسلطات المختصة حيث يقتضي القانون ذلك. وقد تجري المعالجة عبر الحدود حيث يكون ذلك ضرورياً ومشروعاً.'
          },
          {
            type: 'p',
            en: 'Service providers should receive only the information necessary for their functions and be subject to appropriate confidentiality and security arrangements. Disclosure to authorities may occur in connection with lawful requests, fraud investigations or regulatory obligations. Information processed abroad may be subject to the laws of the relevant jurisdiction.',
            ar: 'ينبغي ألا يتلقى مزوّدو الخدمات سوى المعلومات اللازمة لأداء مهامهم، وأن يخضعوا لترتيبات مناسبة للسرّية والأمن. وقد يجري الإفصاح للسلطات في إطار الطلبات القانونية أو التحقيقات في الاحتيال أو الالتزامات التنظيمية. وقد تخضع المعلومات المُعالجة في الخارج لقوانين الولاية القضائية المعنية.'
          }
        ]
      },
      {
        heading: { en: '5. Data security', ar: '٥. أمن البيانات' },
        blocks: [
          {
            type: 'p',
            en: 'Appropriate technical and organizational safeguards are to be maintained. No online transmission can be guaranteed absolutely secure.',
            ar: 'يجب الحفاظ على ضمانات تقنية وتنظيمية مناسبة. ولا يمكن ضمان الأمان المطلق لأي نقل للبيانات عبر الإنترنت.'
          },
          {
            type: 'p',
            en: 'Safeguards should include access restrictions, secure handling of records and appropriate review of suspected security incidents. Staff access should be limited to legitimate operational needs. Where required by law, affected persons or authorities will be notified of relevant incidents.',
            ar: 'ينبغي أن تشمل الضمانات قيوداً على الوصول، والتعامل الآمن مع السجلات، والمراجعة المناسبة للحوادث الأمنية المشتبه بها. وينبغي أن يقتصر وصول الموظفين على الاحتياجات التشغيلية المشروعة. وحيث يقتضي القانون ذلك، سيُبلَّغ الأشخاص المتأثرون أو السلطات بالحوادث ذات الصلة.'
          }
        ]
      },
      {
        heading: {
          en: '6. Third-party websites',
          ar: '٦. مواقع الأطراف الثالثة'
        },
        blocks: [
          {
            type: 'p',
            en: 'External sites have their own privacy practices. Users should review their policies before providing information.',
            ar: 'للمواقع الخارجية ممارسات الخصوصية الخاصة بها. وينبغي للمستخدمين مراجعة سياساتها قبل تقديم المعلومات.'
          },
          {
            type: 'p',
            en: 'This policy applies to information handled by Khittat Al Ihsan. When users move to an external website, that provider’s own privacy terms may apply, including to payment authentication.',
            ar: 'تنطبق هذه السياسة على المعلومات التي تتعامل معها جمعية خطط الإحسان. وعند انتقال المستخدمين إلى موقع خارجي، قد تسري شروط الخصوصية الخاصة بذلك المزوّد، بما في ذلك على مصادقة الدفع.'
          }
        ]
      },
      {
        heading: {
          en: '7. Cookies and tracking',
          ar: '٧. ملفات تعريف الارتباط والتتبّع'
        },
        blocks: [
          {
            type: 'p',
            en: 'Cookies and similar technologies may be used for website functionality, analytics and marketing where applicable. Users may manage cookies through browser settings and any available consent controls.',
            ar: 'قد تُستخدم ملفات تعريف الارتباط والتقنيات المماثلة لتشغيل وظائف الموقع والتحليلات والتسويق عند الاقتضاء. ويمكن للمستخدمين إدارة ملفات تعريف الارتباط من خلال إعدادات المتصفح وأي أدوات متاحة للموافقة.'
          },
          {
            type: 'p',
            en: 'Essential cookies may support sessions and security; analytics or preference cookies may support website improvement. Where consent is required for non-essential technologies, it should be obtained through appropriate controls. Disabling certain cookies may affect website functionality.',
            ar: 'قد تدعم ملفات تعريف الارتباط الأساسية الجلسات والأمان؛ وقد تدعم ملفات التحليلات أو التفضيلات تحسين الموقع. وحيث تلزم الموافقة على التقنيات غير الأساسية، ينبغي الحصول عليها من خلال أدوات مناسبة. وقد يؤثر تعطيل بعض ملفات تعريف الارتباط في وظائف الموقع.'
          }
        ]
      },
      {
        heading: { en: '8. Data retention', ar: '٨. الاحتفاظ بالبيانات' },
        blocks: [
          {
            type: 'p',
            en: 'Personal information is retained only as necessary for the stated purposes and applicable legal, accounting and recordkeeping requirements.',
            ar: 'لا يُحتفظ بالمعلومات الشخصية إلا بالقدر اللازم للأغراض المعلنة وللمتطلبات القانونية والمحاسبية ومتطلبات حفظ السجلات المطبّقة.'
          },
          {
            type: 'p',
            en: 'Retention periods depend on the purpose of collection and applicable accounting, audit, legal and dispute-resolution requirements. Information no longer required should be securely deleted or anonymized, subject to lawful retention obligations.',
            ar: 'تعتمد مدد الاحتفاظ على الغرض من الجمع وعلى المتطلبات المطبّقة المتعلقة بالمحاسبة والتدقيق والقانون وتسوية النزاعات. وينبغي حذف المعلومات التي لم تعد لازمة بشكل آمن أو إخفاء هويتها، مع مراعاة التزامات الاحتفاظ القانونية.'
          }
        ]
      },
      {
        heading: { en: '9. Your rights', ar: '٩. حقوقك' },
        blocks: [
          {
            type: 'p',
            en: 'Donors may contact us to request access, correction, deletion or restriction of their personal information, subject to applicable law and required record retention.',
            ar: 'يمكن للمتبرعين التواصل معنا لطلب الاطلاع على معلوماتهم الشخصية أو تصحيحها أو حذفها أو تقييد معالجتها، مع مراعاة القانون المعمول به ومتطلبات الاحتفاظ بالسجلات.'
          },
          {
            type: 'p',
            en: 'Requests should identify the information concerned and the requested action. Reasonable identity verification may be necessary before disclosure or alteration. A request to delete information may be limited where records must be retained for legal or accounting purposes.',
            ar: 'ينبغي أن تحدد الطلبات المعلومات المعنية والإجراء المطلوب. وقد يلزم التحقق من الهوية بشكل معقول قبل الإفصاح عن المعلومات أو تعديلها. وقد يكون طلب حذف المعلومات محدوداً حيث يجب الاحتفاظ بالسجلات لأغراض قانونية أو محاسبية.'
          }
        ]
      },
      {
        heading: { en: '10. Children’s privacy', ar: '١٠. خصوصية الأطفال' },
        blocks: [
          {
            type: 'p',
            en: 'Online payments are intended for adults with legal capacity. Beneficiary and sponsored-child information must be handled separately with appropriate safeguarding and confidentiality.',
            ar: 'الدفعات الإلكترونية مخصصة للبالغين المتمتعين بالأهلية القانونية. ويجب التعامل مع معلومات المستفيدين والأطفال المكفولين بشكل منفصل، مع توفير الحماية والسرّية المناسبتين.'
          },
          {
            type: 'p',
            en: 'Sponsorship does not give donors unrestricted access to a child’s personal information or direct contact details. Reports and images should be shared only where appropriate authorization and safeguarding requirements are satisfied.',
            ar: 'لا تمنح الكفالة المتبرعين وصولاً غير مقيّد إلى المعلومات الشخصية للطفل أو بيانات الاتصال المباشر به. وينبغي ألا تُشارك التقارير والصور إلا عند استيفاء متطلبات التفويض والحماية المناسبة.'
          }
        ]
      },
      {
        heading: {
          en: '11. Policy updates and contact',
          ar: '١١. تحديثات السياسة والاتصال'
        },
        blocks: [
          {
            type: 'p',
            en: 'Updates will be published on the website. Privacy enquiries: Meetien Street, Al-Mohntazah Building, Ground Floor, Tripoli, Lebanon. Telephone: +961 6 210607. Email: info@khittatalihsan.org.lb.',
            ar: 'تُنشر التحديثات على الموقع. لاستفسارات الخصوصية: شارع المئتين، بناية المنتزه، الطابق الأرضي، طرابلس، لبنان. الهاتف: \u2066+961 6 210607\u2069. البريد الإلكتروني: \u2066info@khittatalihsan.org.lb\u2069.'
          },
          {
            type: 'p',
            en: 'Privacy enquiries should describe the issue without including unnecessary sensitive information. Material changes to this policy will be communicated where required by applicable law.',
            ar: 'ينبغي أن تصف استفسارات الخصوصية المشكلة من دون تضمين معلومات حساسة غير ضرورية. وسيُبلَّغ بالتغييرات الجوهرية على هذه السياسة حيث يقتضي القانون المعمول به ذلك.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'shipping-and-delivery-policy',
    eyebrow: {
      en: 'DONATION AND PROJECT DELIVERY',
      ar: 'تنفيذ التبرعات والمشاريع'
    },
    title: { en: 'Shipping and Delivery Policy', ar: 'سياسة الشحن والتسليم' },
    summary: {
      en: 'How donations are processed and charitable assistance is delivered. No physical goods are sold or shipped.',
      ar: 'كيف تُعالج التبرعات وتُقدَّم المساعدات الخيرية. لا تُباع أي سلع مادية ولا تُشحن.'
    },
    reviewed: websitePoliciesUpdated,
    intro: [],
    sections: [
      {
        heading: { en: '1. Shipping costs', ar: '١. تكاليف الشحن' },
        blocks: [
          {
            type: 'p',
            en: 'Not applicable. The website accepts donations and sponsorship payments only; no physical products are sold or shipped to donors.',
            ar: 'لا تنطبق. يقبل الموقع التبرعات ودفعات الكفالة فقط؛ ولا تُباع أي منتجات مادية للمتبرعين ولا تُشحن إليهم.'
          },
          {
            type: 'p',
            en: 'No postage, courier or delivery charge is payable by a donor for receiving goods, because the website does not offer goods for sale. Programme logistics are distinct from commercial shipping charges.',
            ar: 'لا يتحمل المتبرع أي رسوم بريد أو نقل أو توصيل مقابل استلام سلع، لأن الموقع لا يعرض سلعاً للبيع. وتختلف الخدمات اللوجستية للبرامج عن رسوم الشحن التجاري.'
          }
        ]
      },
      {
        heading: {
          en: '2. Processing and delivery times',
          ar: '٢. مدة المعالجة والتنفيذ'
        },
        blocks: [
          {
            type: 'p',
            en: 'Donations are processed subject to payment authorization. Confirmation is provided through the available checkout or communication channel. Humanitarian implementation timelines depend on the programme, funding, access and operational conditions and are not guaranteed unless expressly agreed.',
            ar: 'تُعالج التبرعات رهناً بالتفويض بالدفع. ويُقدَّم التأكيد عبر قناة الدفع أو التواصل المتاحة. وتعتمد المُهل الزمنية للتنفيذ الإنساني على البرنامج والتمويل وإمكانية الوصول والظروف التشغيلية، وهي غير مضمونة ما لم يُتفق على ذلك صراحةً.'
          },
          {
            type: 'p',
            en: 'Payment processing begins when the donor submits the transaction for authorization. If confirmation is missing, the donor should check the payment status before submitting a second payment. Project implementation may require procurement, beneficiary assessment, partner coordination and access arrangements. Any programme-specific schedule communicated to a donor remains subject to its stated conditions.',
            ar: 'تبدأ معالجة الدفع عندما يرسل المتبرع المعاملة للتفويض. وإذا لم يصل التأكيد، فينبغي للمتبرع التحقق من حالة الدفع قبل إرسال دفعة ثانية. وقد يتطلب تنفيذ المشروع أعمال شراء وتقييماً للمستفيدين وتنسيقاً مع الشركاء وترتيبات للوصول. ويظل أي جدول زمني خاص ببرنامج معيّن يُبلَّغ به المتبرع خاضعاً للشروط المبيّنة فيه.'
          }
        ]
      },
      {
        heading: { en: '3. Delivery method', ar: '٣. طريقة التسليم' },
        blocks: [
          {
            type: 'p',
            en: 'Charitable assistance is delivered to eligible beneficiaries through the organisation or its authorized implementing partners. Donors do not receive physical goods. Project updates may be provided where available and appropriate, subject to beneficiary privacy.',
            ar: 'تُقدَّم المساعدات الخيرية إلى المستفيدين المستحقين عبر الجمعية أو شركائها المنفّذين المخوّلين. ولا يتلقى المتبرعون سلعاً مادية. وقد تُقدَّم تحديثات عن المشاريع حيث تكون متاحة ومناسبة، مع مراعاة خصوصية المستفيدين.'
          },
          {
            type: 'p',
            en: 'Assistance may be delivered through distributions, services or other programme activities according to assessed needs. Updates may include reports or photographs when available, but personal information about beneficiaries will not be disclosed merely because a donation has been made.',
            ar: 'قد تُقدَّم المساعدات من خلال التوزيعات أو الخدمات أو أنشطة البرامج الأخرى وفقاً للاحتياجات المقيَّمة. وقد تتضمن التحديثات تقارير أو صوراً عند توافرها، لكن لن يُفصح عن المعلومات الشخصية للمستفيدين لمجرد تقديم تبرع.'
          }
        ]
      },
      {
        heading: {
          en: '4. Customs, duties and taxes',
          ar: '٤. الجمارك والرسوم والضرائب'
        },
        blocks: [
          {
            type: 'p',
            en: 'Not applicable to donor shipping. Any operational logistics costs associated with charitable projects are managed under the relevant programme arrangements.',
            ar: 'لا تنطبق على الشحن إلى المتبرعين. وتُدار أي تكاليف لوجستية تشغيلية مرتبطة بالمشاريع الخيرية ضمن ترتيبات البرامج المعنية.'
          },
          {
            type: 'p',
            en: 'Where charitable projects involve transport or imports, relevant operational charges are managed within programme arrangements and applicable legal requirements. Donors are not recipients of imported merchandise through this website.',
            ar: 'عندما تتضمن المشاريع الخيرية نقلاً أو استيراداً، تُدار الرسوم التشغيلية ذات الصلة ضمن ترتيبات البرنامج والمتطلبات القانونية المطبّقة. ولا يُعد المتبرعون متلقّين لبضائع مستوردة عبر هذا الموقع.'
          }
        ]
      },
      {
        heading: { en: '5. Delivery issues', ar: '٥. مشكلات التسليم' },
        blocks: [
          {
            type: 'p',
            en: 'If implementation is delayed or affected by circumstances beyond reasonable control, the organisation will take reasonable steps to address the issue. Donors may contact us regarding missing payment confirmations or project enquiries.',
            ar: 'إذا تأخر التنفيذ أو تأثر بظروف خارجة عن السيطرة المعقولة، فستتخذ الجمعية خطوات معقولة لمعالجة المشكلة. ويمكن للمتبرعين التواصل معنا بشأن تأكيدات الدفع التي لم تصلهم أو الاستفسارات المتعلقة بالمشاريع.'
          },
          {
            type: 'p',
            en: 'Where a project cannot proceed as planned, the organisation will assess reasonable alternatives consistent with donor restrictions and applicable law. A delay in implementation does not automatically create a refund entitlement; any refund request will be considered under the refund policy.',
            ar: 'إذا تعذّر تنفيذ مشروع كما هو مخطط له، فستقيّم الجمعية البدائل المعقولة المتوافقة مع قيود المتبرع والقانون المعمول به. ولا يُنشئ التأخر في التنفيذ تلقائياً حقاً في استرداد المبلغ؛ وسيُنظر في أي طلب استرداد بموجب سياسة ردّ الأموال.'
          }
        ]
      },
      {
        heading: { en: '6. Contact', ar: '٦. الاتصال' },
        blocks: [
          {
            type: 'p',
            en: 'Meetien Street, Al-Mohntazah Building, Ground Floor, Tripoli, Lebanon. Telephone: +961 6 210607. Email: info@khittatalihsan.org.lb.',
            ar: 'شارع المئتين، بناية المنتزه، الطابق الأرضي، طرابلس، لبنان. الهاتف: \u2066+961 6 210607\u2069. البريد الإلكتروني: \u2066info@khittatalihsan.org.lb\u2069.'
          },
          {
            type: 'p',
            en: 'For a missing confirmation, provide the payment date, amount, currency and transaction reference if available. For project enquiries, identify the programme or sponsorship concerned.',
            ar: 'في حال عدم وصول التأكيد، يُرجى ذكر تاريخ الدفع والمبلغ والعملة ومرجع المعاملة إن وُجد. وفي الاستفسارات المتعلقة بالمشاريع، يُرجى تحديد البرنامج أو الكفالة المعنية.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'refund-policy',
    eyebrow: { en: 'DONOR CARE', ar: 'رعاية المتبرعين' },
    title: {
      en: 'Refund, Cancellation and Exchange Policy',
      ar: 'سياسة ردّ الأموال والإلغاء والاستبدال'
    },
    summary: {
      en: 'When a donation can be refunded and how to cancel a recurring sponsorship.',
      ar: 'متى يمكن ردّ التبرع وكيفية إلغاء كفالة متكررة.'
    },
    reviewed: websitePoliciesUpdated,
    intro: [],
    sections: [
      {
        heading: { en: '1. Refund policy', ar: '١. سياسة ردّ الأموال' },
        blocks: [
          {
            type: 'p',
            en: 'Charitable donations and completed sponsorship payments are generally non-refundable. Refund requests may be considered for duplicate or incorrect transactions, subject to verification and applicable law. Contact us promptly with the transaction reference, date, amount and reason. Approved refunds are returned to the original payment method; timing depends on the payment provider and issuing bank. Unauthorized transactions should also be reported to the card issuer.',
            ar: 'التبرعات الخيرية ودفعات الكفالة المكتملة غير قابلة للردّ عموماً. ويجوز النظر في طلبات الاسترداد للمعاملات المكررة أو غير الصحيحة، رهناً بالتحقق والقانون المعمول به. تواصل معنا فوراً مع ذكر مرجع المعاملة وتاريخها ومبلغها والسبب. وتُعاد المبالغ الموافق على ردّها إلى وسيلة الدفع الأصلية؛ ويعتمد التوقيت على مزوّد خدمة الدفع والمصرف المُصدر. وينبغي أيضاً إبلاغ الجهة المصدرة للبطاقة بالمعاملات غير المصرّح بها.'
          },
          {
            type: 'p',
            en: 'A duplicate transaction means an unintended repeated payment; an incorrect transaction may include an unintended amount or processing error. The organisation will review the payment record and any supporting information before deciding whether a refund is appropriate. Approved refunds will be initiated through the original payment channel where possible, subject to provider rules and applicable law. The donor will be informed of the outcome. Bank processing times may vary; no fixed settlement period is promised.',
            ar: 'المعاملة المكررة هي دفعة تكررت من غير قصد؛ وقد تشمل المعاملة غير الصحيحة مبلغاً غير مقصود أو خطأً في المعالجة. وستراجع الجمعية سجل الدفع وأي معلومات داعمة قبل أن تقرر ما إذا كان الردّ مناسباً. وسيُبدأ بردّ المبالغ الموافق عليها عبر قناة الدفع الأصلية حيثما أمكن، رهناً بقواعد مزوّد الخدمة والقانون المعمول به. وسيُبلَّغ المتبرع بالنتيجة. وقد تختلف مدد المعالجة المصرفية؛ ولا يوجد وعد بمدة تسوية محددة.'
          }
        ]
      },
      {
        heading: { en: '2. Cancellation policy', ar: '٢. سياسة الإلغاء' },
        blocks: [
          {
            type: 'p',
            en: 'One-off donations cannot ordinarily be cancelled after successful processing, except under the refund policy or applicable law. Donors may request cancellation of future recurring sponsorship payments by contacting the organisation. Requests should be made before the next scheduled charge; payments already processed remain subject to the refund policy.',
            ar: 'لا يمكن عادةً إلغاء التبرعات لمرة واحدة بعد معالجتها بنجاح، إلا بموجب سياسة ردّ الأموال أو القانون المعمول به. ويمكن للمتبرعين طلب إلغاء دفعات الكفالة المتكررة المستقبلية بالتواصل مع الجمعية. وينبغي تقديم الطلبات قبل موعد الخصم التالي؛ وتظل الدفعات التي سبقت معالجتها خاضعة لسياسة ردّ الأموال.'
          },
          {
            type: 'p',
            en: 'To cancel a recurring sponsorship, contact us with the donor name, sponsorship reference if available and a clear request to stop future charges. Requests should be submitted sufficiently before the next scheduled charge to allow processing. The organisation should confirm the cancellation status; if a further charge occurs, contact us promptly for review. Cancellation of future payments does not automatically reverse previous donations.',
            ar: 'لإلغاء كفالة متكررة، تواصل معنا مع ذكر اسم المتبرع ومرجع الكفالة إن وُجد وطلب واضح بوقف الخصومات المستقبلية. وينبغي تقديم الطلبات قبل موعد الخصم التالي بوقت كافٍ لمعالجتها. وينبغي للجمعية تأكيد حالة الإلغاء؛ وإذا حدث خصم آخر، فتواصل معنا فوراً لمراجعته. ولا يؤدي إلغاء الدفعات المستقبلية تلقائياً إلى عكس التبرعات السابقة.'
          }
        ]
      },
      {
        heading: { en: '3. Exchange policy', ar: '٣. سياسة الاستبدال' },
        blocks: [
          {
            type: 'p',
            en: 'Not applicable. No goods or commercial services are sold through the website.',
            ar: 'لا تنطبق. لا تُباع أي سلع أو خدمات تجارية عبر الموقع.'
          },
          {
            type: 'p',
            en: 'As donations are not purchases, there is no product return, replacement or exchange process. Requests concerning an incorrect donation designation may be reviewed separately in accordance with donor restrictions and applicable law.',
            ar: 'بما أن التبرعات ليست عمليات شراء، فلا توجد إجراءات لإرجاع المنتجات أو استبدالها أو تبديلها. ويجوز مراجعة الطلبات المتعلقة بتخصيص تبرع غير صحيح بشكل منفصل، وفقاً لقيود المتبرع والقانون المعمول به.'
          }
        ]
      },
      {
        heading: {
          en: '4. General conditions and contact',
          ar: '٤. الشروط العامة والاتصال'
        },
        blocks: [
          {
            type: 'p',
            en: 'Requests are subject to transaction verification. Do not provide full card numbers or security codes. Nothing in this policy limits mandatory legal rights. Meetien Street, Al-Mohntazah Building, Ground Floor, Tripoli, Lebanon. Telephone: +961 6 210607. Email: info@khittatalihsan.org.lb.',
            ar: 'تخضع الطلبات للتحقق من المعاملة. ولا تقدّم أرقام البطاقات الكاملة أو رموز الأمان. ولا يحدّ أي نص في هذه السياسة من الحقوق القانونية الإلزامية. شارع المئتين، بناية المنتزه، الطابق الأرضي، طرابلس، لبنان. الهاتف: \u2066+961 6 210607\u2069. البريد الإلكتروني: \u2066info@khittatalihsan.org.lb\u2069.'
          },
          {
            type: 'p',
            en: 'For refund or cancellation requests, contact the organisation using the details above and retain any correspondence or confirmation. The organisation may request limited additional information to verify the transaction. Donors who suspect unauthorized card use should notify their card issuer promptly. Nothing prevents a donor from exercising applicable statutory or cardholder rights.',
            ar: 'لطلبات الاسترداد أو الإلغاء، تواصل مع الجمعية باستخدام البيانات أعلاه واحتفظ بأي مراسلات أو تأكيدات. ويجوز للجمعية طلب معلومات إضافية محدودة للتحقق من المعاملة. وينبغي للمتبرعين الذين يشتبهون في استخدام غير مصرّح به للبطاقة إبلاغ الجهة المصدرة لبطاقتهم فوراً. ولا يمنع أي نص المتبرع من ممارسة الحقوق القانونية أو حقوق حامل البطاقة المطبّقة.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'child-protection',
    eyebrow: { en: 'SAFEGUARDING', ar: 'الحماية' },
    title: { en: 'Child Protection Policy', ar: 'سياسة حماية الطفل' },
    summary: {
      en: 'Our commitment to protecting children from abuse, exploitation, neglect and harm across all programmes.',
      ar: 'التزامنا بحماية الأطفال من الانتهاك والاستغلال والإهمال والأذى في جميع برامجنا.'
    },
    intro: [
      {
        type: 'p',
        en: 'Khittat Al Ihsan Charitable Organization is committed to promoting and protecting the safety, wellbeing and dignity of all children. We have zero tolerance for child abuse, exploitation, neglect and harmful child labour.',
        ar: 'تلتزم جمعية خطط الإحسان الخيرية بتعزيز وحماية سلامة جميع الأطفال وعافيتهم وكرامتهم. ولا نتهاون إطلاقاً مع انتهاك الأطفال أو استغلالهم أو إهمالهم أو تشغيلهم في أعمال ضارة.'
      },
      {
        type: 'p',
        en: 'Children are central to much of our work — in orphan sponsorship, school support, our community kitchen and our health programmes. Everyone who works with Khittat Al Ihsan, including employees, volunteers, contractors and implementing partners, shares responsibility for safeguarding children and reporting any concern.',
        ar: 'يقع الأطفال في صميم كثير من أعمالنا — في كفالة الأيتام، والدعم المدرسي، ومطبخنا المجتمعي، وبرامجنا الصحية. ويتشارك كل من يعمل مع خطط الإحسان، من موظفين ومتطوعين ومتعاقدين وشركاء منفّذين، مسؤولية حماية الأطفال والإبلاغ عن أي مخاوف.'
      }
    ],
    sections: [
      {
        heading: { en: 'Our commitment', ar: 'التزامنا' },
        blocks: [
          {
            type: 'list',
            en: [
              'protecting the rights, safety and best interests of children in all our programmes and activities',
              'maintaining a child-safe organisational culture',
              'preventing child abuse, exploitation, neglect and harmful child labour',
              'ensuring children are treated with dignity, respect and inclusion',
              'using child-safe recruitment, screening and vetting processes',
              'providing child protection training for all personnel in contact with children',
              'maintaining clear reporting and response procedures',
              'promoting child-safe communication, imagery and consent practices',
              'applying child safeguarding standards across our partnerships, contractors and supply chains'
            ],
            ar: [
              'حماية حقوق الأطفال وسلامتهم ومصالحهم الفضلى في جميع برامجنا وأنشطتنا',
              'الحفاظ على ثقافة مؤسسية آمنة للأطفال',
              'منع انتهاك الأطفال واستغلالهم وإهمالهم وتشغيلهم في أعمال ضارة',
              'ضمان معاملة الأطفال بكرامة واحترام وشمول',
              'اتّباع عمليات توظيف وفرز وتدقيق آمنة للأطفال',
              'توفير تدريب على حماية الطفل لجميع العاملين الذين يتواصلون مع الأطفال',
              'الحفاظ على إجراءات واضحة للإبلاغ والاستجابة',
              'تعزيز ممارسات آمنة للأطفال في التواصل والصور والموافقة',
              'تطبيق معايير حماية الطفل على شراكاتنا والمتعاقدين معنا وسلاسل التوريد'
            ]
          }
        ]
      },
      {
        heading: { en: 'Images and stories of children', ar: 'صور الأطفال وقصصهم' },
        blocks: [
          {
            type: 'p',
            en: 'We film and photograph our work so that donors can see where their support goes. Where a child appears in our materials we obtain the informed consent of a parent, guardian or the responsible caregiver, explain how the material will be used, and respect any decision to decline. We do not publish information that could identify a child’s home or school where that would put them at risk, we do not use imagery that strips a child of dignity, and we remove material on request.',
            ar: 'نوثّق عملنا بالصور والفيديو ليرى المتبرعون إلى أين يذهب دعمهم. وعندما يظهر طفل في موادنا، نحصل على موافقة مستنيرة من أحد الوالدين أو الوصي أو مقدّم الرعاية المسؤول، ونشرح كيف ستُستخدم المادة، ونحترم أي قرار بالرفض. ولا ننشر معلومات قد تُعرّف بمنزل الطفل أو مدرسته إذا كان ذلك يعرّضه للخطر، ولا نستخدم صوراً تنزع عن الطفل كرامته، ونحذف المادة عند الطلب.'
          }
        ]
      },
      {
        heading: { en: 'Our standards', ar: 'معاييرنا' },
        blocks: [
          {
            type: 'p',
            en: 'Our Child Protection Policy is aligned with Lebanese law and with recognised international safeguarding frameworks, including:',
            ar: 'تتوافق سياسة حماية الطفل لدينا مع القانون اللبناني ومع الأطر الدولية المعترف بها في الحماية، ومنها:'
          },
          {
            type: 'list',
            en: [
              'the UN Convention on the Rights of the Child',
              'Lebanese Law No. 422 of 2002 on the Protection of Juveniles in Conflict with the Law or at Risk',
              'the Core Humanitarian Standard on Quality and Accountability',
              'international child-safeguarding good practice for organisations working with children'
            ],
            ar: [
              'اتفاقية الأمم المتحدة لحقوق الطفل',
              'القانون اللبناني رقم ٤٢٢ لعام ٢٠٠٢ المتعلق بحماية الأحداث المخالفين للقانون أو المعرّضين للخطر',
              'المعيار الإنساني الأساسي للجودة والمساءلة',
              'الممارسات الدولية الفضلى في حماية الطفل للمؤسسات العاملة مع الأطفال'
            ]
          },
          {
            type: 'p',
            en: 'These standards guide how we prevent, identify and respond to child protection risks across our operations, and how we work with the Lebanese authorities and specialised child protection agencies when a referral is needed.',
            ar: 'توجّه هذه المعايير كيفية منعنا لمخاطر حماية الطفل وتحديدها والاستجابة لها في جميع عملياتنا، وكيفية عملنا مع السلطات اللبنانية والجهات المتخصصة في حماية الطفل عند الحاجة إلى الإحالة.'
          }
        ]
      },
      {
        heading: { en: 'How to report concerns', ar: 'كيفية الإبلاغ عن المخاوف' },
        blocks: [
          {
            type: 'p',
            en: 'Any concern about the safety or wellbeing of a child must be reported immediately. You do not need to be certain — report what you have seen or heard and let the assessment follow.',
            ar: 'يجب الإبلاغ فوراً عن أي مخاوف تتعلق بسلامة طفل أو عافيته. ولا يُشترط أن تكون متأكداً — أبلِغ عما رأيته أو سمعته واترك التقييم لاحقاً.'
          },
          emergencyNote,
          {
            type: 'p',
            en: 'You can raise a concern with us through our complaints channels, in confidence and anonymously if you prefer.',
            ar: 'ويمكنك إبلاغنا عن أي مخاوف من خلال قنوات الشكاوى لدينا، بسرّية وبشكل مجهول إذا كنت تفضّل ذلك.'
          }
        ]
      },
      {
        heading: { en: 'Review and accountability', ar: 'المراجعة والمساءلة' },
        blocks: [
          {
            type: 'p',
            en: 'This policy is reviewed regularly and after any reportable incident, so that our screening, training and response systems remain effective. Oversight is maintained by our leadership and our Board.',
            ar: 'تُراجع هذه السياسة بشكل منتظم وبعد أي حادثة واجبة الإبلاغ، لتبقى أنظمة الفرز والتدريب والاستجابة لدينا فعّالة. وتتولى قيادتنا ومجلس إدارتنا الإشراف على ذلك.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'safeguarding-pseah',
    eyebrow: { en: 'SAFEGUARDING', ar: 'الحماية' },
    title: {
      en: 'Safeguarding of Vulnerable Persons and PSEAH Policy',
      ar: 'سياسة حماية الأشخاص المعرّضين للخطر ومنع الاستغلال والانتهاك والتحرش الجنسيين'
    },
    summary: {
      en: 'Standards and procedures to prevent exploitation, abuse and harassment and to safeguard people at risk.',
      ar: 'معايير وإجراءات لمنع الاستغلال والانتهاك والتحرش وحماية الأشخاص المعرّضين للخطر.'
    },
    intro: [
      {
        type: 'p',
        en: 'Khittat Al Ihsan Charitable Organization is committed to protecting the rights, dignity, safety and wellbeing of all vulnerable persons, including adults at risk. We maintain zero tolerance for exploitation, abuse and harassment in any form, including sexual exploitation, abuse and harassment (PSEAH).',
        ar: 'تلتزم جمعية خطط الإحسان الخيرية بحماية حقوق جميع الأشخاص المعرّضين للخطر وكرامتهم وسلامتهم وعافيتهم، بمن فيهم الراشدون المعرّضون للخطر. ولا نتهاون إطلاقاً مع الاستغلال والانتهاك والتحرش بأي شكل، بما في ذلك الاستغلال والانتهاك والتحرش الجنسيين.'
      },
      {
        type: 'p',
        en: 'This commitment applies across all of our activities, programmes, partnerships and operations in Lebanon, and to every person acting on our behalf.',
        ar: 'ينطبق هذا الالتزام على جميع أنشطتنا وبرامجنا وشراكاتنا وعملياتنا في لبنان، وعلى كل شخص يعمل بالنيابة عنا.'
      }
    ],
    sections: [
      {
        heading: { en: 'Our commitment', ar: 'التزامنا' },
        blocks: [
          {
            type: 'list',
            en: [
              'safeguarding vulnerable persons in all areas of our work',
              'promoting a culture of dignity, safety, inclusion and respect',
              'preventing exploitation, abuse, neglect and harassment',
              'maintaining a zero-tolerance approach to sexual exploitation, abuse and harassment',
              'applying a survivor-centred approach to how concerns are received and managed',
              'maintaining clear reporting and response procedures',
              'screening, vetting and training staff, volunteers, contractors and partners',
              'managing safeguarding and PSEAH risks across programmes, partnerships and operations',
              'requiring partners, contractors and suppliers to meet equivalent safeguarding standards'
            ],
            ar: [
              'حماية الأشخاص المعرّضين للخطر في جميع مجالات عملنا',
              'تعزيز ثقافة الكرامة والسلامة والشمول والاحترام',
              'منع الاستغلال والانتهاك والإهمال والتحرش',
              'عدم التهاون إطلاقاً مع الاستغلال والانتهاك والتحرش الجنسيين',
              'اعتماد نهج محوره الناجي في تلقّي المخاوف وإدارتها',
              'الحفاظ على إجراءات واضحة للإبلاغ والاستجابة',
              'فرز وتدقيق وتدريب الموظفين والمتطوعين والمتعاقدين والشركاء',
              'إدارة مخاطر الحماية ومنع الاستغلال والانتهاك والتحرش الجنسيين في البرامج والشراكات والعمليات',
              'إلزام الشركاء والمتعاقدين والموردين بمعايير حماية مكافئة'
            ]
          }
        ]
      },
      {
        heading: { en: 'Prohibited conduct', ar: 'السلوك المحظور' },
        blocks: [
          {
            type: 'p',
            en: 'We strictly prohibit any form of exploitative, abusive or inappropriate conduct of a sexual nature. Prohibited conduct includes, but is not limited to:',
            ar: 'نحظر حظراً تاماً أي شكل من أشكال السلوك الاستغلالي أو الانتهاكي أو غير اللائق ذي الطابع الجنسي. ويشمل السلوك المحظور، على سبيل المثال لا الحصر:'
          },
          {
            type: 'list',
            en: [
              'any form of exploitation, abuse or harassment',
              'inappropriate or exploitative conduct involving children',
              'intimate or exploitative relationships with beneficiaries or people receiving assistance',
              'transactional relationships involving the exchange of money, aid, employment, goods or services for sexual acts',
              'relationships where a power imbalance may result in exploitation or coercion',
              'grooming behaviour or online exploitation'
            ],
            ar: [
              'أي شكل من أشكال الاستغلال أو الانتهاك أو التحرش',
              'سلوك غير لائق أو استغلالي يتعلق بالأطفال',
              'علاقات حميمة أو استغلالية مع المستفيدين أو الأشخاص الذين يتلقون المساعدة',
              'علاقات مقابل منفعة تتضمن تبادل المال أو المساعدة أو الوظيفة أو السلع أو الخدمات مقابل أفعال جنسية',
              'علاقات قد يؤدي فيها اختلال موازين القوة إلى الاستغلال أو الإكراه',
              'سلوك التحضير للإيذاء أو الاستغلال عبر الإنترنت'
            ]
          },
          {
            type: 'p',
            en: 'Any breach of these standards is treated as serious misconduct and may result in disciplinary action, termination of engagement, and referral to the competent Lebanese authorities.',
            ar: 'يُعدّ أي خرق لهذه المعايير سوء سلوك جسيماً، وقد يؤدي إلى إجراءات تأديبية وإنهاء التعاقد والإحالة إلى السلطات اللبنانية المختصة.'
          }
        ]
      },
      {
        heading: { en: 'Our standards', ar: 'معاييرنا' },
        blocks: [
          {
            type: 'p',
            en: 'Our safeguarding framework is informed by Lebanese law and by recognised international standards, including:',
            ar: 'يسترشد إطار الحماية لدينا بالقانون اللبناني وبالمعايير الدولية المعترف بها، ومنها:'
          },
          {
            type: 'list',
            en: [
              'the IASC Six Core Principles relating to protection from sexual exploitation and abuse',
              'the UN Secretary-General’s Bulletin on special measures for protection from sexual exploitation and sexual abuse (ST/SGB/2003/13)',
              'the Core Humanitarian Standard on Quality and Accountability',
              'Lebanese Law No. 205 of 2020 on the criminalisation of sexual harassment'
            ],
            ar: [
              'المبادئ الأساسية الستة للجنة الدائمة المشتركة بين الوكالات بشأن الحماية من الاستغلال والانتهاك الجنسيين',
              'نشرة الأمين العام للأمم المتحدة بشأن التدابير الخاصة للحماية من الاستغلال والانتهاك الجنسيين (ST/SGB/2003/13)',
              'المعيار الإنساني الأساسي للجودة والمساءلة',
              'القانون اللبناني رقم ٢٠٥ لعام ٢٠٢٠ المتعلق بتجريم التحرش الجنسي'
            ]
          },
          {
            type: 'p',
            en: 'These frameworks guide our approach to prevention, risk management, reporting, response and continuous improvement.',
            ar: 'توجّه هذه الأطر نهجنا في الوقاية وإدارة المخاطر والإبلاغ والاستجابة والتحسين المستمر.'
          }
        ]
      },
      {
        heading: { en: 'Reporting concerns', ar: 'الإبلاغ عن المخاوف' },
        blocks: [
          {
            type: 'p',
            en: 'All concerns, suspicions or incidents involving exploitation, abuse or harassment must be reported as soon as possible through the channels below. Reports are handled confidentially, and the wishes and safety of the survivor guide every step we take.',
            ar: 'يجب الإبلاغ في أسرع وقت ممكن عن جميع المخاوف أو الشبهات أو الحوادث المتعلقة بالاستغلال أو الانتهاك أو التحرش عبر القنوات الواردة أدناه. وتُعالَج التقارير بسرّية، وتوجّه رغبات الناجي وسلامته كل خطوة نتخذها.'
          },
          emergencyNote
        ]
      },
      {
        heading: { en: 'Review and accountability', ar: 'المراجعة والمساءلة' },
        blocks: [
          {
            type: 'p',
            en: 'We regularly review our safeguarding systems, training, risk controls and reporting processes, to strengthen protection for people at risk and to keep improving how we respond.',
            ar: 'نراجع بشكل منتظم أنظمة الحماية والتدريب وضوابط المخاطر وعمليات الإبلاغ لدينا، لتعزيز حماية الأشخاص المعرّضين للخطر ومواصلة تحسين استجابتنا.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'environmental-sustainability',
    eyebrow: { en: 'RESPONSIBLE DELIVERY', ar: 'تنفيذ مسؤول' },
    title: {
      en: 'Environmental Sustainability Policy',
      ar: 'سياسة الاستدامة البيئية'
    },
    summary: {
      en: 'Responsible environmental practice across our humanitarian activities and day-to-day operations.',
      ar: 'ممارسات بيئية مسؤولة في أنشطتنا الإنسانية وعملياتنا اليومية.'
    },
    intro: [
      {
        type: 'p',
        en: 'Khittat Al Ihsan Charitable Organization is committed to environmental stewardship and responsible resource management across all our humanitarian and development work.',
        ar: 'تلتزم جمعية خطط الإحسان الخيرية بالرعاية البيئية والإدارة المسؤولة للموارد في جميع أعمالنا الإنسانية والتنموية.'
      },
      {
        type: 'p',
        en: 'We recognise that climate change, environmental degradation, pollution, water scarcity and unsustainable resource use fall hardest on vulnerable communities — and in Lebanon, where waste management, water quality and electricity supply are already under severe strain, these pressures shape daily life for the families we serve. We are committed to reducing environmental harm and promoting sustainable, climate-aware practice across our programmes, partnerships and operations.',
        ar: 'ندرك أن تغيّر المناخ والتدهور البيئي والتلوث وشحّ المياه والاستخدام غير المستدام للموارد تقع بأقسى صورها على المجتمعات الهشّة — وفي لبنان، حيث تعاني إدارة النفايات وجودة المياه وإمدادات الكهرباء ضغوطاً شديدة أساساً، تشكّل هذه الضغوط الحياة اليومية للعائلات التي نخدمها. ونحن ملتزمون بتقليل الأذى البيئي وتعزيز ممارسات مستدامة وواعية مناخياً في برامجنا وشراكاتنا وعملياتنا.'
      }
    ],
    sections: [
      {
        heading: { en: 'Our commitment', ar: 'التزامنا' },
        blocks: [
          {
            type: 'list',
            en: [
              'designing programmes that consider environmental risks, climate impacts and long-term sustainability',
              'minimising ecological harm across our activities and operations',
              'promoting responsible water use, waste reduction and safe sanitation practice',
              'supporting climate resilience in vulnerable communities',
              'integrating environmental risk management into programme design and implementation',
              'encouraging environmentally responsible procurement, packaging and project delivery',
              'requiring partners and contractors to meet our environmental standards',
              'monitoring environmental risks and responding appropriately to environmental incidents'
            ],
            ar: [
              'تصميم برامج تأخذ في الحسبان المخاطر البيئية والآثار المناخية والاستدامة على المدى الطويل',
              'تقليل الأذى البيئي في أنشطتنا وعملياتنا',
              'تعزيز الاستخدام المسؤول للمياه وتقليل النفايات وممارسات الصرف الصحي الآمنة',
              'دعم القدرة على الصمود المناخي في المجتمعات الهشّة',
              'دمج إدارة المخاطر البيئية في تصميم البرامج وتنفيذها',
              'تشجيع الشراء والتعبئة وتنفيذ المشاريع بطرق مسؤولة بيئياً',
              'إلزام الشركاء والمتعاقدين بمعاييرنا البيئية',
              'رصد المخاطر البيئية والاستجابة المناسبة للحوادث البيئية'
            ]
          }
        ]
      },
      {
        heading: { en: 'Our approach', ar: 'منهجنا' },
        blocks: [
          {
            type: 'p',
            en: 'This policy translates into practical action across our work, including:',
            ar: 'تُترجم هذه السياسة إلى إجراءات عملية في عملنا، منها:'
          },
          {
            type: 'list',
            en: [
              'water conservation and responsible water management',
              'waste minimisation and safer disposal practices, including in our community kitchen',
              'sanitation solutions that protect soil, groundwater and waterways',
              'reusable and lower-impact packaging for food distributions where feasible',
              'climate-aware and low-impact project design',
              'community awareness on environmental health, hygiene and sustainability',
              'ongoing environmental risk assessment, monitoring and improvement'
            ],
            ar: [
              'الحفاظ على المياه وإدارتها بمسؤولية',
              'تقليل النفايات وممارسات تخلّص أكثر أماناً، بما في ذلك في مطبخنا المجتمعي',
              'حلول صرف صحي تحمي التربة والمياه الجوفية والمجاري المائية',
              'تعبئة قابلة لإعادة الاستخدام وأقل أثراً في توزيعات الغذاء حيث يكون ذلك ممكناً',
              'تصميم مشاريع واعٍ مناخياً ومنخفض الأثر',
              'توعية مجتمعية بالصحة البيئية والنظافة والاستدامة',
              'تقييم ورصد وتحسين مستمر للمخاطر البيئية'
            ]
          }
        ]
      },
      {
        heading: { en: 'Our standards', ar: 'معاييرنا' },
        blocks: [
          {
            type: 'p',
            en: 'Our approach is informed by applicable Lebanese environmental legislation and by recognised humanitarian frameworks, including:',
            ar: 'يسترشد منهجنا بالتشريعات البيئية اللبنانية السارية وبالأطر الإنسانية المعترف بها، ومنها:'
          },
          {
            type: 'list',
            en: [
              'the Core Humanitarian Standard on Quality and Accountability',
              'the Sphere Standards for water supply, sanitation and hygiene promotion',
              'international good practice on environmental and social safeguards in humanitarian programming'
            ],
            ar: [
              'المعيار الإنساني الأساسي للجودة والمساءلة',
              'معايير إسفير لإمدادات المياه والصرف الصحي وتعزيز النظافة',
              'الممارسات الدولية الفضلى في الضمانات البيئية والاجتماعية في البرامج الإنسانية'
            ]
          }
        ]
      },
      {
        heading: { en: 'Reporting concerns', ar: 'الإبلاغ عن المخاوف' },
        blocks: [
          {
            type: 'p',
            en: 'Environmental concerns, unsafe practices, pollution incidents or potential environmental harm should be reported as soon as possible through our complaints channels.',
            ar: 'ينبغي الإبلاغ في أسرع وقت ممكن عن المخاوف البيئية أو الممارسات غير الآمنة أو حوادث التلوث أو الأذى البيئي المحتمل عبر قنوات الشكاوى لدينا.'
          },
          emergencyNote
        ]
      },
      {
        heading: { en: 'Review and accountability', ar: 'المراجعة والمساءلة' },
        blocks: [
          {
            type: 'p',
            en: 'We monitor environmental performance across our projects and review this policy regularly to strengthen sustainable practice, accountability and continuous improvement.',
            ar: 'نرصد الأداء البيئي في مشاريعنا ونراجع هذه السياسة بشكل منتظم لتعزيز الممارسة المستدامة والمساءلة والتحسين المستمر.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'communications-fundraising',
    eyebrow: { en: 'ETHICAL FUNDRAISING', ar: 'جمع التبرعات الأخلاقي' },
    title: {
      en: 'Communications and Ethical Fundraising Policy',
      ar: 'سياسة التواصل وجمع التبرعات الأخلاقي'
    },
    summary: {
      en: 'Truthful communications, ethical fundraising, and responsible stewardship of every donation.',
      ar: 'تواصل صادق وجمع تبرعات أخلاقي وإدارة مسؤولة لكل تبرع.'
    },
    intro: [
      {
        type: 'p',
        en: 'Khittat Al Ihsan Charitable Organization is committed to ensuring that all communications and fundraising activities are conducted in an ethical, transparent, lawful and accountable manner.',
        ar: 'تلتزم جمعية خطط الإحسان الخيرية بضمان أن تُدار جميع أنشطة التواصل وجمع التبرعات بطريقة أخلاقية وشفافة وقانونية وخاضعة للمساءلة.'
      },
      {
        type: 'p',
        en: 'We represent our work accurately to the communities we serve, to our donors and partners, and to the public. We uphold high standards of integrity, respect and stewardship in the way we communicate, raise funds and report on impact.',
        ar: 'نمثّل عملنا بدقة أمام المجتمعات التي نخدمها وأمام متبرعينا وشركائنا والجمهور. ونحافظ على معايير عالية من النزاهة والاحترام وحسن الإدارة في طريقة تواصلنا وجمعنا للتبرعات وتقريرنا عن الأثر.'
      }
    ],
    sections: [
      {
        heading: { en: 'Our commitment', ar: 'التزامنا' },
        blocks: [
          {
            type: 'list',
            en: [
              'being truthful, accurate and clear in all communications and fundraising materials',
              'conducting fundraising in a manner that is ethical, respectful and lawful',
              'protecting the dignity, rights, safety and privacy of beneficiaries in all representations',
              'giving donors clear information about how funds are used and the impact achieved',
              'applying funds to the purposes for which they are given, or in line with our stated mission',
              'handling complaints fairly, promptly and transparently',
              'protecting donor information in accordance with applicable privacy law',
              'maintaining high standards of governance, accountability and financial stewardship'
            ],
            ar: [
              'الصدق والدقة والوضوح في جميع مواد التواصل وجمع التبرعات',
              'إدارة جمع التبرعات بطريقة أخلاقية ومحترمة وقانونية',
              'حماية كرامة المستفيدين وحقوقهم وسلامتهم وخصوصيتهم في كل تمثيل لهم',
              'تزويد المتبرعين بمعلومات واضحة عن كيفية استخدام الأموال والأثر المتحقق',
              'توجيه الأموال إلى الأغراض التي مُنحت لها، أو بما يتوافق مع رسالتنا المعلنة',
              'معالجة الشكاوى بإنصاف وسرعة وشفافية',
              'حماية معلومات المتبرعين وفقاً لقوانين الخصوصية السارية',
              'الحفاظ على معايير عالية من الحكامة والمساءلة وحسن الإدارة المالية'
            ]
          }
        ]
      },
      {
        heading: { en: 'Ethical communications', ar: 'تواصل أخلاقي' },
        blocks: [
          {
            type: 'p',
            en: 'We are committed to communications that are:',
            ar: 'نلتزم بتواصل يكون:'
          },
          {
            type: 'list',
            en: [
              'truthful and not misleading',
              'respectful of the dignity and agency of the people we serve',
              'evidence-based and capable of substantiation',
              'transparent about the purpose and use of funds',
              'careful in the use of stories, images and personal information',
              'compliant with our safeguarding, privacy and consent requirements'
            ],
            ar: [
              'صادقاً وغير مضلّل',
              'محترماً لكرامة الأشخاص الذين نخدمهم وقدرتهم على اتخاذ قراراتهم',
              'قائماً على الأدلة وقابلاً للإثبات',
              'شفافاً بشأن الغرض من الأموال واستخدامها',
              'حذراً في استخدام القصص والصور والمعلومات الشخصية',
              'متوافقاً مع متطلباتنا في الحماية والخصوصية والموافقة'
            ]
          },
          {
            type: 'p',
            en: 'We do not use exploitative imagery, misleading claims, or undue pressure in our fundraising or public communications. Where we publish field footage or photographs, they are from the project described, taken with consent, and dated.',
            ar: 'لا نستخدم صوراً استغلالية ولا ادعاءات مضلّلة ولا ضغطاً غير مبرّر في جمع التبرعات أو تواصلنا العام. وعندما ننشر مشاهد ميدانية أو صوراً، تكون من المشروع المعني ومأخوذة بموافقة ومؤرّخة.'
          }
        ]
      },
      {
        heading: { en: 'Responsible fundraising', ar: 'جمع تبرعات مسؤول' },
        blocks: [
          {
            type: 'p',
            en: 'We are committed to fundraising practices that:',
            ar: 'نلتزم بممارسات في جمع التبرعات:'
          },
          {
            type: 'list',
            en: [
              'clearly state the purpose of each appeal',
              'use donated funds for the stated purpose, or in accordance with our mission where that is disclosed',
              'respect donor restrictions, or return funds where a restriction cannot be met',
              'avoid commissions, bonuses or incentive-based payments for fundraising',
              'maintain accurate records and transparent reporting',
              'protect public trust and confidence in our work'
            ],
            ar: [
              'توضّح الغرض من كل مناشدة',
              'تستخدم الأموال المتبرَّع بها للغرض المعلَن، أو بما يتوافق مع رسالتنا عند الإفصاح عن ذلك',
              'تحترم قيود المتبرعين، أو تردّ الأموال عند تعذّر تلبية القيد',
              'تتجنّب العمولات والمكافآت والمدفوعات التحفيزية في جمع التبرعات',
              'تحافظ على سجلات دقيقة وتقارير شفافة',
              'تحمي ثقة الجمهور في عملنا'
            ]
          }
        ]
      },
      {
        heading: { en: 'Our standards', ar: 'معاييرنا' },
        blocks: [
          {
            type: 'p',
            en: 'This policy is aligned with Lebanese law governing charitable associations and the collection of donations, with Lebanese Law No. 81 of 2018 on Electronic Transactions and Personal Data, and with:',
            ar: 'تتوافق هذه السياسة مع القانون اللبناني المنظّم للجمعيات الخيرية وجمع التبرعات، ومع القانون اللبناني رقم ٨١ لعام ٢٠١٨ المتعلق بالمعاملات الإلكترونية والبيانات ذات الطابع الشخصي، ومع:'
          },
          {
            type: 'list',
            en: [
              'the Core Humanitarian Standard on Quality and Accountability, particularly its commitments on communication, participation and resource management',
              'international good practice on ethical fundraising and donor care',
              'the reporting requirements of our institutional donors and partners'
            ],
            ar: [
              'المعيار الإنساني الأساسي للجودة والمساءلة، خاصة التزاماته بشأن التواصل والمشاركة وإدارة الموارد',
              'الممارسات الدولية الفضلى في جمع التبرعات الأخلاقي ورعاية المتبرعين',
              'متطلبات التقارير لدى المانحين المؤسسيين والشركاء'
            ]
          }
        ]
      },
      {
        heading: { en: 'Complaints and enquiries', ar: 'الشكاوى والاستفسارات' },
        blocks: [
          {
            type: 'p',
            en: 'Any concern, complaint or enquiry about our communications or fundraising practices can be raised through our complaints channels. We also publish project reports and can provide documentation on request.',
            ar: 'يمكن إبلاغنا بأي مخاوف أو شكاوى أو استفسارات بشأن تواصلنا أو ممارساتنا في جمع التبرعات عبر قنوات الشكاوى لدينا. وننشر أيضاً تقارير المشاريع ويمكننا تقديم المستندات عند الطلب.'
          }
        ]
      },
      {
        heading: { en: 'Review and accountability', ar: 'المراجعة والمساءلة' },
        blocks: [
          {
            type: 'p',
            en: 'We review our communications and fundraising practices regularly to ensure they meet legal requirements, ethical standards and our own values.',
            ar: 'نراجع ممارساتنا في التواصل وجمع التبرعات بشكل منتظم لضمان استيفائها المتطلبات القانونية والمعايير الأخلاقية وقيمنا.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'complaints-whistleblower',
    eyebrow: { en: 'ACCOUNTABILITY', ar: 'المساءلة' },
    title: {
      en: 'Complaints and Whistleblower Reporting Policy',
      ar: 'سياسة الشكاوى والإبلاغ عن المخالفات'
    },
    summary: {
      en: 'Transparent, confidential ways to report concerns, misconduct or safeguarding issues.',
      ar: 'سبل شفافة وسرّية للإبلاغ عن المخاوف أو سوء السلوك أو قضايا الحماية.'
    },
    intro: [
      {
        type: 'p',
        en: 'Khittat Al Ihsan Charitable Organization is committed to handling complaints and concerns fairly, respectfully, confidentially and effectively. We value feedback as an essential part of accountability, learning and continuous improvement.',
        ar: 'تلتزم جمعية خطط الإحسان الخيرية بمعالجة الشكاوى والمخاوف بإنصاف واحترام وسرّية وفعالية. ونعتبر الملاحظات جزءاً أساسياً من المساءلة والتعلّم والتحسين المستمر.'
      },
      {
        type: 'p',
        en: 'We provide safe and accessible ways for anyone — beneficiaries, community members, staff, volunteers, donors and partners — to raise concerns about our programmes, people or operations. Complaints and reports are handled with integrity, respect and appropriate confidentiality.',
        ar: 'نوفّر سبلاً آمنة وميسّرة لأي شخص — مستفيدين وأفراد المجتمع وموظفين ومتطوعين ومتبرعين وشركاء — للإبلاغ عن مخاوف تتعلق ببرامجنا أو أفرادنا أو عملياتنا. وتُعالَج الشكاوى والتقارير بنزاهة واحترام وبالسرّية المناسبة.'
      }
    ],
    sections: [
      {
        heading: { en: 'Our commitment', ar: 'التزامنا' },
        blocks: [
          {
            type: 'list',
            en: [
              'handling complaints and concerns fairly, efficiently and transparently',
              'providing accessible, culturally appropriate reporting options in Arabic and English',
              'protecting complainants and whistle-blowers from retaliation',
              'responding to complaints promptly and respectfully',
              'maintaining confidentiality and privacy in accordance with applicable law',
              'managing conflicts of interest appropriately',
              'escalating serious matters to the competent authorities where required',
              'using complaints and feedback to improve our systems, services and accountability',
              'promoting a culture that values feedback, safety and learning'
            ],
            ar: [
              'معالجة الشكاوى والمخاوف بإنصاف وكفاءة وشفافية',
              'توفير خيارات إبلاغ ميسّرة وملائمة ثقافياً بالعربية والإنكليزية',
              'حماية مقدّمي الشكاوى والمبلّغين عن المخالفات من الانتقام',
              'الاستجابة للشكاوى بسرعة واحترام',
              'الحفاظ على السرّية والخصوصية وفقاً للقانون الساري',
              'إدارة تضارب المصالح بالشكل المناسب',
              'إحالة المسائل الجسيمة إلى السلطات المختصة عند الاقتضاء',
              'استخدام الشكاوى والملاحظات لتحسين أنظمتنا وخدماتنا ومساءلتنا',
              'تعزيز ثقافة تقدّر الملاحظات والسلامة والتعلّم'
            ]
          }
        ]
      },
      {
        heading: { en: 'Whistle-blower protection', ar: 'حماية المبلّغين عن المخالفات' },
        blocks: [
          {
            type: 'p',
            en: 'We support and protect anyone who raises a concern in good faith about misconduct, unethical behaviour or a potential breach of our policies or of the law.',
            ar: 'ندعم ونحمي كل من يبلّغ بحسن نية عن سوء سلوك أو تصرّف غير أخلاقي أو خرق محتمل لسياساتنا أو للقانون.'
          },
          {
            type: 'p',
            en: 'People who report concerns are protected from:',
            ar: 'يُحمى من يبلّغون عن مخاوف من:'
          },
          {
            type: 'list',
            en: [
              'retaliation or victimisation',
              'harassment or intimidation',
              'unfair treatment because they made a report'
            ],
            ar: [
              'الانتقام أو الإيذاء',
              'التحرش أو التخويف',
              'المعاملة غير المنصفة بسبب إبلاغهم'
            ]
          },
          {
            type: 'p',
            en: 'All reasonable steps are taken to protect the identity of whistle-blowers and to ensure reports are handled confidentially and responsibly.',
            ar: 'تُتخذ جميع الخطوات المعقولة لحماية هوية المبلّغين عن المخالفات وضمان معالجة التقارير بسرّية ومسؤولية.'
          }
        ]
      },
      {
        heading: { en: 'Anonymous reporting', ar: 'الإبلاغ المجهول' },
        blocks: [
          {
            type: 'p',
            en: 'Complaints and concerns can be submitted anonymously. Anonymous reporting matters when someone may feel unsafe or uncomfortable identifying themselves. Anonymous complaints are reviewed and investigated where there is enough information to assess the concern.',
            ar: 'يمكن تقديم الشكاوى والمخاوف بشكل مجهول. ويكون الإبلاغ المجهول مهماً عندما يشعر شخص بعدم الأمان أو بعدم الارتياح للكشف عن هويته. وتُراجَع الشكاوى المجهولة ويُحقَّق فيها عندما تتوفر معلومات كافية لتقييم المخاوف.'
          },
          {
            type: 'p',
            en: 'Anonymous reporting does have limitations:',
            ar: 'وللإبلاغ المجهول قيود:'
          },
          {
            type: 'list',
            en: [
              'it may be difficult to seek additional information or clarification',
              'it may limit our ability to investigate the issue fully',
              'we may be unable to provide updates or communicate the outcome'
            ],
            ar: [
              'قد يصعب طلب معلومات إضافية أو توضيحات',
              'قد يحدّ من قدرتنا على التحقيق في المسألة بشكل كامل',
              'قد لا نتمكن من تقديم تحديثات أو إبلاغ النتيجة'
            ]
          },
          {
            type: 'p',
            en: 'Despite these limitations, all anonymous reports are taken seriously and assessed on the information provided.',
            ar: 'وعلى الرغم من هذه القيود، تُؤخذ جميع التقارير المجهولة بجدية وتُقيَّم على أساس المعلومات المقدَّمة.'
          }
        ]
      },
      {
        heading: { en: 'What complaints may relate to', ar: 'ما قد تتعلق به الشكاوى' },
        blocks: [
          {
            type: 'list',
            en: [
              'failure to meet commitments',
              'poor quality or unfair service delivery',
              'misuse of authority',
              'fraud, bribery or corruption',
              'harassment, abuse or threats',
              'sexual exploitation or misconduct',
              'child protection concerns',
              'safeguarding breaches',
              'workplace grievances',
              'modern slavery or trafficking concerns',
              'environmental harm'
            ],
            ar: [
              'عدم الوفاء بالالتزامات',
              'تقديم خدمة بجودة متدنية أو بغير إنصاف',
              'إساءة استخدام السلطة',
              'الغش أو الرشوة أو الفساد',
              'التحرش أو الانتهاك أو التهديد',
              'الاستغلال الجنسي أو سوء السلوك',
              'مخاوف تتعلق بحماية الطفل',
              'خرق معايير الحماية',
              'تظلّمات في مكان العمل',
              'مخاوف تتعلق بالعبودية الحديثة أو الاتجار بالبشر',
              'الأذى البيئي'
            ]
          }
        ]
      },
      {
        heading: {
          en: 'How to make a complaint or report a concern',
          ar: 'كيفية تقديم شكوى أو الإبلاغ عن مخاوف'
        },
        blocks: [
          {
            type: 'p',
            en: 'Complaints and whistle-blower reports can be submitted through any of the channels listed below — by email, by phone, on WhatsApp, through the contact form on this website, or in person at our office in Tripoli. Where possible, complaints are acknowledged within 5 working days.',
            ar: 'يمكن تقديم الشكاوى وتقارير المخالفات عبر أي من القنوات الواردة أدناه — بالبريد الإلكتروني أو الهاتف أو واتساب أو نموذج التواصل على هذا الموقع أو شخصياً في مكتبنا في طرابلس. ويُقرّ باستلام الشكاوى خلال ٥ أيام عمل حيث يكون ذلك ممكناً.'
          },
          emergencyNote
        ]
      },
      {
        heading: { en: 'Our standards', ar: 'معاييرنا' },
        blocks: [
          {
            type: 'p',
            en: 'Our complaints handling follows the principles of:',
            ar: 'تتبع معالجتنا للشكاوى مبادئ:'
          },
          {
            type: 'list',
            en: [
              'fairness and impartiality',
              'accessibility and inclusion',
              'responsiveness and timely action',
              'confidentiality and privacy',
              'respect for complainants',
              'protection from detriment or retaliation',
              'learning and continuous improvement'
            ],
            ar: [
              'الإنصاف والحياد',
              'سهولة الوصول والشمول',
              'الاستجابة والتحرك في الوقت المناسب',
              'السرّية والخصوصية',
              'احترام مقدّمي الشكاوى',
              'الحماية من الضرر أو الانتقام',
              'التعلّم والتحسين المستمر'
            ]
          },
          {
            type: 'p',
            en: 'More complex or serious matters may require formal assessment, investigation, or referral to the competent Lebanese authorities.',
            ar: 'وقد تتطلب المسائل الأكثر تعقيداً أو جسامة تقييماً رسمياً أو تحقيقاً أو إحالة إلى السلطات اللبنانية المختصة.'
          }
        ]
      },
      {
        heading: { en: 'Review and accountability', ar: 'المراجعة والمساءلة' },
        blocks: [
          {
            type: 'p',
            en: 'We monitor complaints and incident trends to identify risks, strengthen our safeguarding systems and improve service delivery. Oversight of the complaints process is maintained by our leadership and reviewed by our Board.',
            ar: 'نرصد اتجاهات الشكاوى والحوادث لتحديد المخاطر وتعزيز أنظمة الحماية لدينا وتحسين تقديم الخدمات. وتتولى قيادتنا الإشراف على عملية الشكاوى ويراجعها مجلس الإدارة.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'human-rights-modern-slavery',
    eyebrow: { en: 'DIGNITY & INCLUSION', ar: 'الكرامة والشمول' },
    title: {
      en: 'Human Rights, Inclusion and Modern Slavery Policy',
      ar: 'سياسة حقوق الإنسان والشمول ومكافحة العبودية الحديثة'
    },
    summary: {
      en: 'Our commitment to dignity, equality and preventing modern slavery across our work and partnerships.',
      ar: 'التزامنا بالكرامة والمساواة ومنع العبودية الحديثة في عملنا وشراكاتنا.'
    },
    intro: [
      {
        type: 'p',
        en: 'Khittat Al Ihsan Charitable Organization is committed to respecting, protecting and promoting human rights, dignity and inclusion across all our humanitarian, development and charitable activities.',
        ar: 'تلتزم جمعية خطط الإحسان الخيرية باحترام حقوق الإنسان والكرامة والشمول وحمايتها وتعزيزها في جميع أنشطتنا الإنسانية والتنموية والخيرية.'
      },
      {
        type: 'p',
        en: 'Our work is guided by internationally recognised human rights principles, including the Universal Declaration of Human Rights, and by the humanitarian principles of humanity, neutrality, impartiality and independence. We are independent of any political affiliation, and we serve Lebanese, Palestinian and Syrian communities in Lebanon on the basis of need alone.',
        ar: 'يسترشد عملنا بمبادئ حقوق الإنسان المعترف بها دولياً، ومنها الإعلان العالمي لحقوق الإنسان، وبالمبادئ الإنسانية في الإنسانية والحياد وعدم التحيّز والاستقلالية. ونحن مستقلون عن أي انتماء سياسي، ونخدم المجتمعات اللبنانية والفلسطينية والسورية في لبنان على أساس الحاجة وحدها.'
      }
    ],
    sections: [
      {
        heading: { en: 'Our commitment', ar: 'التزامنا' },
        blocks: [
          {
            type: 'list',
            en: [
              'respecting the rights and dignity of all people',
              'promoting inclusion and equitable participation in our programmes and services',
              'ensuring assistance is delivered safely, ethically and without discrimination',
              'addressing the barriers faced by vulnerable or marginalised communities',
              'maintaining accountability and accessible complaints mechanisms'
            ],
            ar: [
              'احترام حقوق جميع الناس وكرامتهم',
              'تعزيز الشمول والمشاركة المنصفة في برامجنا وخدماتنا',
              'ضمان تقديم المساعدة بأمان وأخلاقية ودون تمييز',
              'معالجة العوائق التي تواجهها المجتمعات الهشّة أو المهمَّشة',
              'الحفاظ على المساءلة وعلى آليات شكاوى ميسّرة'
            ]
          }
        ]
      },
      {
        heading: {
          en: 'Non-discrimination and inclusion',
          ar: 'عدم التمييز والشمول'
        },
        blocks: [
          {
            type: 'p',
            en: 'We maintain a zero-tolerance approach to discrimination, harassment, exploitation and abuse. We treat all individuals with fairness and respect regardless of nationality, legal status, religion, sect, gender, age, disability or social background. We are committed to disability inclusion and to equitable access to our programmes wherever possible, including in how we select beneficiaries and how we design distribution points.',
            ar: 'لا نتهاون إطلاقاً مع التمييز أو التحرش أو الاستغلال أو الانتهاك. ونعامل جميع الأفراد بإنصاف واحترام بغضّ النظر عن الجنسية أو الوضع القانوني أو الدين أو الطائفة أو الجنس أو العمر أو الإعاقة أو الخلفية الاجتماعية. ونلتزم بشمول الأشخاص ذوي الإعاقة وبالوصول المنصف إلى برامجنا حيث يكون ذلك ممكناً، بما في ذلك في كيفية اختيار المستفيدين وتصميم نقاط التوزيع.'
          }
        ]
      },
      {
        heading: { en: 'Modern slavery', ar: 'العبودية الحديثة' },
        blocks: [
          {
            type: 'p',
            en: 'We maintain a zero-tolerance approach to modern slavery, including forced labour, human trafficking, debt bondage, harmful child labour and other exploitative practices. We work to identify and reduce modern slavery risks across our programmes, partnerships, employment practices and supply chains, through due diligence, responsible procurement and accessible reporting mechanisms.',
            ar: 'لا نتهاون إطلاقاً مع العبودية الحديثة، بما فيها العمل القسري والاتجار بالبشر وعبودية الدين وتشغيل الأطفال في أعمال ضارة وغيرها من الممارسات الاستغلالية. ونعمل على تحديد مخاطر العبودية الحديثة والحدّ منها في برامجنا وشراكاتنا وممارسات التوظيف وسلاسل التوريد، من خلال التدقيق الواجب والشراء المسؤول وآليات إبلاغ ميسّرة.'
          },
          {
            type: 'p',
            en: 'In the Lebanese context we pay particular attention to the risks facing refugees, undocumented workers, migrant domestic workers and children out of school. Our framework reflects Lebanese Law No. 164 of 2011 on the Punishment for the Crime of Trafficking in Persons, and we refer suspected cases to the competent authorities and to specialised protection agencies.',
            ar: 'وفي السياق اللبناني، نولي اهتماماً خاصاً للمخاطر التي تواجه اللاجئين والعاملين غير الموثّقين وعاملات المنازل المهاجرات والأطفال المتسربين من المدارس. ويعكس إطارنا القانون اللبناني رقم ١٦٤ لعام ٢٠١١ المتعلق بمعاقبة جريمة الاتجار بالأشخاص، ونحيل الحالات المشتبه بها إلى السلطات المختصة والجهات المتخصصة في الحماية.'
          }
        ]
      },
      {
        heading: {
          en: 'Core Humanitarian Standard',
          ar: 'المعيار الإنساني الأساسي'
        },
        blocks: [
          {
            type: 'p',
            en: 'We align our work with the Core Humanitarian Standard on Quality and Accountability, which commits us to ensuring that people and communities affected by crisis:',
            ar: 'نوائم عملنا مع المعيار الإنساني الأساسي للجودة والمساءلة، الذي يُلزمنا بضمان أن الأشخاص والمجتمعات المتأثرين بالأزمات:'
          },
          {
            type: 'list',
            en: [
              'can participate in decisions that affect them',
              'receive timely and effective assistance',
              'can safely raise complaints and have them addressed',
              'interact with respectful and accountable staff',
              'can trust that resources are managed ethically and responsibly'
            ],
            ar: [
              'يمكنهم المشاركة في القرارات التي تؤثر عليهم',
              'يتلقون مساعدة في الوقت المناسب وفعّالة',
              'يمكنهم تقديم الشكاوى بأمان ومعالجتها',
              'يتعاملون مع موظفين محترمين وخاضعين للمساءلة',
              'يمكنهم الاطمئنان إلى أن الموارد تُدار بأخلاقية ومسؤولية'
            ]
          }
        ]
      },
      {
        heading: { en: 'Reporting concerns', ar: 'الإبلاغ عن المخاوف' },
        blocks: [
          {
            type: 'p',
            en: 'Concerns relating to human rights violations, discrimination, exploitation, trafficking or modern slavery can be reported through our complaints channels. All reports are handled confidentially and in accordance with our safeguarding and complaints policies.',
            ar: 'يمكن الإبلاغ عن المخاوف المتعلقة بانتهاكات حقوق الإنسان أو التمييز أو الاستغلال أو الاتجار بالبشر أو العبودية الحديثة عبر قنوات الشكاوى لدينا. وتُعالَج جميع التقارير بسرّية ووفقاً لسياساتنا في الحماية والشكاوى.'
          },
          emergencyNote
        ]
      }
    ]
  }
]

export function getPolicy(slug: string): Policy | undefined {
  return policies.find(p => p.slug === slug)
}

export const policySlugs = policies.map(p => p.slug)

export function localized<T extends { en: unknown; ar: unknown }>(
  value: T,
  locale: string
): T['en'] {
  return (locale === 'ar' ? value.ar : value.en) as T['en']
}
