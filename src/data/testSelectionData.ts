import { ActiveTab } from '../types';

export interface ClinicalPathway {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  purpose: string;
  initialScreeningTests: Array<{ testId: string; label: string; rationale: string }>;
  confirmatoryAndMonitoringTests: Array<{ testId: string; label: string; rationale: string }>;
  distinctionNote: string;
  redFlags?: string;
  calculatorLink?: { tab: ActiveTab; label: string };
}

export const CLINICAL_PATHWAYS: ClinicalPathway[] = [
  {
    id: 'iron-deficiency-anemia',
    title: 'Demir Eksikliği ve Anemi Değerlendirmesi',
    shortTitle: 'Demir Eksikliği / Anemi',
    category: 'Hematoloji & Beslenme',
    purpose: 'Gerçek demir deposu azalmasını kronik hastalık anemisi ve fonksiyonel eksiklikten ayırmak.',
    initialScreeningTests: [
      { testId: 'ferritin', label: 'Ferritin', rationale: 'Enflamasyon yokluğunda vücut demir depolarının en duyarlı göstergesi.' },
      { testId: 'crp', label: 'CRP', rationale: 'Ferritinin akut faz yanıtı olarak yalancı yükselip yükselmediğini kontrol etmek için.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'demir', label: 'Serum Demiri', rationale: 'Tek başına günlük dalgalanma gösterir; TDBK ve TSAT ile birlikte değerlendirilir.' },
      { testId: 'tdbk', label: 'TDBK (TIBC)', rationale: 'Demir eksikliğinde karaciğer transferrin sentezini artırdığı için yükselir.' },
      { testId: 'transferrin-sat', label: 'Transferrin Satürasyonu (TSAT)', rationale: 'Enflamasyon eşlik eden olgularda <%20 fonksiyonel eksikliği destekler.' },
      { testId: 'b12', label: 'B12 & Folat', rationale: 'Eşlik eden makrositik/mikst beslenme eksikliklerini taramak için.' },
    ],
    distinctionNote:
      'Tarama için tam kan sayımı + Ferritin (+ enflamasyon şüphesinde CRP) ilk basamaktır; tek başına serum demiri ile tanı konmaz veya tedavi izlenmez.',
    redFlags: 'Açıklanamayan demir eksikliği anemisi (özellikle ileri yaş veya erkek hastalarda) gastrointestinal kanama/GGK (FIT) araştırması gerektirir.',
    calculatorLink: { tab: 'hesaplayicilar', label: 'TSAT Hesaplayıcıya Git' },
  },
  {
    id: 'diabetes-glycemic',
    title: 'Diyabet ve Glisemik Durum Değerlendirmesi',
    shortTitle: 'Diyabet & Glisemi',
    category: 'Endokrin & Metabolizma',
    purpose: 'Prediyabet/diyabet taraması, tanı doğrulaması ve 3 aylık metabolik kontrol takibi.',
    initialScreeningTests: [
      { testId: 'glukoz', label: 'Açlık Plazma Glukozu', rationale: '8–12 saat gece açlığı sonrası anlık bazal glukoz düzeyi.' },
      { testId: 'hba1c', label: 'HbA1c', rationale: 'Son 2–3 aylık ortalama glisemiyi yansıtır; açlık gerektirmez.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'tokluk-glukoz', label: '75g OGTT / 2. Saat Glukoz', rationale: 'Açlık ve HbA1c uyumsuzsa veya gestasyonel diyabet taramasında.' },
      { testId: 'idrar-protein', label: 'İdrar Albümin / Kreatinin (uACR)', rationale: 'Diyabetik nefropati açısından yıllık mikrovasküler tarama.' },
      { testId: 'c-peptid', label: 'C-Peptid', rationale: 'Endojen insülin rezervini ve Tip 1 / Tip 2 ayrımını desteklemek için.' },
    ],
    distinctionNote:
      'Tarama ile tanı doğrulama farklıdır: Asemptomatik bireyde yüksek çıkan tek açlık glukozu veya HbA1c aynı ya da başka bir doğrulama testiyle teyit edilmeden kesin tanı konmaz (ADA 2025). HOMA-IR rutin tanı testi değildir.',
    redFlags: 'Poliüri, polidipsi, hızlı kilo kaybı veya idrarda/kanda keton varlığında yüksek glukoz diyabetik ketoasidoz açısından acil değerlendirme gerektirir.',
    calculatorLink: { tab: 'hesaplayicilar', label: 'HOMA-IR & Osmolalite Hesaplayıcıları' },
  },
  {
    id: 'liver-biochemistry',
    title: 'Karaciğer Biyokimyası Bozukluğu (Hepatoselüler vs Kolestatik)',
    shortTitle: 'Karaciğer Enzimleri',
    category: 'Hepatobiliyer Sistem',
    purpose: 'Hasarın karaciğer parankim hücresinden mi (ALT/AST) yoksa safra yollarından mı (ALP/GGT) kaynaklandığını ayırmak.',
    initialScreeningTests: [
      { testId: 'alt', label: 'ALT (SGPT)', rationale: 'Karaciğer hücresi (hepatosit) hasarına görece en özgül transaminaz.' },
      { testId: 'ast', label: 'AST (SGOT)', rationale: 'Karaciğer ve kas dokusunda bulunur; ALT ile oranı etiyoloji ipucu verir.' },
      { testId: 'alp', label: 'ALP', rationale: 'Safra yolu tıkanıklığı (kolestaz) ve kemik döngüsünde yükselir.' },
      { testId: 'total-bilirubin', label: 'Total & Direkt Bilirubin', rationale: 'Hemolitik vs hepatik vs tıkanma sarılığı ayrımı.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'ggt', label: 'GGT', rationale: 'Yüksek ALP’nin kemikten değil safra yollarından geldiğini doğrular.' },
      { testId: 'albumin', label: 'Albümin', rationale: 'Karaciğerin sentez (protein üretim) kapasitesini gösterir.' },
      { testId: 'ck', label: 'Kreatin Kinaz (CK)', rationale: 'İzole AST/ALT yüksekliğinde yoğun egzersiz/kas kaynaklı yalancı karaciğer şüphesini dışlar.' },
    ],
    distinctionNote:
      'ALT yüksekliği akut hasarı, albümin/INR ise karaciğerin gerçek sentez rezervini gösterir. Hafif enzim yüksekliği tekrarlanmadan ve ilaç/takviye/egzersiz sorgulanmadan kronik hastalık sayılmaz.',
    redFlags: 'Ani sarılık, koagülopati (INR uzaması), bilinç değişikliği/ensefalopati veya amonyak artışı akut karaciğer yetmezliği açısından acil müdahale gerektirir.',
  },
  {
    id: 'kidney-evaluation',
    title: 'Böbrek Fonksiyonu ve Albüminüri Değerlendirmesi',
    shortTitle: 'Böbrek & eGFR',
    category: 'Nefroloji',
    purpose: 'Süzme kapasitesini (eGFR) ve glomerüler bariyer bütünlüğünü (uACR) birlikte ölçmek.',
    initialScreeningTests: [
      { testId: 'kreatinin', label: 'Serum Kreatinin', rationale: 'Standart başlangıç filtrasyon belirteci.' },
      { testId: 'egfr', label: 'eGFR (2021 CKD-EPI)', rationale: 'Yaş ve cinsiyete göre düzeltilmiş tahmini filtrasyon hızı.' },
      { testId: 'idrar-protein', label: 'İdrar Albümin/Kreatinin (uACR)', rationale: 'eGFR normal olsa bile erken böbrek hasarını yakalar.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'sistatin-c', label: 'Sistatin C', rationale: 'Kas kütlesi çok düşük veya çok yüksek kişilerde eGFR’yi doğrulamak için (KDIGO 2024).' },
      { testId: 'potasyum', label: 'Potasyum & Bikarbonat', rationale: 'Böbreğin elektrolit ve asit-baz dengeleme kapasitesini izlemek için.' },
      { testId: '24s-idrar-protein', label: '24 Saatlik İdrar Proteini', rationale: 'Belirgin proteinüri kantifikasyonu ve tedavi takibi gerektiğinde.' },
    ],
    distinctionNote:
      'Kronik böbrek hastalığı tanısı için eGFR <60 veya albüminüri bulgusunun geçici değil en az 3 ay süreklilik göstermesi gerekir; tek ölçümden önce hidrasyon/et/egzersiz dışlanır.',
    redFlags: 'Kreatininin saatler-günler içinde keskin yükselişi, anüri/oligüri, hiperkalemi (>6.0 mmol/L) veya ağır metabolik asidoz acil akut böbrek hasarı değerlendirmesi gerektirir.',
    calculatorLink: { tab: 'hesaplayicilar', label: '2021 CKD-EPI Cr & Cr-Cys Hesaplayıcı' },
  },
  {
    id: 'thyroid-dysfunction',
    title: 'Tiroid Fonksiyon Bozuklukları',
    shortTitle: 'Tiroid (TSH / sT4)',
    category: 'Endokrinoloji',
    purpose: 'Birincil hipotiroidi/hipertiroidi taramasını otoimmün etiyoloji ve non-tiroidal etkilerden ayırmak.',
    initialScreeningTests: [
      { testId: 'tsh', label: 'TSH', rationale: 'Tiroid fonksiyonları için en duyarlı ilk basamak tarama testi.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'serbest-t4', label: 'Serbest T4 (sT4)', rationale: 'TSH bozuksa aşikar vs subklinik tiroid hastalığı ayrımı ve levotiroksin/antitiroid takibi.' },
      { testId: 'serbest-t3', label: 'Serbest T3 (sT3)', rationale: 'TSH baskılı ve sT4 normalse T3 tirotoksikozunu değerlendirmek için.' },
      { testId: 'anti-tpo', label: 'Anti-TPO', rationale: 'Hipotiroidide Haşimato otoimmünitesini araştırmak için (rutin tekrarı genellikle gerekmez).' },
    ],
    distinctionNote:
      'Asemptomatik taramada TSH tek başına ilk adımdır; her seferinde sT3 ve antikorların eklenmesi klinik yarar sağlamaz. Biyotin takviyesi immünoassayleri bozabileceği için testten önce sorgulanmalıdır.',
    redFlags: 'Yüksek ateş, taşikardi, ajitasyon ile seyreden ağır tirotoksikoz (tiroid fırtınası) veya ağır hipotermi/bradikardili miksödem koması acil tıbbi durumdur.',
  },
  {
    id: 'calcium-phosphate',
    title: 'Kalsiyum, Fosfor ve D Vitamini Metabolizması',
    shortTitle: 'Kalsiyum & PTH',
    category: 'Kemik & Mineral',
    purpose: 'Albümin etkisinden arındırılmış gerçek kalsiyum durumunu PTH ve D vitamini ekseninde yorumlamak.',
    initialScreeningTests: [
      { testId: 'kalsiyum', label: 'Total Kalsiyum', rationale: 'Başlangıç taraması; mutlaka serum albümin ile birlikte yorumlanır.' },
      { testId: 'albumin', label: 'Albümin', rationale: 'Payne formülüyle albümin düzeltmesi yapmak için.' },
      { testId: 'fosfor', label: 'Fosfor (Fosfat)', rationale: 'Hiperparatiroidi ile D vitamini eksikliğini/KBH-MBD’yi ayırmada.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'iyonize-kalsiyum', label: 'İyonize Kalsiyum', rationale: 'Asit-baz bozukluğu, kritik hastalık veya düzeltilmiş kalsiyum şüphesinde altın standart.' },
      { testId: 'pth', label: 'Parathormon (PTH)', rationale: 'Kalsiyum bozukluğunun paratiroid bağımlı mı yoksa bağımsız mı olduğunu netleştirir.' },
      { testId: 'd-vitamini', label: '25(OH) D Vitamini', rationale: 'Yüksek PTH’nin sekonder nedenini dışlamak ve riskli grupta durum değerlendirmesi için.' },
    ],
    distinctionNote:
      'Total kalsiyum düşük veya yüksek çıktığında ilk adım albümin düzeltmesi veya iyonize kalsiyum doğrulamasıdır; ardından eşzamanlı PTH ve fosfor bakılır.',
    redFlags: 'Şiddetli hiperkalsemi (>14 mg/dL, konfüzyon/dehidrasyon) veya tetani/laringospazm/QT uzaması eşlik eden akut hipokalsemi acil müdahale gerektirir.',
    calculatorLink: { tab: 'hesaplayicilar', label: 'Düzeltilmiş Kalsiyum Hesaplayıcı' },
  },
  {
    id: 'dyslipidemia',
    title: 'Dislipidemi ve Kardiyometabolik Risk Değerlendirmesi',
    shortTitle: 'Lipid & Damar Riski',
    category: 'Kardiyovasküler Önleme',
    purpose: 'Aterojenik lipoprotein yükünü ölçmek (LDL-K, Non-HDL, ApoB) ve genetik riski tanımlamak.',
    initialScreeningTests: [
      { testId: 'ldl', label: 'LDL-Kolesterol', rationale: 'Lipid düşürücü tedavide birincil hedef lipoprotein.' },
      { testId: 'hdl', label: 'HDL-Kolesterol', rationale: 'Risk skorlaması ve Non-HDL hesaplaması için bileşen.' },
      { testId: 'trigliserid', label: 'Trigliserid', rationale: 'Kalıntı partiküller ve pankreatit riski (çok yüksek düzeylerde) takibi.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'non-hdl', label: 'Non-HDL Kolesterol', rationale: 'Tüm aterojenik partikülleri (LDL+VLDL+IDL+Lp(a)) yansıtır; açlık gerektirmez.' },
      { testId: 'lp-a', label: 'Lipoprotein(a) / ApoB', rationale: 'Erken aile öyküsünde ömür boyu 1 kez Lp(a) taraması veya yüksek TG’de ApoB doğrulaması.' },
    ],
    distinctionNote:
      'EAS/EFLM 2016 uzlaşısına göre rutin lipid profili açlık gerektirmez; yalnızca trigliserid >440 mg/dL çıkarsa aç karnına tekrar önerilir. Tek başına yüksek HDL yüksek riski otomatik sıfırlamaz.',
    redFlags: 'Trigliserid >885 mg/dL (>10 mmol/L) üzerinde akut pankreatit riski keskin arttığından hızlı tıbbi yönetim gerektirir.',
    calculatorLink: { tab: 'hesaplayicilar', label: 'Non-HDL Hesaplayıcıya Git' },
  },
  {
    id: 'cardiac-myocardial',
    title: 'Miyokard Hasarı ve Kalp Yetmezliği Değerlendirmesi',
    shortTitle: 'Kardiyak Belirteçler',
    category: 'Acil & Kardiyoloji',
    purpose: 'Kardiyak nekrozu (hs-Troponin) ve ventriküler gerilimi (NT-proBNP) uygun klinik senaryoda ayırt etmek.',
    initialScreeningTests: [
      { testId: 'troponin', label: 'Yüksek Duyarlıklı Troponin (hs-cTnI/T)', rationale: 'Miyokard hasarının seri yükseliş/düşüş dinamikleriyle ana belirteci.' },
      { testId: 'nt-probnp', label: 'NT-proBNP / BNP', rationale: 'Nefes darlığının kardiyak kalp yetmezliği kökenini destekleme veya dışlamada.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'ck-mb', label: 'CK / CK-MB', rationale: 'Yalnızca hs-Troponin bulunmadığında veya ek kas hasarı ayrımında.' },
      { testId: 'kreatinin', label: 'Kreatinin / eGFR', rationale: 'Böbrek fonksiyonu azaldığında bazal Troponin ve NT-proBNP klirensi etkilendiği için.' },
    ],
    distinctionNote:
      'Troponin yüksekliği sadece tip 1 kalp krizi değil miyokardit, sepsis, pulmoner emboli ve böbrek yetmezliğinde de görülebilir; seri artış-düşüş kinetiği ve EKG ile yorumlanır.',
    redFlags: 'ACİL UYARI: Göğüs ağrısı, sırt/kol/çene yayılımı, soğuk terleme veya ani nefes darlığı varsa online bilgi yerine derhal 112 / Acil Servis başvurusu yapılmalıdır!',
  },
  {
    id: 'endocrine-red-flags',
    title: 'Endokrin Kırmızı Bayraklar ve Sirkadiyen Zamanlama',
    shortTitle: 'Endokrin & Hormon',
    category: 'Endokrinoloji',
    purpose: 'Yanlış zamanlı hormon testleriyle oluşabilecek gereksiz kaygı ve ileri tetkikleri önlemek.',
    initialScreeningTests: [
      { testId: 'kortizol', label: 'Sabah 08:00 Kortizolü', rationale: 'Adrenal eksen bazal değerlendirmesi yalnızca sabah zirvesinde anlamlıdır.' },
      { testId: 'prolaktin', label: 'Dinlenmiş Prolaktin', rationale: 'Uyandıktan 2–3 saat sonra sakin dinlenme ardından.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'acth', label: 'ACTH (Soğuk Zincir)', rationale: 'Sabah kortizol anormalliğinin hipofiz vs adrenal kökenini ayırmak için.' },
      { testId: 'beta-hcg', label: 'Beta-hCG', rationale: 'Üreme çağında sekonder amenore/hormonal değişikliklerde gebeliği ilk sırada dışlamak için.' },
    ],
    distinctionNote:
      'Öğleden sonra alınan kortizolün düşük veya uyanır uyanmaz stresle alınan prolaktinin hafif yüksek çıkması tek başına patoloji sayılmaz.',
    redFlags: 'Şiddetli hipotansiyon, hiponatremi, hiperkalemi ve hipoglisemi birlikteliğinde adrenal kriz şüphesi acil müdahale gerektirir.',
  },
  {
    id: 'isolated-unexpected-abnormality',
    title: 'Asemptomatik Kişide Beklenmedik İzole Anormallik',
    shortTitle: 'Beklenmedik İzole Sonuç',
    category: 'Laboratuvar Doğrulama',
    purpose: 'Klinik şikayeti olmayan kişide tek bir aykırı sonucun gerçek patoloji mi yoksa interferans/pre-analitik hata mı olduğunu çözmek.',
    initialScreeningTests: [
      { testId: 'potasyum', label: 'K+ / Hemoliz Kontrolü', rationale: 'Semptomsuz hiperkalemide hemoliz ve uzun turnike en sık nedendir.' },
      { testId: 'tsh', label: 'TSH (Biyotin Sorgusu)', rationale: 'Yüksek doz biyotin immünoassay interferansı açısından.' },
    ],
    confirmatoryAndMonitoringTests: [
      { testId: 'kreatinin', label: 'Tekrar Ölçüm + eGFR', rationale: 'Referans aralığının tanım gereği sağlıklıların %5’ini dışarıda bıraktığını hatırlayarak standardize koşulda doğrulama.' },
    ],
    distinctionNote:
      'Referans aralıkları istatistiksel olarak sağlıklı popülasyonun orta %95’ini kapsar; çoklu panelde tesadüfen bir testin sınır dışı çıkma olasılığı yüksektir. İlk adım numune kalitesini (HIL/biyotin/açlık/egzersiz) sorgulamaktır.',
  },
];
