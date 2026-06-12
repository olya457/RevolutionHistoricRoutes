import {images} from './assets';
import type {ArticleRoute} from '../types';

export const articles: ArticleRoute[] = [
  {
    id: 'french-revolution',
    title: 'French Revolution',
    year: '1789',
    summary:
      'The uprising that transformed France and inspired political change across Europe.',
    body: [
      'The French Revolution began in 1789 during a period of economic crisis, social inequality, and political dissatisfaction. Citizens challenged the authority of the monarchy and demanded representation. The storming of the Bastille became one of the defining moments of the movement. Revolutionary ideas quickly spread across France.',
      "The revolution transformed the country's political system and ended absolute monarchy. New concepts such as liberty, equality, and citizenship gained importance. The events inspired reform movements throughout Europe. Its influence continues to shape modern democratic societies.",
    ],
    image: images.FrenchRevolution,
  },
  {
    id: 'reign-of-terror',
    title: 'Reign Of Terror',
    year: '1793-1794',
    summary:
      'The radical phase of the French Revolution marked by political executions.',
    body: [
      'The Reign of Terror emerged during the most radical phase of the French Revolution. Revolutionary leaders sought to eliminate perceived enemies of the new republic. Thousands of people were arrested and executed. Political tensions reached unprecedented levels.',
      'The period remains one of the most controversial chapters of French history. It demonstrated both the power and dangers of revolutionary movements. Public executions became symbols of political instability. Historians continue to debate its long-term consequences.',
    ],
    image: images.ReignOfTerror,
  },
  {
    id: 'hungarian-revolution',
    title: 'Hungarian Revolution',
    year: '1956',
    summary:
      'A national uprising against Soviet influence and authoritarian rule.',
    body: [
      'The Hungarian Revolution began as a student-led movement demanding political reform and national sovereignty. Demonstrations quickly expanded throughout Budapest. Citizens called for democratic changes and an end to Soviet influence. The uprising gained widespread public support.',
      'Despite early successes, Soviet forces eventually suppressed the revolution. Thousands of people were killed or displaced. The events became a lasting symbol of resistance against authoritarian rule. Hungary later honored those who participated in the movement.',
    ],
    image: images.HungarianRevolution,
  },
  {
    id: 'velvet-revolution',
    title: 'Velvet Revolution',
    year: '1989',
    summary: 'A peaceful movement that ended communist rule in Czechoslovakia.',
    body: [
      'The Velvet Revolution was a peaceful political movement that ended communist rule in Czechoslovakia. Large demonstrations took place throughout Prague and other cities. Citizens demanded democratic reforms and greater freedoms. Public support grew rapidly.',
      'The movement succeeded without significant violence. Political leaders negotiated a peaceful transition of power. Democratic institutions were established shortly afterward. The revolution became an example of nonviolent political change.',
    ],
    image: images.VelvetRevolution,
  },
  {
    id: 'fall-of-berlin-wall',
    title: 'Fall Of Berlin Wall',
    year: '1989',
    summary: 'The symbolic end of Cold War division in Europe.',
    body: [
      'The Berlin Wall divided East and West Berlin for nearly thirty years. Increasing public pressure and political reforms weakened government control. Large demonstrations spread across East Germany. Citizens demanded freedom of movement and political reform.',
      'In November 1989, border crossings were opened and crowds gathered at the wall. Its fall symbolized the end of Cold War divisions in Europe. Germany was later reunified as a single nation. The event remains one of the most important moments of the twentieth century.',
    ],
    image: images.FallOfBerlinWall,
  },
  {
    id: 'solidarity-movement',
    title: 'Solidarity Movement',
    year: '1980-1989',
    summary: 'A worker-led movement that helped reshape Eastern Europe.',
    body: [
      'The Solidarity movement began in Polish shipyards as a labor protest. Workers demanded improved conditions and political reforms. The movement quickly expanded beyond labor issues. Millions of citizens supported its goals.',
      'Solidarity became one of the largest opposition movements in Eastern Europe. Negotiations eventually led to democratic elections. The movement contributed to the decline of communist governments across the region. Its success inspired similar reforms elsewhere.',
    ],
    image: images.SolidarityMovement,
  },
  {
    id: 'romanian-revolution',
    title: 'Romanian Revolution',
    year: '1989',
    summary: "The movement that ended Romania's communist regime.",
    body: [
      'The Romanian Revolution began with protests against government repression. Demonstrations spread rapidly across multiple cities. Citizens demanded political freedom and democratic change. Public unrest intensified throughout the country.',
      'The movement ultimately led to the collapse of the communist regime. Romania began a transition toward democracy and market reforms. The revolution remains a significant national milestone. Memorials throughout the country commemorate its participants.',
    ],
    image: images.RomanianRevolution,
  },
  {
    id: 'timisoara-uprising',
    title: 'Timisoara Uprising',
    year: '1989',
    summary: "The protests that sparked Romania's national revolution.",
    body: [
      "The protests in Timisoara marked the beginning of Romania's revolution. Citizens gathered in support of local opposition figures. Government attempts to suppress demonstrations increased public anger. The unrest soon expanded nationally.",
      "Timisoara became a symbol of courage and resistance. The city's role is widely recognized in Romanian history. Memorials honor those who participated in the movement. The uprising helped accelerate political transformation.",
    ],
    image: images.TimisoaraUprising,
  },
  {
    id: 'orange-revolution',
    title: 'Orange Revolution',
    year: '2004',
    summary:
      'A Ukrainian movement for fair elections and democratic standards.',
    body: [
      'The Orange Revolution emerged after disputed presidential election results in Ukraine. Large crowds gathered in Kyiv demanding fair voting procedures. Peaceful demonstrations continued for several weeks. Citizens called for transparency and democratic standards.',
      "The movement resulted in a repeat presidential election. International attention focused on the protests and their outcomes. The events strengthened civic participation in Ukraine. The revolution became an important chapter in the country's democratic development.",
    ],
    image: images.OrangeRevolution,
  },
  {
    id: 'revolution-of-dignity',
    title: 'Revolution Of Dignity',
    year: '2013-2014',
    summary:
      "A Ukrainian movement that reshaped the country's political direction.",
    body: [
      "The Revolution of Dignity began as a protest supporting closer integration with Europe. Demonstrations grew after government actions against protesters. Citizens gathered in Kyiv's central square. The movement attracted participants from across the country.",
      "The protests eventually led to major political changes. The events influenced Ukraine's domestic and international direction. Memorials honor those who lost their lives during the movement. The revolution remains highly significant in modern Ukrainian history.",
    ],
    image: images.RevolutionOfDignity,
  },
  {
    id: 'lithuanian-independence-movement',
    title: 'Lithuanian Independence Movement',
    year: '1991',
    summary:
      'A national movement for sovereignty during the final years of the Soviet Union.',
    body: [
      'Lithuania pursued independence during the final years of the Soviet Union. Citizens organized demonstrations supporting national sovereignty. Key institutions became focal points of public defense efforts. The movement gained international attention.',
      "The events strengthened Lithuania's path toward independence. Citizens demonstrated unity during a period of uncertainty. Memorials preserve the memory of those involved. The movement remains a source of national pride.",
    ],
    image: images.LithuanianIndependenceMovement,
  },
  {
    id: 'latvian-barricades',
    title: 'Latvian Barricades',
    year: '1991',
    summary: "A civic defense movement during Latvia's independence struggle.",
    body: [
      'The Latvian Barricades were organized to defend democratic institutions during a tense political period. Volunteers constructed defensive barriers throughout Riga. Citizens protected key government and communication facilities. The movement demonstrated strong public solidarity.',
      "The barricades became an important symbol of Latvia's independence struggle. Public participation played a crucial role in maintaining stability. The events are commemorated through memorials and museums. Their legacy continues to influence national identity.",
    ],
    image: images.LatvianBarricades,
  },
  {
    id: 'serbian-democratic-protests',
    title: 'Serbian Democratic Protests',
    year: '2000',
    summary:
      'Mass demonstrations demanding political reform and accountability.',
    body: [
      'Mass demonstrations took place across Serbia demanding political change and democratic reforms. Citizens challenged election results and government policies. Large crowds gathered in major public spaces. The protests attracted international attention.',
      'The movement contributed to significant political transformation. Democratic institutions gained greater influence afterward. The protests highlighted the importance of civic participation. Their impact continues to be studied today.',
    ],
    image: images.SerbianDemocraticProtests,
  },
  {
    id: 'prague-spring',
    title: 'Prague Spring',
    year: '1968',
    summary: 'A period of political liberalization in Czechoslovakia.',
    body: [
      'The Prague Spring was a period of political liberalization in Czechoslovakia. Reform leaders introduced policies promoting greater freedom of expression. Citizens welcomed many of the proposed changes. The movement generated optimism throughout the country.',
      'External intervention eventually ended the reform process. Despite this outcome, the movement influenced future democratic efforts. The Prague Spring became a symbol of reform and hope. Its legacy remained important during later political changes.',
    ],
    image: images.PragueSpring,
  },
  {
    id: 'european-revolutions-of-1848',
    title: 'European Revolutions Of 1848',
    year: '1848',
    summary: 'A wave of constitutional and national uprisings across Europe.',
    body: [
      'The Revolutions of 1848 spread across multiple European countries. Citizens demanded constitutional reforms, national rights, and broader political participation. Demonstrations and uprisings occurred in major cities. The events reflected widespread dissatisfaction with existing systems.',
      'Although many movements were eventually suppressed, their influence endured. Political leaders increasingly recognized demands for reform. The revolutions shaped later democratic developments. Historians often describe them as a turning point in European history.',
    ],
    image: images.EuropeanRevolutionsOf1848,
  },
  {
    id: 'democratic-transitions-of-eastern-europe',
    title: 'Democratic Transitions Of Eastern Europe',
    year: '1989',
    summary:
      'The year that reshaped the political landscape of Eastern Europe.',
    body: [
      'Throughout 1989, multiple Eastern European countries experienced peaceful political transformations. Citizens organized demonstrations and reform movements. Communist governments gradually lost power. Democratic institutions began to emerge.',
      'These transitions reshaped the political landscape of Europe. Many countries adopted democratic systems and market economies. International relations changed significantly after these events. The year remains one of the most important periods in modern European history.',
    ],
    image: images.DemocraticTransitionsOfEasternEurope1989,
  },
];

export const articlesById = Object.fromEntries(
  articles.map(article => [article.id, article]),
) as Record<string, ArticleRoute>;
