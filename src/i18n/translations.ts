import {
  AvailabilityStatus,
  InquiryChannel,
  Language,
  PartCategory,
  PartGrade,
  VinInquiryStatus,
} from '../data/catalog';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    catalog: string;
    brands: string;
    categories: string;
    vinSearch: string;
    about: string;
    contact: string;
    privacy: string;
    admin: string;
    searchPlaceholder: string;
    searchSubmitAria: string;
    contactBtn: string;
    homeAriaLabel: string;
    menuToggleAriaLabel: string;
    languageSelectorAriaLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryBtn: string;
    secondaryBtn: string;
    selectorTitle: string;
    step1Label: string;
    step2Label: string;
    step3Label: string;
    step4Label: string;
    step5Btn: string;
    resetBtn: string;
    makePlaceholder: string;
    modelPlaceholder: string;
    yearPlaceholder: string;
    enginePlaceholder: string;
    noPricePolicy: string;
    imageAlt: string;
  };
  home: {
    brandsTitle: string;
    brandsSub: string;
    viewAllBrands: string;
    modelsLabel: string;
    categoriesTitle: string;
    categoriesSub: string;
    viewAllCategories: string;
    partsCountSuffix: string;
    featuredTitle: string;
    featuredSub: string;
    recentTitle: string;
    recentSub: string;
    oemTitle: string;
    oemSub: string;
    aftermarketTitle: string;
    aftermarketSub: string;
    viewAllCatalog: string;
    whyTitle: string;
    whySub: string;
    whyItems: { title: string; body: string }[];
    vinBannerTitle: string;
    vinBannerSub: string;
    vinQuickPlaceholder: string;
    vinQuickBtn: string;
    storesTitle: string;
    storesSub: string;
    goToContact: string;
  };
  catalog: {
    sectionTitle: string;
    sectionSub: string;
    searchPlaceholder: string;
    showingCount: string;
    inStockOnly: string;
    allAvailability: string;
    allManufacturers: string;
    manufacturerLabel: string;
    availabilityLabel: string;
    sortLabel: string;
    sortPopular: string;
    sortRecent: string;
    sortAlpha: string;
    clearFilters: string;
    activeFitment: string;
    skuLabel: string;
    oemCodeLabel: string;
    copied: string;
    copyOem: string;
    fitsLabel: string;
    askPriceBtn: string;
    viewDetailsBtn: string;
    emptyTitle: string;
    emptyBody: string;
    requestCustomPart: string;
    recentTag: string;
    demoBadge: string;
    pageLabel: string;
    ofLabel: string;
    prevPageBtn: string;
    nextPageBtn: string;
  };
  details: {
    backToCatalog: string;
    notFoundTitle: string;
    notFoundBody: string;
    oemNumber: string;
    crossRef: string;
    manufacturer: string;
    origin: string;
    warranty: string;
    availability: string;
    fullDescriptionTitle: string;
    compatibleVehicles: string;
    vehicleMakeModel: string;
    years: string;
    engine: string;
    specifications: string;
    pricePolicyNote: string;
    inquireThisPart: string;
    callStore: string;
    whatsapp: string;
    instagram: string;
    viber: string;
    telegram: string;
    close: string;
    whatsappPartTemplate: string;
    relatedTitle: string;
    galleryHint: string;
    placeholderPhoneNote: string;
    demoNotice: string;
    compatibilityDisclaimer: string;
  };
  brandsPage: {
    title: string;
    subtitle: string;
    popularModelsLabel: string;
    browseBrandBtn: string;
    matchingPartsLabel: string;
    searchPlaceholder: string;
    popularArmeniaOnly: string;
    allBrandsFilter: string;
    totalBrandsLabel: string;
  };
  categoriesPage: {
    title: string;
    subtitle: string;
    browseCategoryBtn: string;
    descriptions: Record<PartCategory, string>;
  };
  vinPage: {
    title: string;
    subtitle: string;
    howItWorksTitle: string;
    steps: { title: string; body: string }[];
    whereToFindTitle: string;
    whereToFindBody: string;
    manualReviewTitle: string;
    manualReviewBody: string;
    formTitle: string;
    formSub: string;
    vinFieldLabel: string;
    vinFieldPlaceholder: string;
    vinLengthHint: string;
    phoneFieldLabel: string;
    phoneFieldPlaceholder: string;
    messageFieldLabel: string;
    messageFieldPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successBody: string;
    referenceLabel: string;
    newSearchBtn: string;
    errorInvalidVin: string;
    errorInvalidPhone: string;
    errorSubmitFailed: string;
  };
  aboutPage: {
    title: string;
    subtitle: string;
    missionTitle: string;
    missionBody: string;
    oemVsAftermarketTitle: string;
    oemTitle: string;
    oemBody: string;
    aftermarketTitle: string;
    aftermarketBody: string;
    armeniaCoverageTitle: string;
    armeniaCoverageBody: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    formTitle: string;
    formSub: string;
    directChannelsTitle: string;
    addressLabel: string;
    hoursLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    instagramLabel: string;
    emailLabel: string;
    mapTitle: string;
    mapPlaceholderTitle: string;
    mapPlaceholderBody: string;
    openMapBtn: string;
  };
  privacyPage: {
    title: string;
    updated: string;
    intro: string;
    sections: { heading: string; body: string }[];
  };
  admin: {
    loginTitle: string;
    loginSubtitle: string;
    authorizedEmailLabel: string;
    googleLoginBtn: string;
    signingInBtn: string;
    errorUnauthorizedAccount: string;
    errorPopupClosed: string;
    errorAuthFailed: string;
    dashboardTitle: string;
    dashboardSub: string;
    logoutBtn: string;
    tabOverview: string;
    tabProducts: string;
    tabCategoriesBrands: string;
    tabExcel: string;
    tabVinInquiries: string;
    tabSettings: string;
    kpiTotalProducts: string;
    kpiAvailableProducts: string;
    kpiByOrderProducts: string;
    kpiUnavailableProducts: string;
    kpiTotalInquiries: string;
    recentInquiriesTitle: string;
    viewAllInquiriesBtn: string;
    noInquiries: string;
    seedCatalogBtn: string;
    seedingBtn: string;
    syncCatalogBannerText: string;
    syncProgressLabel: string;
    addPartTitle: string;
    editPartTitle: string;
    savePartBtn: string;
    cancelEditBtn: string;
    partNameHyLabel: string;
    partNameRuLabel: string;
    partNameEnLabel: string;
    shortDescHyLabel: string;
    shortDescRuLabel: string;
    shortDescEnLabel: string;
    fullDescHyLabel: string;
    fullDescRuLabel: string;
    fullDescEnLabel: string;
    skuLabel: string;
    oemLabel: string;
    crossNumbersLabel: string;
    manufacturerLabel: string;
    originLabel: string;
    warrantyLabel: string;
    categoryLabel: string;
    gradeLabel: string;
    availabilityLabel: string;
    featuredLabel: string;
    recentLabel: string;
    imagesSectionTitle: string;
    addImageUrlPlaceholder: string;
    addImageUrlBtn: string;
    uploadImagesBtn: string;
    fitmentSectionTitle: string;
    addFitmentBtn: string;
    makeLabel: string;
    modelLabel: string;
    yearsLabel: string;
    engineLabel: string;
    specsSectionTitle: string;
    addSpecBtn: string;
    specLabelPlaceholder: string;
    specValuePlaceholder: string;
    partSavedMsg: string;
    partDeletedMsg: string;
    editPartBtn: string;
    deletePartBtn: string;
    confirmDeletePart: string;
    confirmDeleteInquiry: string;
    productsListTitle: string;
    searchProductsPlaceholder: string;
    demoHintBanner: string;
    excelImportTitle: string;
    excelImportSub: string;
    downloadTemplateBtn: string;
    uploadFileLabel: string;
    importPreviewTitle: string;
    missingColumnsError: string;
    duplicateSkuWarning: string;
    rowErrorsTitle: string;
    summaryTotal: string;
    summaryNew: string;
    summaryUpdate: string;
    summaryErrors: string;
    confirmImportBtn: string;
    importingBtn: string;
    importSuccessMsg: string;
    clearPreviewBtn: string;
    actionCreate: string;
    actionUpdate: string;
    actionError: string;
    excelExportTitle: string;
    excelExportSub: string;
    exportAllBtn: string;
    exportFilteredBtn: string;
    vinLabel: string;
    customerPhoneLabel: string;
    customerMessageLabel: string;
    adminNotesLabel: string;
    inquiryTypeLabel: string;
    submittedAtLabel: string;
    inquiryStatusLabels: Record<VinInquiryStatus, string>;
    settingsTitle: string;
    settingsSub: string;
    settingsSavedMsg: string;
    saveSettingsBtn: string;
    savingSettingsBtn: string;
    phoneDisplayLabel: string;
    whatsappNumberLabel: string;
    instagramUrlLabel: string;
    instagramHandleLabel: string;
    viberNumberLabel: string;
    telegramLabel: string;
    facebookLabel: string;
    storeEmailLabel: string;
    addressHyLabel: string;
    addressRuLabel: string;
    addressEnLabel: string;
    hoursHyLabel: string;
    hoursRuLabel: string;
    hoursEnLabel: string;
    mapQueryLabel: string;
    mapEmbedUrlLabel: string;
    categoriesSectionTitle: string;
    categoriesSectionSub: string;
    categoryNameHyLabel: string;
    categoryNameRuLabel: string;
    categoryNameEnLabel: string;
    categoryDescHyLabel: string;
    categoryDescRuLabel: string;
    categoryDescEnLabel: string;
    categoryOrderLabel: string;
    categoryImageLabel: string;
    categorySavedMsg: string;
    brandsSectionTitle: string;
    brandsSectionSub: string;
    addBrandTitle: string;
    editBrandTitle: string;
    brandNameLabel: string;
    brandCountryHyLabel: string;
    brandCountryRuLabel: string;
    brandCountryEnLabel: string;
    brandModelsLabel: string;
    saveBrandBtn: string;
    brandSavedMsg: string;
    brandDeletedMsg: string;
    confirmDeleteBrand: string;
  };
  form: {
    partLabel: string;
    partPlaceholder: string;
    vinLabel: string;
    vinPlaceholder: string;
    vehicleLabel: string;
    vehiclePlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    channelLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successBody: string;
    referenceLabel: string;
    newInquiryBtn: string;
    channelLabels: Record<InquiryChannel, string>;
    errorRequired: string;
    errorInvalidPhone: string;
    errorInvalidVin: string;
    errorSubmitFailed: string;
    quickMessengers: string;
    whatsappQuickTemplate: string;
    defaultPartLabel: string;
    defaultVehicleLabel: string;
  };
  stores: {
    title: string;
    subtitle: string;
    hoursLabel: string;
    phoneLabel: string;
    regionDeliveryTitle: string;
    regionDeliveryBody: string;
  };
  floatingContact: {
    call: string;
    whatsapp: string;
    instagram: string;
  };
  footer: {
    rights: string;
    policyNote: string;
    pagesHeading: string;
    supportHeading: string;
  };
  categories: Record<PartCategory | 'all', string>;
  grades: Record<PartGrade | 'all', string>;
  availability: Record<AvailabilityStatus, string>;
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  hy: {
    meta: {
      title: 'CarMagic — Ավտոպահեստամասերի կատալոգ Հայաստանում',
      description:
        'Օրիգինալ և անալոգ ավտոպահեստամասեր Հայաստանում։ Որոնեք ըստ մակնիշի, մոդելի, տարեթվի, շարժիչի կամ VIN կոդի և կապվեք մեզ հետ գնի համար։',
    },
    nav: {
      home: 'Գլխավոր',
      catalog: 'Կատալոգ',
      brands: 'Մակնիշներ',
      categories: 'Կատեգորիաներ',
      vinSearch: 'VIN որոնում',
      about: 'Մեր մասին',
      contact: 'Կապ',
      privacy: 'Գաղտնիություն',
      admin: 'Ադմին',
      searchPlaceholder: 'Որոնել մաս կամ SKU...',
      searchSubmitAria: 'Որոնել կատալոգում',
      contactBtn: 'Կապ',
      homeAriaLabel: 'CarMagic գլխավոր էջ',
      menuToggleAriaLabel: 'Բացել կամ փակել ընտրացանկը',
      languageSelectorAriaLabel: 'Ընտրել լեզուն',
    },
    hero: {
      eyebrow: 'Հայաստանի ավտոպահեստամասերի կատալոգ · Օրիգինալ և անալոգ',
      headline: 'Գտիր քո մեքենայի ճիշտ պահեստամասը',
      subheadline: 'Օրիգինալ և անալոգ պահեստամասեր տարբեր մակնիշների ավտոմեքենաների համար',
      primaryBtn: 'Գտնել պահեստամաս',
      secondaryBtn: 'Որոնում VIN համարով',
      selectorTitle: 'Ընտրեք ձեր ավտոմեքենան 5 քայլով',
      step1Label: 'Քայլ 1 · Մակնիշ',
      step2Label: 'Քայլ 2 · Մոդել',
      step3Label: 'Քայլ 3 · Տարեթիվ',
      step4Label: 'Քայլ 4 · Շարժիչ',
      step5Btn: 'Գտնել համապատասխան մասերը',
      resetBtn: 'Մաքրել',
      makePlaceholder: 'Ընտրել մակնիշը',
      modelPlaceholder: 'Ընտրել մոդելը',
      yearPlaceholder: 'Ընտրել տարեթիվը',
      enginePlaceholder: 'Ընտրել շարժիչը',
      noPricePolicy: 'Կայքում գներ և առցանց զամբյուղ չկան · Գինը տրամադրվում է կապով',
      imageAlt: 'Ավտոպահեստամասեր և ավտոմեքենայի հանգույցներ',
    },
    home: {
      brandsTitle: 'Հանրաճանաչ ավտոմեքենաների մակնիշներ',
      brandsSub: 'Պահեստամասեր Հայաստանում ամենատարածված ճապոնական, գերմանական և կորեական մակնիշների համար։',
      viewAllBrands: 'Բոլոր մակնիշները',
      modelsLabel: 'Մոդելներ՝',
      categoriesTitle: 'Պահեստամասերի կատեգորիաներ',
      categoriesSub: 'Արագ անցում մեքենայի հիմնական համակարգերով և հանգույցներով։',
      viewAllCategories: 'Բոլոր կատեգորիաները',
      partsCountSuffix: 'տեսակ',
      featuredTitle: 'Առաջարկվող պահեստամասեր',
      featuredSub: 'Ամենապահանջված օրիգինալ և անալոգ պահեստամասերը կատալոգում։',
      recentTitle: 'Վերջերս ավելացված պահեստամասեր',
      recentSub: 'Նոր համալրումներ CarMagic տեսականիում։',
      oemTitle: 'Օրիգինալ պահեստամասեր (OEM)',
      oemSub: 'Գործարանային հավաստագրված դետալներ Toyota, Mercedes-Benz, Volkswagen, Hyundai/Kia և Nissan-ի համար։',
      aftermarketTitle: 'Անալոգ պահեստամասեր (Aftermarket)',
      aftermarketSub: 'Վստահելի եվրոպական և ճապոնական արտադրողներ՝ Bosch, Brembo, KYB, Mahle, NGK, Lemförder։',
      viewAllCatalog: 'Ամբողջ կատալոգը',
      whyTitle: 'Ինչո՞ւ ընտրել CarMagic-ը',
      whySub: 'Մենք օգնում ենք վարորդներին գտնել ճշգրիտ պահեստամասը՝ առանց սխալ ընտրության ռիսկի։',
      whyItems: [
        {
          title: 'Օրիգինալ և ստուգված անալոգներ',
          body: 'Միայն գործարանային OEM և առաջատար եվրոպական ու ճապոնական ապրանքանիշեր՝ պաշտոնական երաշխիքով։',
        },
        {
          title: 'VIN համատեղելիության ստուգում',
          body: 'Մեր մասնագետները ստուգում են յուրաքանչյուր հարցում ըստ 17-նիշ VIN կոդի՝ բացառելով սխալ ընտրությունը։',
        },
        {
          title: 'Անմիջական կապ գնի համար',
          body: 'Զանգահարեք կամ գրեք WhatsApp և Instagram՝ արագ ճշտելու տվյալ օրվա գինն ու առկայությունը։',
        },
        {
          title: 'Առաքում Հայաստանի տարածքում',
          body: 'Հարմար տրամադրում և առաքում Երևանում ու Հայաստանի մարզերում՝ գինը հաստատելուց հետո։',
        },
      ],
      vinBannerTitle: 'Չգտա՞ք ձեր մեքենայի մասը կատալոգում։ Որոնեք VIN համարով',
      vinBannerSub:
        'Մուտքագրեք ձեր ավտոմեքենայի 17-նիշ VIN կոդը, հեռախոսահամարը և անհրաժեշտ դետալի նկարագրությունը։ Մենք կստուգենք և կպատասխանենք։',
      vinQuickPlaceholder: 'Մուտքագրեք 17-նիշ VIN կոդը (օր. JTDKN3DU...)',
      vinQuickBtn: 'Անցնել VIN հարցմանը',
      storesTitle: 'Խանութ և կոնտակտային տվյալներ',
      storesSub: 'Կապվեք մեզ հետ հեռախոսով, WhatsApp-ով կամ Instagram-ով՝ գինը ճշտելու համար։',
      goToContact: 'Կոնտակտներ և քարտեզ',
    },
    catalog: {
      sectionTitle: 'Պահեստամասերի կատալոգ',
      sectionSub:
        'Զտեք ըստ մակնիշի, մոդելի, տարեթվի, շարժիչի, կատեգորիայի, արտադրողի կամ առկայության։ Գները տրամադրվում են հարցումով։',
      searchPlaceholder: 'Անվանում, SKU, OEM կոդ, արտադրող, մակնիշ կամ մոդել...',
      showingCount: 'Ցուցադրված է',
      inStockOnly: 'Միայն առկա',
      allAvailability: 'Բոլոր կարգավիճակները',
      allManufacturers: 'Բոլոր արտադրողները',
      manufacturerLabel: 'Արտադրող',
      availabilityLabel: 'Առկայություն',
      sortLabel: 'Դասակարգում',
      sortPopular: 'Հանրաճանաչ',
      sortRecent: 'Վերջերս ավելացված',
      sortAlpha: 'Այբբենական (Ա–Ֆ)',
      clearFilters: 'Մաքրել զտիչները',
      activeFitment: 'Ընտրված մեքենա՝',
      skuLabel: 'Կոդ / SKU',
      oemCodeLabel: 'OEM',
      copied: 'Պատճենվեց',
      copyOem: 'Պատճենել',
      fitsLabel: 'Համատեղելի է՝',
      askPriceBtn: 'Կապվել գնի համար',
      viewDetailsBtn: 'Մանրամասներ',
      emptyTitle: 'Կատալոգում ճշգրիտ համընկնում չգտնվեց',
      emptyBody:
        'Ուղարկեք ձեր մեքենայի 17-նիշ VIN կոդը կամ պահեստամասի անվանումը՝ մեր մասնագետի կողմից անհատական ստուգման համար։',
      requestCustomPart: 'Հարցնել VIN կոդով',
      recentTag: 'Նոր տեսականի',
      demoBadge: 'Դեմո օրինակ',
      pageLabel: 'Էջ',
      ofLabel: '/',
      prevPageBtn: 'Նախորդ',
      nextPageBtn: 'Հաջորդ',
    },
    details: {
      backToCatalog: 'Վերադառնալ կատալոգ',
      notFoundTitle: 'Պահեստամասը չգտնվեց',
      notFoundBody: 'Նշված կոդով պահեստամասը հնարավոր է հեռացվել է կամ հասցեն սխալ է։',
      oemNumber: 'OEM կոդ',
      crossRef: 'Փոխարինող կոդեր',
      manufacturer: 'Արտադրող',
      origin: 'Արտադրման երկիր',
      warranty: 'Երաշխիք',
      availability: 'Առկայություն',
      fullDescriptionTitle: 'Ամբողջական նկարագրություն',
      compatibleVehicles: 'Համատեղելի ավտոմեքենաներ',
      vehicleMakeModel: 'Մակնիշ և մոդել',
      years: 'Տարեթվեր',
      engine: 'Շարժիչ',
      specifications: 'Տեխնիկական բնութագիր',
      pricePolicyNote:
        'Կայքում գներ չեն ցուցադրվում։ Ակտուալ գինը տրամադրում է մեր մասնագետը՝ հեռախոսազանգի, WhatsApp-ի կամ Instagram-ի միջոցով։',
      inquireThisPart: 'Ուղարկել հարցում կայքից',
      callStore: 'Զանգահարել գնի համար',
      whatsapp: 'Հարցում WhatsApp-ով',
      instagram: 'Կապ Instagram-ով',
      viber: 'Viber',
      telegram: 'Telegram',
      close: 'Փակել',
      whatsappPartTemplate:
        'Բարև, հետաքրքրված եմ այս պահեստամասով՝ {{part}}, կոդ՝ {{sku}}։ Խնդրում եմ տրամադրել գինը և առկայության մասին տեղեկություն։',
      relatedTitle: 'Նմանատիպ կամ համատեղելի այլ մասեր',
      galleryHint: 'Սեղմեք փոքր նկարների վրա՝ դիտելու համար',
      placeholderPhoneNote: 'Խանութի հեռախոսահամարը կարգավորվում է ադմին վահանակից',
      demoNotice: 'Ցուցադրական (դեմո) ապրանք․ առկայությունը պայմանական է։ Ադմինիստրատորը կարող է խմբագրել կամ փոխարինել իրական տվյալներով։',
      compatibilityDisclaimer:
        'Ցուցադրված համատեղելիության ցանկը տեղեկատվական է․ պատվերից առաջ ճշգրիտ համապատասխանությունը ստուգվում է 17-նիշ VIN կոդով։',
    },
    brandsPage: {
      title: 'Ավտոմեքենաների մակնիշներ',
      subtitle: 'Ընտրեք ձեր ավտոմեքենայի մակնիշը՝ համապատասխան օրիգինալ և անալոգ պահեստամասերը դիտելու համար։',
      popularModelsLabel: 'Հիմնական մոդելներ՝',
      browseBrandBtn: 'Դիտել պահեստամասերը',
      matchingPartsLabel: 'դիրք կատալոգում',
      searchPlaceholder: 'Որոնել մակնիշ կամ մոդել...',
      popularArmeniaOnly: 'Հայաստանում տարածված',
      allBrandsFilter: 'Բոլոր մակնիշները',
      totalBrandsLabel: 'մակնիշ',
    },
    categoriesPage: {
      title: 'Պահեստամասերի կատեգորիաներ',
      subtitle: 'Ավտոմեքենայի բոլոր 24 հիմնական համակարգերը՝ շարժիչից ու կախոցից մինչև տվիչներ, յուղեր և սրահ։',
      browseCategoryBtn: 'Անցնել կատեգորիա',
      descriptions: {
        engine: 'Շարժիչի շղթաներ, ձգիչներ, յուղի պոմպեր, բարձիկներ և գլխավոր հանգույցներ։',
        filters: 'Յուղի, օդի, վառելիքի և սրահի օրիգինալ ու եվրոպական զտիչներ։',
        braking: 'Կերամիկական և օրիգինալ արգելակման կոճղակներ, օդափոխվող սկավառակներ և խողովակներ։',
        suspension: 'Գազալցված ամորտիզատորներ, ալյումինե լծակներ (ռիչագ), շարժական գնդիկներ և ձողիկներ։',
        steering: 'Ղեկային ձգաններ, ծայրակալներ (նականեչնիկ), ռեյկայի փոշեկալներ և ԳՈՒՌ պոմպեր։',
        transmission: 'Ավտոմատ և վարիատոր փոխանցման տուփի զտիչներ, միջադիրներ և հենարաններ։',
        clutch: 'Կցորդման սկավառակների, զամբյուղների հավաքածուներ և հիդրավլիկ գլաններ։',
        drivetrain: 'Արտաքին և ներքին շարնիրներ (ՇՌՈՒՍ), կիսաառանցքներ և կարդանի կախովի առանցքակալներ։',
        cooling: 'Ալյումինե հովացման ռադիատորներ, ջրի պոմպեր (պոմպա), թերմոստատներ և խողովակներ։',
        heating_ac: 'Օդորակիչի կոմպրեսորներ, կոնդենսորներ, սրահի վառարանի ռադիատորներ։',
        fuel_system: 'Բենզոնասոսներ, բարձր ճնշման վառելիքի պոմպեր և ներարկիչներ (ֆարսունկա)։',
        exhaust: 'Թթվածնային լամբդա-զոնդեր, կոլեկտորի միջադիրներ և արտանետման գոֆրաներ։',
        ignition: 'Իրիդիումային բռնկման մոմեր, բռնկման կոճեր (կատուշկա) և լարեր։',
        belts_chains: 'Գեներատորի և ԳՌՄ փոկեր, ձգիչ և շրջանցիկ հոլովակներ։',
        electrical: 'Գեներատորներ, ստարտերներ, AGM/EFB մարտկոցներ և ռելեներ։',
        sensors: 'ABS անիվի տվիչներ, օդի ծախսաչափեր (MAF), ծնկաձև լիսեռի և ճնշման տվիչներ։',
        bearings_hubs: 'Առջևի և հետևի անիվների ստուպիցաներ, առանցքակալներ ABS մագնիսական օղակով։',
        gaskets_seals: 'ԳԲՑ և փականների կափարիչի միջադիրներ, շարժիչի սալնիկների հավաքածուներ։',
        body: 'Թափարգելի ուժեղարարներ, ցանցեր, կողային հայելիներ և արտաքին դետալներ։',
        lighting: 'LED, քսենոն և հալոգեն լուսարձակներ, հետևի լույսեր և լամպեր։',
        wipers_glass: 'Անկարկաս դիմապակու մաքրիչներ (դվորնիկ), լվացման պոմպեր և տրապեցիաներ։',
        interior: 'Ապակեբարձիչների վահանակներ, վառարանի վենտիլյատորներ և սրահի անջատիչներ։',
        fluids_oils: 'Սինթետիկ շարժիչի յուղեր, ATF/CVT տրանսմիսիոն յուղեր և հակասառեցուցիչներ։',
        other: 'Անիվի պտուտակներ, խցաններ, ամրակներ և լրացուցիչ սպասարկման նյութեր։',
      },
    },
    vinPage: {
      title: 'Որոնում և հարցում VIN համարով',
      subtitle:
        'VIN կոդը (17 նիշ) երաշխավորում է 100% ճշգրիտ համատեղելիություն ձեր մեքենայի գործարանային կոմպլեկտացիայի հետ։',
      howItWorksTitle: 'Ինչպե՞ս է աշխատում VIN հարցումը',
      steps: [
        {
          title: '01. Մուտքագրեք 17-նիշ VIN կոդը',
          body: 'Նշեք VIN-ը տեխանձնագրից կամ դիմապակու ներքևի անկյունից և թողեք ձեր հեռախոսահամարը։',
        },
        {
          title: '02. Մասնագետի կողմից ձեռքով ստուգում',
          body: 'Ձեր հայտը պահպանվում է համակարգում, և մեր ադմինիստրատորը անձամբ ստուգում է համատեղելի պահեստամասերը։',
        },
        {
          title: '03. Ստացեք գինը և առկայությունը',
          body: 'Մենք կապվում ենք ձեզ հետ նշված հեռախոսահամարով՝ առաջարկելով օրիգինալ և անալոգ տարբերակներ։',
        },
      ],
      whereToFindTitle: 'Որտե՞ղ գտնել VIN կոդը',
      whereToFindBody:
        'Տրանսպորտային միջոցի հաշվառման վկայագրում (տեխանձնագիր), վարորդի կողմից դիմապակու ներքևի ձախ անկյունում կամ դռան կողային պիտակի վրա։',
      manualReviewTitle: 'Ճշգրիտ մասնագիտական ստուգում',
      manualReviewBody:
        'CarMagic-ը չի կեղծում ավտոմատ VIN վերծանում. յուրաքանչյուր VIN հարցում ուղարկվում է խանութի մասնագետին՝ իրական կատալոգով ստուգելու համար։',
      formTitle: 'Ուղարկել VIN հարցում',
      formSub: 'Լրացրեք 17-նիշ VIN կոդը, կոնտակտային հեռախոսահամարը և ցանկության դեպքում՝ պահեստամասի նկարագրությունը։',
      vinFieldLabel: 'VIN համար (17 նիշ) *',
      vinFieldPlaceholder: 'Օր. JTDKN3DU0A0123456',
      vinLengthHint: 'նիշ',
      phoneFieldLabel: 'Կոնտակտային հեռախոսահամար *',
      phoneFieldPlaceholder: '+374 99 12 34 56',
      messageFieldLabel: 'Անհրաժեշտ պահեստամասի նկարագրություն (ոչ պարտադիր)',
      messageFieldPlaceholder: 'Օր. առջևի արգելակման կոճղակներ և սկավառակներ, ցանկալի է օրիգինալ կամ Brembo...',
      submitBtn: 'Ուղարկել VIN հարցումը',
      submittingBtn: 'Ուղարկվում է...',
      successTitle: 'Ձեր VIN հարցումը հաջողությամբ ուղարկվեց',
      successBody:
        'Հարցումը գրանցվել է և փոխանցվել CarMagic մասնագետին։ Մենք կստուգենք ձեր մեքենայի համատեղելի դետալները և շուտով կկապվենք նշված համարով։',
      referenceLabel: 'Հարցման կոդ',
      newSearchBtn: 'Ուղարկել մեկ այլ VIN հարցում',
      errorInvalidVin: 'Խնդրում ենք մուտքագրել ճիշտ 17-նիշ VIN կոդ (միայն լատինական տառեր և թվեր՝ առանց I, O, Q)։',
      errorInvalidPhone: 'Խնդրում ենք մուտքագրել վավեր կոնտակտային հեռախոսահամար։',
      errorSubmitFailed: 'Չհաջողվեց պահպանել հարցումը։ Խնդրում ենք փորձել կրկին կամ կապվել մեզ հետ։',
    },
    aboutPage: {
      title: 'CarMagic-ի մասին',
      subtitle: 'Վստահելի ավտոպահեստամասերի կատալոգ և մասնագիտական խորհրդատվություն վարորդների համար։',
      missionTitle: 'Մեր մոտեցումը',
      missionBody:
        'CarMagic-ը ստեղծվել է ավտոսեփականատերերի համար՝ պահեստամասերի ընտրությունը պարզ և թափանցիկ դարձնելու նպատակով։ Կայքում մենք չենք տեղադրում ֆիկտիվ գներ կամ առցանց զամբյուղ. դուք գտնում եք ձեր մեքենային համապատասխան դետալը, ստուգում տեխնիկական տվյալները և ուղղակիորեն կապվում մեզ հետ գնի ու առկայության համար։',
      oemVsAftermarketTitle: 'Օրիգինալ (OEM) և Անալոգ (Aftermarket) ընտրություն',
      oemTitle: 'Օրիգինալ (OEM)',
      oemBody:
        'Անմիջականորեն ավտոարտադրողի գործարանային տուփով մասեր (Toyota Genuine, Mercedes-Benz, Mobis, VAG, Nissan)՝ առավելագույն ռեսուրսի և նույնական տեղադրման համար։',
      aftermarketTitle: 'Վստահելի անալոգ (Aftermarket)',
      aftermarketBody:
        'Եվրոպական և ճապոնական OE-մատակարար ապրանքանիշեր (Bosch, Brembo, KYB, Mahle, NGK, Lemförder, Mann-Filter), որոնք ապահովում են գործարանային որակ՝ ավելի մատչելի բյուջեով։',
      armeniaCoverageTitle: 'Սպասարկում ողջ Հայաստանում',
      armeniaCoverageBody:
        'Տրամադրում ենք մասնագիտական ընտրություն ըստ VIN կոդի, արագ պատվեր և առաքում Հայաստանի տարածքում։',
    },
    contactPage: {
      title: 'Կապ և խանութի տվյալներ',
      subtitle: 'Կապվեք մեզ հետ հեռախոսազանգով, WhatsApp-ով կամ Instagram-ով՝ գինը ճշտելու և պատվիրելու համար։',
      formTitle: 'Ուղարկել հաղորդագրություն կամ հարցում',
      formSub: 'Թողեք ձեր հեռախոսահամարը, և մենք շուտով կապ կհաստատենք։',
      directChannelsTitle: 'Կապի ուղիներ և հասցե',
      addressLabel: 'Հասցե',
      hoursLabel: 'Աշխատանքային ժամեր',
      phoneLabel: 'Հեռախոսահամար',
      whatsappLabel: 'WhatsApp',
      instagramLabel: 'Instagram',
      emailLabel: 'Էլ. հասցե',
      mapTitle: 'Խանութի տեղադրությունը քարտեզի վրա',
      mapPlaceholderTitle: 'Քարտեզի տեղադրությունը կարգավորված չէ',
      mapPlaceholderBody:
        'Խանութի ճշգրիտ կոորդինատները կամ քարտեզի հղումը կարող է ավելացնել ադմինիստրատորը Կայքի կարգավորումներ բաժնից։',
      openMapBtn: 'Բացել քարտեզում',
    },
    privacyPage: {
      title: 'Գաղտնիության քաղաքականություն',
      updated: 'Վերջին թարմացում՝ 2026 թ.',
      intro:
        'CarMagic-ը հարգում է ձեր անձնական տվյալների գաղտնիությունը։ Այս կայքը նախատեսված է պահեստամասերի որոնման և հարցումների համար և չի իրականացնում առցանց վճարումներ։',
      sections: [
        {
          heading: '1. Ինչ տվյալներ ենք հավաքագրում',
          body: 'Հարցման կամ VIN որոնման ձևը լրացնելիս դուք տրամադրում եք միայն ձեր հեռախոսահամարը, մեքենայի VIN կոդը կամ տվյալները և անհրաժեշտ պահեստամասի նկարագրությունը։ Մենք չենք հավաքագրում բանկային քարտերի կամ վճարային տվյալներ։',
        },
        {
          heading: '2. Տվյալների օգտագործման նպատակը',
          body: 'Ձեր տվյալներն օգտագործվում են բացառապես պահեստամասի համատեղելիությունը ստուգելու, գինը հաղորդելու և ստացումը կազմակերպելու համար։',
        },
        {
          heading: '3. Տվյալների պաշտպանություն',
          body: 'Ձեր ներկայացրած VIN կոդը և հեռախոսահամարը հասանելի են միայն CarMagic-ի լիազորված ադմինիստրատորին և երբեք չեն փոխանցվում երրորդ անձանց։',
        },
        {
          heading: '4. Կապ տվյալների հարցերով',
          body: 'Ձեր տվյալների ջնջման կամ փոփոխման համար կարող եք կապվել մեր կոնտակտային էջում նշված էլ. հասցեով կամ հեռախոսահամարով։',
        },
      ],
    },
    admin: {
      loginTitle: 'CarMagic Ադմինիստրատորի մուտք',
      loginSubtitle: 'Մուտք գործեք լիազորված Google հաշվով՝ կատալոգը, VIN հարցումները և կայքի կարգավորումները կառավարելու համար։',
      authorizedEmailLabel: 'Լիազորված ադմին էլ. հասցե',
      googleLoginBtn: 'Մուտք գործել Google-ով',
      signingInBtn: 'Ստուգվում է...',
      errorUnauthorizedAccount: 'Մուտքն արգելված է։ Միայն magiccar782@gmail.com հաշիվն ունի ադմին իրավասություն։',
      errorPopupClosed: 'Մուտքի պատուհանը փակվեց։ Խնդրում ենք կրկին փորձել։',
      errorAuthFailed: 'Ավտորիզացիայի սխալ։ Խնդրում ենք փորձել կրկին։',
      dashboardTitle: 'CarMagic Կառավարման վահանակ',
      dashboardSub: 'Ապրանքների, Excel ներմուծման/արտահանման, VIN հարցումների և խանութի տվյալների կառավարում։',
      logoutBtn: 'Դուրս գալ',
      tabOverview: 'Ակնարկ',
      tabProducts: 'Ապրանքներ',
      tabCategoriesBrands: 'Կատեգորիաներ և մակնիշներ',
      tabExcel: 'Excel կառավարում',
      tabVinInquiries: 'VIN հարցումներ',
      tabSettings: 'Կայքի կարգավորումներ',
      kpiTotalProducts: 'Ընդամենը ապրանքներ',
      kpiAvailableProducts: 'Հասանելի է',
      kpiByOrderProducts: 'Պատվերով',
      kpiUnavailableProducts: 'Ժամանակավորապես անհասանելի',
      kpiTotalInquiries: 'Ընդամենը VIN հարցումներ',
      recentInquiriesTitle: 'Վերջին հարցումները',
      viewAllInquiriesBtn: 'Տեսնել բոլորը',
      noInquiries: 'Դեռևս հարցումներ չկան։',
      seedCatalogBtn: 'Համաժամեցնել ընդլայնված կատալոգը Firestore',
      seedingBtn: 'Համաժամեցվում է...',
      syncCatalogBannerText: 'Կարող եք համաժամեցնել ամբողջ ընդլայնված դեմո կատալոգը (54 մակնիշ, 24 կատեգորիա, 2,700+ ապրանք) Firestore-ի հետ՝ ավտոմատ խմբաքանակներով։',
      syncProgressLabel: 'Համաժամեցում՝',
      addPartTitle: 'Ավելացնել նոր պահեստամաս',
      editPartTitle: 'Խմբագրել պահեստամասը',
      savePartBtn: 'Պահպանել փոփոխությունները',
      cancelEditBtn: 'Չեղարկել',
      partNameHyLabel: 'Անվանումը հայերեն (HY) *',
      partNameRuLabel: 'Անվանումը ռուսերեն (RU)',
      partNameEnLabel: 'Անվանումը անգլերեն (EN)',
      shortDescHyLabel: 'Կարճ նկարագրություն (HY)',
      shortDescRuLabel: 'Կարճ նկարագրություն (RU)',
      shortDescEnLabel: 'Կարճ նկարագրություն (EN)',
      fullDescHyLabel: 'Ամբողջական նկարագրություն (HY)',
      fullDescRuLabel: 'Ամբողջական նկարագրություն (RU)',
      fullDescEnLabel: 'Ամբողջական նկարագրություն (EN)',
      skuLabel: 'Կոդ / SKU *',
      oemLabel: 'OEM կոդ *',
      crossNumbersLabel: 'Փոխարինող կոդեր (ստորակետով բաժանված)',
      manufacturerLabel: 'Արտադրող *',
      originLabel: 'Արտադրման երկիր (HY / RU / EN)',
      warrantyLabel: 'Երաշխիք (HY / RU / EN)',
      categoryLabel: 'Կատեգորիա',
      gradeLabel: 'Օրիգինալ / Անալոգ',
      availabilityLabel: 'Առկայություն',
      featuredLabel: 'Առաջարկվող (Featured)',
      recentLabel: 'Նոր տեսականի (Recent)',
      imagesSectionTitle: 'Ապրանքի նկարներ (բազմակի)',
      addImageUrlPlaceholder: 'Տեղադրեք նկարի URL (https://...)',
      addImageUrlBtn: 'Ավելացնել URL',
      uploadImagesBtn: 'Վերբեռնել նկարներ ֆայլից',
      fitmentSectionTitle: 'Համատեղելի ավտոմեքենաներ',
      addFitmentBtn: 'Ավելացնել մեքենա',
      makeLabel: 'Մակնիշ',
      modelLabel: 'Մոդել',
      yearsLabel: 'Տարեթվեր',
      engineLabel: 'Շարժիչ',
      specsSectionTitle: 'Տեխնիկական բնութագրեր',
      addSpecBtn: 'Ավելացնել բնութագիր',
      specLabelPlaceholder: 'Պարամետր (օր. Առանցք)',
      specValuePlaceholder: 'Արժեք (օր. Առջևի)',
      partSavedMsg: 'Պահեստամասը հաջողությամբ պահպանվեց։',
      partDeletedMsg: 'Պահեստամասը հեռացվեց։',
      editPartBtn: 'Խմբագրել',
      deletePartBtn: 'Հեռացնել',
      confirmDeletePart: 'Հաստատել պահեստամասի հեռացումը',
      confirmDeleteInquiry: 'Հաստատել հարցման հեռացումը',
      productsListTitle: 'Կատալոգի ապրանքներ',
      searchProductsPlaceholder: 'Փնտրել կատալոգում ըստ SKU, անվան կամ արտադրողի...',
      demoHintBanner: '«Դեմո օրինակ» պիտակով ապրանքները նախնական ցուցադրական դիրքեր են․ կարող եք խմբագրել կամ հեռացնել դրանք։',
      excelImportTitle: 'Excel / CSV ներմուծում (Import)',
      excelImportSub:
        'Վերբեռնեք .xlsx կամ .csv ֆայլ՝ զանգվածային ավելացման կամ թարմացման համար (ըստ SKU կոդի)։',
      downloadTemplateBtn: 'Ներբեռնել օրինակելի ֆայլ (.xlsx)',
      uploadFileLabel: 'Ընտրել .xlsx կամ .csv ֆայլ',
      importPreviewTitle: 'Ներմուծվող տվյալների նախադիտում',
      missingColumnsError: 'Պակասող պարտադիր սյունակներ՝',
      duplicateSkuWarning: 'Կրկնվող SKU կոդեր ֆայլի ներսում՝',
      rowErrorsTitle: 'Սխալներ տողերում',
      summaryTotal: 'Ընդամենը տող',
      summaryNew: 'Նոր ապրանք',
      summaryUpdate: 'Թարմացում',
      summaryErrors: 'Սխալ',
      confirmImportBtn: 'Հաստատել և ներմուծել',
      importingBtn: 'Ներմուծվում է...',
      importSuccessMsg: 'Excel տվյալները հաջողությամբ ներմուծվեցին Firestore։',
      clearPreviewBtn: 'Մաքրել',
      actionCreate: 'Նոր',
      actionUpdate: 'Թարմացում',
      actionError: 'Սխալ',
      excelExportTitle: 'Excel արտահանում (Export)',
      excelExportSub: 'Արտահանեք ամբողջ կատալոգը կամ զտված ապրանքները .xlsx ֆայլով (առանց գնի դաշտի)։',
      exportAllBtn: 'Արտահանել բոլոր ապրանքները (.xlsx)',
      exportFilteredBtn: 'Արտահանել զտված ապրանքները (.xlsx)',
      vinLabel: 'VIN համար',
      customerPhoneLabel: 'Հաճախորդի հեռախոս',
      customerMessageLabel: 'Հաղորդագրություն / պահանջվող մաս',
      adminNotesLabel: 'Ադմինի նշում',
      inquiryTypeLabel: 'Տիպ',
      submittedAtLabel: 'Ամսաթիվ',
      inquiryStatusLabels: {
        new: 'Նոր',
        processing: 'Ընթացքում',
        completed: 'Ավարտված',
      },
      settingsTitle: 'Կայքի և խանութի կարգավորումներ',
      settingsSub: 'Փոփոխեք կոնտակտային համարները, սոցիալական հղումները, հասցեն, աշխատանքային ժամերը և քարտեզը։',
      settingsSavedMsg: 'Կայքի կարգավորումները հաջողությամբ պահպանվեցին։',
      saveSettingsBtn: 'Պահպանել կարգավորումները',
      savingSettingsBtn: 'Պահպանվում է...',
      phoneDisplayLabel: 'Խանութի հեռախոսահամար',
      whatsappNumberLabel: 'WhatsApp համար (օր. +374 99 12 34 56)',
      instagramUrlLabel: 'Instagram հղում (URL)',
      instagramHandleLabel: 'Instagram անուն (@...)',
      viberNumberLabel: 'Viber համար (ոչ պարտադիր)',
      telegramLabel: 'Telegram օգտանուն (ոչ պարտադիր)',
      facebookLabel: 'Facebook հղում (ոչ պարտադիր)',
      storeEmailLabel: 'Էլ. հասցե',
      addressHyLabel: 'Ֆիզիկական հասցե (HY)',
      addressRuLabel: 'Ֆիզիկական հասցե (RU)',
      addressEnLabel: 'Ֆիզիկական հասցե (EN)',
      hoursHyLabel: 'Աշխատանքային ժամեր (HY)',
      hoursRuLabel: 'Աշխատանքային ժամեր (RU)',
      hoursEnLabel: 'Աշխատանքային ժամեր (EN)',
      mapQueryLabel: 'Քարտեզի կոորդինատներ կամ հասցե (օր. 40.1772, 44.5035)',
      mapEmbedUrlLabel: 'Կամ Google Maps Embed URL (ոչ պարտադիր)',
      categoriesSectionTitle: 'Ապրանքների կատեգորիաների կառավարում',
      categoriesSectionSub:
        'Խմբագրեք կատեգորիաների բազմալեզու անվանումները, նկարագրությունները, դասավորության հերթականությունը և նկարները։',
      categoryNameHyLabel: 'Անվանում (HY) *',
      categoryNameRuLabel: 'Անվանում (RU)',
      categoryNameEnLabel: 'Անվանում (EN)',
      categoryDescHyLabel: 'Նկարագրություն (HY)',
      categoryDescRuLabel: 'Նկարագրություն (RU)',
      categoryDescEnLabel: 'Նկարագրություն (EN)',
      categoryOrderLabel: 'Հերթականություն',
      categoryImageLabel: 'Նկարի URL',
      categorySavedMsg: 'Կատեգորիան հաջողությամբ թարմացվեց Firestore-ում։',
      brandsSectionTitle: 'Համատեղելի ավտոմակնիշների կառավարում',
      brandsSectionSub:
        'Ավելացրեք, խմբագրեք կամ հեռացրեք աջակցվող ավտոմեքենաների մակնիշները և հիմնական մոդելները։',
      addBrandTitle: 'Ավելացնել նոր մակնիշ',
      editBrandTitle: 'Խմբագրել մակնիշը',
      brandNameLabel: 'Մակնիշի անվանումը *',
      brandCountryHyLabel: 'Երկիր (HY)',
      brandCountryRuLabel: 'Երկիր (RU)',
      brandCountryEnLabel: 'Երկիր (EN)',
      brandModelsLabel: 'Մոդելներ (ստորակետով բաժանված) *',
      saveBrandBtn: 'Պահպանել մակնիշը',
      brandSavedMsg: 'Ավտոմակնիշը հաջողությամբ պահպանվեց։',
      brandDeletedMsg: 'Ավտոմակնիշը հեռացվեց։',
      confirmDeleteBrand: 'Հաստատել մակնիշի հեռացումը',
    },
    form: {
      partLabel: 'Պահեստամասի անվանում կամ կոդ',
      partPlaceholder: 'Օր. առջևի կոճղակներ 04465-33471 կամ ամորտիզատոր',
      vinLabel: 'VIN կոդ (ոչ պարտադիր)',
      vinPlaceholder: '17-նիշ VIN կոդ ճշգրիտ ստուգման համար',
      vehicleLabel: 'Մակնիշ, մոդել և տարեթիվ',
      vehiclePlaceholder: 'Օր. Toyota Camry 2018 2.5L',
      nameLabel: 'Ձեր անունը',
      namePlaceholder: 'Արմեն Պետրոսյան',
      phoneLabel: 'Հեռախոսահամար',
      phonePlaceholder: '+374 99 12 34 56',
      channelLabel: 'Կապի նախընտրելի եղանակ',
      notesLabel: 'Լրացուցիչ նշում (ոչ պարտադիր)',
      notesPlaceholder: 'Օրիգինալ թե անալոգ, լրացուցիչ մանրամասներ...',
      submitBtn: 'Ուղարկել հարցումը',
      submittingBtn: 'Ուղարկվում է...',
      successTitle: 'Հարցումը ստացված է',
      successBody:
        'Մեր մասնագետը ստուգում է առկայությունը և շուտով կապ կհաստատի ձեզ հետ՝ ներկայացնելով գինը։',
      referenceLabel: 'Հարցման համարը',
      newInquiryBtn: 'Ուղարկել նոր հարցում',
      channelLabels: {
        call: 'Զանգ',
        whatsapp: 'WhatsApp',
        instagram: 'Instagram',
        viber: 'Viber',
        telegram: 'Telegram',
      },
      errorRequired: 'Խնդրում ենք լրացնել պահեստամասի անվանումը և հեռախոսահամարը։',
      errorInvalidPhone: 'Խնդրում ենք մուտքագրել վավեր հեռախոսահամար։',
      errorInvalidVin: 'VIN կոդը պետք է բաղկացած լինի 4–17 տառից և թվից (առանց I, O, Q)։',
      errorSubmitFailed: 'Հարցումը չհաջողվեց ուղարկել, խնդրում ենք փորձել կրկին։',
      quickMessengers: 'Կամ կապվեք մեզ հետ անմիջապես՝',
      whatsappQuickTemplate:
        'Բարև, հետաքրքրված եմ այս պահեստամասով՝ {{part}} ({{vehicle}})։ Խնդրում եմ տրամադրել գինը և առկայության մասին տեղեկություն։',
      defaultPartLabel: 'Ավտոպահեստամաս',
      defaultVehicleLabel: 'Ավտոմեքենան նշված չէ',
    },
    stores: {
      title: 'Խանութի կոնտակտներ և սպասարկում',
      subtitle: 'Գնի և առկայության վերաբերյալ տեղեկություն ստանալու համար կապվեք մեզ հետ։',
      hoursLabel: 'Աշխատանքային ժամեր',
      phoneLabel: 'Հեռախոս',
      regionDeliveryTitle: 'Առաքում Հայաստանի մարզեր',
      regionDeliveryBody:
        'Գինը և համատեղելիությունը հաստատելուց հետո կազմակերպում ենք արագ առաքում Երևանում և Հայաստանի բոլոր մարզերում։',
    },
    floatingContact: {
      call: 'Զանգ',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
    },
    footer: {
      rights: '© 2026 CarMagic։ Բոլոր իրավունքները պաշտպանված են։',
      policyNote: 'Ավտոպահեստամասերի կատալոգ · Գները տրամադրվում են հարցումով։',
      pagesHeading: 'Բաժիններ',
      supportHeading: 'Տեղեկատվություն',
    },
    categories: {
      all: 'Բոլոր կատեգորիաները',
      engine: 'Շարժիչի մասեր',
      filters: 'Զտիչներ',
      braking: 'Արգելակման համակարգ',
      suspension: 'Կախոց',
      steering: 'Ղեկային կառավարում',
      transmission: 'Փոխանցման տուփ',
      clutch: 'Կցորդում (Սցեպլենիա)',
      drivetrain: 'Տրանսմիսիա և ՇՌՈՒՍ',
      cooling: 'Հովացման համակարգ',
      heating_ac: 'Տաքացում և օդորակում',
      fuel_system: 'Վառելիքային համակարգ',
      exhaust: 'Արտանետման համակարգ',
      ignition: 'Բռնկման համակարգ',
      belts_chains: 'Փոկեր և հոլովակներ',
      electrical: 'Էլեկտրական բաղադրիչներ',
      sensors: 'Տվիչներ և էլեկտրոնիկա',
      bearings_hubs: 'Ստուպիցա և առանցքակալներ',
      gaskets_seals: 'Միջադիրներ և սալնիկներ',
      body: 'Թափքի մասեր',
      lighting: 'Լուսավորություն',
      wipers_glass: 'Ապակեմաքրիչներ և լվացում',
      interior: 'Սրահի բաղադրիչներ',
      fluids_oils: 'Յուղեր և հեղուկներ',
      other: 'Այլ պահեստամասեր',
    },
    grades: {
      all: 'Բոլոր տեսակները',
      oem: 'Օրիգինալ (OEM)',
      aftermarket: 'Անալոգ (Aftermarket)',
    },
    availability: {
      available: 'Հասանելի է',
      by_order: 'Հասանելի է պատվերով',
      temporarily_unavailable: 'Ժամանակավորապես անհասանելի է',
    },
  },
  ru: {
    meta: {
      title: 'CarMagic — Каталог автозапчастей в Армении',
      description:
        'Оригинальные и аналоговые автозапчасти в Армении. Подбор по марке, модели, году, двигателю или VIN-коду и уточнение цены по контактам.',
    },
    nav: {
      home: 'Главная',
      catalog: 'Каталог',
      brands: 'Марки авто',
      categories: 'Категории',
      vinSearch: 'VIN-поиск',
      about: 'О нас',
      contact: 'Контакты',
      privacy: 'Конфиденциальность',
      admin: 'Админ',
      searchPlaceholder: 'Поиск детали или SKU...',
      searchSubmitAria: 'Искать в каталоге',
      contactBtn: 'Контакты',
      homeAriaLabel: 'Главная страница CarMagic',
      menuToggleAriaLabel: 'Открыть или закрыть меню',
      languageSelectorAriaLabel: 'Выбрать язык',
    },
    hero: {
      eyebrow: 'Каталог автозапчастей · Оригинал и аналоги',
      headline: 'Найдите правильную запчасть для вашего автомобиля',
      subheadline: 'Оригинальные и аналоговые автозапчасти для разных марок автомобилей',
      primaryBtn: 'Найти запчасть',
      secondaryBtn: 'Поиск по VIN',
      selectorTitle: 'Подбор запчастей за 5 шагов',
      step1Label: 'Шаг 1 · Марка',
      step2Label: 'Шаг 2 · Модель',
      step3Label: 'Шаг 3 · Год выпуска',
      step4Label: 'Шаг 4 · Двигатель',
      step5Btn: 'Показать подходящие детали',
      resetBtn: 'Сброс',
      makePlaceholder: 'Выберите марку',
      modelPlaceholder: 'Выберите модель',
      yearPlaceholder: 'Выберите год',
      enginePlaceholder: 'Выберите двигатель',
      noPricePolicy: 'Без публичных цен и онлайн-корзины · Стоимость уточняется по запросу',
      imageAlt: 'Автозапчасти и узлы автомобиля',
    },
    home: {
      brandsTitle: 'Популярные марки автомобилей',
      brandsSub: 'Запчасти для самых востребованных японских, немецких и корейских автомобилей.',
      viewAllBrands: 'Все марки',
      modelsLabel: 'Модели:',
      categoriesTitle: 'Категории запчастей',
      categoriesSub: 'Быстрый переход по основным узлам и системам автомобиля.',
      viewAllCategories: 'Все категории',
      partsCountSuffix: 'позиций',
      featuredTitle: 'Рекомендуемые запчасти',
      featuredSub: 'Востребованные оригинальные и аналоговые детали в каталоге.',
      recentTitle: 'Недавно добавленные позиции',
      recentSub: 'Новые поступления в каталоге CarMagic.',
      oemTitle: 'Оригинальные запчасти (OEM)',
      oemSub: 'Заводские детали Toyota, Mercedes-Benz, Volkswagen, Hyundai/Kia и Nissan.',
      aftermarketTitle: 'Аналоговые запчасти (Aftermarket)',
      aftermarketSub: 'Проверенные бренды Bosch, Brembo, KYB, Mahle, NGK и Lemförder.',
      viewAllCatalog: 'Весь каталог',
      whyTitle: 'Почему выбирают CarMagic?',
      whySub: 'Помогаем автовладельцам точно подобрать деталь без лишних рисков.',
      whyItems: [
        {
          title: 'Оригинал и сертифицированные аналоги',
          body: 'Только заводские OEM-детали и ведущие европейские и японские бренды с гарантией.',
        },
        {
          title: 'Проверка совместимости по VIN',
          body: 'Специалисты сверяют каждый запрос по 17-значному VIN-коду автомобиля.',
        },
        {
          title: 'Прямая связь для уточнения цены',
          body: 'Позвоните или напишите в WhatsApp и Instagram для быстрой информации о стоимости.',
        },
        {
          title: 'Доставка по всей Армении',
          body: 'Удобная выдача и отправка по регионам после подтверждения наличия и цены.',
        },
      ],
      vinBannerTitle: 'Не нашли нужную деталь? Запросите по VIN-номеру',
      vinBannerSub:
        'Укажите 17-значный VIN-код вашего авто, телефон и описание детали — мы проверим и свяжемся с вами.',
      vinQuickPlaceholder: 'Введите 17-значный VIN (напр. JTDKN3DU...)',
      vinQuickBtn: 'Перейти к VIN-запросу',
      storesTitle: 'Контакты и информация о магазине',
      storesSub: 'Свяжитесь с нами по телефону, WhatsApp или Instagram для уточнения цены.',
      goToContact: 'Контакты и карта',
    },
    catalog: {
      sectionTitle: 'Каталог запчастей',
      sectionSub:
        'Фильтруйте по марке, модели, году, двигателю, категории, производителю и наличию. Цены уточняются по запросу.',
      searchPlaceholder: 'Название, SKU, OEM, производитель, марка или модель...',
      showingCount: 'Показано',
      inStockOnly: 'Только в наличии',
      allAvailability: 'Любое наличие',
      allManufacturers: 'Все производители',
      manufacturerLabel: 'Производитель',
      availabilityLabel: 'Наличие',
      sortLabel: 'Сортировка',
      sortPopular: 'Популярные',
      sortRecent: 'Недавно добавленные',
      sortAlpha: 'По алфавиту',
      clearFilters: 'Сбросить фильтры',
      activeFitment: 'Выбранный автомобиль:',
      skuLabel: 'Код / SKU',
      oemCodeLabel: 'OEM',
      copied: 'Скопировано',
      copyOem: 'Копировать',
      fitsLabel: 'Подходит для:',
      askPriceBtn: 'Связаться о цене',
      viewDetailsBtn: 'Подробнее',
      emptyTitle: 'Точных совпадений не найдено',
      emptyBody:
        'Отправьте 17-значный VIN-код или описание детали — наш специалист подберёт нужную запчасть.',
      requestCustomPart: 'Запросить по VIN',
      recentTag: 'Новинка',
      demoBadge: 'Демо-пример',
      pageLabel: 'Стр.',
      ofLabel: 'из',
      prevPageBtn: 'Назад',
      nextPageBtn: 'Вперёд',
    },
    details: {
      backToCatalog: 'Назад в каталог',
      notFoundTitle: 'Запчасть не найдена',
      notFoundBody: 'Позиция с таким идентификатором не найдена или была удалена.',
      oemNumber: 'OEM-номер',
      crossRef: 'Кросс-номера',
      manufacturer: 'Производитель',
      origin: 'Страна производства',
      warranty: 'Гарантия',
      availability: 'Наличие',
      fullDescriptionTitle: 'Полное описание',
      compatibleVehicles: 'Совместимые автомобили',
      vehicleMakeModel: 'Марка и модель',
      years: 'Годы выпуска',
      engine: 'Двигатель',
      specifications: 'Технические характеристики',
      pricePolicyNote:
        'Цены на сайте не публикуются. Актуальную стоимость сообщает специалист по телефону, WhatsApp или Instagram.',
      inquireThisPart: 'Отправить запрос с сайта',
      callStore: 'Позвонить о цене',
      whatsapp: 'Написать в WhatsApp',
      instagram: 'Связаться в Instagram',
      viber: 'Viber',
      telegram: 'Telegram',
      close: 'Закрыть',
      whatsappPartTemplate:
        'Здравствуйте, интересует эта запчасть: {{part}}, код: {{sku}}. Пожалуйста, сообщите цену и наличие.',
      relatedTitle: 'Похожие и совместимые детали',
      galleryHint: 'Нажмите на миниатюры для просмотра изображений',
      placeholderPhoneNote: 'Номер телефона настраивается в панели администратора',
      demoNotice: 'Демонстрационная позиция: статус наличия указан условно. Администратор может изменить или заменить товар в панели управления.',
      compatibilityDisclaimer:
        'Список совместимости носит справочный характер; перед заказом точная применяемость обязательно проверяется по 17-значному VIN-коду.',
    },
    brandsPage: {
      title: 'Марки автомобилей',
      subtitle: 'Выберите марку автомобиля, чтобы просмотреть совместимые оригинальные и аналоговые детали.',
      popularModelsLabel: 'Основные модели:',
      browseBrandBtn: 'Смотреть запчасти',
      matchingPartsLabel: 'позиций в каталоге',
      searchPlaceholder: 'Поиск марки или модели...',
      popularArmeniaOnly: 'Популярные в Армении',
      allBrandsFilter: 'Все марки',
      totalBrandsLabel: 'марок',
    },
    categoriesPage: {
      title: 'Категории запчастей',
      subtitle: 'Все 24 основные системы автомобиля — от двигателя и подвески до датчиков, масел и салона.',
      browseCategoryBtn: 'Открыть категорию',
      descriptions: {
        engine: 'Комплекты цепей ГРМ, натяжители, масляные насосы, опоры и детали двигателя.',
        filters: 'Масляные, воздушные, топливные и салонные фильтры для ТО.',
        braking: 'Керамические и оригинальные тормозные колодки, вентилируемые диски и шланги.',
        suspension: 'Газомасляные амортизаторы, рычаги подвески, шаровые опоры и стойки стабилизатора.',
        steering: 'Рулевые тяги, наконечники, пыльники рейки и насосы ГУР.',
        transmission: 'Фильтры АКПП и вариаторов, прокладки поддона и опоры КПП.',
        clutch: 'Комплекты сцепления (корзина, диск, выжимной) и гидроцилиндры.',
        drivetrain: 'Наружные и внутренние ШРУСы, полуоси и подвесные подшипники кардана.',
        cooling: 'Алюминиевые радиаторы охлаждения, водяные помпы, термостаты и патрубки.',
        heating_ac: 'Компрессоры кондиционера, конденсоры и радиаторы отопителя салона.',
        fuel_system: 'Топливные насосы, ТНВД и инжекторные форсунки.',
        exhaust: 'Кислородные лямбда-зонды, прокладки коллектора и гофры выхлопа.',
        ignition: 'Иридиевые свечи зажигания, катушки зажигания и провода.',
        belts_chains: 'Приводные и зубчатые ремни ГРМ, ролики и натяжители.',
        electrical: 'Генераторы, стартеры, аккумуляторы AGM/EFB и реле.',
        sensors: 'Датчики ABS, ДМРВ (MAF), коленвала, распредвала и давления.',
        bearings_hubs: 'Ступицы колёс и подшипники с магнитным кольцом ABS.',
        gaskets_seals: 'Прокладки ГБЦ, клапанной крышки и сальники двигателя.',
        body: 'Усилители бампера, решётки радиатора, боковые зеркала и кузовные детали.',
        lighting: 'Светодиодные, ксеноновые и галогенные фары, фонари и автолампы.',
        wipers_glass: 'Бескаркасные щётки стеклоочистителя, насосы и трапеции омывателя.',
        interior: 'Блоки кнопок стеклоподъёмников, моторчики печки и переключатели салона.',
        fluids_oils: 'Синтетические моторные масла, жидкости ATF/CVT и антифризы.',
        other: 'Колёсные болты, сливные пробки, крепёж и расходники для ТО.',
      },
    },
    vinPage: {
      title: 'Поиск и запрос по VIN-номеру',
      subtitle:
        '17-значный VIN-код гарантирует 100% точную совместимость детали с заводской комплектацией вашего авто.',
      howItWorksTitle: 'Как работает VIN-запрос',
      steps: [
        {
          title: '01. Введите 17-значный VIN-код',
          body: 'Укажите VIN из техпаспорта или нижней части лобового стекла и оставьте контактный телефон.',
        },
        {
          title: '02. Ручная проверка специалистом',
          body: 'Запрос сохраняется в системе, и администратор проверяет точные оригинальные и аналоговые позиции.',
        },
        {
          title: '03. Получите цену и наличие',
          body: 'Мы свяжемся с вами по указанному номеру и предложим подходящие варианты.',
        },
      ],
      whereToFindTitle: 'Где найти VIN-код?',
      whereToFindBody:
        'В свидетельстве о регистрации ТС (техпаспорте), в левом нижнем углу лобового стекла или на стойке водительской двери.',
      manualReviewTitle: 'Индивидуальная проверка по каталогам',
      manualReviewBody:
        'Мы не подменяем VIN-подбор имитацией автоопределения: каждый VIN-запрос проверяется менеджером вручную по заводским базам.',
      formTitle: 'Отправить VIN-запрос',
      formSub: 'Введите 17-значный VIN-код, контактный номер телефона и при необходимости описание детали.',
      vinFieldLabel: 'VIN-номер (17 символов) *',
      vinFieldPlaceholder: 'Напр. JTDKN3DU0A0123456',
      vinLengthHint: 'симв.',
      phoneFieldLabel: 'Контактный номер телефона *',
      phoneFieldPlaceholder: '+374 99 12 34 56',
      messageFieldLabel: 'Описание нужной запчасти (необязательно)',
      messageFieldPlaceholder: 'Напр. передние тормозные колодки и диски, оригинал или Brembo...',
      submitBtn: 'Отправить VIN-запрос',
      submittingBtn: 'Отправка...',
      successTitle: 'VIN-запрос успешно отправлен',
      successBody:
        'Ваш запрос сохранён и передан администратору CarMagic. Специалист проверит детали и скоро свяжется с вами.',
      referenceLabel: 'Код запроса',
      newSearchBtn: 'Отправить ещё один VIN-запрос',
      errorInvalidVin: 'Введите корректный 17-значный VIN-код (латинские буквы и цифры, без I, O, Q).',
      errorInvalidPhone: 'Пожалуйста, введите корректный контактный телефон.',
      errorSubmitFailed: 'Не удалось сохранить запрос. Попробуйте снова или свяжитесь с нами.',
    },
    aboutPage: {
      title: 'О компании CarMagic',
      subtitle: 'Надёжный каталог автозапчастей и профессиональный подбор по VIN.',
      missionTitle: 'Наш подход',
      missionBody:
        'CarMagic создан для автовладельцев, чтобы подбор запчастей был точным и прозрачным. На сайте нет онлайн-корзины и случайных цен: вы находите нужную деталь, проверяете характеристики и уточняете актуальную стоимость напрямую у наших специалистов.',
      oemVsAftermarketTitle: 'Оригинал (OEM) и Аналоги (Aftermarket)',
      oemTitle: 'Оригинал (OEM)',
      oemBody:
        'Заводские детали в оригинальной упаковке автопроизводителей (Toyota Genuine, Mercedes-Benz, Mobis, VAG, Nissan).',
      aftermarketTitle: 'Надёжные аналоги (Aftermarket)',
      aftermarketBody:
        'Поставщики конвейера из Европы и Японии (Bosch, Brembo, KYB, Mahle, NGK, Lemförder, Mann-Filter).',
      armeniaCoverageTitle: 'Сервис по всей Армении',
      armeniaCoverageBody:
        'Профессиональный подбор по VIN-коду, оформление под заказ и доставка по всей стране.',
    },
    contactPage: {
      title: 'Контакты и информация о магазине',
      subtitle: 'Свяжитесь с нами по телефону, WhatsApp или Instagram для уточнения цены и наличия.',
      formTitle: 'Отправить сообщение или запрос',
      formSub: 'Оставьте ваш номер телефона — мы скоро свяжемся с вами.',
      directChannelsTitle: 'Способы связи и адрес',
      addressLabel: 'Адрес',
      hoursLabel: 'График работы',
      phoneLabel: 'Телефон',
      whatsappLabel: 'WhatsApp',
      instagramLabel: 'Instagram',
      emailLabel: 'Email',
      mapTitle: 'Расположение магазина на карте',
      mapPlaceholderTitle: 'Координаты карты ещё не заданы',
      mapPlaceholderBody:
        'Точные координаты или ссылку на карту администратор может настроить в разделе Настройки сайта.',
      openMapBtn: 'Открыть на карте',
    },
    privacyPage: {
      title: 'Политика конфиденциальности',
      updated: 'Обновлено: 2026 г.',
      intro:
        'CarMagic уважает вашу конфиденциальность. Сайт предназначен для поиска запчастей и отправки запросов без онлайн-оплаты.',
      sections: [
        {
          heading: '1. Какие данные мы собираем',
          body: 'При отправке запроса вы указываете только номер телефона, VIN-код или модель авто и описание нужной детали. Мы не собираем данные банковских карт.',
        },
        {
          heading: '2. Как используются данные',
          body: 'Информация используется исключительно для проверки совместимости, уточнения стоимости и связи с вами.',
        },
        {
          heading: '3. Защита данных',
          body: 'Переданные VIN-коды и номера телефонов доступны только авторизованному администратору CarMagic и не передаются третьим лицам.',
        },
        {
          heading: '4. Контакты по вопросам данных',
          body: 'Для удаления или изменения информации обратитесь по контактам, указанным на странице Контакты.',
        },
      ],
    },
    admin: {
      loginTitle: 'Вход для администратора CarMagic',
      loginSubtitle: 'Войдите с авторизованным аккаунтом Google для управления каталогом, VIN-запросами и настройками.',
      authorizedEmailLabel: 'Разрешённый email администратора',
      googleLoginBtn: 'Войти через Google',
      signingInBtn: 'Проверка...',
      errorUnauthorizedAccount: 'Доступ запрещён. Только аккаунт magiccar782@gmail.com имеет права администратора.',
      errorPopupClosed: 'Окно входа было закрыто. Попробуйте снова.',
      errorAuthFailed: 'Ошибка авторизации. Попробуйте ещё раз.',
      dashboardTitle: 'Панель управления CarMagic',
      dashboardSub: 'Управление каталогом, Excel импорт/экспорт, VIN-запросы и настройки магазина.',
      logoutBtn: 'Выйти',
      tabOverview: 'Обзор',
      tabProducts: 'Товары',
      tabCategoriesBrands: 'Категории и марки',
      tabExcel: 'Excel управление',
      tabVinInquiries: 'VIN-запросы',
      tabSettings: 'Настройки сайта',
      kpiTotalProducts: 'Всего товаров',
      kpiAvailableProducts: 'В наличии',
      kpiByOrderProducts: 'Под заказ',
      kpiUnavailableProducts: 'Временно отсутствует',
      kpiTotalInquiries: 'Всего VIN-запросов',
      recentInquiriesTitle: 'Недавние запросы',
      viewAllInquiriesBtn: 'Смотреть все',
      noInquiries: 'Запросов пока нет.',
      seedCatalogBtn: 'Синхронизировать расширенный каталог с Firestore',
      seedingBtn: 'Синхронизация...',
      syncCatalogBannerText: 'Вы можете синхронизировать весь расширенный демо-каталог (54 марки, 24 категории, 2 700+ позиций) в Firestore пакетной записью.',
      syncProgressLabel: 'Синхронизация:',
      addPartTitle: 'Добавить новую запчасть',
      editPartTitle: 'Редактировать запчасть',
      savePartBtn: 'Сохранить изменения',
      cancelEditBtn: 'Отмена',
      partNameHyLabel: 'Название (HY) *',
      partNameRuLabel: 'Название (RU)',
      partNameEnLabel: 'Название (EN)',
      shortDescHyLabel: 'Краткое описание (HY)',
      shortDescRuLabel: 'Краткое описание (RU)',
      shortDescEnLabel: 'Краткое описание (EN)',
      fullDescHyLabel: 'Полное описание (HY)',
      fullDescRuLabel: 'Полное описание (RU)',
      fullDescEnLabel: 'Полное описание (EN)',
      skuLabel: 'Код / SKU *',
      oemLabel: 'OEM-номер *',
      crossNumbersLabel: 'Кросс-номера (через запятую)',
      manufacturerLabel: 'Производитель *',
      originLabel: 'Страна (HY / RU / EN)',
      warrantyLabel: 'Гарантия (HY / RU / EN)',
      categoryLabel: 'Категория',
      gradeLabel: 'Оригинал / Аналог',
      availabilityLabel: 'Наличие',
      featuredLabel: 'Рекомендуемый (Featured)',
      recentLabel: 'Новинка (Recent)',
      imagesSectionTitle: 'Изображения товара (несколько)',
      addImageUrlPlaceholder: 'Вставьте URL изображения (https://...)',
      addImageUrlBtn: 'Добавить URL',
      uploadImagesBtn: 'Загрузить фото с устройства',
      fitmentSectionTitle: 'Совместимые автомобили',
      addFitmentBtn: 'Добавить авто',
      makeLabel: 'Марка',
      modelLabel: 'Модель',
      yearsLabel: 'Годы',
      engineLabel: 'Двигатель',
      specsSectionTitle: 'Технические характеристики',
      addSpecBtn: 'Добавить характеристику',
      specLabelPlaceholder: 'Параметр (напр. Ось)',
      specValuePlaceholder: 'Значение (напр. Передняя)',
      partSavedMsg: 'Запчасть успешно сохранена.',
      partDeletedMsg: 'Запчасть удалена.',
      editPartBtn: 'Изменить',
      deletePartBtn: 'Удалить',
      confirmDeletePart: 'Подтвердить удаление товара',
      confirmDeleteInquiry: 'Подтвердить удаление запроса',
      productsListTitle: 'Товары каталога',
      searchProductsPlaceholder: 'Поиск по SKU, названию или производителю...',
      demoHintBanner: 'Позиции с отметкой «Демо-пример» являются демонстрационными — вы можете отредактировать или заменить их реальными товарами.',
      excelImportTitle: 'Импорт из Excel / CSV',
      excelImportSub:
        'Загрузите файл .xlsx или .csv для массового создания и обновления товаров по SKU.',
      downloadTemplateBtn: 'Скачать шаблон (.xlsx)',
      uploadFileLabel: 'Выбрать файл .xlsx или .csv',
      importPreviewTitle: 'Предпросмотр импортируемых данных',
      missingColumnsError: 'Отсутствуют обязательные колонки:',
      duplicateSkuWarning: 'Дубликаты SKU внутри файла:',
      rowErrorsTitle: 'Ошибки в строках',
      summaryTotal: 'Всего строк',
      summaryNew: 'Новых',
      summaryUpdate: 'Обновлений',
      summaryErrors: 'С ошибками',
      confirmImportBtn: 'Подтвердить и импортировать',
      importingBtn: 'Импорт...',
      importSuccessMsg: 'Данные из Excel успешно импортированы в Firestore.',
      clearPreviewBtn: 'Очистить',
      actionCreate: 'Новый',
      actionUpdate: 'Обновление',
      actionError: 'Ошибка',
      excelExportTitle: 'Экспорт в Excel',
      excelExportSub: 'Скачайте весь каталог или отфильтрованные позиции в формате .xlsx (без поля цены).',
      exportAllBtn: 'Экспортировать все товары (.xlsx)',
      exportFilteredBtn: 'Экспортировать отфильтрованные (.xlsx)',
      vinLabel: 'VIN-номер',
      customerPhoneLabel: 'Телефон клиента',
      customerMessageLabel: 'Сообщение / деталь',
      adminNotesLabel: 'Заметка администратора',
      inquiryTypeLabel: 'Тип',
      submittedAtLabel: 'Дата',
      inquiryStatusLabels: {
        new: 'Новый',
        processing: 'В работе',
        completed: 'Завершён',
      },
      settingsTitle: 'Настройки сайта и магазина',
      settingsSub: 'Редактируйте номера телефонов, ссылки соцсетей, адрес, график работы и карту.',
      settingsSavedMsg: 'Настройки сайта успешно сохранены.',
      saveSettingsBtn: 'Сохранить настройки',
      savingSettingsBtn: 'Сохранение...',
      phoneDisplayLabel: 'Телефон магазина',
      whatsappNumberLabel: 'Номер WhatsApp (напр. +374 99 12 34 56)',
      instagramUrlLabel: 'Ссылка Instagram (URL)',
      instagramHandleLabel: 'Аккаунт Instagram (@...)',
      viberNumberLabel: 'Номер Viber (необязательно)',
      telegramLabel: 'Имя пользователя Telegram (необязательно)',
      facebookLabel: 'Ссылка Facebook (необязательно)',
      storeEmailLabel: 'Email',
      addressHyLabel: 'Физический адрес (HY)',
      addressRuLabel: 'Физический адрес (RU)',
      addressEnLabel: 'Физический адрес (EN)',
      hoursHyLabel: 'График работы (HY)',
      hoursRuLabel: 'График работы (RU)',
      hoursEnLabel: 'График работы (EN)',
      mapQueryLabel: 'Координаты или адрес для карты (напр. 40.1772, 44.5035)',
      mapEmbedUrlLabel: 'Или Google Maps Embed URL (необязательно)',
      categoriesSectionTitle: 'Управление категориями товаров',
      categoriesSectionSub:
        'Редактируйте мультиязычные названия, описания, порядок отображения и изображения категорий.',
      categoryNameHyLabel: 'Название (HY) *',
      categoryNameRuLabel: 'Название (RU)',
      categoryNameEnLabel: 'Название (EN)',
      categoryDescHyLabel: 'Описание (HY)',
      categoryDescRuLabel: 'Описание (RU)',
      categoryDescEnLabel: 'Описание (EN)',
      categoryOrderLabel: 'Порядок',
      categoryImageLabel: 'URL изображения',
      categorySavedMsg: 'Категория успешно обновлена в Firestore.',
      brandsSectionTitle: 'Управление марками автомобилей',
      brandsSectionSub:
        'Добавляйте, редактируйте или удаляйте поддерживаемые марки автомобилей и популярные модели.',
      addBrandTitle: 'Добавить марку авто',
      editBrandTitle: 'Редактировать марку',
      brandNameLabel: 'Название марки *',
      brandCountryHyLabel: 'Страна (HY)',
      brandCountryRuLabel: 'Страна (RU)',
      brandCountryEnLabel: 'Страна (EN)',
      brandModelsLabel: 'Модели (через запятую) *',
      saveBrandBtn: 'Сохранить марку',
      brandSavedMsg: 'Марка автомобиля сохранена.',
      brandDeletedMsg: 'Марка автомобиля удалена.',
      confirmDeleteBrand: 'Подтвердить удаление марки',
    },
    form: {
      partLabel: 'Название детали или код',
      partPlaceholder: 'Напр. передние колодки 04465-33471 или амортизатор',
      vinLabel: 'VIN-код (необязательно)',
      vinPlaceholder: '17-значный VIN для точного подбора',
      vehicleLabel: 'Марка, модель и год авто',
      vehiclePlaceholder: 'Напр. Toyota Camry 2018 2.5L',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Армен Петросян',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+374 99 12 34 56',
      channelLabel: 'Удобный способ связи',
      notesLabel: 'Комментарий (необязательно)',
      notesPlaceholder: 'Оригинал или аналог, дополнительные детали...',
      submitBtn: 'Отправить запрос',
      submittingBtn: 'Отправка...',
      successTitle: 'Запрос принят',
      successBody:
        'Наш специалист проверит наличие и скоро свяжется с вами для сообщения актуальной цены.',
      referenceLabel: 'Номер заявки',
      newInquiryBtn: 'Отправить ещё запрос',
      channelLabels: {
        call: 'Звонок',
        whatsapp: 'WhatsApp',
        instagram: 'Instagram',
        viber: 'Viber',
        telegram: 'Telegram',
      },
      errorRequired: 'Пожалуйста, укажите деталь и номер телефона.',
      errorInvalidPhone: 'Введите корректный номер телефона.',
      errorInvalidVin: 'VIN-код должен содержать от 4 до 17 латинских букв и цифр (без I, O, Q).',
      errorSubmitFailed: 'Не удалось отправить заявку. Попробуйте снова или позвоните нам.',
      quickMessengers: 'Или напишите нам прямо сейчас:',
      whatsappQuickTemplate:
        'Здравствуйте, интересует эта запчасть: {{part}} ({{vehicle}}). Пожалуйста, сообщите цену и наличие.',
      defaultPartLabel: 'Автозапчасть',
      defaultVehicleLabel: 'Автомобиль не указан',
    },
    stores: {
      title: 'Контакты и обслуживание',
      subtitle: 'Свяжитесь с нами для получения актуальной цены и информации о наличии.',
      hoursLabel: 'График работы',
      phoneLabel: 'Телефон',
      regionDeliveryTitle: 'Доставка по регионам Армении',
      regionDeliveryBody:
        'После подтверждения цены и совместимости организуем доставку в Ереване и во все регионы Армении.',
    },
    floatingContact: {
      call: 'Позвонить',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
    },
    footer: {
      rights: '© 2026 CarMagic. Все права защищены.',
      policyNote: 'Каталог автозапчастей · Цены предоставляются по запросу.',
      pagesHeading: 'Разделы',
      supportHeading: 'Информация',
    },
    categories: {
      all: 'Все категории',
      engine: 'Детали двигателя',
      filters: 'Фильтры',
      braking: 'Тормозные системы',
      suspension: 'Подвеска',
      steering: 'Рулевое управление',
      transmission: 'Трансмиссия и КПП',
      clutch: 'Сцепление',
      drivetrain: 'Приводы и ШРУСы',
      cooling: 'Системы охлаждения',
      heating_ac: 'Отопление и кондиционер',
      fuel_system: 'Топливная система',
      exhaust: 'Выхлопная система',
      ignition: 'Система зажигания',
      belts_chains: 'Ремни и ролики',
      electrical: 'Электрика и стартеры',
      sensors: 'Датчики и электроника',
      bearings_hubs: 'Ступицы и подшипники',
      gaskets_seals: 'Прокладки и сальники',
      body: 'Кузовные детали',
      lighting: 'Освещение',
      wipers_glass: 'Щётки и омыватель',
      interior: 'Компоненты салона',
      fluids_oils: 'Масла и автохимия',
      other: 'Другие запчасти',
    },
    grades: {
      all: 'Все типы',
      oem: 'Оригинал (OEM)',
      aftermarket: 'Аналог (Aftermarket)',
    },
    availability: {
      available: 'В наличии',
      by_order: 'Под заказ',
      temporarily_unavailable: 'Временно отсутствует',
    },
  },
  en: {
    meta: {
      title: 'CarMagic — Automotive Spare Parts Catalog',
      description:
        'Browse original OEM and aftermarket automotive spare parts. Filter by brand, model, year, engine, or VIN and contact us directly for pricing and availability.',
    },
    nav: {
      home: 'Home',
      catalog: 'Catalog',
      brands: 'Brands',
      categories: 'Categories',
      vinSearch: 'VIN Search',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      admin: 'Admin',
      searchPlaceholder: 'Search part or SKU...',
      searchSubmitAria: 'Search catalog',
      contactBtn: 'Contact',
      homeAriaLabel: 'CarMagic Home',
      menuToggleAriaLabel: 'Toggle navigation menu',
      languageSelectorAriaLabel: 'Select language',
    },
    hero: {
      eyebrow: 'Automotive Spare Parts Catalog · OEM & Aftermarket',
      headline: 'Find the right spare part for your car',
      subheadline: 'Original OEM and aftermarket spare parts for various car brands',
      primaryBtn: 'Find Spare Part',
      secondaryBtn: 'Search by VIN',
      selectorTitle: 'Select your vehicle in 5 steps',
      step1Label: 'Step 1 · Brand',
      step2Label: 'Step 2 · Model',
      step3Label: 'Step 3 · Year',
      step4Label: 'Step 4 · Engine',
      step5Btn: 'Search Matching Parts',
      resetBtn: 'Reset',
      makePlaceholder: 'Select brand',
      modelPlaceholder: 'Select model',
      yearPlaceholder: 'Select year',
      enginePlaceholder: 'Select engine',
      noPricePolicy: 'No public prices or online cart · Contact us for current pricing',
      imageAlt: 'Automotive spare parts and vehicle systems',
    },
    home: {
      brandsTitle: 'Popular Car Brands',
      brandsSub: 'Original and aftermarket components for the most widely driven car brands.',
      viewAllBrands: 'All Brands',
      modelsLabel: 'Models:',
      categoriesTitle: 'Product Categories',
      categoriesSub: 'Browse spare parts by major automotive system and component group.',
      viewAllCategories: 'All Categories',
      partsCountSuffix: 'items',
      featuredTitle: 'Featured Products',
      featuredSub: 'High-demand original and aftermarket spare parts in our catalog.',
      recentTitle: 'Recently Added Products',
      recentSub: 'Latest additions stocked in the CarMagic catalog.',
      oemTitle: 'Original Spare Parts (OEM)',
      oemSub: 'Factory-certified components from Toyota Genuine, Mercedes-Benz, Volkswagen, Mobis, and Nissan.',
      aftermarketTitle: 'Aftermarket Spare Parts',
      aftermarketSub: 'Trusted European and Japanese OE-suppliers: Bosch, Brembo, KYB, Mahle, NGK, Lemförder.',
      viewAllCatalog: 'View Full Catalog',
      whyTitle: 'Why Choose CarMagic?',
      whySub: 'Accurate fitment verification, genuine parts, and direct specialist support.',
      whyItems: [
        {
          title: 'Original OEM & Verified Aftermarket',
          body: 'Genuine manufacturer parts alongside trusted European and Japanese brands backed by warranty.',
        },
        {
          title: 'VIN Fitment Verification',
          body: 'Our specialists verify every inquiry against your 17-character VIN to prevent ordering mistakes.',
        },
        {
          title: 'Direct Pricing Inquiry',
          body: 'Call or message via WhatsApp and Instagram to get real-time pricing and stock confirmation.',
        },
        {
          title: 'Nationwide Delivery',
          body: 'Convenient pickup or fast regional delivery once compatibility and pricing are confirmed.',
        },
      ],
      vinBannerTitle: 'Can’t find your exact part? Search by VIN number',
      vinBannerSub:
        'Provide your 17-character VIN, phone number, and optional part description. Our team will review and reply directly.',
      vinQuickPlaceholder: 'Enter 17-character VIN (e.g. JTDKN3DU...)',
      vinQuickBtn: 'Go to VIN Inquiry',
      storesTitle: 'Store & Contact Information',
      storesSub: 'Reach us directly by phone, WhatsApp, or Instagram for pricing and availability.',
      goToContact: 'Contacts & Map',
    },
    catalog: {
      sectionTitle: 'Spare Parts Catalog',
      sectionSub:
        'Filter by car brand, model, year, engine, category, manufacturer, grade, or availability. Prices are provided directly upon inquiry.',
      searchPlaceholder: 'Part name, SKU, OEM, manufacturer, brand, or model...',
      showingCount: 'Showing',
      inStockOnly: 'Available Now Only',
      allAvailability: 'All Availability',
      allManufacturers: 'All Manufacturers',
      manufacturerLabel: 'Manufacturer',
      availabilityLabel: 'Availability',
      sortLabel: 'Sort by',
      sortPopular: 'Popular products',
      sortRecent: 'Recently added',
      sortAlpha: 'Alphabetical',
      clearFilters: 'Clear filters',
      activeFitment: 'Selected vehicle:',
      skuLabel: 'Code / SKU',
      oemCodeLabel: 'OEM',
      copied: 'Copied',
      copyOem: 'Copy OEM',
      fitsLabel: 'Fits:',
      askPriceBtn: 'Ask About Price',
      viewDetailsBtn: 'View Details',
      emptyTitle: 'No exact catalog match found',
      emptyBody:
        'Submit your 17-character VIN or part description for manual verification by our parts specialist.',
      requestCustomPart: 'Request This Part by VIN',
      recentTag: 'New Arrival',
      demoBadge: 'Demo Sample',
      pageLabel: 'Page',
      ofLabel: 'of',
      prevPageBtn: 'Previous',
      nextPageBtn: 'Next',
    },
    details: {
      backToCatalog: 'Back to Catalog',
      notFoundTitle: 'Spare Part Not Found',
      notFoundBody: 'The requested part could not be found or is no longer listed.',
      oemNumber: 'OEM Part Number',
      crossRef: 'Cross-Reference Codes',
      manufacturer: 'Manufacturer',
      origin: 'Country of Origin',
      warranty: 'Store Warranty',
      availability: 'Availability',
      fullDescriptionTitle: 'Full Description',
      compatibleVehicles: 'Compatible Vehicles',
      vehicleMakeModel: 'Make & Model',
      years: 'Model Years',
      engine: 'Engine / Trim',
      specifications: 'Technical Specifications',
      pricePolicyNote:
        'Public prices are intentionally omitted. Contact us via phone, WhatsApp, or Instagram for current pricing and availability.',
      inquireThisPart: 'Send Web Inquiry',
      callStore: 'Call for Price',
      whatsapp: 'WhatsApp Inquiry',
      instagram: 'Instagram Contact',
      viber: 'Viber',
      telegram: 'Telegram',
      close: 'Close',
      whatsappPartTemplate:
        'Hello, I am interested in this spare part: {{part}}, code: {{sku}}. Please provide price and availability details.',
      relatedTitle: 'Related Parts in This Category',
      galleryHint: 'Select thumbnails below to switch gallery images',
      placeholderPhoneNote: 'Store phone number configurable in Admin Settings',
      demoNotice: 'Sample demo catalog item with illustrative availability. Store administrators can edit or replace demo entries in the Admin Dashboard.',
      compatibilityDisclaimer:
        'Listed compatibility is for demonstration reference only; exact fitment is verified manually by 17-character VIN prior to ordering.',
    },
    brandsPage: {
      title: 'Car Brands',
      subtitle: 'Select a vehicle brand to browse compatible original OEM and aftermarket spare parts.',
      popularModelsLabel: 'Popular models:',
      browseBrandBtn: 'Browse Parts',
      matchingPartsLabel: 'parts in catalog',
      searchPlaceholder: 'Search brand or model...',
      popularArmeniaOnly: 'Popular in Armenia',
      allBrandsFilter: 'All Brands',
      totalBrandsLabel: 'brands',
    },
    categoriesPage: {
      title: 'Product Categories',
      subtitle: 'Explore all 24 major automotive systems—from engine and braking to sensors, fluids, and interior.',
      browseCategoryBtn: 'Open Category',
      descriptions: {
        engine: 'Timing chain kits, tensioners, oil pumps, engine mounts, and internal hardware.',
        filters: 'Oil, air, fuel, and activated carbon cabin filters for scheduled maintenance.',
        braking: 'Ceramic and OEM brake pads, UV-coated vented rotors, hoses, and calipers.',
        suspension: 'Nitrogen gas shock absorbers, forged control arms, ball joints, and sway bar links.',
        steering: 'Tie rod ends, steering rack boots, and hydraulic/electric steering pumps.',
        transmission: 'Automatic & CVT gearbox filter kits, pan gaskets, and transmission mounts.',
        clutch: 'Complete 3-piece clutch kits, flywheels, and hydraulic clutch cylinders.',
        drivetrain: 'Outer & inner CV joints, axle shafts, and driveshaft center support bearings.',
        cooling: 'Brazed aluminum radiators, water pumps, thermostats, and cooling hoses.',
        heating_ac: 'A/C compressors with clutch, condensers, and cabin heater cores.',
        fuel_system: 'In-tank electric fuel pump modules, high-pressure pumps, and injectors.',
        exhaust: 'Oxygen lambda sensors, exhaust manifold gaskets, and stainless flex pipes.',
        ignition: 'Laser iridium spark plugs, direct coil-on-plug packs, and ignition leads.',
        belts_chains: 'Serpentine drive belts, timing belt kits, tensioners, and idler pulleys.',
        electrical: 'High-output alternators, starter motors, AGM/EFB batteries, and relays.',
        sensors: 'ABS wheel speed sensors, MAF airflow sensors, crankshaft & pressure sensors.',
        bearings_hubs: 'Wheel hub assemblies and sealed double-row bearings with ABS encoders.',
        gaskets_seals: 'Multi-layer steel cylinder head gaskets, valve cover gaskets, and oil seals.',
        body: 'Bumper reinforcements, grilles, heated side mirrors, and exterior body components.',
        lighting: 'LED, xenon, and halogen headlamps, tail lamps, and automotive bulbs.',
        wipers_glass: 'Aero frameless windshield wiper blades, washer pumps, and wiper linkages.',
        interior: 'Power window switch consoles, cabin HVAC blower motors, and interior switches.',
        fluids_oils: 'Full synthetic motor oils, ATF/CVT transmission fluids, and long-life coolants.',
        other: 'Wheel lug bolts, drain plugs, mounting clips, and miscellaneous service hardware.',
      },
    },
    vinPage: {
      title: 'VIN Search & Part Inquiry',
      subtitle:
        'Your 17-character VIN guarantees exact compatibility with factory trim, brakes, suspension, and engine configuration.',
      howItWorksTitle: 'How VIN Inquiry Works',
      steps: [
        {
          title: '01. Enter Your 17-Character VIN',
          body: 'Provide the VIN from your registration card or windshield corner along with your phone number.',
        },
        {
          title: '02. Manual Specialist Verification',
          body: 'Your inquiry is saved for our store administrator to manually verify exact OEM and aftermarket matches.',
        },
        {
          title: '03. Receive Pricing & Availability',
          body: 'Our specialist replies to your phone number with compatible options and current pricing.',
        },
      ],
      whereToFindTitle: 'Where to Find Your VIN',
      whereToFindBody:
        'Check your vehicle registration certificate, the lower-left corner of the windshield, or the driver-side door jamb sticker.',
      manualReviewTitle: 'Verified Manual Lookup',
      manualReviewBody:
        'CarMagic never fabricates automated VIN matches without an external API. Every submitted VIN inquiry is reviewed directly by our parts specialist.',
      formTitle: 'Submit a VIN Part Inquiry',
      formSub: 'Enter your 17-character VIN, contact phone number, and an optional description of the needed part.',
      vinFieldLabel: 'VIN Number (17 characters) *',
      vinFieldPlaceholder: 'e.g. JTDKN3DU0A0123456',
      vinLengthHint: 'chars',
      phoneFieldLabel: 'Contact Phone Number *',
      phoneFieldPlaceholder: '+374 99 12 34 56',
      messageFieldLabel: 'Required Spare Part Description (Optional)',
      messageFieldPlaceholder: 'e.g. Front brake pads and rotors, OEM or Brembo preferred...',
      submitBtn: 'Submit VIN Inquiry',
      submittingBtn: 'Submitting...',
      successTitle: 'VIN Inquiry Submitted Successfully',
      successBody:
        'Your inquiry has been saved and is now visible in the CarMagic admin dashboard. Our team will verify your VIN and contact you shortly.',
      referenceLabel: 'Inquiry ID',
      newSearchBtn: 'Submit Another VIN Inquiry',
      errorInvalidVin: 'Please enter a valid 17-character VIN (alphanumeric, excluding I, O, Q).',
      errorInvalidPhone: 'Please enter a valid contact phone number.',
      errorSubmitFailed: 'Unable to save inquiry right now. Please try again or contact us directly.',
    },
    aboutPage: {
      title: 'About CarMagic',
      subtitle: 'Dedicated automotive spare parts discovery and specialist inquiry service.',
      missionTitle: 'Our Approach',
      missionBody:
        'CarMagic was built for drivers who want accurate fitment without guesswork. Rather than showing placeholder prices or forcing an online checkout, we let you inspect exact part specifications first—then confirm real-time pricing directly with our specialists.',
      oemVsAftermarketTitle: 'Original OEM vs. Aftermarket',
      oemTitle: 'Original OEM Parts',
      oemBody:
        'Factory-packaged components from Toyota Genuine, Mercedes-Benz, Hyundai/Kia Mobis, Volkswagen, and Nissan for exact factory specification.',
      aftermarketTitle: 'Trusted Aftermarket Parts',
      aftermarketBody:
        'Tier-1 European and Japanese OE-suppliers including Bosch, Brembo, KYB, Mahle, NGK, Lemförder, and Mann-Filter.',
      armeniaCoverageTitle: 'Service Across Armenia',
      armeniaCoverageBody:
        'Dedicated VIN fitment verification, special-order sourcing, and nationwide delivery.',
    },
    contactPage: {
      title: 'Contact & Store Information',
      subtitle: 'Reach our team via phone call, WhatsApp, or Instagram to ask pricing and availability.',
      formTitle: 'Send a Message or Inquiry',
      formSub: 'Leave your contact phone number and our specialists will reply promptly.',
      directChannelsTitle: 'Direct Contact & Location',
      addressLabel: 'Address',
      hoursLabel: 'Working Hours',
      phoneLabel: 'Phone Number',
      whatsappLabel: 'WhatsApp',
      instagramLabel: 'Instagram',
      emailLabel: 'Email',
      mapTitle: 'Store Map Location',
      mapPlaceholderTitle: 'Map Location Not Configured Yet',
      mapPlaceholderBody:
        'The store coordinates or map embed link can be configured anytime from Admin Dashboard → Website Settings.',
      openMapBtn: 'Open in Maps',
    },
    privacyPage: {
      title: 'Privacy Policy',
      updated: 'Last updated: 2026',
      intro:
        'CarMagic respects your privacy. This website is an automotive spare parts discovery and inquiry catalog and does not process online payments.',
      sections: [
        {
          heading: '1. Information We Collect',
          body: 'When submitting an inquiry, you provide only your contact phone number, vehicle/VIN details, and the requested part description. We never collect payment card or banking information.',
        },
        {
          heading: '2. How We Use Information',
          body: 'Your contact details are used solely to verify part compatibility, provide current pricing, and coordinate pickup or delivery.',
        },
        {
          heading: '3. Data Protection',
          body: 'Submitted VIN codes and phone numbers are accessible exclusively to authorized CarMagic store administrators and are never shared with third-party marketers.',
        },
        {
          heading: '4. Contact Regarding Privacy',
          body: 'To update or delete your inquiry details, please reach out via the contact details listed on our Contact page.',
        },
      ],
    },
    admin: {
      loginTitle: 'CarMagic Admin Sign In',
      loginSubtitle: 'Sign in with the authorized Google account to manage products, Excel import/export, VIN inquiries, and store settings.',
      authorizedEmailLabel: 'Authorized Admin Email',
      googleLoginBtn: 'Sign In with Google',
      signingInBtn: 'Verifying...',
      errorUnauthorizedAccount: 'Access denied. Only magiccar782@gmail.com is authorized to access the admin dashboard.',
      errorPopupClosed: 'Sign-in popup was closed before completing authentication.',
      errorAuthFailed: 'Authentication failed. Please try again.',
      dashboardTitle: 'CarMagic Admin Dashboard',
      dashboardSub: 'Manage spare parts catalog, Excel bulk import/export, VIN inquiries, and configurable store settings.',
      logoutBtn: 'Sign Out',
      tabOverview: 'Overview',
      tabProducts: 'Products',
      tabCategoriesBrands: 'Categories & Brands',
      tabExcel: 'Excel Import / Export',
      tabVinInquiries: 'VIN Inquiries',
      tabSettings: 'Website Settings',
      kpiTotalProducts: 'Total Products',
      kpiAvailableProducts: 'Available',
      kpiByOrderProducts: 'By Order',
      kpiUnavailableProducts: 'Unavailable',
      kpiTotalInquiries: 'Total VIN Inquiries',
      recentInquiriesTitle: 'Recent Inquiries',
      viewAllInquiriesBtn: 'View All',
      noInquiries: 'No inquiries submitted yet.',
      seedCatalogBtn: 'Sync Expanded Catalog to Firestore',
      seedingBtn: 'Syncing...',
      syncCatalogBannerText: 'Sync the full expanded demonstration catalog (54 brands, 24 categories, 2,700+ parts) into Firestore in safe chunked batches.',
      syncProgressLabel: 'Sync progress:',
      addPartTitle: 'Add New Spare Part',
      editPartTitle: 'Edit Spare Part',
      savePartBtn: 'Save Product',
      cancelEditBtn: 'Cancel',
      partNameHyLabel: 'Name (HY) *',
      partNameRuLabel: 'Name (RU)',
      partNameEnLabel: 'Name (EN)',
      shortDescHyLabel: 'Short Description (HY)',
      shortDescRuLabel: 'Short Description (RU)',
      shortDescEnLabel: 'Short Description (EN)',
      fullDescHyLabel: 'Full Description (HY)',
      fullDescRuLabel: 'Full Description (RU)',
      fullDescEnLabel: 'Full Description (EN)',
      skuLabel: 'Code / SKU *',
      oemLabel: 'OEM Number *',
      crossNumbersLabel: 'Cross-Reference Codes (comma separated)',
      manufacturerLabel: 'Manufacturer *',
      originLabel: 'Country of Origin (HY / RU / EN)',
      warrantyLabel: 'Warranty (HY / RU / EN)',
      categoryLabel: 'Category',
      gradeLabel: 'Original / Aftermarket',
      availabilityLabel: 'Availability',
      featuredLabel: 'Featured Product',
      recentLabel: 'Recently Added',
      imagesSectionTitle: 'Product Gallery Images (Multiple)',
      addImageUrlPlaceholder: 'Paste image URL (https://...)',
      addImageUrlBtn: 'Add URL',
      uploadImagesBtn: 'Upload Images from Device',
      fitmentSectionTitle: 'Compatible Vehicles',
      addFitmentBtn: 'Add Vehicle',
      makeLabel: 'Brand',
      modelLabel: 'Model',
      yearsLabel: 'Years',
      engineLabel: 'Engine',
      specsSectionTitle: 'Technical Specifications',
      addSpecBtn: 'Add Spec',
      specLabelPlaceholder: 'Spec Name (e.g. Axle)',
      specValuePlaceholder: 'Value (e.g. Front)',
      partSavedMsg: 'Spare part saved to Firestore.',
      partDeletedMsg: 'Spare part deleted.',
      editPartBtn: 'Edit',
      deletePartBtn: 'Delete',
      confirmDeletePart: 'Confirm delete spare part',
      confirmDeleteInquiry: 'Confirm delete inquiry',
      productsListTitle: 'Catalog Products',
      searchProductsPlaceholder: 'Search by SKU, name, or manufacturer...',
      demoHintBanner: 'Items labeled "Demo Sample" are sample starter products that you can edit or replace with your live inventory.',
      excelImportTitle: 'Excel / CSV Import',
      excelImportSub:
        'Upload an .xlsx or .csv file to preview, validate columns, detect duplicate SKUs, and bulk create/update products.',
      downloadTemplateBtn: 'Download Sample Template (.xlsx)',
      uploadFileLabel: 'Choose .xlsx or .csv file',
      importPreviewTitle: 'Import Data Preview',
      missingColumnsError: 'Missing required columns:',
      duplicateSkuWarning: 'Duplicate SKUs within uploaded file:',
      rowErrorsTitle: 'Validation Errors',
      summaryTotal: 'Total Rows',
      summaryNew: 'New Products',
      summaryUpdate: 'Updates',
      summaryErrors: 'Errors',
      confirmImportBtn: 'Confirm & Import Valid Rows',
      importingBtn: 'Importing...',
      importSuccessMsg: 'Spreadsheet rows imported to Firestore successfully.',
      clearPreviewBtn: 'Clear',
      actionCreate: 'Create',
      actionUpdate: 'Update',
      actionError: 'Error',
      excelExportTitle: 'Excel Export',
      excelExportSub: 'Export all products or currently filtered products to .xlsx (zero price fields included).',
      exportAllBtn: 'Export All Products (.xlsx)',
      exportFilteredBtn: 'Export Filtered Products (.xlsx)',
      vinLabel: 'VIN Number',
      customerPhoneLabel: 'Customer Phone',
      customerMessageLabel: 'Message / Part Needed',
      adminNotesLabel: 'Admin Notes',
      inquiryTypeLabel: 'Type',
      submittedAtLabel: 'Submitted',
      inquiryStatusLabels: {
        new: 'New',
        processing: 'Processing',
        completed: 'Completed',
      },
      settingsTitle: 'Website & Store Contact Settings',
      settingsSub: 'Configure phone, WhatsApp, Instagram, physical address, working hours, and map location.',
      settingsSavedMsg: 'Store settings saved successfully.',
      saveSettingsBtn: 'Save Settings',
      savingSettingsBtn: 'Saving...',
      phoneDisplayLabel: 'Store Phone Number',
      whatsappNumberLabel: 'WhatsApp Number (e.g. +374 99 12 34 56)',
      instagramUrlLabel: 'Instagram URL',
      instagramHandleLabel: 'Instagram Handle (@...)',
      viberNumberLabel: 'Viber Number (Optional)',
      telegramLabel: 'Telegram Username (Optional)',
      facebookLabel: 'Facebook URL (Optional)',
      storeEmailLabel: 'Store Email',
      addressHyLabel: 'Physical Address (HY)',
      addressRuLabel: 'Physical Address (RU)',
      addressEnLabel: 'Physical Address (EN)',
      hoursHyLabel: 'Working Hours (HY)',
      hoursRuLabel: 'Working Hours (RU)',
      hoursEnLabel: 'Working Hours (EN)',
      mapQueryLabel: 'Map Coordinates or Search Query (e.g. 40.1772, 44.5035)',
      mapEmbedUrlLabel: 'Or Google Maps Embed URL (Optional)',
      categoriesSectionTitle: 'Manage Product Categories',
      categoriesSectionSub:
        'Customize multilingual category titles, descriptions, display order, and cover image URLs.',
      categoryNameHyLabel: 'Name (HY) *',
      categoryNameRuLabel: 'Name (RU)',
      categoryNameEnLabel: 'Name (EN)',
      categoryDescHyLabel: 'Description (HY)',
      categoryDescRuLabel: 'Description (RU)',
      categoryDescEnLabel: 'Description (EN)',
      categoryOrderLabel: 'Order',
      categoryImageLabel: 'Cover Image URL',
      categorySavedMsg: 'Category updated in Firestore.',
      brandsSectionTitle: 'Manage Compatible Car Brands',
      brandsSectionSub:
        'Add, edit, or remove supported automotive brands and their popular models.',
      addBrandTitle: 'Add Car Brand',
      editBrandTitle: 'Edit Car Brand',
      brandNameLabel: 'Brand Name *',
      brandCountryHyLabel: 'Country (HY)',
      brandCountryRuLabel: 'Country (RU)',
      brandCountryEnLabel: 'Country (EN)',
      brandModelsLabel: 'Popular Models (comma separated) *',
      saveBrandBtn: 'Save Brand',
      brandSavedMsg: 'Car brand saved to Firestore.',
      brandDeletedMsg: 'Car brand deleted.',
      confirmDeleteBrand: 'Confirm delete brand',
    },
    form: {
      partLabel: 'Part Name or SKU',
      partPlaceholder: 'e.g. Front brake pads 04465-33471 or shock absorber',
      vinLabel: 'VIN / Chassis Code (Optional)',
      vinPlaceholder: '17-character VIN for exact fitment check',
      vehicleLabel: 'Car Make, Model & Year',
      vehiclePlaceholder: 'e.g. Toyota Camry 2018 2.5L',
      nameLabel: 'Your Name',
      namePlaceholder: 'Armen Petrosyan',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+374 99 12 34 56',
      channelLabel: 'Preferred Reply Method',
      notesLabel: 'Additional Notes (Optional)',
      notesPlaceholder: 'Prefer Original OEM or Aftermarket, urgent pickup, delivery...',
      submitBtn: 'Send Inquiry',
      submittingBtn: 'Sending Inquiry...',
      successTitle: 'Inquiry Received',
      successBody:
        'Our specialist is reviewing your request and will contact you shortly with availability and pricing.',
      referenceLabel: 'Inquiry Reference',
      newInquiryBtn: 'Send Another Request',
      channelLabels: {
        call: 'Phone Call',
        whatsapp: 'WhatsApp',
        instagram: 'Instagram',
        viber: 'Viber',
        telegram: 'Telegram',
      },
      errorRequired: 'Please enter the part name and your phone number.',
      errorInvalidPhone: 'Please enter a valid contact phone number.',
      errorInvalidVin: 'VIN must be 4–17 letters and digits (excluding I, O, Q).',
      errorSubmitFailed: 'Unable to save inquiry right now. Please try again or call directly.',
      quickMessengers: 'Or reach us immediately:',
      whatsappQuickTemplate:
        'Hello, I am interested in this spare part: {{part}} ({{vehicle}}). Please provide price and availability details.',
      defaultPartLabel: 'Spare part',
      defaultVehicleLabel: 'Vehicle not specified',
    },
    stores: {
      title: 'Store Contact & Service',
      subtitle: 'Contact our team directly to confirm current pricing and availability.',
      hoursLabel: 'Working Hours',
      phoneLabel: 'Store Phone',
      regionDeliveryTitle: 'Regional Delivery Across Armenia',
      regionDeliveryBody:
        'Once pricing and vehicle fitment are confirmed, we arrange fast delivery in Yerevan and across all regions of Armenia.',
    },
    floatingContact: {
      call: 'Call',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
    },
    footer: {
      rights: '© 2026 CarMagic. All rights reserved.',
      policyNote: 'Product discovery & inquiry catalog · Prices provided directly upon inquiry.',
      pagesHeading: 'Pages',
      supportHeading: 'Information',
    },
    categories: {
      all: 'All Categories',
      engine: 'Engine parts',
      filters: 'Filters',
      braking: 'Brake systems',
      suspension: 'Suspension',
      steering: 'Steering & Rack',
      transmission: 'Transmission',
      clutch: 'Clutch & Flywheel',
      drivetrain: 'Drivetrain & CV Axles',
      cooling: 'Cooling systems',
      heating_ac: 'Heating & A/C',
      fuel_system: 'Fuel System',
      exhaust: 'Exhaust System',
      ignition: 'Ignition System',
      belts_chains: 'Belts & Pulleys',
      electrical: 'Electrical & Starters',
      sensors: 'Sensors & Electronics',
      bearings_hubs: 'Hubs & Bearings',
      gaskets_seals: 'Gaskets & Seals',
      body: 'Body parts',
      lighting: 'Lighting',
      wipers_glass: 'Wipers & Washers',
      interior: 'Interior components',
      fluids_oils: 'Oils & Fluids',
      other: 'Other spare parts',
    },
    grades: {
      all: 'All Grades',
      oem: 'Original OEM',
      aftermarket: 'Aftermarket',
    },
    availability: {
      available: 'Available',
      by_order: 'Available by order',
      temporarily_unavailable: 'Temporarily unavailable',
    },
  },
};

export function formatTemplate(template: string, vars: Record<string, string>): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{{${key}}}`, value),
    template
  );
}
