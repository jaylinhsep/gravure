import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import manuals from '../data/machines/manuals.json';

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs');
  const taxonomyEntries = await getCollection('accessoryTaxonomy');
  const catalogs = await getCollection('accessories');

  const taxonomy = taxonomyEntries[0]?.data;
  const subCategories = taxonomy?.subCategories ?? [];

  const sectionLabels: Record<string, { vi: string; en: string }> = {
    general: { vi: 'Tài liệu kỹ thuật & Nguyên lý', en: 'Technical Manuals & Basics' },
    operation: { vi: 'Sửa lỗi & Khắc phục sự cố', en: 'Troubleshooting & Defects' },
    'sig-specific': { vi: 'Đặc thù SIG V7', en: 'SIG V7 Specifics' },
    'machines-eu': { vi: 'Máy Châu Âu (Tier-1)', en: 'European Presses' },
    'machines-jp-kr': { vi: 'Máy Nhật Bản & Hàn Quốc', en: 'Japan & Korea Presses' },
    'machines-tw-in': { vi: 'Máy Đài Loan & Ấn Độ', en: 'Taiwan & India Presses' },
    'machines-cn': { vi: 'Máy Trung Quốc', en: 'Chinese Presses' },
  };

  const docEntries = docs.map((doc) => {
    const isMachine = doc.data.section.startsWith('machines-');
    const machineId = isMachine ? doc.data.slugKey.split('/').pop() ?? '' : '';
    const manual = isMachine ? (manuals as Record<string, any>)[machineId] : null;
    const lang = doc.data.lang;
    const manualKeywords = manual
      ? [
          manual.hmi,
          manual.cylinderMount?.[lang] ?? '',
          manual.inkingSystem?.[lang] ?? '',
          manual.dryingSystem?.[lang] ?? '',
          manual.spliceSpec?.[lang] ?? '',
          ...(manual.subsystems ?? []).flatMap((z: any) => [
            z.title?.[lang] ?? '',
            z.part?.name?.[lang] ?? '',
            z.part?.spec ?? '',
            ...(z.wearItems?.[lang] ?? []),
          ]),
          ...(manual.troubleshooting ?? []).flatMap((ts: any) => [
            ts.symptom?.[lang] ?? '',
            ts.cause?.[lang] ?? '',
          ]),
        ].join(' ')
      : '';

    return {
      kind: isMachine ? 'machine' : 'doc',
      lang,
      title: doc.data.title,
      subtitle: doc.data.description,
      category: sectionLabels[doc.data.section]?.[lang] ?? doc.data.section,
      url: `/${lang}/docs/${doc.data.slugKey}/`,
      keywords: [
        doc.data.title,
        doc.data.description,
        doc.data.brand ?? '',
        doc.data.maxSpeed ?? '',
        doc.data.webWidth ?? '',
        doc.data.driveType ?? '',
        doc.data.slugKey,
        doc.data.keywords ?? '',
        ...(doc.data.searchTags ?? []),
        manualKeywords,
      ]
        .join(' ')
        .toLowerCase(),
    };
  });

  const subCatEntries = subCategories.flatMap((sc) =>
    (['vi', 'en'] as const).map((lang) => ({
      kind: 'accessory',
      lang,
      title: sc.title[lang],
      subtitle: sc.summary[lang],
      category: lang === 'vi' ? 'Phân mục Phụ kiện' : 'Accessory Sub-Category',
      url: `/${lang}/accessories/#${sc.id}`,
      keywords: `${sc.id} ${sc.title[lang]} ${sc.summary[lang]}`.toLowerCase(),
    }))
  );

  const itemEntries = catalogs.flatMap((cat) =>
    cat.data.items.flatMap((item) =>
      (['vi', 'en'] as const).map((lang) => ({
        kind: item.domain === 'spare-parts' ? 'spare-part' : 'accessory',
        lang,
        title: `${item.name[lang]} (${item.orderNo})`,
        subtitle: item.application[lang],
        category: `${cat.data.brand} · ${item.pageRef}`,
        url: `/${lang}/accessories/#${item.subCategory}`,
        keywords: `${item.orderNo} ${item.name[lang]} ${item.application[lang]} ${cat.data.brand} ${item.subCategory} ${item.specs.map((s) => `${s.label[lang]} ${s.value}`).join(' ')}`.toLowerCase(),
      }))
    )
  );

  const payload = [...docEntries, ...subCatEntries, ...itemEntries];

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
