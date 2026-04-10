export type StockStatus = "in_stock" | "on_order" | "out_of_stock";

export type SparePart = {
  reference: string;
  name: string;
  category: string;
  productModel: string;
  price: number;
  stock: StockStatus;
};

export const categoryLabels: Record<string, string> = {
  televiseur: "テレビ",
  purificateur: "空気清浄機",
  microonde: "電子レンジ",
  copieur: "コピー機",
  hotte: "レンジフード",
};

export const categoryIcons: Record<string, string> = {
  televiseur: "📺",
  purificateur: "🌬️",
  microonde: "🍳",
  copieur: "🖨️",
  hotte: "🏠",
};

export const stockLabels: Record<StockStatus, string> = {
  in_stock: "在庫あり",
  on_order: "取り寄せ（2〜3週間）",
  out_of_stock: "在庫切れ",
};

export const parts: SparePart[] = [
  { reference: "FZ-Y30SFE", name: "交換用HEPAフィルター", category: "purificateur", productModel: "FU-Y30EU", price: 7200, stock: "in_stock" },
  { reference: "FZ-Y30DFE", name: "脱臭フィルター", category: "purificateur", productModel: "FU-Y30EU", price: 5120, stock: "in_stock" },
  { reference: "RRMCGA935WJSA", name: "CRYSTAリモコン", category: "televiseur", productModel: "LC-32/40/46LE600E", price: 4560, stock: "in_stock" },
  { reference: "RUNTKA397WJQZ", name: "LCD電源基板", category: "televiseur", productModel: "LC-32LE600E", price: 14240, stock: "on_order" },
  { reference: "GCOVPA206WRKZ", name: "電子レンジ回転皿", category: "microonde", productModel: "R-642BKW", price: 3520, stock: "in_stock" },
  { reference: "PCOVPA267WREZ", name: "回転リング", category: "microonde", productModel: "R-642BKW", price: 2000, stock: "in_stock" },
  { reference: "CCOVPA061WRKZ", name: "レンジフード活性炭フィルター", category: "hotte", productModel: "KD-66EW", price: 2880, stock: "on_order" },
  { reference: "LPHDA255WJKZ", name: "バックライトランプ", category: "televiseur", productModel: "LC-46LE600E", price: 12000, stock: "out_of_stock" },
  { reference: "UNT-Y1087DETZ", name: "ピュアブリーズイオン発生ユニット", category: "purificateur", productModel: "FU-Y30EU/KC-860E", price: 8800, stock: "in_stock" },
  { reference: "TINSEB272WJQZ", name: "給紙ローラー", category: "copieur", productModel: "MX-2610N", price: 5600, stock: "on_order" },
];
