export type ProductRegistration = {
  serialNumber: string;
  productName: string;
  productModel: string;
  purchaseDate: string;
  warrantyEnd: string;
  customerName: string;
  customerEmail: string;
};

export const registrations: ProductRegistration[] = [
  {
    serialNumber: "SN-2005-00142",
    productName: "CRYSTA LC-32LE600E",
    productModel: "LC-32LE600E",
    purchaseDate: "2005-06-15",
    warrantyEnd: "2007-06-15",
    customerName: "Yamada Taro",
    customerEmail: "yamada@example.com",
  },
  {
    serialNumber: "SN-2005-00287",
    productName: "PureBreeze FU-Y30EU",
    productModel: "FU-Y30EU",
    purchaseDate: "2005-09-20",
    warrantyEnd: "2007-09-20",
    customerName: "Suzuki Hanako",
    customerEmail: "suzuki@example.com",
  },
];
