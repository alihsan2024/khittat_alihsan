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

export const policies: Policy[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'privacy-policy',
    eyebrow: {
      en: 'TRANSPARENCY & DATA PROTECTION',
      ar: 'الشفافية وحماية البيانات'
    },
    title: { en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
    summary: {
      en: 'How we collect, use, store and delete the personal information you give us.',
      ar: 'كيف نجمع معلوماتك الشخصية ونستخدمها ونحفظها ونحذفها.'
    },
    intro: [
      {
        type: 'p',
        en: 'Khittat Al Ihsan Charitable Organization has always been committed to protecting your privacy. All information provided to us remains confidential and is handled in accordance with Lebanese Law No. 81 of 2018 on Electronic Transactions and Personal Data, and with international good practice in the humanitarian sector. Personal information is used only as set out below.',
        ar: 'تلتزم جمعية خطط الإحسان الخيرية دائماً بحماية خصوصيتك. تبقى جميع المعلومات المقدّمة إلينا سرّية وتُعالج وفقاً للقانون اللبناني رقم ٨١ لعام ٢٠١٨ المتعلق بالمعاملات الإلكترونية والبيانات ذات الطابع الشخصي، ووفقاً للممارسات الدولية الفضلى في القطاع الإنساني. ولا تُستخدم المعلومات الشخصية إلا على النحو المبيّن أدناه.'
      }
    ],
    sections: [
      {
        heading: {
          en: 'What information do we collect?',
          ar: 'ما المعلومات التي نجمعها؟'
        },
        blocks: [
          {
            type: 'p',
            en: 'We ask only for the information needed for the purpose stated on our website, in our forms and on our social media channels, so that we can administer the donation, sponsorship or subscription you have chosen.',
            ar: 'لا نطلب سوى المعلومات اللازمة للغاية المعلنة على موقعنا وفي نماذجنا وعلى قنوات التواصل الاجتماعي الخاصة بنا، لنتمكن من إدارة التبرع أو الكفالة أو الاشتراك الذي اخترته.'
          },
          {
            type: 'p',
            en: 'The mandatory fields are your full name, contact number, email address and donation amount. Recurring giving arrangements ask for the same standard details. Where you give by bank transfer, we record the transfer reference and the name on the transfer so that we can reconcile your gift and issue a receipt.',
            ar: 'الحقول الإلزامية هي الاسم الكامل ورقم الاتصال والبريد الإلكتروني ومبلغ التبرع. أما ترتيبات التبرع المتكرر فتطلب التفاصيل القياسية نفسها. وعند التبرع عبر التحويل المصرفي، نسجّل مرجع التحويل والاسم الوارد فيه لنتمكن من مطابقة تبرعك وإصدار إيصال به.'
          },
          {
            type: 'p',
            en: 'We do not store your card details. Donations through this website are completed by manual bank transfer (Wise or a transfer to our Fransabank account), so card numbers never pass through or rest on our systems. Any other information you provide is at your discretion.',
            ar: 'نحن لا نحفظ تفاصيل بطاقتك. تُستكمل التبرعات عبر هذا الموقع بالتحويل المصرفي اليدوي (عبر Wise أو تحويل إلى حسابنا في بنك فرنسبنك)، وبالتالي لا تمرّ أرقام البطاقات عبر أنظمتنا ولا تُحفظ فيها. وأي معلومات أخرى تقدّمها تكون بمحض إرادتك.'
          },
          {
            type: 'p',
            en: 'For orphan sponsorship, and for any role that involves contact with children or other people at risk, we collect the additional information needed to verify identity and to complete the vetting required under our Child Protection Policy.',
            ar: 'في كفالة الأيتام، وفي أي دور يتضمن تواصلاً مع الأطفال أو غيرهم من الأشخاص المعرّضين للخطر، نجمع المعلومات الإضافية اللازمة للتحقق من الهوية وإتمام التدقيق المطلوب بموجب سياسة حماية الطفل لدينا.'
          }
        ]
      },
      {
        heading: {
          en: 'How we collect your information',
          ar: 'كيف نجمع معلوماتك'
        },
        blocks: [
          {
            type: 'p',
            en: 'We need your information in order to keep providing you with services, assistance and updates. Information is requested and provided through:',
            ar: 'نحتاج إلى معلوماتك لنتمكن من الاستمرار في تقديم الخدمات والمساعدة والتحديثات إليك. وتُطلب المعلومات وتُقدَّم من خلال:'
          },
          {
            type: 'list',
            en: [
              'phone enquiries or donations',
              'visiting our office in Tripoli',
              'contacting us through our website, WhatsApp or social media',
              'submitting an online donation or sponsorship form',
              'fundraising events and community appeals',
              'making a pledge',
              'subscriptions and authorisations',
              'donation details recorded at a Khittat Al Ihsan stand or through a community partner'
            ],
            ar: [
              'الاستفسارات أو التبرعات عبر الهاتف',
              'زيارة مكتبنا في طرابلس',
              'التواصل معنا عبر موقعنا أو واتساب أو وسائل التواصل الاجتماعي',
              'تعبئة نموذج تبرع أو كفالة عبر الإنترنت',
              'حملات جمع التبرعات والمناشدات المجتمعية',
              'تقديم تعهّد بالتبرع',
              'الاشتراكات والتفويضات',
              'بيانات التبرع المسجّلة في أحد أكشاك خطط الإحسان أو عبر شريك مجتمعي'
            ]
          }
        ]
      },
      {
        heading: {
          en: 'Why we ask for information',
          ar: 'لماذا نطلب المعلومات'
        },
        blocks: [
          {
            type: 'p',
            en: 'We prefer to keep regular contact with our donors and to build relationships of trust with donors and sponsors. The information you provide helps us maintain and improve that relationship and develop our programmes and campaigns. If you give us your email address or other personal information by subscribing to one of our lists, it will be used to send you information only on the subject you chose. We will not add you to other lists, nor give your details to any third party, without your approval. We may note your communications with us for training, dispute resolution, or to assist you more effectively. Information is requested strictly to help us with:',
            ar: 'نحبّ أن نبقى على تواصل منتظم مع متبرعينا وأن نبني علاقات ثقة مع المتبرعين والكافلين. وتساعدنا المعلومات التي تقدّمها في الحفاظ على هذه العلاقة وتحسينها وتطوير برامجنا وحملاتنا. وإذا زوّدتنا ببريدك الإلكتروني أو معلومات شخصية أخرى عبر الاشتراك في إحدى قوائمنا، فستُستخدم لإرسال معلومات عن الموضوع الذي اخترته فقط. ولن نضيفك إلى قوائم أخرى ولن نعطي بياناتك لأي طرف ثالث دون موافقتك. وقد نسجّل ملاحظات عن تواصلك معنا لأغراض التدريب أو تسوية الخلافات أو لمساعدتك بفعالية أكبر. وتُطلب المعلومات حصراً لمساعدتنا في:',
          },
          {
            type: 'list',
            en: [
              'verifying your identity',
              'updating your details',
              'processing donations, sponsorships, pledges and subscriptions',
              'making sure donations and sponsorships are delivered in line with your nomination and our campaign procedures',
              'communication with sponsored persons',
              'answering your enquiries',
              'issuing receipts, statements and sponsorship certificates',
              'vetting for roles that involve contact with children or other people at risk',
              'keeping accurate records of our supporters’ history',
              'keeping supporters informed and updated about our work',
              'developing our communications and awareness activities'
            ],
            ar: [
              'التحقق من هويتك',
              'تحديث بياناتك',
              'معالجة التبرعات والكفالات والتعهّدات والاشتراكات',
              'التأكد من إيصال التبرعات والكفالات بما يتوافق مع تخصيصك وإجراءات حملاتنا',
              'التواصل مع الأشخاص المكفولين',
              'الإجابة على استفساراتك',
              'إصدار الإيصالات والبيانات وشهادات الكفالة',
              'التدقيق في المرشحين للأدوار التي تتضمن تواصلاً مع الأطفال أو غيرهم من المعرّضين للخطر',
              'الاحتفاظ بسجلات دقيقة لتاريخ داعمينا',
              'إبقاء الداعمين على اطلاع ومتابعة لعملنا',
              'تطوير أنشطتنا في التواصل والتوعية'
            ]
          }
        ]
      },
      {
        heading: {
          en: 'Sharing information across borders',
          ar: 'مشاركة المعلومات عبر الحدود'
        },
        blocks: [
          {
            type: 'p',
            en: 'Khittat Al Ihsan Charitable Organization delivers its programmes in Lebanon, but many of our donors, partner organisations and institutional funders are based outside the country, including Lebanese expatriate communities. We will explain the process and obtain your consent before any personal information is provided to a recipient outside Lebanon for the purpose of the service you have nominated.',
            ar: 'تنفّذ جمعية خطط الإحسان الخيرية برامجها في لبنان، لكن كثيراً من متبرعينا والمنظمات الشريكة والجهات المانحة المؤسسية يتواجدون خارج البلاد، بمن فيهم أبناء المجتمعات اللبنانية المغتربة. وسنشرح لك الإجراء ونحصل على موافقتك قبل تقديم أي معلومات شخصية إلى جهة متلقّية خارج لبنان لغرض الخدمة التي خصّصتها.'
          },
          {
            type: 'p',
            en: 'Where you have funded a specific project, or where you sponsor a child, your name, the nominated name of the donor, and in some programmes your contact number or email address may be shared with the partner organisation or programme manager responsible for that project, so that reports, correspondence or verification can reach you. This information is accessed only by the manager or service provider responsible for the programme, and does not change our commitment to safeguarding your privacy.',
            ar: 'إذا موّلت مشروعاً محدداً أو كفلت طفلاً، فقد تُشارَك اسمك والاسم المخصّص للمتبرع، وفي بعض البرامج رقم اتصالك أو بريدك الإلكتروني، مع المنظمة الشريكة أو مدير البرنامج المسؤول عن ذلك المشروع، كي تصلك التقارير أو المراسلات أو وثائق التحقق. ولا يصل إلى هذه المعلومات إلا المدير أو مقدّم الخدمة المسؤول عن البرنامج، وهذا لا يغيّر التزامنا بحماية خصوصيتك.'
          },
          {
            type: 'p',
            en: 'Our partners and external service providers are required to handle your personal information lawfully, carefully and in line with this policy. You should be aware that where information is disclosed outside Lebanon, the protections and remedies available in the receiving jurisdiction may differ from those under Lebanese law. This does not reduce our own responsibility to safeguard your privacy.',
            ar: 'يُطلب من شركائنا ومقدّمي الخدمات الخارجيين التعامل مع معلوماتك الشخصية بشكل قانوني وبعناية وبما يتوافق مع هذه السياسة. وينبغي أن تعلم أن أوجه الحماية وسبل الانتصاف المتاحة في الدولة المتلقّية قد تختلف عن تلك المتاحة بموجب القانون اللبناني عند الإفصاح عن المعلومات خارج لبنان. ولا يقلّل ذلك من مسؤوليتنا في حماية خصوصيتك.'
          }
        ]
      },
      {
        heading: { en: 'Information safety', ar: 'أمان المعلومات' },
        blocks: [
          {
            type: 'p',
            en: 'Some areas of our website link to other sites, such as partners or funders. Those sites are not controlled by Khittat Al Ihsan Charitable Organization and we cannot take responsibility for their content, offers or privacy practices.',
            ar: 'تربط بعض أقسام موقعنا بمواقع أخرى، مثل مواقع الشركاء أو الجهات المانحة. وهذه المواقع ليست تحت سيطرة جمعية خطط الإحسان الخيرية، ولا يمكننا تحمّل المسؤولية عن محتواها أو عروضها أو ممارساتها في الخصوصية.'
          },
          {
            type: 'p',
            en: 'Our website uses secure, encrypted connections for its forms, and your browser will indicate whether the information you are sending is encrypted. Because donations are completed by bank transfer, no card details are collected, revealed or stored on our website. Our staff are obliged to keep personal and financial information confidential and secure. Please note that while we work to protect your privacy through law, policy and technical measures, no data sent over the internet can be guaranteed to be completely secure, and we therefore cannot warrant the security of information you provide online.',
            ar: 'يستخدم موقعنا اتصالات آمنة ومشفّرة لنماذجه، وسيُظهر لك متصفحك ما إذا كانت المعلومات التي ترسلها مشفّرة. ولأن التبرعات تُستكمل بالتحويل المصرفي، فلا تُجمع تفاصيل البطاقات ولا تُكشف ولا تُحفظ على موقعنا. ويلتزم موظفونا بالحفاظ على سرّية المعلومات الشخصية والمالية وأمانها. ويُرجى العلم أننا نعمل على حماية خصوصيتك بالقانون والسياسات والتدابير التقنية، لكن لا يمكن ضمان أمان أي بيانات تُرسل عبر الإنترنت بشكل كامل، وبالتالي لا يمكننا ضمان أمان المعلومات التي تقدّمها عبر الإنترنت.'
          }
        ]
      },
      {
        heading: {
          en: 'Protection of children and young people',
          ar: 'حماية الأطفال والأحداث'
        },
        blocks: [
          {
            type: 'p',
            en: 'We are diligent in safeguarding children and young people. If you are 18 or over, we will generally assume that you can make your own privacy decisions. If you are under 18, or do not have the capacity to make your own decisions, we will confirm your decision with a parent or legal guardian.',
            ar: 'نحن حريصون على حماية الأطفال والأحداث. فإذا كنت في الثامنة عشرة أو أكثر، فسنفترض عموماً أنك قادر على اتخاذ قراراتك بشأن خصوصيتك. وإذا كنت دون الثامنة عشرة أو غير قادر على اتخاذ قراراتك بنفسك، فسنؤكد قرارك مع أحد الوالدين أو الوصي القانوني.'
          },
          {
            type: 'p',
            en: 'We also ask you to be careful with images of children published on our website and social media. Please respect the trust of the consent given by parents, guardians and community leaders by not copying, sharing or misusing these images. See our Child Protection Policy for more.',
            ar: 'كما نطلب منك التعامل بحذر مع صور الأطفال المنشورة على موقعنا ووسائل التواصل الاجتماعي. يُرجى احترام الثقة التي منحها الوالدون والأوصياء وقادة المجتمع بموافقتهم، وذلك بعدم نسخ هذه الصور أو مشاركتها أو إساءة استخدامها. وللمزيد، راجع سياسة حماية الطفل لدينا.'
          }
        ]
      },
      {
        heading: {
          en: 'Policies and legal obligations',
          ar: 'السياسات والالتزامات القانونية'
        },
        blocks: [
          {
            type: 'p',
            en: 'By using our website and social media, or by taking part in any donation or programme associated with Khittat Al Ihsan Charitable Organization, you agree to this Privacy Policy, our Child Protection Policy, our Safeguarding and PSEAH Policy, and our data deletion commitments below. Policies published on our website may change from time to time; this clause is your notice of possible variation. While we have policies and procedures in place to safeguard your personal information, we may be required to disclose information where we are served with an order from a competent Lebanese judicial authority.',
            ar: 'باستخدامك موقعنا ووسائل تواصلنا الاجتماعي، أو بمشاركتك في أي تبرع أو برنامج مرتبط بجمعية خطط الإحسان الخيرية، فإنك توافق على سياسة الخصوصية هذه وسياسة حماية الطفل وسياسة الحماية من الاستغلال والانتهاك والتحرش الجنسيين والتزاماتنا بحذف البيانات الواردة أدناه. وقد تتغيّر السياسات المنشورة على موقعنا من وقت إلى آخر؛ وهذا البند هو إشعارك باحتمال التعديل. وعلى الرغم من وجود سياسات وإجراءات لحماية معلوماتك الشخصية، فقد نكون مُلزَمين بالإفصاح عن المعلومات عند تبلّغنا قراراً من سلطة قضائية لبنانية مختصة.'
          }
        ]
      },
      {
        heading: { en: 'Data deletion', ar: 'حذف البيانات' },
        blocks: [
          {
            type: 'p',
            en: 'We respect your right to have your information removed from our database. You may request deletion by writing to us at the address below with enough detail to identify your records. You will receive an email asking you to confirm your identity before the deletion is carried out, and a confirmation once it is complete.',
            ar: 'نحترم حقك في إزالة معلوماتك من قاعدة بياناتنا. ويمكنك طلب الحذف بمراسلتنا على العنوان الواردة أدناه مع تفاصيل كافية لتحديد سجلاتك. وستتلقى رسالة إلكترونية تطلب منك تأكيد هويتك قبل تنفيذ الحذف، ثم تأكيداً عند إتمامه.'
          },
          {
            type: 'p',
            en: 'Please note that we may need to retain a limited set of accounting and donation records for the period required by Lebanese law and by our auditors, even after a deletion request. Where that applies, we will tell you what is being retained and why.',
            ar: 'ويُرجى العلم بأننا قد نحتاج إلى الاحتفاظ بمجموعة محدودة من السجلات المحاسبية وسجلات التبرعات للمدة التي يقتضيها القانون اللبناني ويطلبها مدققو حساباتنا، حتى بعد طلب الحذف. وفي هذه الحالة سنخبرك بما نحتفظ به وسبب الاحتفاظ به.'
          }
        ]
      },
      {
        heading: { en: 'Giving you control', ar: 'منحك التحكّم' },
        blocks: [
          {
            type: 'p',
            en: 'If you would like to know what information we hold about you, or wish to correct or amend any personal information, please contact our Complaints Officer, who will address your request promptly. When contacting us, please include your full name, telephone number, address and email address.',
            ar: 'إذا رغبت في معرفة المعلومات التي نحتفظ بها عنك، أو أردت تصحيح أي معلومات شخصية أو تعديلها، فيُرجى التواصل مع مسؤول الشكاوى لدينا، الذي سيعالج طلبك بسرعة. وعند التواصل معنا، يُرجى تضمين اسمك الكامل ورقم هاتفك وعنوانك وبريدك الإلكتروني.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'terms-and-conditions',
    eyebrow: { en: 'LEGAL INFORMATION', ar: 'معلومات قانونية' },
    title: { en: 'Terms and Conditions', ar: 'الشروط والأحكام' },
    summary: {
      en: 'The terms on which this website and its donation facilities are provided.',
      ar: 'الشروط التي يُقدَّم بموجبها هذا الموقع وخدمات التبرع فيه.'
    },
    intro: [
      {
        type: 'p',
        en: 'Use of this site, provided by Khittat Al Ihsan Charitable Organization, is subject to the following Terms and Conditions. Your use constitutes acceptance of these Terms and Conditions as at the date of your first use of the site.',
        ar: 'يخضع استخدام هذا الموقع، الذي تقدّمه جمعية خطط الإحسان الخيرية، للشروط والأحكام الآتية. ويُعدّ استخدامك له قبولاً لهذه الشروط والأحكام بتاريخ أول استخدام لك للموقع.'
      }
    ],
    sections: [
      {
        heading: { en: 'Use of this site', ar: 'استخدام هذا الموقع' },
        blocks: [
          {
            type: 'list',
            en: [
              'Khittat Al Ihsan Charitable Organization reserves the right to change these Terms and Conditions at any time by posting changes online. Your continued use of the site after changes are posted constitutes acceptance of this agreement as modified.',
              'You agree to use this site only for lawful purposes, and in a manner that does not infringe the rights of, or restrict or inhibit the use and enjoyment of the site by, any third party.',
              'We do not warrant that the functions contained in the material on this site will be uninterrupted or error-free, that defects will be corrected, or that this site and the server that makes it available are free of viruses or bugs.',
              'Material on this site comes from a variety of sources and authors, including staff members, volunteers, partners and supporters.',
              'This site and the information, names, images, pictures and logos relating to Khittat Al Ihsan Charitable Organization are provided “as is”, without any representation or endorsement and without warranty of any kind, whether express or implied. To the maximum extent permitted by law, we will not be liable for any damages, including without limitation indirect or consequential damages.',
              'We strive to keep the information on this site up to date, but cannot guarantee that it is complete or entirely accurate.',
              'Use of the material on this site for educational purposes is encouraged. Permission is granted for articles and illustrations to be reproduced for educational or personal use with proper acknowledgment of the source.',
              'Copyright in some text or images may be held by third parties. Permission must be requested from the copyright owner.',
              'Commercial use or publication of any item is strictly prohibited without prior written authorisation.',
              'This site contains links to external websites. Khittat Al Ihsan Charitable Organization takes no responsibility for the content of external sites.',
              'The Khittat Al Ihsan logo and name must not be used without written permission.',
              'Please see our Privacy Policy for how the information you provide will be used and stored.',
              'Any communication transmitted to public areas of the site is treated as non-confidential and non-proprietary.',
              'If there is any conflict between these Terms and Conditions and the specific terms of a campaign or agreement, the latter shall prevail.',
              'Where funds received for a campaign exceed the target, the excess will be applied to similar relief work within our stated mission, and we will say so in our reporting.',
              'If these Terms and Conditions are not accepted in full, use of this site must be discontinued immediately.'
            ],
            ar: [
              'تحتفظ جمعية خطط الإحسان الخيرية بالحق في تعديل هذه الشروط والأحكام في أي وقت عبر نشر التعديلات على الموقع. ويُعدّ استمرارك في استخدام الموقع بعد نشر التعديلات قبولاً لهذا الاتفاق بصيغته المعدّلة.',
              'توافق على استخدام هذا الموقع للأغراض المشروعة فقط، وبطريقة لا تنتهك حقوق أي طرف ثالث ولا تقيّد استخدامه للموقع أو تعيقه.',
              'لا نضمن أن تكون الوظائف الواردة في مواد هذا الموقع متواصلة أو خالية من الأخطاء، ولا أن تُصحَّح العيوب، ولا أن يكون هذا الموقع والمُخدّم الذي يتيحه خاليين من الفيروسات أو العلل البرمجية.',
              'تأتي مواد هذا الموقع من مصادر ومؤلفين متعددين، منهم الموظفون والمتطوعون والشركاء والداعمون.',
              'يُقدَّم هذا الموقع وما يتصل بجمعية خطط الإحسان الخيرية من معلومات وأسماء وصور وشعارات «كما هو»، بدون أي إقرار أو تبنٍّ وبدون ضمان من أي نوع، صريح أو ضمني. وإلى أقصى حد يسمح به القانون، لن نكون مسؤولين عن أي أضرار، بما فيها على سبيل المثال لا الحصر الأضرار غير المباشرة أو التبعية.',
              'نسعى لإبقاء المعلومات على هذا الموقع محدَّثة، لكننا لا نضمن أنها كاملة أو دقيقة تماماً.',
              'نشجّع استخدام مواد هذا الموقع للأغراض التعليمية. ويُسمح بإعادة إنتاج المقالات والصور التوضيحية للاستخدام التعليمي أو الشخصي مع الإشارة الصحيحة إلى المصدر.',
              'قد تكون حقوق نشر بعض النصوص أو الصور مملوكة لأطراف ثالثة. ويجب طلب الإذن من مالك حقوق النشر.',
              'يُمنع منعاً تاماً الاستخدام التجاري أو نشر أي عنصر دون إذن كتابي مسبق.',
              'يحتوي هذا الموقع على روابط لمواقع خارجية. ولا تتحمّل جمعية خطط الإحسان الخيرية أي مسؤولية عن محتوى المواقع الخارجية.',
              'لا يجوز استخدام شعار خطط الإحسان أو اسمها دون إذن كتابي.',
              'يُرجى مراجعة سياسة الخصوصية لمعرفة كيفية استخدام المعلومات التي تقدّمها وتخزينها.',
              'تُعدّ أي مراسلة تُنقل إلى المناطق العامة من الموقع غير سرّية وغير مملوكة حصراً.',
              'في حال وجود أي تعارض بين هذه الشروط والأحكام والشروط الخاصة بحملة أو اتفاق معيّن، تسود الشروط الخاصة.',
              'إذا تجاوزت الأموال المستلمة لحملة ما المبلغ المستهدف، فسيُوجَّه الفائض إلى أعمال إغاثة مماثلة تدخل في نطاق رسالتنا المعلنة، وسنوضّح ذلك في تقاريرنا.',
              'إذا لم تُقبل هذه الشروط والأحكام بالكامل، فيجب التوقف عن استخدام هذا الموقع فوراً.'
            ]
          }
        ]
      },
      {
        heading: { en: 'Donations', ar: 'التبرعات' },
        blocks: [
          {
            type: 'p',
            en: 'Donations made through this site are completed by manual bank transfer. A donation is recorded once the transfer reaches our account and is matched to your reference. Receipts are issued by email. Donations designated to a specific campaign are applied to that campaign, subject to the excess-funds clause above.',
            ar: 'تُستكمل التبرعات عبر هذا الموقع بالتحويل المصرفي اليدوي. ويُسجَّل التبرع عند وصول التحويل إلى حسابنا ومطابقته بمرجعك. وتُصدر الإيصالات بالبريد الإلكتروني. وتُوجَّه التبرعات المخصّصة لحملة معيّنة إلى تلك الحملة، مع مراعاة بند الأموال الفائضة الواردة أعلاه.'
          },
          {
            type: 'p',
            en: 'As all contributions are donations, we are not usually able to give refunds. Where a refund is issued it is at our discretion and must be requested within 30 days of payment. Please see our Refund Policy for the full criteria and procedure.',
            ar: 'بما أن جميع المساهمات هي تبرعات، فإننا عادةً لا نستطيع ردّها. وفي حال ردّ أي مبلغ، يكون ذلك بحسب تقديرنا ويجب طلبه خلال ٣٠ يوماً من الدفع. يُرجى مراجعة سياسة ردّ التبرعات للاطلاع على المعايير والإجراء الكامل.'
          }
        ]
      },
      {
        heading: { en: 'Governing law', ar: 'القانون الحاكم' },
        blocks: [
          {
            type: 'p',
            en: 'These Terms and Conditions are governed by and construed in accordance with the laws of the Lebanese Republic. Any dispute arising from them falls within the jurisdiction of the competent courts of Tripoli, Lebanon.',
            ar: 'تخضع هذه الشروط والأحكام لقوانين الجمهورية اللبنانية وتُفسَّر وفقاً لها. وتختص المحاكم المختصة في طرابلس، لبنان، بالنظر في أي نزاع ينشأ عنها.'
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'refund-policy',
    eyebrow: { en: 'DONOR CARE', ar: 'رعاية المتبرعين' },
    title: { en: 'Refund Policy', ar: 'سياسة ردّ التبرعات' },
    summary: {
      en: 'When a donation can be refunded, what is excluded, and how to request one.',
      ar: 'متى يمكن ردّ التبرع، وما المستثنى من ذلك، وكيفية تقديم الطلب.'
    },
    intro: [
      {
        type: 'p',
        en: 'This policy sets the standards, provides guidance and specifies how Khittat Al Ihsan Charitable Organization handles refunds on donations received.',
        ar: 'تحدّد هذه السياسة المعايير وتوفّر التوجيه وتبيّن كيف تتعامل جمعية خطط الإحسان الخيرية مع ردّ التبرعات المستلمة.'
      }
    ],
    sections: [
      {
        heading: { en: 'Purpose', ar: 'الغاية' },
        blocks: [
          {
            type: 'p',
            en: 'The policy is designed to ensure that:',
            ar: 'صُمّمت هذه السياسة لضمان ما يلي:'
          },
          {
            type: 'list',
            en: [
              'refunds of public donations are made on the basis of the criteria set out in this policy',
              'refunds are processed in accordance with the procedure set out below',
              'all donors are treated with equality and fairness',
              'the risk of misuse of charitable donations is mitigated',
              'the integrity of our financial reporting is protected'
            ],
            ar: [
              'أن يتم ردّ تبرعات الجمهور على أساس المعايير المحدّدة في هذه السياسة',
              'أن تُعالَج عمليات الردّ وفقاً للإجراء المبيّن أدناه',
              'أن يُعامَل جميع المتبرعين بمساواة وإنصاف',
              'أن يُخفَّف خطر إساءة استخدام التبرعات الخيرية',
              'أن تُصان سلامة تقاريرنا المالية'
            ]
          }
        ]
      },
      {
        heading: { en: 'Scope', ar: 'النطاق' },
        blocks: [
          {
            type: 'p',
            en: 'This policy applies to all donors of Khittat Al Ihsan Charitable Organization.',
            ar: 'تنطبق هذه السياسة على جميع متبرعي جمعية خطط الإحسان الخيرية.'
          }
        ]
      },
      {
        heading: {
          en: 'Roles and responsibilities',
          ar: 'الأدوار والمسؤوليات'
        },
        blocks: [
          {
            type: 'list',
            en: [
              'Our Board of Directors is responsible for approving this policy.',
              'Our Executive Director, or in their absence the officer responsible for compliance, is responsible for communicating this policy to staff.',
              'The officer responsible for compliance is responsible for ensuring this policy is reviewed periodically and published on our website for donor access.',
              'Our front-desk officer is responsible for communicating this policy to donors.',
              'Our finance officer is responsible for making an informed decision on each refund request and for executing approved refunds, in line with management approval protocols.'
            ],
            ar: [
              'مجلس الإدارة مسؤول عن إقرار هذه السياسة.',
              'المدير التنفيذي، أو في غيابه الموظف المسؤول عن الالتزام، مسؤول عن إبلاغ الموظفين بهذه السياسة.',
              'الموظف المسؤول عن الالتزام مسؤول عن ضمان مراجعة هذه السياسة بشكل دوري ونشرها على موقعنا ليطّلع عليها المتبرعون.',
              'موظف الاستقبال مسؤول عن إبلاغ المتبرعين بهذه السياسة.',
              'الموظف المالي مسؤول عن اتخاذ قرار مدروس في كل طلب ردّ وعن تنفيذ عمليات الردّ المعتمدة، بما يتوافق مع بروتوكولات موافقة الإدارة.'
            ]
          }
        ]
      },
      {
        heading: { en: 'Policy details', ar: 'تفاصيل السياسة' },
        blocks: [
          {
            type: 'p',
            en: 'Khittat Al Ihsan Charitable Organization accepts donations in good faith and is committed to the highest levels of transparency and accountability for the contributions we receive. With your support we are able to help people who urgently need humanitarian assistance. Generally, a donation to Khittat Al Ihsan is not refundable. Decisions on refunds are made case by case after analysing the particular circumstances of the donation. We follow the guidelines below when considering a refund request.',
            ar: 'تقبل جمعية خطط الإحسان الخيرية التبرعات بحسن نية وتلتزم بأعلى مستويات الشفافية والمساءلة في المساهمات التي تتلقاها. وبدعمكم نتمكن من مساعدة أشخاص بحاجة ملحّة إلى المساعدة الإنسانية. وعموماً، لا يُردّ التبرع المقدَّم إلى خطط الإحسان. وتُتخذ قرارات الردّ حالةً بحالة بعد تحليل الظروف الخاصة بالتبرع. ونتّبع التوجيهات الآتية عند النظر في طلب الردّ.'
          },
          { type: 'h3', en: 'We will refund if', ar: 'سنردّ التبرع إذا' },
          {
            type: 'list',
            en: [
              'there was an error made by Khittat Al Ihsan Charitable Organization',
              'the donation was made unknowingly or through fraudulent activity — for example, using a lost or stolen payment instrument. We may request further documentation to investigate the claim, and in such cases we may also report the matter to the relevant authorities.'
            ],
            ar: [
              'وقع خطأ من جمعية خطط الإحسان الخيرية',
              'تم التبرع دون علم أو من خلال نشاط تحايلي — مثلاً باستخدام وسيلة دفع مفقودة أو مسروقة. وقد نطلب مستندات إضافية للتحقيق في الادعاء، وقد نبلّغ السلطات المختصة في هذه الحالات.'
            ]
          },
          { type: 'h3', en: 'We may refund if', ar: 'وقد نردّ التبرع إذا' },
          {
            type: 'list',
            en: [
              'you accidentally entered or transferred the wrong amount',
              'you accidentally set up a recurring donation when you intended a one-off gift',
              'there are other exceptional circumstances, for example evidence of supporter vulnerability',
              'the request for a refund is received within 30 days of the original donation'
            ],
            ar: [
              'أدخلت أو حوّلت مبلغاً خاطئاً بغير قصد',
              'أنشأت تبرعاً متكرراً بغير قصد وكانت نيّتك تبرعاً لمرة واحدة',
              'وُجدت ظروف استثنائية أخرى، مثل وجود دليل على هشاشة وضع الداعم',
              'وصل طلب الردّ خلال ٣٠ يوماً من تاريخ التبرع الأصلي'
            ]
          }
        ]
      },
      {
        heading: { en: 'Non-refundable donations', ar: 'التبرعات غير القابلة للردّ' },
        blocks: [
          {
            type: 'p',
            en: 'We will not process a refund if:',
            ar: 'لن نعالج طلب الردّ في الحالات الآتية:'
          },
          {
            type: 'list',
            en: [
              'the request is made more than 30 days after the donation',
              'there is simply a change of mind',
              'there is no evidence that a donation was made to Khittat Al Ihsan Charitable Organization',
              'the receipt is not in the name of the person requesting the refund',
              'the person requesting the refund cannot provide the donation details and personal details needed to process it',
              'the donation was made in a previous financial year and the accounts for that year have been closed and audited'
            ],
            ar: [
              'قُدّم الطلب بعد أكثر من ٣٠ يوماً من التبرع',
              'كان السبب مجرّد تغيّر في الرأي',
              'لا يوجد دليل على أن التبرع قُدّم إلى جمعية خطط الإحسان الخيرية',
              'لم يكن الإيصال باسم الشخص الذي يطلب الردّ',
              'لم يتمكن طالب الردّ من تقديم تفاصيل التبرع والبيانات الشخصية اللازمة لمعالجته',
              'كان التبرع في سنة مالية سابقة وأُقفلت حسابات تلك السنة ودُقّقت'
            ]
          },
          {
            type: 'p',
            en: 'When a donation is refunded, any bank, transfer or payment-provider fee will not be refunded under any circumstances.',
            ar: 'عند ردّ أي تبرع، لا تُردّ أي رسوم مصرفية أو رسوم تحويل أو رسوم مزوّد دفع بأي حال من الأحوال.'
          }
        ]
      },
      {
        heading: { en: 'Procedure', ar: 'الإجراء' },
        blocks: [
          {
            type: 'p',
            en: 'To request a refund, a donor may write to us by email, use the contact form on our website, telephone us, or visit our office in Tripoli in person. We will ask for the following information in order to complete the refund:',
            ar: 'لطلب الردّ، يمكن للمتبرع مراسلتنا بالبريد الإلكتروني، أو استخدام نموذج التواصل على موقعنا، أو الاتصال بنا هاتفياً، أو زيارة مكتبنا في طرابلس شخصياً. وسنطلب المعلومات الآتية لإتمام عملية الردّ:'
          },
          {
            type: 'list',
            en: [
              'your name, or the name of the donor if you are authorised to request the refund on their behalf',
              'contact details of the donor — phone, email and address',
              'the date of the donation',
              'the amount donated',
              'the receipt or transfer reference number',
              'the nature of the error',
              'any other information you think we should know'
            ],
            ar: [
              'اسمك، أو اسم المتبرع إذا كنت مفوّضاً بطلب الردّ بالنيابة عنه',
              'بيانات الاتصال بالمتبرع — الهاتف والبريد الإلكتروني والعنوان',
              'تاريخ التبرع',
              'المبلغ المتبرَّع به',
              'رقم الإيصال أو مرجع التحويل',
              'طبيعة الخطأ',
              'أي معلومات أخرى ترى أنه ينبغي أن نعرفها'
            ]
          },
          {
            type: 'p',
            en: 'Should a refund be approved, any original receipt issued for the incorrect amount immediately becomes void and invalid. After receiving your request we will determine whether the donation is refundable. A refund of a donation made by bank transfer will only be returned to the same account it was sent from. While our standard practice is not to refund cash donations, where a cash donation is exceptionally agreed to be refunded it will be paid to the donor’s bank account and not in cash.',
            ar: 'في حال الموافقة على الردّ، يصبح أي إيصال أصلي صادر بالمبلغ الخاطئ باطلاً وغير صالح فوراً. وبعد تلقّي طلبك سنحدّد ما إذا كان التبرع قابلاً للردّ. ولا يُردّ التبرع المقدَّم بالتحويل المصرفي إلا إلى الحساب نفسه الذي أُرسل منه. ومع أن ممارستنا المعتادة هي عدم ردّ التبرعات النقدية، فإذا تمت الموافقة استثناءً على ردّ تبرع نقدي، فسيُدفَع إلى حساب المتبرع المصرفي وليس نقداً.'
          }
        ]
      },
      {
        heading: { en: 'Disclaimer', ar: 'تنبيه' },
        blocks: [
          {
            type: 'list',
            en: [
              'Khittat Al Ihsan Charitable Organization reserves the right to refuse a refund unless it is due to an error on our part.',
              'Bank, transfer and payment-provider fees are not refunded when a donation is refunded.',
              'It is the donor’s responsibility to review this Refund Policy, available on our website, before making a donation.',
              'Project-specific donations — such as one-to-one orphan sponsorship, medical procedures or construction work — will not be refunded once the funds have been committed to the project.'
            ],
            ar: [
              'تحتفظ جمعية خطط الإحسان الخيرية بالحق في رفض الردّ ما لم يكن ناتجاً عن خطأ من جانبنا.',
              'لا تُردّ الرسوم المصرفية ورسوم التحويل ورسوم مزوّدي الدفع عند ردّ أي تبرع.',
              'تقع على المتبرع مسؤولية مراجعة سياسة ردّ التبرعات هذه، المتوفرة على موقعنا، قبل التبرع.',
              'لا تُردّ التبرعات المخصّصة لمشروع معيّن — مثل كفالة يتيم فرديّة أو عمل طبي أو أعمال بناء — بعد تخصيص الأموال للمشروع.'
            ]
          }
        ]
      },
      {
        heading: {
          en: 'Related policies and documents',
          ar: 'سياسات ومستندات ذات صلة'
        },
        blocks: [
          {
            type: 'list',
            en: [
              'Complaints and Whistleblower Reporting Policy',
              'Communications and Ethical Fundraising Policy',
              'Cash handling procedures',
              'Anti-fraud and anti-corruption procedures'
            ],
            ar: [
              'سياسة الشكاوى والإبلاغ عن المخالفات',
              'سياسة التواصل وجمع التبرعات الأخلاقي',
              'إجراءات التعامل مع النقد',
              'إجراءات مكافحة الغش والفساد'
            ]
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
