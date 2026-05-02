export interface PropertyTypeOption {
  id: string;
  label: string;
}

export interface ApartmentTypeOption {
  id: string;
  name: string;
  class: string;
}

export const ROOM_OPTIONS: ReadonlyArray<string> = [
  '1',
  '1.5',
  '2',
  '2.5',
  '3',
  '3.5',
  '4',
  '4.5',
  '5',
  '5.5',
  '6+',
];

export const HOUSE_TYPE_OPTIONS: ReadonlyArray<PropertyTypeOption> = [
  { id: 'typeOption13', label: 'הכל' },
  { id: 'typeOption14', label: 'בית פרטי/קוטג׳' },
  { id: 'typeOption15', label: 'דו משפחתי' },
  { id: 'typeOption16', label: 'משק חקלאי/נחלה' },
  { id: 'typeOption17', label: 'משק עזר' },
];

export const OTHER_TYPE_OPTIONS: ReadonlyArray<PropertyTypeOption> = [
  { id: 'typeOption18', label: 'מגרשים' },
  { id: 'typeOption19', label: 'דיור מוגן' },
  { id: 'typeOption20', label: 'בניין מגורים' },
  { id: 'typeOption21', label: 'מחסן' },
  { id: 'typeOption22', label: 'חניה' },
  { id: 'typeOption23', label: 'קב׳ רכישה/זכות לנכס' },
  { id: 'typeOption24', label: 'כללי' },
];

export const APARTMENT_TYPE_OPTIONS: ReadonlyArray<ApartmentTypeOption> = [
  { id: 'typeOption1', name: 'הכל', class: 'select-all' },
  { id: 'typeOption2', name: 'דירה', class: '' },
  { id: 'typeOption3', name: 'דירת גן', class: '' },
  { id: 'typeOption4', name: 'גג/פנטהאוז', class: '' },
  { id: 'typeOption5', name: 'דופלקס', class: '' },
  { id: 'typeOption6', name: 'תיירות ונופש', class: '' },
  { id: 'typeOption7', name: 'מרתף/פרטר', class: '' },
  { id: 'typeOption8', name: 'טריפלקס', class: '' },
  { id: 'typeOption9', name: 'יחידת דיור', class: '' },
  { id: 'typeOption10', name: 'החלפת דירות', class: '' },
  { id: 'typeOption11', name: 'סאבלט', class: '' },
  { id: 'typeOption12', name: 'סטודיו/לופט', class: '' },
];

export const TYPE_LABEL_MAP: Readonly<Record<string, string>> = {
  typeOption1: 'הכל',
  typeOption2: 'דירה',
  typeOption3: 'דירת גן',
  typeOption4: 'גג/פנטהאוז',
  typeOption5: 'דופלקס',
  typeOption6: 'תיירות ונופש',
  typeOption7: 'מרתף/פרטר',
  typeOption8: 'טריפלקס',
  typeOption9: 'יחידת דיור',
  typeOption10: 'החלפת דירות',
  typeOption11: 'סאבלט',
  typeOption12: 'סטודיו/לופט',
  typeOption13: 'הכל',
  typeOption14: 'בית פרטי/קוטג׳',
  typeOption15: 'דו משפחתי',
  typeOption16: 'משק חקלאי/נחלה',
  typeOption17: 'משק עזר',
  typeOption18: 'מגרשים',
  typeOption19: 'דיור מוגן',
  typeOption20: 'בניין מגורים',
  typeOption21: 'מחסן',
  typeOption22: 'חניה',
  typeOption23: 'קב׳ רכישה/זכות לנכס',
  typeOption24: 'כללי',
};
