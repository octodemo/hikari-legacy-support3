// 多言語対応の翻訳データ

export type Language = "ja" | "en";

export interface Translations {
  // Header
  header: {
    logo: string;
    afterService: string;
    home: string;
    faq: string;
    contact: string;
    parts: string;
    warranty: string;
    themeToggle: string;
    menu: string;
  };
  // Home page
  home: {
    hero: {
      title: string;
      subtitle: string;
      contactButton: string;
      partsButton: string;
    };
    contactInfo: {
      title: string;
      phone: string;
      email: string;
      fax: string;
      hours: string;
      hoursWeekday: string;
      hoursSaturday: string;
      hoursClosed: string;
    };
    services: {
      title: string;
      tv: {
        title: string;
        description: string;
      };
      airPurifier: {
        title: string;
        description: string;
      };
      microwave: {
        title: string;
        description: string;
      };
      printer: {
        title: string;
        description: string;
      };
      parts: {
        title: string;
        description: string;
      };
    };
    news: {
      title: string;
      newBadge: string;
      items: Array<{
        date: string;
        title: string;
        description: string;
        isNew?: boolean;
      }>;
    };
  };
  // Footer
  footer: {
    copyright: string;
    privacy: string;
    terms: string;
    company: string;
    companyName: string;
  };
  // Contact page
  contact: {
    title: string;
    description: string;
    form: {
      name: string;
      email: string;
      category: string;
      categoryRepair: string;
      categoryParts: string;
      categoryWarranty: string;
      categoryOther: string;
      message: string;
      submit: string;
      submitting: string;
    };
    success: string;
    error: string;
  };
  // FAQ page
  faq: {
    title: string;
    search: string;
    searchPlaceholder: string;
    noResults: string;
  };
  // Parts page
  parts: {
    title: string;
    search: string;
    searchPlaceholder: string;
    category: string;
    categoryAll: string;
    partNumber: string;
    name: string;
    price: string;
    stock: string;
    inStock: string;
    lowStock: string;
    outOfStock: string;
    noResults: string;
  };
  // Warranty page
  warranty: {
    title: string;
    description: string;
    serialNumber: string;
    search: string;
    searching: string;
    noResults: string;
    productName: string;
    purchaseDate: string;
    warrantyExpires: string;
    status: string;
    active: string;
    expired: string;
    customerName: string;
    customerEmail: string;
  };
}

