/** Approved public Supabase images, mapped to existing project slugs. */
export interface ProjectPhoto {
  src: string
  caption: string
  captionAr?: string
  category: string
  categoryAr?: string
}
export interface ProjectMedia {
  heroImage?: string
  heroVideo?: string
  overviewImage?: string
  overviewVideo?: string
  communityPhotos?: ProjectPhoto[]
  photos?: ProjectPhoto[]
  reels?: { src: string; title: string; titleAr?: string; poster?: string }[]
  documents?: { title: string; titleAr?: string; url: string }[]
}
export const projectMedia: Record<string, ProjectMedia> = {
  'health-medical-assistance': {
    heroImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Health%20&%20Medical%20Assistance..jpeg',
    overviewImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Practical%20assistance/-..jpeg',
    photos: [
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Practical%20assistance/every%20case%20documented/1.%20Partner%20hospital/Partner%20hospital..jpeg',
        caption: 'Visiting a partner hospital',
        captionAr: 'زيارة مستشفى شريك',
        category: 'Medical support',
        categoryAr: 'الدعم الطبي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Practical%20assistance/every%20case%20documented/2.%20Cataract%20clinic/Cataract%20eye%20Lebanon.jpeg',
        caption: 'Care at the eye clinic',
        captionAr: 'الرعاية في عيادة العيون',
        category: 'Medical support',
        categoryAr: 'الدعم الطبي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Practical%20assistance/every%20case%20documented/3.%20Hearing%20aid%20fitting/Hearing%20aid%20patient%20Lebanon..jpeg',
        caption: 'Hearing aid support',
        captionAr: 'دعم المعينات السمعية',
        category: 'Medical support',
        categoryAr: 'الدعم الطبي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Practical%20assistance/every%20case%20documented/4.%20Prosthetics%20workshop/Prosthetic%20limb%20Lebanon..jpeg',
        caption: 'Prosthetic limb support',
        captionAr: 'دعم الأطراف الاصطناعية',
        category: 'Medical support',
        categoryAr: 'الدعم الطبي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Practical%20assistance/every%20case%20documented/5.%20Paid%20direct/Paid%20direct..jpeg',
        caption: 'Following up with patients',
        captionAr: 'متابعة المرضى',
        category: 'Medical support',
        categoryAr: 'الدعم الطبي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Practical%20assistance/every%20case%20documented/6.%20Referral%20point/Hospital%20entrance.jpeg',
        caption: 'Hospital visit',
        captionAr: 'زيارة المستشفى',
        category: 'Medical support',
        categoryAr: 'الدعم الطبي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Practical%20assistance/every%20case%20documented/7.%20Hearing/Hearing..jpeg',
        caption: 'Supporting children in the community',
        captionAr: 'دعم الأطفال في المجتمع',
        category: 'Medical support',
        categoryAr: 'الدعم الطبي'
      }
    ]
  },
  'orphan-sponsorship': {
    heroImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Orphan%20Sponsorship.jpeg',
    overviewImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/a%20named%20case%20worker/1.%20Assessment%20&%20matching/Assessment%20&%20matching.jpeg',
    photos: [
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/a%20named%20case%20worker/2.%20Your%20named%20case%20worker/Your%20named%20case%20worker..jpeg',
        caption: 'Sharing a meal with children',
        captionAr: 'مشاركة وجبة مع الأطفال',
        category: 'Orphan care',
        categoryAr: 'رعاية الأيتام'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/photo%20gallery/2.%20School%20supplies%20handover/School%20supplies%20handover.jpeg',
        caption: 'Meeting children at an activity day',
        captionAr: 'لقاء الأطفال في يوم الأنشطة',
        category: 'Orphan care',
        categoryAr: 'رعاية الأيتام'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/photo%20gallery/3.%20Voucher%20being%20signed/Voucher%20being%20signed.jpeg',
        caption: 'Registering families for support',
        captionAr: 'تسجيل الأسر للحصول على الدعم',
        category: 'Orphan care',
        categoryAr: 'رعاية الأيتام'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/photo%20gallery/5.%20Case%20worker%20paperwork/Case%20worker%20paperwork.jpeg',
        caption: 'Distributing gifts to children',
        captionAr: 'توزيع الهدايا على الأطفال',
        category: 'Orphan care',
        categoryAr: 'رعاية الأيتام'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/photo%20gallery/6.%20Road%20to%20a%20village/Road%20to%20a%20village.jpeg',
        caption: 'A day of activities',
        captionAr: 'يوم من الأنشطة',
        category: 'Orphan care',
        categoryAr: 'رعاية الأيتام'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/photo%20gallery/7.%20Case%20worker%20team/Case%20worker%20team.jpeg',
        caption: 'A shared community meal',
        captionAr: 'وجبة مجتمعية مشتركة',
        category: 'Orphan care',
        categoryAr: 'رعاية الأيتام'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/photo%20gallery/8.%20Eid%20outing/Eid%20outing.jpeg',
        caption: 'An outing for children',
        captionAr: 'رحلة ترفيهية للأطفال',
        category: 'Orphan care',
        categoryAr: 'رعاية الأيتام'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/photo%20gallery/+42%20more/-.jpeg',
        caption: 'Children receiving gift bags',
        captionAr: 'أطفال يتسلمون حقائب الهدايا',
        category: 'Orphan care',
        categoryAr: 'رعاية الأيتام'
      }
    ]
  },
  'food-security': {
    heroImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Food%20Pack%20Distribution..jpeg',
    overviewImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/We%20are%20here/Small%20Image_Humanitarian%20kitchen%20Lebanon..jpeg',
    photos: [
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Hero/LEBANON%20(2)..jpeg',
        caption: 'Preparing meals in the kitchen',
        captionAr: 'تحضير الوجبات في المطبخ',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/2.%20Kitchen%20activity/Kitchen%20activity.jpeg',
        caption: 'Cooking for the community',
        captionAr: 'الطهي للمجتمع',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/3.%20Meal%20preparation/Meal%20preparation.jpeg',
        caption: 'Preparing meal portions',
        captionAr: 'تجهيز حصص الوجبات',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/4.%20Food%20packaging/Food%20packaging.jpeg',
        caption: 'Packing meals for delivery',
        captionAr: 'تعبئة الوجبات للتوزيع',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/the%20whole%20month%20photographed/1.%20Iftar,%20sunset/Iftar,%20sunset.jpeg',
        caption: 'Ramadan meal distribution',
        captionAr: 'توزيع وجبات رمضان',
        category: 'Ramadan',
        categoryAr: 'رمضان'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/the%20whole%20month%20photographed/2.%20The%20week%20before/The%20week%20before..jpeg',
        caption: 'Meals ready for distribution',
        captionAr: 'وجبات جاهزة للتوزيع',
        category: 'Ramadan',
        categoryAr: 'رمضان'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/the%20whole%20month%20photographed/3.%20Date%20packs%20being%20boxed/Date%20packs%20being%20boxed...jpeg',
        caption: 'Packing dates',
        captionAr: 'تعبئة التمور',
        category: 'Ramadan',
        categoryAr: 'رمضان'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/the%20whole%20month%20photographed/4.%20A%20suhur%20doorstep%20delivery/A%20suhur%20doorstep%20delivery.jpeg',
        caption: 'Handing out meals',
        captionAr: 'تسليم الوجبات',
        category: 'Ramadan',
        categoryAr: 'رمضان'
      }
    ]
  },
  lck: {
    heroImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Lebanon%20Community%20Kitchen.jpeg',
    overviewImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Hero/LEBANON%20(2)..jpeg',
    photos: [
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Hero/LEBANON%20(2)..jpeg',
        caption: 'Preparing meals in the kitchen',
        captionAr: 'تحضير الوجبات في المطبخ',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/2.%20Kitchen%20activity/Kitchen%20activity.jpeg',
        caption: 'Cooking for the community',
        captionAr: 'الطهي للمجتمع',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/3.%20Meal%20preparation/Meal%20preparation.jpeg',
        caption: 'Preparing meal portions',
        captionAr: 'تجهيز حصص الوجبات',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/4.%20Food%20packaging/Food%20packaging.jpeg',
        caption: 'Packing meals for delivery',
        captionAr: 'تعبئة الوجبات للتوزيع',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/5.%20Food%20delivery/Food%20delivery.jpeg',
        caption: 'Loading meals for distribution',
        captionAr: 'تحميل الوجبات للتوزيع',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/6.%20Community%20meal/Community%20Meal.jpeg',
        caption: 'Collecting a community meal',
        captionAr: 'استلام وجبة من المطبخ المجتمعي',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/7.%20Kitchen%20volunteers/Kitchen%20volunteers.jpeg',
        caption: 'Volunteers distributing meals',
        captionAr: 'متطوعون يوزعون الوجبات',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/photo%20gallery/8.%20+42%20more/-.jpeg',
        caption: 'Food distribution in the community',
        captionAr: 'توزيع الطعام في المجتمع',
        category: 'Community kitchen',
        categoryAr: 'المطبخ المجتمعي'
      }
    ],
    communityPhotos: [
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/one%20kitchen%203%20communitues/1.%20Lebanese%20Host%20Communities/Lebanese%20Host%20Communities.jpeg',
        caption: 'Lebanese host communities',
        captionAr: 'المجتمعات اللبنانية المضيفة',
        category: 'Fieldwork',
        categoryAr: 'العمل الميداني'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/one%20kitchen%203%20communitues/2.%20Palestinian%20Refugees/Palestinian%20Refugees..jpeg',
        caption: 'Palestinian refugees',
        captionAr: 'اللاجئون الفلسطينيون',
        category: 'Fieldwork',
        categoryAr: 'العمل الميداني'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20lebanon%20kitchen/one%20kitchen%203%20communitues/3.%20Syrian%20Refugees/Syrian%20Refugees.jpeg',
        caption: 'Syrian refugees',
        captionAr: 'اللاجئون السوريون',
        category: 'Fieldwork',
        categoryAr: 'العمل الميداني'
      }
    ]
  },
  qurbani: {
    heroImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Qurban%20Meat%20Distribution..jpeg',
    overviewImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Qurban%20Meat%20Distribution..jpeg',
    photos: [
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Qurban%20Meat%20Distribution..jpeg',
        caption: 'Qurban meat distribution',
        captionAr: 'توزيع لحوم الأضاحي',
        category: 'Fieldwork',
        categoryAr: 'العمل الميداني'
      }
    ]
  },
  'zakat-fund': {
    heroImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Zakat%20Al%20Mal%20Distribution..jpeg',
    overviewImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/eight%20ways%20to%20give/7.%20Zakat%20al-Mal/Zakat%20al-Mal.jpeg',
    photos: [
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Zakat%20Al%20Mal%20Distribution..jpeg',
        caption: 'Zakat distribution',
        captionAr: 'توزيع الزكاة',
        category: 'Fieldwork',
        categoryAr: 'العمل الميداني'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/eight%20ways%20to%20give/7.%20Zakat%20al-Mal/Zakat%20al-Mal.jpeg',
        caption: 'Delivering Zakat support',
        captionAr: 'تقديم دعم الزكاة',
        category: 'Fieldwork',
        categoryAr: 'العمل الميداني'
      }
    ]
  },
  'eid-program': {
    heroImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/eight%20ways%20to%20give/5.%20Eid%20gift/Eid%20gift..jpeg',
    overviewImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/the%20whole%20month%20photographed/8.%20Eid%20gifts%20for%20sponsored%20children/Eid%20gifts%20for%20sponsored%20children..jpeg',
    photos: [
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/eight%20ways%20to%20give/5.%20Eid%20gift/Eid%20gift..jpeg',
        caption: 'Handing out Eid gifts',
        captionAr: 'توزيع هدايا العيد',
        category: 'Fieldwork',
        categoryAr: 'العمل الميداني'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20ramadan/the%20whole%20month%20photographed/8.%20Eid%20gifts%20for%20sponsored%20children/Eid%20gifts%20for%20sponsored%20children..jpeg',
        caption: 'Eid gifts for children',
        captionAr: 'هدايا العيد للأطفال',
        category: 'Fieldwork',
        categoryAr: 'العمل الميداني'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20orphan%20sponsorship/photo%20gallery/8.%20Eid%20outing/Eid%20outing.jpeg',
        caption: 'Children’s outing',
        captionAr: 'رحلة ترفيهية للأطفال',
        category: 'Fieldwork',
        categoryAr: 'العمل الميداني'
      }
    ]
  },
  'in-kind-donations': {
    heroImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Partner%20with%20us/4.%20Winter%20Response/Winter%20Response.jpeg',
    overviewImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20winter%20appeal/six%20things%20that%20get%20a%20household/2.%20Blankets/Blankets.jpeg',
    photos: [
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20winter%20appeal/photo%20gallery/2.%20Blanket%20round/Blanket%20round..jpeg',
        caption: 'Receiving winter supplies',
        captionAr: 'استلام المستلزمات الشتوية',
        category: 'Winter support',
        categoryAr: 'الدعم الشتوي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20winter%20appeal/photo%20gallery/4.%20A%20doorstep%20handover/A%20doorstep%20handover..jpeg',
        caption: 'A doorstep delivery',
        captionAr: 'توصيل المساعدات إلى المنازل',
        category: 'Winter support',
        categoryAr: 'الدعم الشتوي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20winter%20appeal/photo%20gallery/7.%20The%20winter%20distribution%20team/The%20winter%20distribution%20team.jpeg',
        caption: 'Distributing winter supplies',
        captionAr: 'توزيع المستلزمات الشتوية',
        category: 'Winter support',
        categoryAr: 'الدعم الشتوي'
      },
      {
        src: 'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/project%20page%20-%20winter%20appeal/photo%20gallery/8.%20A%20tented%20settlement%20in%20winter/A%20tented%20settlement%20in%20winter.jpeg',
        caption: 'Winter aid for children',
        captionAr: 'مساعدات شتوية للأطفال',
        category: 'Winter support',
        categoryAr: 'الدعم الشتوي'
      }
    ]
  },
  aqeeqah: {
    heroImage:
      'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/Khitat/Homepage/Programs/Aqeeqah..jpeg'
  }
}
