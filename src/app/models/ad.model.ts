export type Ad = {
    id: string,
    location: string,
    street: string,
    houseNumber: string,
    floor: string,
    totalFloors: number,
    onPillars: boolean,
    neighborhood: string;
    area: string;
    type: string;
    condition: string;
    directions: number;
    view: number;
    rearProperty: boolean;
    updates: boolean;
    numOfRooms: string;
    bathrooms: string;
    parking: string;
    balcony: string;
    propertyCharacteristics: string[];
    propertyDescription: string;
    numOfPayments: string;
    houseCommitteeFee: string;
    propertyTax: string;
    builtSquareMeters: string;
    gardenSquareMeters: string;
    totalSquareMeters: string;
    price: string;
    pricePerSquareMeter: string;
    entryDate: string;
    immediateEntry: string;
    isFlexible: string;
    isLongTerm: string;
    images: string[];
    videos: string[];
    packageType?: 'premium' | 'enhanced' | 'basic';
}