export const translations: Record<Language, Translations> = {
  ja: {
    header: {
      logo: "HIKARI",
      afterService: "アフターサービス",
      home: "ホーム",
      faq: "よくあるご質問",
      contact: "お問い合わせ",
      parts: "部品カタログ",
      warranty: "保証情報",
      themeToggle: "テーマ切替",
      menu: "メニュー",
    },
    home: {
      hero: {
        title: "アフターサービスポータル",
        subtitle:
          "ヒカリ電機製品の修理・メンテナンス・部品注文・保証確認をワンストップでご利用いただけます。",
        contactButton: "お問い合わせ",
        partsButton: "部品カタログ",
      },
      contactInfo: {
        title: "お問い合わせ窓口",
        phone: "電話（通話料無料）",
        email: "メール",
        fax: "FAX",
        hours: "営業時間",
        hoursWeekday: "月〜金 9:00-18:30",
        hoursSaturday: "土 9:00-17:30",
        hoursClosed: "日祝休業",
      },
      services: {
        title: "サービス一覧",
        tv: {
          title: "CRYSTA液晶テレビの修理",
          description:
            "CRYSTA液晶テレビシリーズの故障診断・修理サービス。画面表示、電源、基板の修理に対応いたします。",
        },
        airPurifier: {
          title: "ピュアブリーズ空気清浄機のメンテナンス",
          description:
            "フィルター交換、異音対応、センサー調整など。ピュアブリーズシリーズの定期メンテナンスもお任せください。",
        },
        microwave: {
          title: "電子レンジ・オーブンの修理",
          description:
            "加熱不良、ターンテーブル不具合、操作パネルの故障など。安全に配慮した専門修理をご提供します。",
        },
        printer: {
          title: "プリンター・コピー機のサービス",
          description:
            "紙詰まり、印刷品質の低下、給紙トラブルなど。オフィス機器の迅速な修理に対応いたします。",
        },
        parts: {
          title: "全モデルの部品販売",
          description:
            "純正交換部品をオンラインでご注文いただけます。フィルター、ランプ、ローラー、ケーブル等を取り揃えております。",
        },
      },
      news: {
        title: "お知らせ",
        newBadge: "NEW",
        items: [
          {
            date: "2006-03-15",
            title: "エクスプレス修理サービス開始",
            description:
              "お急ぎのお客様向けに、最短翌営業日対応のエクスプレス修理サービスを開始しました。",
            isNew: true,
          },
          {
            date: "2006-02-28",
            title: "部品カタログを更新しました",
            description:
              "ピュアブリーズシリーズおよびCRYSTAシリーズの新しい交換部品を追加しました。",
          },
          {
            date: "2006-01-10",
            title: "年末年始の営業時間のお知らせ",
            description:
              "12月29日〜1月3日は休業とさせていただきます。1月4日より通常営業いたします。",
          },
          {
            date: "2005-11-20",
            title: "ピュアブリーズサポート開始",
            description:
              "新製品「ピュアブリーズ」空気清浄機シリーズのアフターサービスを開始しました。",
          },
        ],
      },
    },
    footer: {
      copyright: "© 2005-2026 ヒカリ電機株式会社 カスタマーサービス部",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      company: "電機",
      companyName: "ヒカリ電機株式会社",
    },
    contact: {
      title: "お問い合わせ",
      description:
        "製品に関するご質問、修理のご依頼、その他ご不明な点がございましたら、下記フォームよりお気軽にお問い合わせください。",
      form: {
        name: "お名前",
        email: "メールアドレス",
        category: "お問い合わせ種別",
        categoryRepair: "修理について",
        categoryParts: "部品について",
        categoryWarranty: "保証について",
        categoryOther: "その他",
        message: "お問い合わせ内容",
        submit: "送信する",
        submitting: "送信中...",
      },
      success: "お問い合わせを受け付けました。担当者より順次ご連絡いたします。",
      error:
        "送信中にエラーが発生しました。しばらく経ってから再度お試しください。",
    },
    faq: {
      title: "よくあるご質問",
      search: "検索",
      searchPlaceholder: "キーワードで検索...",
      noResults: "該当する質問が見つかりませんでした。",
    },
    parts: {
      title: "部品カタログ",
      search: "検索",
      searchPlaceholder: "品番または名称で検索...",
      category: "カテゴリ",
      categoryAll: "すべて",
      partNumber: "品番",
      name: "名称",
      price: "価格",
      stock: "在庫状況",
      inStock: "在庫あり",
      lowStock: "残りわずか",
      outOfStock: "在庫なし",
      noResults: "該当する部品が見つかりませんでした。",
    },
    warranty: {
      title: "保証情報検索",
      description:
        "製品のシリアル番号を入力して、保証情報を確認できます。シリアル番号は製品本体または保証書に記載されています。",
      serialNumber: "シリアル番号",
      search: "検索",
      searching: "検索中...",
      noResults:
        "該当する製品が見つかりませんでした。シリアル番号をご確認ください。",
      productName: "製品名",
      purchaseDate: "購入日",
      warrantyExpires: "保証期限",
      status: "保証状況",
      active: "保証期間内",
      expired: "保証期間外",
      customerName: "登録者名",
      customerEmail: "メールアドレス",
    },
  },
  en: {
    header: {
      logo: "HIKARI",
      afterService: "After Service",
      home: "Home",
      faq: "FAQ",
      contact: "Contact",
      parts: "Parts Catalog",
      warranty: "Warranty",
      themeToggle: "Toggle Theme",
      menu: "Menu",
    },
    home: {
      hero: {
        title: "After Service Portal",
        subtitle:
          "One-stop service for Hikari Electric product repairs, maintenance, parts ordering, and warranty verification.",
        contactButton: "Contact Us",
        partsButton: "Parts Catalog",
      },
      contactInfo: {
        title: "Contact Information",
        phone: "Phone (Toll-free)",
        email: "Email",
        fax: "FAX",
        hours: "Business Hours",
        hoursWeekday: "Mon-Fri 9:00-18:30",
        hoursSaturday: "Sat 9:00-17:30",
        hoursClosed: "Closed on Sundays & Holidays",
      },
      services: {
        title: "Services",
        tv: {
          title: "CRYSTA LCD TV Repair",
          description:
            "Diagnostic and repair service for CRYSTA LCD TV series. We handle display, power, and circuit board repairs.",
        },
        airPurifier: {
          title: "PureBreeze Air Purifier Maintenance",
          description:
            "Filter replacement, noise troubleshooting, sensor adjustment, and more. Trust us with regular maintenance of your PureBreeze series.",
        },
        microwave: {
          title: "Microwave & Oven Repair",
          description:
            "Heating issues, turntable malfunctions, control panel failures, and more. We provide professional repairs with safety in mind.",
        },
        printer: {
          title: "Printer & Copier Service",
          description:
            "Paper jams, print quality issues, feeding problems, and more. We provide fast repairs for office equipment.",
        },
        parts: {
          title: "Parts Sales for All Models",
          description:
            "Order genuine replacement parts online. We stock filters, lamps, rollers, cables, and more.",
        },
      },
      news: {
        title: "News",
        newBadge: "NEW",
        items: [
          {
            date: "2006-03-15",
            title: "Express Repair Service Launched",
            description:
              "We have launched an express repair service with next-business-day response for customers who need urgent assistance.",
            isNew: true,
          },
          {
            date: "2006-02-28",
            title: "Parts Catalog Updated",
            description:
              "New replacement parts for PureBreeze and CRYSTA series have been added.",
          },
          {
            date: "2006-01-10",
            title: "Year-End Holiday Schedule",
            description:
              "We will be closed from December 29 to January 3. Regular business resumes on January 4.",
          },
          {
            date: "2005-11-20",
            title: "PureBreeze Support Launched",
            description:
              "After-service support for the new PureBreeze air purifier series has started.",
          },
        ],
      },
    },
    footer: {
      copyright: "© 2005-2026 Hikari Electric Co., Ltd. Customer Service Division",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      company: "Electric",
      companyName: "Hikari Electric Co., Ltd.",
    },
    contact: {
      title: "Contact Us",
      description:
        "If you have any questions about our products, repair requests, or any other inquiries, please feel free to contact us using the form below.",
      form: {
        name: "Name",
        email: "Email",
        category: "Category",
        categoryRepair: "Repair Inquiry",
        categoryParts: "Parts Inquiry",
        categoryWarranty: "Warranty Inquiry",
        categoryOther: "Other",
        message: "Message",
        submit: "Submit",
        submitting: "Submitting...",
      },
      success:
        "Your inquiry has been received. Our team will contact you shortly.",
      error:
        "An error occurred during submission. Please try again later.",
    },
    faq: {
      title: "Frequently Asked Questions",
      search: "Search",
      searchPlaceholder: "Search by keyword...",
      noResults: "No matching questions found.",
    },
    parts: {
      title: "Parts Catalog",
      search: "Search",
      searchPlaceholder: "Search by part number or name...",
      category: "Category",
      categoryAll: "All",
      partNumber: "Part No.",
      name: "Name",
      price: "Price",
      stock: "Stock Status",
      inStock: "In Stock",
      lowStock: "Low Stock",
      outOfStock: "Out of Stock",
      noResults: "No matching parts found.",
    },
    warranty: {
      title: "Warranty Information",
      description:
        "Enter your product's serial number to check warranty information. The serial number can be found on the product or warranty card.",
      serialNumber: "Serial Number",
      search: "Search",
      searching: "Searching...",
      noResults:
        "No product found. Please check your serial number.",
      productName: "Product Name",
      purchaseDate: "Purchase Date",
      warrantyExpires: "Warranty Expires",
      status: "Warranty Status",
      active: "Under Warranty",
      expired: "Expired",
      customerName: "Customer Name",
      customerEmail: "Email Address",
    },
  },
};
