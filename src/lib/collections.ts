export interface CollectionMeta {
  slug: string;
  titleMr: string;
  descMr: string;
}

export const COLLECTIONS_META: CollectionMeta[] = [
  {
    slug: "marathi-books",
    titleMr: "मराठी पुस्तके",
    descMr: "अभिजात कादंबऱ्या, कथासंग्रह व नामवंत मराठी लेखकांची पुस्तके.",
  },
  {
    slug: "english-books",
    titleMr: "इंग्रजी पुस्तके",
    descMr: "भारतीय व जागतिक इंग्रजी साहित्य, कादंबऱ्या व निबंध.",
  },
  {
    slug: "poetry",
    titleMr: "कविता व काव्यसंग्रह",
    descMr: "भावस्पर्शी कवितासंग्रह, गझल व काव्यरचना.",
  },
  {
    slug: "biography",
    titleMr: "आत्मचरित्र व जीवनचरित्र",
    descMr: "महान विचारवंत, क्रांतिकारक व दिग्गजांचे जीवनपट.",
  },
  {
    slug: "history",
    titleMr: "ऐतिहासिक साहित्य",
    descMr: "मराठ्यांचा इतिहास, स्वातंत्र्यलढा व ऐतिहासिक महागाथा.",
  },
  {
    slug: "fiction",
    titleMr: "कथा व कादंबरी",
    descMr: "लोकप्रिय कादंबऱ्या, सामाजिक कथा व रहस्यकथा.",
  },
  {
    slug: "children",
    titleMr: "बालसाहित्य",
    descMr: "संस्कारक्षम व मनोरंजक बालकथा आणि सचित्र पुस्तके.",
  },
  {
    slug: "classics",
    titleMr: "अभिजात अभिमान ग्रंथ",
    descMr: "पिढ्यानपिढ्या जतन केलेल्या अमर व मोलाच्या कलाकृती.",
  },
];

const COLLECTION_MAP = new Map<string, CollectionMeta>(
  COLLECTIONS_META.map((c) => [c.slug, c])
);

export function getCollectionMeta(slug: string): CollectionMeta | undefined {
  return COLLECTION_MAP.get(slug);
}
