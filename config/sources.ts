import type { Messages } from 'next-intl'

export interface Source {
  id: keyof Messages['sources']['titles']
  url: string
}

export const SOURCE_GROUPS: { key: 'data' | 'reports' | 'reporting'; items: Source[] }[] = [
  {
    key: 'data',
    items: [
      { id: 'iom-mmp-data', url: 'https://missingmigrants.iom.int/downloads' },
      {
        id: 'unhcr-global-trends-2025',
        url: 'https://www.unhcr.org/sites/default/files/2026-06/global-trends-report-2025.pdf',
      },
      {
        id: 'unhcr-global-report-syria-2025',
        url: 'https://www.unhcr.org/sites/default/files/2026-06/global-report-2025-situation-overview-syria.pdf',
      },
      {
        id: 'unhcr-italy-sea-arrivals-2016',
        url: 'https://data.unhcr.org/en/documents/download/53099',
      },
      {
        id: 'eurostat-ukraine-temporary-protection',
        url: 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250910-1',
      },
      {
        id: 'euaa-asylum-report-2026',
        url: 'https://www.euaa.europa.eu/asylum-report-2026/box-4-temporary-protection-displaced-persons-ukraine',
      },
      { id: 'open-meteo-era5', url: 'https://open-meteo.com/en/docs/historical-weather-api' },
      {
        id: 'bpb-asylantraege',
        url: 'https://www.bpb.de/gesellschaft/migration/flucht/265708/asylantraege-und-asylsuchende',
      },
      {
        id: 'bamf-migrationsbericht-2015',
        url: 'https://www.bamf.de/SharedDocs/Anlagen/DE/Forschung/Migrationsberichte/migrationsbericht-2015.pdf',
      },
    ],
  },
  {
    key: 'reports',
    items: [
      { id: 'bvmn-context', url: 'https://borderviolence.eu/introduction-to-context' },
      {
        id: 'mmc-bosnia-2026',
        url: 'https://mixedmigration.org/resources/western-balkans-refugees-migrants-bosnia-and-herzegovina-2025/',
      },
      {
        id: 'icmpd-2015-review',
        url: 'https://www.icmpd.org/file/download/59411/file/2015%2520in%2520review_Chronology%2520of%2520events%2520and%2520policy%2520responses.pdf',
      },
      {
        id: 'eca-greece-italy-2019',
        url: 'https://www.eca.europa.eu/lists/ecadocuments/insr19_24/insr_migration_management_en.pdf',
      },
      {
        id: 'unicef-fyrom-serbia-2015',
        url: 'https://unicefusa.org/press/rising-numbers-women-and-children-pass-through-former-yugoslav-republic-macedonia-and-serbia',
      },
      {
        id: 'ecre-western-balkans-2015',
        url: 'https://ecre.org/solidarity-initiatives-in-western-balkans-but-lack-of-a-sustainable-response-ecre-brief',
      },
      {
        id: 'osw-balkan-route-2015',
        url: 'https://www.osw.waw.pl/en/publikacje/analyses/2015-10-21/balkan-migration-route-following-closure-hungarian-croatian-border',
      },
      {
        id: 'mirovni-sentilj-2015',
        url: 'https://www.mirovni-institut.si/en/second-report-from-sentilj/',
      },
      {
        id: 'european-council-eu-turkey',
        url: 'https://www.consilium.europa.eu/en/press/press-releases/2016/03/18/eu-turkey-statement/',
      },
      {
        id: 'amnesty-traiskirchen-2015',
        url: 'https://www.amnesty.at/media/1929/endergebnisse-der-amnesty-international-research-mission-in-traiskirchen.pdf',
      },
    ],
  },
  {
    key: 'reporting',
    items: [
      {
        id: 'vice-stanic-2020',
        url: 'https://www.vice.com/de/article/gefluchtete-balkan-bosnien-herzegowina-balkanroute/',
      },
      {
        id: 'nbc-october-arrivals',
        url: 'https://www.nbcnews.com/storyline/europes-border-crisis/migrant-crisis-october-arrivals-nearly-equal-2014-total-unhcr-says-n455601',
      },
      { id: 'unhcr-lesvos-2015', url: 'https://data.unhcr.org/en/news/12822' },
      {
        id: 'viennaat-a4-tragedy',
        url: 'https://www.vienna.at/refugee-drama-on-the-a4-still-shakes-10-years-later/9591164',
      },
      {
        id: 'salzburg24-a4',
        url: 'https://www.salzburg24.at/news/welt/fluechtlingsdrama-auf-a4-drei-schockierende-erkenntnisse-art-97783',
      },
      {
        id: 'quartz-berlin-2016',
        url: 'https://qz.com/578018/berlins-refugee-services-are-becoming-a-bureaucratic-nightmare',
      },
      {
        id: 'thelocal-lageso-boss',
        url: 'https://www.thelocal.de/20151210/berlin-refugee-boss-leaves-in-disgrace',
      },
      { id: 'boell-lageso', url: 'https://www.boell.de/de/2015/12/12/nachts-vor-dem-lageso' },
      {
        id: 'tovima-idomeni-10000',
        url: 'https://www.tovima.gr/2016/03/02/international/pressure-mounts-as-nearly-10-000-refugees-gather-at-idomeni/',
      },
      {
        id: 'jakarta-post-closed-border',
        url: 'https://www.thejakartapost.com/news/2016/03/09/despair-confusion-greece-refugees-face-closed-border',
      },
      {
        id: 'euronews-lipa-fire',
        url: 'https://www.euronews.com/my-europe/2020/12/23/huge-fire-breaks-out-at-lipa-migrant-camp-near-bosnia-s-border-with-croatia',
      },
      {
        id: 'n1-iom-lipa',
        url: 'https://n1info.ba/english/news/a497755-IOM-Head-in-BiH-A-group-of-migrants-set-fire-to-the-Lipa-migrant-camp',
      },
      {
        id: 'statewatch-lampedusa',
        url: 'https://www.statewatch.org/news/2017/october/mediterranean-italy-marks-anniversary-of-lampedusa-tragedy-following-weekend-rescues-of-over-1000-people',
      },
      {
        id: 'newarab-syria-returns',
        url: 'https://www.newarab.com/news/around-13-million-syrian-refugees-returned-2025-unhcr?amp=1',
      },
      {
        id: 'n1-saborsko-mine',
        url: 'https://n1info.hr/english/news/one-migrant-killed-more-injured-in-landmine-blast-near-croatia-bosnia-border',
      },
      { id: 'epp-bosnia-mines', url: 'https://www.europeanpressprize.com/?p=29553' },
      {
        id: 'icrc-evros',
        url: 'https://www.icrc.org/en/document/tragedy-evros-perilous-river-crossing-greece',
      },
      {
        id: 'peninsula-croatia-snow',
        url: 'https://thepeninsulaqatar.com/article/16/01/2019/Croatia-police-save-15-migrants-from-snow-and-cold',
      },
      {
        id: 'n1-drina-boat',
        url: 'https://n1info.ba/english/news/migrant-boat-capsizes-on-drina-river-serbian-and-bosnian-police-launch-search-operation',
      },
      {
        id: 'aljazeera-moria-fire',
        url: 'https://www.aljazeera.com/news/2020/9/9/thousands-of-refugees-homeless-after-fire-destroys-moria-camp',
      },
      {
        id: 'globalvoices-train-of-hope',
        url: 'https://globalvoices.org/2015/11/16/train-of-hope-refugees/',
      },
      {
        id: 'viennaat-syrian-asylum',
        url: 'https://www.vienna.at/syrians-have-filed-over-125000-asylum-applications-in-austria-since-2015/9580601',
      },
      {
        id: 'derstandard-asyl-2015',
        url: 'https://www.derstandard.at/story/2000028877483/90-000-asylantraege-im-jahr-2015',
      },
      {
        id: 'thelocal-tempelhof',
        url: 'https://www.thelocal.de/20160122/berlin-mulls-plans-to-turn-historic-airport-into-germanys-biggest-refugee-home',
      },
      {
        id: 'peninsula-idomeni-evacuation',
        url: 'https://thepeninsulaqatar.com/article/24/05/2016/Greece-starts-evacuating-squalid-Idomeni-migrant-camp',
      },
      {
        id: 'tovima-idomeni-evacuation',
        url: 'https://www.tovima.gr/2016/05/26/international/idomeni-refugee-camp-evacuation-operation-continues/',
      },
      {
        id: 'rferl-hungary-croatia',
        url: 'https://www.rferl.org/a/hungary-close-border-croatia-migrants-eu/27310195.html',
      },
      {
        id: 'euobserver-croatia-buses',
        url: 'https://euobserver.com/11404/croatia-puts-migrants-on-buses-to-hungary/',
      },
      {
        id: 'tcn-slavonski-brod',
        url: 'https://total-croatia-news.com/news/transit-centre-in-slavonski-brod-ready-for-first-refugees/',
      },
      {
        id: 'intellinews-western-balkans-2018',
        url: 'https://www.intellinews.com/migrant-flow-to-western-balkans-intensifies-in-2018-143131/',
      },
      {
        id: 'n1-bosnia-croatia-border-2018',
        url: 'https://n1info.hr/english/news/a329866-EC-estimate-Some-4000-migrants-near-Bosnia-Croatia-border/',
      },
      {
        id: 'tovima-54341-greece',
        url: 'https://www.tovima.gr/2016/05/09/international/latest-estimate-indicates-54-341-refugees-currently-in-greece/',
      },
      {
        id: 'greekreporter-un-greece-entry',
        url: 'https://greekreporter.com/2015/07/02/un-report-greece-is-main-entry-county-for-refugees-and-migrants-travelling-to-europe/',
      },
      { id: 'un-news-million-2015', url: 'https://news.un.org/en/node/519142' },
      {
        id: 'business-standard-million',
        url: 'https://www.business-standard.com/article/pti-stories/over-1-million-arrivals-in-europe-by-sea-unhcr-115123000668_1.html',
      },
      {
        id: 'euronews-traiskirchen',
        url: 'https://www.euronews.com/2015/08/04/austria-overwhelmed-refugee-centre-closes-to-new-arrivals',
      },
      {
        id: 'voa-croatia-denies-2018',
        url: 'https://voanews.com/a/croatia-denies-abusing-migrants-at-bosnian-border-/4702933.html',
      },
      {
        id: 'n1-minister-denies-2019',
        url: 'https://n1info.hr/english/news/a372255-Minister-denies-allegations-of-sending-migrants-illegally-back-to-Bosnia',
      },
      {
        id: 'n1-officers-suspended-2021',
        url: 'https://n1info.ba/english/news/three-croatian-riot-officers-suspended-over-violent-push-backs-of-migrants',
      },
      {
        id: 'thenational-croatia-admits-2021',
        url: 'https://thenationalnews.com/world/uk-news/2021/10/08/croatia-admits-for-first-time-the-violent-pushback-of-migrants',
      },
    ],
  },
]

const SOURCES_BY_ID = new Map(
  SOURCE_GROUPS.flatMap(group => group.items).map(item => [item.id, item])
)

export function getSource(id: Source['id']): Source | undefined {
  return SOURCES_BY_ID.get(id)
}
